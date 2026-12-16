import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  formatCheckTable,
  getCatalogPath,
  getSourcesPath,
  ingestAllSources,
  isExtendedLiveTier,
  isPriorityChannel,
  loadSources,
  runHealthCheckOnChannels,
  saveCatalogFile,
  summarizeCatalog
} from '../lib/catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SOURCES_PATH = getSourcesPath(rootDir);
const CATALOG_PATH = getCatalogPath(rootDir);

const checkAllWorld = process.argv.includes('--all');
const priorityOnly = process.argv.includes('--priority');

async function main() {
  console.log('[CodiTV check] Cargando fuentes desde sources.json...');
  const sources = await loadSources(SOURCES_PATH);
  const channels = await ingestAllSources(sources);

  console.log('[CodiTV check] Fase 1: Verificando ⭐ Principales, Grilla DirecTV y Argentina (concurrencia 28)...');
  await runHealthCheckOnChannels(channels, {
    filterFn: checkAllWorld ? null : isPriorityChannel,
    concurrency: 28,
    timeoutMs: 4500,
    staleDelayMs: 1200,
    retries: 0,
    onProgress: ({ completed, total }) => {
      if (completed % 100 === 0 || completed === total) {
        console.log(`[CodiTV check] Fase 1: ${completed}/${total} señales`);
      }
    }
  });

  if (!checkAllWorld && !priorityOnly) {
    // Also verify up to 1200 LatAm / Spain / major international channels in fast mode
    const extCandidates = new Set(
      channels.filter((c) => isExtendedLiveTier(c)).slice(0, 1200).map((c) => c.id)
    );
    console.log(`[CodiTV check] Fase 2: Verificando ${extCandidates.size} canales LatAm/España/Internacionales...`);
    await runHealthCheckOnChannels(channels, {
      filterFn: (c) => extCandidates.has(c.id),
      concurrency: 30,
      timeoutMs: 4000,
      staleDelayMs: 0,
      retries: 0,
      onProgress: ({ completed, total }) => {
        if (completed % 200 === 0 || completed === total) {
          console.log(`[CodiTV check] Fase 2: ${completed}/${total} señales`);
        }
      }
    });
  }

  // Keep live channels plus up to 400 priority backups so catalog.json / seed-catalog.json stays fast & clean
  const compacted = channels.filter(
    (c) => c.sources.some((s) => s.status === 'ok' || s.status === 'stale') || isPriorityChannel(c)
  );
  await saveCatalogFile(CATALOG_PATH, compacted);
  const summary = summarizeCatalog(channels);

  console.log('\n=== CodiTV Health Check: ⭐ Principales ===');
  console.log(formatCheckTable(channels, { onlyPrincipales: true }));

  const directvLive = channels.filter(
    (c) => !c.isPrincipal && c.isDirectv && c.sources.some((s) => s.status === 'ok' || s.status === 'stale')
  );
  if (directvLive.length > 0) {
    console.log(`\n=== Grilla DirecTV Argentina vivos (${directvLive.length}) ===`);
    console.log(formatCheckTable(directvLive.slice(0, 45)));
  }

  const arOthers = channels.filter(
    (c) => !c.isPrincipal && !c.isDirectv && isPriorityChannel(c) && c.sources.some((s) => s.status === 'ok' || s.status === 'stale')
  );
  if (arOthers.length > 0) {
    console.log(`\n=== Otros canales regionales vivos (${arOthers.length}) ===`);
    console.log(formatCheckTable(arOthers.slice(0, 25)));
  }

  console.log('\n=== Resumen Global ===');
  console.log(
    `Canales vivos: ${summary.liveChannels}/${summary.totalChannels} | ` +
    `Principales vivos: ${summary.principalesLive}/${summary.principalesTotal} | ` +
    `DirecTV vivos: ${directvLive.length + summary.principalesLive} | ` +
    `OK: ${summary.sourcesStats.ok}, Stale: ${summary.sourcesStats.stale}, ` +
    `Geo: ${summary.sourcesStats.geo}, Timeout: ${summary.sourcesStats.timeout}, Dead: ${summary.sourcesStats.dead}`
  );
}

main().catch((err) => {
  console.error('[CodiTV check] Error:', err);
  process.exit(1);
});
