export const PRINCIPALES_GROUP = '⭐ Principales';

export const CATEGORY_ORDER = [
  PRINCIPALES_GROUP,
  'Noticias',
  'Deportes',
  'Cine y Series',
  'Entretenimiento',
  'Infantil',
  'Documentales',
  'Estilo de vida',
  'Música',
  'Educación',
  'Religión',
  'General'
];

/**
 * Exact normalized-name alias table for main Argentine channels.
 * Matching is strictly full-string equality (never substring).
 */
export const PRINCIPALES_CANONICAL = [
  {
    key: 'el_trece',
    name: 'El Trece',
    aliases: ['eltrece', 'el 13', 'canal 13', 'el trece', '13']
  },
  {
    key: 'america_tv',
    name: 'América TV',
    aliases: ['america', 'america tv']
  },
  {
    key: 'tv_publica',
    name: 'TV Pública',
    aliases: ['tvp', 'tv publica', 'canal 7', 'television publica', 'tv publica tvp']
  },
  {
    key: 'el_nueve',
    name: 'El Nueve',
    aliases: ['elnueve', 'el nueve', 'canal 9', '9']
  },
  {
    key: 'telefe',
    name: 'Telefe',
    aliases: ['telefe']
  },
  {
    key: 'tn',
    name: 'TN',
    aliases: ['tn', 'todo noticias', 'tn todo noticias']
  },
  {
    key: 'a24',
    name: 'A24',
    aliases: ['a24']
  },
  {
    key: 'c5n',
    name: 'C5N',
    aliases: ['c5n']
  },
  {
    key: 'cronica_tv',
    name: 'Crónica TV',
    aliases: ['cronica', 'cronica tv']
  },
  {
    key: 'ln_plus',
    name: 'LN+',
    aliases: ['ln+', 'la nacion +', 'la nacion+', 'la nacion mas']
  },
  {
    key: 'canal_26',
    name: 'Canal 26',
    aliases: ['canal 26', 'canal 26 argentina']
  },
  {
    key: 'ip',
    name: 'IP',
    aliases: ['ip', 'ip noticias', 'ip digital']
  },
  {
    key: 'net_tv',
    name: 'Net TV',
    aliases: ['net tv', 'net']
  },
  {
    key: 'encuentro',
    name: 'Encuentro',
    aliases: ['encuentro']
  },
  {
    key: 'paka_paka',
    name: 'Paka Paka',
    aliases: ['paka paka', 'pakapaka']
  },
  {
    key: 'deportv',
    name: 'DeporTV',
    aliases: ['deportv']
  },
  {
    key: 'magazine',
    name: 'Magazine',
    aliases: ['magazine', 'ciudad magazine']
  }
];

const ALIAS_TO_PRINCIPAL = new Map();
for (const entry of PRINCIPALES_CANONICAL) {
  for (const alias of entry.aliases) {
    // Exclude bare numbers like "13" / "9" from automatic M3U merging; keep them as search aliases
    if (!/^\d+$/.test(alias)) {
      ALIAS_TO_PRINCIPAL.set(alias, entry);
    }
  }
}

/**
 * DirecTV Argentina channel lineup (Super Lite HD, Plata HD, Oro HD)
 * mapped to normalized Spanish categories.
 */
const DIRECTV_RULES = [
  // Deportes
  { category: 'Deportes', re: /\b(dsports|directv sports)\b/ },
  { category: 'Deportes', re: /\btyc sports\b/ },
  { category: 'Deportes', re: /\bespn(\s*(premium|extra|deportes|2|3|4|5|6|7))?\b/ },
  { category: 'Deportes', re: /\bfox sports(\s*(premium|1|2|3))?\b/ },
  { category: 'Deportes', re: /\btnt sports\b/ },
  { category: 'Deportes', re: /\bgolf channel\b/ },
  { category: 'Deportes', re: /\bnba tv\b/ },
  { category: 'Deportes', re: /\bwin sports\b/ },
  { category: 'Deportes', re: /\bel garage tv\b|\bgarage tv\b/ },
  // Cine y Series
  { category: 'Cine y Series', re: /\bhbo(\s*(2|plus|family|signature|mundi|pop|xtreme))?\b/ },
  { category: 'Cine y Series', re: /\bcinemax\b/ },
  { category: 'Cine y Series', re: /\bcinecanal\b/ },
  { category: 'Cine y Series', re: /\bcine\.?ar\b/ },
  { category: 'Cine y Series', re: /\btnt(\s*(series|novelas|latin america))?\b/ },
  { category: 'Cine y Series', re: /\bwarner(\s*(channel|tv))?\b/ },
  { category: 'Cine y Series', re: /^space(\s+(latin america|argentina|south|sur|hd))?$/ },
  { category: 'Cine y Series', re: /\baxn\b/ },
  { category: 'Cine y Series', re: /\bsony(\s*(channel|movies))\b/ },
  { category: 'Cine y Series', re: /\buniversal\s*(tv|cinema|premiere|crime|reality|comedy)\b/ },
  { category: 'Cine y Series', re: /\bstudio universal\b/ },
  { category: 'Cine y Series', re: /\bstar channel\b/ },
  { category: 'Cine y Series', re: /^fx(\s*(latin america|hd))?$/ },
  { category: 'Cine y Series', re: /\bamc(\s*(series|en espanol|latin america))?\b/ },
  { category: 'Cine y Series', re: /\bparamount(\s*(network|movie channel|\+))?\b/ },
  { category: 'Cine y Series', re: /\bgolden(\s*(edge|premier|plus))?\b/ },
  { category: 'Cine y Series', re: /^tcm(\s*(latin america|argentina|hd))?$/ },
  { category: 'Cine y Series', re: /\beuropa europa\b/ },
  { category: 'Cine y Series', re: /\bfilm\s*(&|and)?\s*arts\b/ },
  { category: 'Cine y Series', re: /^volver$/ },
  { category: 'Cine y Series', re: /\bpasiones\b/ },
  { category: 'Cine y Series', re: /^syfy(\s+(latin america|espanol))?$/ },
  { category: 'Cine y Series', re: /\ba\s*(&|and)\s*e\b/ },
  { category: 'Cine y Series', re: /\busa network\b/ },
  // Infantil
  { category: 'Infantil', re: /\bdisney\s*(channel|jr|junior)\b/ },
  { category: 'Infantil', re: /\bcartoon network\b/ },
  { category: 'Infantil', re: /\bcartoonito\b/ },
  { category: 'Infantil', re: /\bdiscovery kids\b/ },
  { category: 'Infantil', re: /\bnickelodeon\b/ },
  { category: 'Infantil', re: /\bnick\s*jr\b/ },
  { category: 'Infantil', re: /\bdreamworks\b/ },
  { category: 'Infantil', re: /\bbaby\s*tv\b/ },
  { category: 'Infantil', re: /^clan(\s+tve)?$/ },
  // Documentales
  { category: 'Documentales', re: /\bnational geographic\b|\bnat\s*geo\b/ },
  { category: 'Documentales', re: /\bdiscovery(\s*(channel|turbo|world|science|theater|civilization))?\b/ },
  { category: 'Documentales', re: /\banimal planet\b/ },
  { category: 'Documentales', re: /^history(\s*(2|latin america|en espanol|united states))?$/ },
  { category: 'Documentales', re: /\bpluto tv history\b/ },
  { category: 'Documentales', re: /\binvestigation discovery\b/ },
  { category: 'Documentales', re: /^tlc(\s+(latin america|argentina))?$/ },
  // Estilo de vida
  { category: 'Estilo de vida', re: /\bdiscovery home\s*(&|and)?\s*health\b/ },
  { category: 'Estilo de vida', re: /\bhgtv\b/ },
  { category: 'Estilo de vida', re: /\bel gourmet\b/ },
  { category: 'Estilo de vida', re: /\bfood network\b/ },
  { category: 'Estilo de vida', re: /\bmas chic\b/ },
  { category: 'Estilo de vida', re: /\blifetime\b/ },
  { category: 'Estilo de vida', re: /\be!\s*(entertainment)?\b/ },
  // Noticias
  { category: 'Noticias', re: /\bcnn(\s*(en espanol|international|chile|headlines|originals))?\b/ },
  { category: 'Noticias', re: /\bbbc\s*(news|world news)\b/ },
  { category: 'Noticias', re: /^dw(\s*(espanol|español))?$/ },
  { category: 'Noticias', re: /\bfrance 24\b/ },
  { category: 'Noticias', re: /\beuronews\b/ },
  { category: 'Noticias', re: /\bbloomberg\b/ },
  { category: 'Noticias', re: /\bal jazeera\b/ },
  { category: 'Noticias', re: /^24\s*horas(\s*\([^)]+\)|\s+catalunya|\s+tve)?$|\bcanal 24h\b|\b24h tve\b/ },
  // Música & Entretenimiento & Regionales principales en grilla DirecTV AR
  { category: 'Música', re: /^mtv(\s*(live|00s|80s|hits|en espanol|latin america|pluto tv|rocks|flow latino|spankin new|biggest pop|united states))?$/ },
  { category: 'Música', re: /\bquiero(\s+musica)?\b/ },
  { category: 'Música', re: /^htv$/ },
  { category: 'Música', re: /\btelehit\b/ },
  { category: 'Música', re: /^vh1(\s*(classic|queens of reality))?$/ },
  { category: 'Entretenimiento', re: /\bcomedy central\b/ },
  { category: 'Entretenimiento', re: /\blas estrellas\b/ },
  { category: 'Entretenimiento', re: /\btelemundo\b/ },
  { category: 'Entretenimiento', re: /\bantena 3\b/ },
  { category: 'Entretenimiento', re: /\btve(\s+internacional(\s*(america|europe))?)?$/ },
  { category: 'Entretenimiento', re: /\bcanal rural\b/ },
  { category: 'Entretenimiento', re: /^metro tv(\s*\(argentina\))?$/ },
  { category: 'Entretenimiento', re: /\bcanal\s*a(\s+argentina)?\b/ },
  { category: 'Entretenimiento', re: /\bel doce\b|\btelefe (cordoba|rosario|santa fe|tucuman|mar del plata|neuquen)\b/ }
];

/**
 * Most-watched channels in Argentina beyond the initial 17 FTA/news table:
 * national/international AR feeds + top sports, kids, movies/series, docs & music.
 */
const EXTRA_PRINCIPALES_RES = [
  /\btelefe internacional\b/,
  /\bel trece internacional\b/,
  /^canal e$/,
  /\b24\/7 canal de noticias\b/,
  /^telemax(\s*\(argentina\))?$/,
  /^metro tv(\s*\(argentina\))?$/,
  /\bplim plim\b/,
  /\bcine\.?ar\b/,
  /^volver$/,
  /\bquiero(\s+musica)?\b/,
  /^la 100$/,
  /\b(dsports|directv sports)\b/,
  /\btyc sports\b/,
  /\bespn(\s*(premium|2|3|4|5|latin america|argentina))?(\s+latin america)?(\s+argentina)?$/,
  /\bespn 2 latin america argentina\b/,
  /\bespn latin america\b/,
  /\bespn 5 latin america\b/,
  /\bespn premium\b/,
  /\bfox sports(\s*(premium|1|2|3))?\b/,
  /\btnt sports\b/,
  /\bcnn en espanol\b/,
  /\bdisney\s*(channel|jr)\b/,
  /\bcartoon network\b/,
  /\bdiscovery kids\b/,
  /\bnickelodeon\b/,
  /\bel chavo tv\b/,
  /\bbob esponja pantalones cuadrados\b/,
  /\bpluto tv el reino infantil\b/,
  /\bhbo(\s*(2|family|latin america))?(\s+latin america)?(\s+hd)?$/,
  /\bcinecanal\b/,
  /\bcinemax latin america\b/,
  /\btnt latin america\b/,
  /\bwarner\s*(channel|tv)?\b/,
  /^space(\s+(latin america|argentina|south|sur|hd))?$/,
  /\baxn latin america\b/,
  /\bsony channel\b/,
  /\bstar channel\b/,
  /\bfx latin america\b/,
  /\bnational geographic\b/,
  /\bdiscovery channel latin america\b/,
  /\bdiscovery home\s*(&|and)?\s*health\b/,
  /\bhistory latin america\b/,
  /\bel gourmet\b/,
  /^mtv(\s*(latin america|en espanol|hits))?$/,
  /^htv$/
];

const CURATED_247_RE =
  /\b(el chavo tv|bob esponja pantalones cuadrados|comedy central south park|south park|adult swim|rick and morty|samurai jack|naruto en espanol|naruto|garfield and friends|hey arnold|rugrats|pluto tv|13 humor|distrito comedia|24\/7 canal de noticias|latina noticias 24\/7|cine adrenalina|cine en espanol|cine hispano|xtrema|max anime|retrocrush|retro tv|vevo latino|vevo pop)\b/;

const ALLOWED_DIRECTV_COUNTRIES = new Set([
  'ar', 'uy', 'cl', 'co', 'pe', 'py', 'bo', 'ec', 've', 'mx', 'es', 'us', 'uk', 'int', 'lat'
]);

const EXCLUDED_FOREIGN_HINTS =
  /\b(indonesia|india|hindi|asia|cee|emea|bulgary|malaysia|philippines|vietnam|thailand|taiwan|korea|japan|pakistan|turkey|turkiye|poland|romania|bulgaria|czech|hungary|russia|belarus|ukraine|portugal|brasil|brazil|france|germany|italy|netherlands|belgium|sweden|norway|denmark|finland|greece|australia|new zealand|africa|nigeria|kenya|egypt|saudi|qatar|houston|br)\b/;

export function normalizeTvgId(tvgId) {
  if (!tvgId || typeof tvgId !== 'string') return '';
  return tvgId.trim().replace(/@[^@]*$/, '').toLowerCase();
}

function stripLeadingCountryCode(text) {
  return text.replace(/^(AR|ARG|LAT|LATAM|ES|ESP|CL|UY|MX|PE|CO|US)\s*[:|\-]\s*/i, '').trim();
}

export function stripTagsAndCleanName(rawName) {
  if (!rawName || typeof rawName !== 'string') {
    return { cleanName: '', quality: '', flags: [] };
  }

  let quality = '';
  const flags = [];
  let work = rawName.trim();

  // Extract bracket flags like [Not 24/7], [Geo-blocked]
  work = work.replace(/\[([^\]]+)\]/g, (_, inner) => {
    const flag = inner.trim();
    if (flag && !flags.includes(flag)) {
      flags.push(flag);
    }
    return ' ';
  });

  // Extract quality tags like (1080p), (720p), (480p), (4K)
  work = work.replace(/\(([^)]+)\)/g, (full, inner) => {
    const val = inner.trim();
    if (/^(\d{3,4}p|4k|8k|hd|sd|uhd|fhd)$/i.test(val)) {
      if (!quality) quality = val;
      return ' ';
    }
    return full;
  });

  // Clean iptvcat duplicated comma titles like:
  // "5TV Corrientes,AR | 5TV Corrientes" or "AR | Net TV,Net TV" or "AL Jazeera,AR:AL Jazeera"
  if (work.includes(',')) {
    const parts = work.split(',').map((p) => p.trim()).filter(Boolean);
    if (parts.length === 2) {
      const stripped0 = stripLeadingCountryCode(parts[0]);
      const stripped1 = stripLeadingCountryCode(parts[1]);
      const n0 = stripped0.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const n1 = stripped1.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const hasCountryTag =
        /^(AR|ARG|LAT|LATAM|ES|ESP|CL|UY|MX|PE|CO|US)\s*[:|\-]/i.test(parts[0]) ||
        /^(AR|ARG|LAT|LATAM|ES|ESP|CL|UY|MX|PE|CO|US)\s*[:|\-]/i.test(parts[1]);
      if ((n0 && n1 && (n0 === n1 || n0.includes(n1) || n1.includes(n0))) || hasCountryTag) {
        work = stripped1.length >= stripped0.length ? stripped1 : stripped0;
      }
    }
  }

  work = stripLeadingCountryCode(work);

  const cleanName = work.replace(/\s+/g, ' ').trim();
  return { cleanName, quality, flags };
}

export function normalizeChannelName(name) {
  if (!name || typeof name !== 'string') return '';
  const { cleanName } = stripTagsAndCleanName(name);
  return cleanName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s+]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchDirectvRule(entryOrChannel) {
  const normName = normalizeChannelName(entryOrChannel.name || entryOrChannel.rawName || '');
  if (!normName) return null;

  const normTvgId = normalizeTvgId(entryOrChannel.tvgId || '');
  if (normTvgId) {
    const dotIdx = normTvgId.lastIndexOf('.');
    if (dotIdx !== -1) {
      const country = normTvgId.slice(dotIdx + 1);
      if (!ALLOWED_DIRECTV_COUNTRIES.has(country)) {
        return null;
      }
    }
  }

  // Exclude explicit foreign/non-LatAm feeds
  const isGlobalNews = /\b(cnn|dw|france 24|euronews|bloomberg|al jazeera)\b/.test(normName);
  if (!isGlobalNews && EXCLUDED_FOREIGN_HINTS.test(normName)) {
    return null;
  }
  if (/\b(como ex|jovens e maes|noticias brasil)\b/.test(normName)) {
    return null;
  }

  // Strip country parens from name for matching like "Fox Sports" / "Space" / "Metro TV (Argentina)"
  for (const rule of DIRECTV_RULES) {
    if (rule.re.test(normName)) {
      return rule;
    }
  }
  return null;
}

export function isDirectvChannel(entryOrChannel) {
  if (entryOrChannel?.isPrincipal) return true;
  return Boolean(matchDirectvRule(entryOrChannel));
}

export function isExpandedPrincipalChannel(entryOrChannel) {
  const normName = normalizeChannelName(entryOrChannel?.name || entryOrChannel?.rawName || '');
  if (!normName) return false;
  const normTvgId = normalizeTvgId(entryOrChannel?.tvgId || '');
  if (normTvgId) {
    const dotIdx = normTvgId.lastIndexOf('.');
    if (dotIdx !== -1) {
      const country = normTvgId.slice(dotIdx + 1);
      if (!ALLOWED_DIRECTV_COUNTRIES.has(country)) return false;
    }
  }
  if (EXCLUDED_FOREIGN_HINTS.test(normName) && !/\bcnn\b/.test(normName)) {
    return false;
  }
  return EXTRA_PRINCIPALES_RES.some((re) => re.test(normName));
}

export function is247Channel(entryOrChannel) {
  const normName = normalizeChannelName(entryOrChannel?.name || entryOrChannel?.rawName || '');
  if (!normName) return false;
  const normTvgId = normalizeTvgId(entryOrChannel?.tvgId || '');
  if (normTvgId) {
    const dotIdx = normTvgId.lastIndexOf('.');
    if (dotIdx !== -1) {
      const country = normTvgId.slice(dotIdx + 1);
      if (!ALLOWED_DIRECTV_COUNTRIES.has(country)) return false;
    }
  }
  if (/portug|brasil|colecao|acao|inspiracao|sucessos|francais|germany|sweden|calca quadrada/.test(normName)) {
    return false;
  }
  return CURATED_247_RE.test(normName);
}

export function normalizeGroupTitle(rawGroup, { isPrincipal = false, directvRule = null, name = '' } = {}) {
  if (isPrincipal) return PRINCIPALES_GROUP;

  const raw = String(rawGroup || '').split(';')[0].trim();
  const lower = raw.toLowerCase();
  const normName = normalizeChannelName(name);

  if (normName) {
    if (/\b(telefe internacional|el trece internacional|telemax)\b/.test(normName)) {
      return 'Entretenimiento';
    }
    if (/\b(el reino infantil|reino infantil|bob esponja|chavo|south park|rick and morty|samurai jack|naruto|rugrats|hey arnold|garfield|plim plim)\b/.test(normName)) {
      return 'Infantil';
    }
    if (/\b(pluto tv humor|13 humor|distrito comedia)\b/.test(normName)) {
      return 'Entretenimiento';
    }
    if (/\b(pluto tv historia|historias de ultratumba|nuevos detectives|true crime|pluto tv policial)\b/.test(normName)) {
      return 'Documentales';
    }
    if (/\b(pluto tv cine|pluto tv series|pluto tv terror|pluto tv novelas|cine adrenalina)\b/.test(normName)) {
      return 'Cine y Series';
    }
    if (/\b(vevo|la 100|cumbia mix|chamame)\b/.test(normName)) {
      return 'Música';
    }
  }

  if (directvRule && (!raw || lower === 'general' || lower === 'undefined' || lower === 'otros')) {
    return directvRule.category;
  }

  if (!raw || lower === 'undefined' || lower === 'general' || lower === 'otros' || lower === 'variedades') {
    return directvRule ? directvRule.category : 'General';
  }

  if (/\b(news|noticias|business|weather|info)\b/i.test(lower)) return 'Noticias';
  if (/\b(sport|sports|deportes)\b/i.test(lower)) return 'Deportes';
  if (/\b(movie|movies|cinema|series|classic|cine|peliculas|novelas|comedy|action|drama)\b/i.test(lower)) {
    return 'Cine y Series';
  }
  if (/\b(kids|animation|children|infantil|family)\b/i.test(lower)) return 'Infantil';
  if (/\b(documentary|documentales|science|history|nature|wild)\b/i.test(lower)) return 'Documentales';
  if (/\b(lifestyle|cooking|food|travel|culture|fashion|home|estilo de vida)\b/i.test(lower)) {
    return 'Estilo de vida';
  }
  if (/\b(music|musica|música)\b/i.test(lower)) return 'Música';
  if (/\b(education|educacion|educación)\b/i.test(lower)) return 'Educación';
  if (/\b(religi|christian|catholic|gospel)\b/i.test(lower)) return 'Religión';
  if (/\b(entertainment|entretenimiento|showbiz)\b/i.test(lower)) return 'Entretenimiento';

  return directvRule ? directvRule.category : 'General';
}

/**
 * Splits an #EXTINF line into { attrPart, rawTitle } at the first comma
 * located OUTSIDE of double quotes (handles commas inside user-agent="...").
 */
export function splitExtInfLine(line) {
  let inQuotes = false;
  let commaIdx = -1;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      commaIdx = i;
      break;
    }
  }
  if (commaIdx === -1) {
    return { attrPart: line, rawTitle: '' };
  }
  return {
    attrPart: line.slice(0, commaIdx),
    rawTitle: line.slice(commaIdx + 1).trim()
  };
}

export function parseExtInfAttributes(attrPart) {
  const attrs = {};
  const regex = /([a-zA-Z0-9_-]+)="([^"]*)"/g;
  let match;
  while ((match = regex.exec(attrPart)) !== null) {
    attrs[match[1].toLowerCase()] = match[2].trim();
  }
  return attrs;
}

export function parseM3U(content, sourceMeta = {}) {
  if (!content || typeof content !== 'string') return [];
  const lines = content.split(/\r?\n/);
  const entries = [];

  let current = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (line.startsWith('#EXTINF')) {
      const { attrPart, rawTitle } = splitExtInfLine(line);
      const attrs = parseExtInfAttributes(attrPart);
      const { cleanName, quality, flags } = stripTagsAndCleanName(rawTitle);

      current = {
        tvgId: attrs['tvg-id'] || '',
        tvgLogo: attrs['tvg-logo'] || '',
        tvgCountry: attrs['tvg-country'] || '',
        group: (() => {
          const g = (attrs['group-title'] || '').split(';')[0].trim();
          return !g || g.toLowerCase() === 'undefined' ? 'General' : g;
        })(),
        userAgent: attrs['user-agent'] || attrs['http-user-agent'] || '',
        referrer: attrs['http-referrer'] || attrs['referrer'] || '',
        rawName: rawTitle,
        name: cleanName || rawTitle,
        quality,
        flags
      };
      continue;
    }

    if (line.startsWith('#EXTVLCOPT:')) {
      if (!current) continue;
      const opt = line.slice('#EXTVLCOPT:'.length).trim();
      const refMatch = opt.match(/^\.?http-referrer=(.+)$/i);
      if (refMatch) {
        current.referrer = refMatch[1].trim();
        continue;
      }
      const uaMatch = opt.match(/^\.?http-user-agent=(.+)$/i);
      if (uaMatch) {
        current.userAgent = uaMatch[1].trim();
        continue;
      }
      continue;
    }

    if (line.startsWith('#EXTGRP:')) {
      if (current && (!current.group || current.group === 'General')) {
        current.group = line.slice('#EXTGRP:'.length).trim();
      }
      continue;
    }

    if (line.startsWith('#')) {
      continue;
    }

    // Stream URL line
    if (/^https?:\/\//i.test(line)) {
      if (current) {
        entries.push({
          ...current,
          url: line,
          sourceName: sourceMeta.name || '',
          sourceUrl: sourceMeta.url || ''
        });
        current = null;
      }
    } else {
      current = null;
    }
  }

  return entries;
}

export function extractIptvCatLinks(html) {
  if (!html || typeof html !== 'string') return [];
  const seen = new Set();
  const links = [];
  const regex = /https?:\/\/list\.iptvcat\.net\/my_list\/s\/[a-zA-Z0-9_-]+\.m3u8/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    if (!seen.has(match[0])) {
      seen.add(match[0]);
      links.push(match[0]);
    }
  }
  return links;
}

function isArgentinaEligible(entry, normTvgId) {
  if (normTvgId) {
    // Only treat as Argentine principal if tvg-id ends with .ar (or has no country dot)
    const dotIdx = normTvgId.lastIndexOf('.');
    if (dotIdx !== -1) {
      const country = normTvgId.slice(dotIdx + 1);
      if (country !== 'ar') return false;
    }
  }
  if (entry.tvgCountry && entry.tvgCountry.toUpperCase() !== 'AR') {
    return false;
  }
  return true;
}

export function resolvePrincipal(entry) {
  const normTvgId = normalizeTvgId(entry.tvgId);
  if (!isArgentinaEligible(entry, normTvgId)) return null;

  // Match exact normalized name against alias table (never substring)
  const normName = normalizeChannelName(entry.name || entry.rawName);
  if (ALIAS_TO_PRINCIPAL.has(normName)) {
    return ALIAS_TO_PRINCIPAL.get(normName);
  }

  // Also check rawName without parentheses like "(Argentina)" stripped when .ar
  if (normTvgId.endsWith('.ar')) {
    const withoutCountryParen = normalizeChannelName(
      (entry.name || entry.rawName || '').replace(/\(argentina\)/gi, '')
    );
    if (ALIAS_TO_PRINCIPAL.has(withoutCountryParen)) {
      return ALIAS_TO_PRINCIPAL.get(withoutCountryParen);
    }
  }

  return null;
}

function qualityScore(q) {
  if (!q) return 0;
  const lower = q.toLowerCase();
  if (lower === '8k') return 8000;
  if (lower === '4k' || lower === 'uhd') return 4000;
  const num = parseInt(lower, 10);
  return Number.isFinite(num) ? num : 100;
}

function makeChannelId(key) {
  return (
    key
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'channel'
  );
}

/**
 * Merges parsed M3U entries into deduplicated channel objects,
 * excluding any tvg-id present in the blocklist.
 */
export function mergeChannels(entries, blocklistIds = new Set()) {
  const channelsMap = new Map(); // canonicalKey -> channel
  const byTvgId = new Map();     // normTvgId -> canonicalKey
  const byNormName = new Map();  // normName -> canonicalKey

  for (const entry of entries) {
    const normTvgId = normalizeTvgId(entry.tvgId);
    if (normTvgId && blocklistIds.has(normTvgId)) {
      continue;
    }

    const principal = resolvePrincipal(entry);
    const normName = normalizeChannelName(entry.name || entry.rawName);
    if (!normName && !normTvgId) continue;

    const directvRule = principal ? null : matchDirectvRule({ ...entry, tvgId: normTvgId });
    const expandedPrincipal = !principal && isExpandedPrincipalChannel({ ...entry, tvgId: normTvgId });
    const flagged247 = is247Channel({ ...entry, tvgId: normTvgId });
    const normalizedGroup = normalizeGroupTitle(entry.group, {
      isPrincipal: Boolean(principal),
      directvRule,
      name: entry.name || entry.rawName
    });

    let canonicalKey = null;

    if (principal) {
      canonicalKey = `principal:${principal.key}`;
    } else if (normTvgId && byTvgId.has(normTvgId)) {
      canonicalKey = byTvgId.get(normTvgId);
    } else if (!normTvgId && normName && byNormName.has(normName)) {
      canonicalKey = byNormName.get(normName);
    } else if (normTvgId && normName && byNormName.has(normName)) {
      const candidateKey = byNormName.get(normName);
      const existing = channelsMap.get(candidateKey);
      if (existing && (!existing.tvgId || normalizeTvgId(existing.tvgId) === normTvgId)) {
        canonicalKey = candidateKey;
      }
    }

    if (!canonicalKey) {
      canonicalKey = principal
        ? `principal:${principal.key}`
        : normTvgId
          ? `id:${normTvgId}`
          : `name:${normName}`;
    }

    if (normTvgId && !byTvgId.has(normTvgId)) {
      byTvgId.set(normTvgId, canonicalKey);
    }
    if (normName && !byNormName.has(normName)) {
      // Index un-namespaced or Americas/ES feeds so iptvcat entries without tvg-id merge cleanly
      const dotIdx = normTvgId.lastIndexOf('.');
      const country = dotIdx !== -1 ? normTvgId.slice(dotIdx + 1) : '';
      if (!normTvgId || ALLOWED_DIRECTV_COUNTRIES.has(country)) {
        byNormName.set(normName, canonicalKey);
      }
    }

    let channel = channelsMap.get(canonicalKey);
    if (!channel) {
      channel = {
        id: makeChannelId(canonicalKey),
        tvgId: normTvgId || '',
        name: principal ? principal.name : entry.name || entry.rawName || 'Sin nombre',
        logo: entry.tvgLogo || '',
        group: normalizedGroup,
        quality: entry.quality || '',
        flags: [...(entry.flags || [])],
        aliases: principal ? [...principal.aliases] : [],
        isPrincipal: Boolean(principal || expandedPrincipal),
        isDirectv: Boolean(principal || directvRule),
        is247: Boolean(flagged247),
        sources: []
      };
      channelsMap.set(canonicalKey, channel);
    } else {
      if (!channel.tvgId && normTvgId) channel.tvgId = normTvgId;
      if (!channel.logo && entry.tvgLogo) channel.logo = entry.tvgLogo;
      if (principal) {
        channel.group = PRINCIPALES_GROUP;
        channel.isPrincipal = true;
        channel.isDirectv = true;
      } else {
        if (expandedPrincipal) channel.isPrincipal = true;
        if (directvRule) channel.isDirectv = true;
        if ((!channel.group || channel.group === 'General') && normalizedGroup !== 'General') {
          channel.group = normalizedGroup;
        }
      }
      if (flagged247) channel.is247 = true;
      if (qualityScore(entry.quality) > qualityScore(channel.quality)) {
        channel.quality = entry.quality;
      }
      for (const f of entry.flags || []) {
        if (!channel.flags.includes(f)) channel.flags.push(f);
      }
    }

    const srcKey = `${entry.url}|${entry.referrer || ''}|${entry.userAgent || ''}`;
    const alreadyHas = channel.sources.some(
      (s) => `${s.url}|${s.referrer || ''}|${s.userAgent || ''}` === srcKey
    );
    if (!alreadyHas) {
      channel.sources.push({
        url: entry.url,
        referrer: entry.referrer || '',
        userAgent: entry.userAgent || '',
        status: 'unknown',
        latency: null,
        lastChecked: null
      });
    }
  }

  // Sort channels:
  // 1. ⭐ Principales in canonical order
  // 2. DirecTV Argentina lineup (LatAm / AR / ES feeds first, alphabetical)
  // 3. Other Argentine (.ar) channels
  // 4. Latin America / Spain channels
  // 5. Remaining international channels
  const principalOrder = new Map(PRINCIPALES_CANONICAL.map((p, idx) => [p.name, idx]));
  const result = Array.from(channelsMap.values());

  function tierScore(ch) {
    if (ch.group === PRINCIPALES_GROUP) return 0;
    if (ch.isPrincipal) return 1;
    if (ch.is247) return 2;
    if (ch.isDirectv) return 3;
    if (ch.tvgId.endsWith('.ar')) return 4;
    if (/\.(uy|cl|co|pe|py|bo|ec|ve|mx|es)$/.test(ch.tvgId)) return 5;
    return 6;
  }

  result.sort((a, b) => {
    const ta = tierScore(a);
    const tb = tierScore(b);
    if (ta !== tb) return ta - tb;
    if (ta === 0) {
      return (principalOrder.get(a.name) ?? 999) - (principalOrder.get(b.name) ?? 999);
    }
    if (ta === 1 || ta === 3) {
      // Prefer explicit Latin America / South / Argentina feeds over US/generic variants
      const aLat = /latin america|argentina|espanol|\.(ar|uy|cl|mx|co|es)$/.test(
        `${a.name.toLowerCase()} ${a.tvgId}`
      )
        ? 0
        : 1;
      const bLat = /latin america|argentina|espanol|\.(ar|uy|cl|mx|co|es)$/.test(
        `${b.name.toLowerCase()} ${b.tvgId}`
      )
        ? 0
        : 1;
      if (aLat !== bLat) return aLat - bLat;
    }
    return a.name.localeCompare(b.name, 'es');
  });

  return result;
}

/**
 * Builds a balanced TV Zapping dial mixing Principales, Noticias, Deportes,
 * 24/7 Marathons, Infantiles, Cine y Series, Documentales and Música.
 */
export function buildZappingLineup(channels) {
  const isLive = (ch) =>
    Array.isArray(ch.sources) && ch.sources.some((s) => s.status === 'ok' || s.status === 'stale');

  const pool = channels.filter(isLive);
  const used = new Set();
  const pickBucket = (predicate, limit) => {
    const out = [];
    for (const ch of pool) {
      if (used.has(ch.id)) continue;
      if (predicate(ch)) {
        used.add(ch.id);
        out.push(ch);
        if (out.length >= limit) break;
      }
    }
    return out;
  };

  const arMain = pickBucket(
    (ch) =>
      ch.group === PRINCIPALES_GROUP ||
      /^(telefe internacional|el trece internacional|canal e|telemax \(argentina\)|metro tv \(argentina\)|24\/7 canal de noticias)$/i.test(
        ch.name
      ) ||
      (/\b(telefe|trece|canal e|telemax|metro)\b/i.test(ch.name) && (ch.tvgId || '').endsWith('.ar')),
    16
  );

  const news = pickBucket(
    (ch) =>
      ch.group === 'Noticias' &&
      !/record news|al jazeera/i.test(ch.name) &&
      (ch.isPrincipal || ch.isDirectv || /\.(ar|es|cl|co|pe|mx|int)$/i.test(ch.tvgId || '')),
    8
  );

  const sports = pickBucket(
    (ch) =>
      ch.group === 'Deportes' &&
      (ch.isPrincipal || ch.isDirectv || (ch.tvgId || '').endsWith('.ar')),
    12
  );

  const marathons247 = pickBucket((ch) => Boolean(ch.is247), 16);

  const kids = pickBucket(
    (ch) =>
      ch.group === 'Infantil' &&
      (ch.isPrincipal || ch.isDirectv || ch.is247 || (ch.tvgId || '').endsWith('.ar')),
    12
  );

  const movies = pickBucket(
    (ch) =>
      ch.group === 'Cine y Series' &&
      (ch.isPrincipal || ch.isDirectv || ch.is247 || (ch.tvgId || '').endsWith('.ar')),
    16
  );

  const docsAndLifestyle = pickBucket(
    (ch) =>
      (ch.group === 'Documentales' || ch.group === 'Estilo de vida') &&
      (ch.isPrincipal || ch.isDirectv || ch.is247),
    10
  );

  const music = pickBucket(
    (ch) =>
      ch.group === 'Música' &&
      (ch.isPrincipal || ch.isDirectv || ch.is247 || (ch.tvgId || '').endsWith('.ar')),
    10
  );

  return [
    ...arMain,
    ...news,
    ...sports,
    ...marathons247,
    ...kids,
    ...movies,
    ...docsAndLifestyle,
    ...music
  ];
}

export function buildBlocklistSet(blocklistJson) {
  const set = new Set();
  if (!Array.isArray(blocklistJson)) return set;
  for (const item of blocklistJson) {
    if (item && typeof item.channel === 'string') {
      const norm = normalizeTvgId(item.channel);
      if (norm) set.add(norm);
    }
  }
  return set;
}

export function channelMatchesQuery(channel, query) {
  if (!query || !query.trim()) return true;
  const q = query
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
  if (!q) return true;

  const normName = normalizeChannelName(channel.name);
  if (normName.includes(q)) return true;

  if (channel.tvgId && channel.tvgId.toLowerCase().includes(q)) return true;
  if (channel.group && channel.group.toLowerCase().includes(q)) return true;

  if (Array.isArray(channel.aliases)) {
    for (const alias of channel.aliases) {
      if (alias === q || alias.includes(q)) return true;
    }
  }
  return false;
}
