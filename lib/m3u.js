import { matchLineup66Slot } from './curated-ar.js';

export { matchLineup66Slot };

export const PRINCIPALES_GROUP = 'Aire y Locales';

export const CATEGORY_ORDER = [
  'Aire y Locales',
  'Noticias y Actualidad',
  'Deportes',
  'Cine y Series',
  'Cine y Series Premium',
  'Infantiles y Juveniles',
  'Documentales y Cultura',
  'Estilo de Vida y Variedades',
  'Música',
  'Internacionales',
  'Religiosos',
  'Otros'
];

/**
 * Exact normalized-name alias table for main Argentine channels.
 * Matching is strictly full-string equality (never substring).
 */
export const PRINCIPALES_CANONICAL = [
  {
    key: 'telefe',
    name: 'Telefe',
    group: 'Aire y Locales',
    isPrincipal: true,
    aliases: ['telefe', 'telefe buenos aires']
  },
  {
    key: 'el_trece',
    name: 'El Trece',
    group: 'Aire y Locales',
    isPrincipal: true,
    aliases: ['eltrece', 'el 13', 'canal 13', 'el trece', 'el trece 13 argentina', '13']
  },
  {
    key: 'america_tv',
    name: 'América TV',
    group: 'Aire y Locales',
    isPrincipal: true,
    aliases: ['america', 'america tv']
  },
  {
    key: 'el_nueve',
    name: 'El Nueve',
    group: 'Aire y Locales',
    isPrincipal: true,
    aliases: ['elnueve', 'el nueve', 'el nueve 9 argentina', 'canal 9', '9']
  },
  {
    key: 'tv_publica',
    name: 'TV Pública',
    group: 'Aire y Locales',
    isPrincipal: true,
    aliases: ['tvp', 'tv publica', 'tv publica arg', 'tv publica argentina', 'canal 7', 'canal siete', 'television publica', 'tv publica tvp']
  },
  {
    key: 'net_tv',
    name: 'Net TV',
    group: 'Aire y Locales',
    isPrincipal: true,
    aliases: ['net tv', 'net']
  },
  {
    key: 'bravo_tv',
    name: 'Bravo TV',
    group: 'Aire y Locales',
    isPrincipal: true,
    aliases: ['bravo tv', 'bravo']
  },
  {
    key: 'ciudad',
    name: 'Canal de la Ciudad',
    group: 'Aire y Locales',
    isPrincipal: false,
    aliases: ['canal de la ciudad']
  },
  {
    key: 'tn',
    name: 'TN',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['tn', 'todo noticias', 'tn todo noticias']
  },
  {
    key: 'ln_plus',
    name: 'LN+',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['ln+', 'la nacion +', 'la nacion+', 'la nacion mas', 'la nacion']
  },
  {
    key: 'c5n',
    name: 'C5N',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['c5n']
  },
  {
    key: 'a24',
    name: 'A24',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['a24']
  },
  {
    key: 'cronica_tv',
    name: 'Crónica TV',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['cronica', 'cronica tv']
  },
  {
    key: 'canal_26',
    name: 'Canal 26',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['canal 26', 'canal 26 argentina']
  },
  {
    key: 'ip',
    name: 'IP',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['ip', 'ip noticias', 'ip digital']
  },
  {
    key: 'canal_e',
    name: 'Canal E',
    group: 'Noticias y Actualidad',
    isPrincipal: true,
    aliases: ['canal e']
  },
  {
    key: 'deportv',
    name: 'DeporTV',
    group: 'Deportes',
    isPrincipal: true,
    aliases: ['deportv']
  },
  {
    key: 'encuentro',
    name: 'Encuentro',
    group: 'Documentales y Cultura',
    isPrincipal: true,
    aliases: ['encuentro']
  },
  {
    key: 'paka_paka',
    name: 'Pakapaka',
    group: 'Infantiles y Juveniles',
    isPrincipal: true,
    aliases: ['paka paka', 'pakapaka']
  },
  {
    key: 'ciudad_magazine',
    name: 'Ciudad Magazine',
    group: 'Estilo de Vida y Variedades',
    isPrincipal: false,
    aliases: ['magazine', 'ciudad magazine']
  }
];

const ALIAS_TO_PRINCIPAL = new Map();
for (const entry of PRINCIPALES_CANONICAL) {
  for (const alias of entry.aliases) {
    if (!/^\d+$/.test(alias)) {
      ALIAS_TO_PRINCIPAL.set(alias, entry);
    }
  }
}

/**
 * DirecTV & Argentine Cable rules mapped strictly to the 11 user categories.
 */
const DIRECTV_RULES = [
  // 1. Aire y Locales
  { category: 'Aire y Locales', re: /\b(telefe internacional|el trece internacional|canal 12|el doce|canal de la ciudad|bravo tv|aire de santa fe|ciudad tv|chaco tv|catamarca tv|canal 7|canal 2|canal 4|canal 5|canal 6|canal 10|canal 11|canal 13|rtn|santa fe canal|telejunin)\b/ },

  // 2. Noticias y Actualidad
  { category: 'Noticias y Actualidad', re: /\b(cnn|bbc\s*(news|world news)|dw(\s*(espanol|español))?|france 24|euronews|bloomberg|al jazeera|telesur|rt\s*(en\s*)?espanol|24\/7 canal de noticias|canal 26|cronica|c5n|ln\+|a24|ip noticias|canal e)\b/ },

  // 3. Deportes
  { category: 'Deportes', re: /\b(dsports|directv sports|tyc sports|espn|fox sports|tnt sports|deportv|formula 1|f1 tv|gol tv|tudn|vix deportes|golf channel|nba tv|win sports|el garage tv|garage tv|america sports)\b/ },

  // 5. Cine y Series Premium
  { category: 'Cine y Series Premium', re: /\b(hbo(\s*(2|plus|\+|family|signature|mundi|pop|xtreme))?|universal\s*(premiere|cinema|crime|reality|comedy))\b/ },

  // 4. Cine y Series
  { category: 'Cine y Series', re: /\b(cinemax|cinecanal|cine\.?ar|tnt(\s*(series|novelas|latin america))?|warner(\s*(channel|tv))?|axn|sony(\s*(channel|movies))?|universal\s*(tv|channel)|studio universal|star channel|amc(\s*(series|en espanol|latin america))?|paramount(\s*(network|movie channel|\+))?|golden(\s*(edge|premier|plus))?|europa europa|film\s*(&|and)?\s*arts|pasiones|a\s*&\s*e|usa\s*network|comedy central)\b|^space(\s+(latin america|argentina|south|sur|hd))?$|^fx(\s*(latin america|hd))?$|^tcm(\s*(latin america|argentina|hd))?$|^volver$|^syfy(\s+(latin america|espanol))?$/ },

  // 6. Infantiles y Juveniles
  { category: 'Infantiles y Juveniles', re: /\b(disney\s*(channel|jr|junior)|cartoon network|cartoonito|discovery kids|nickelodeon|nick\s*jr|dreamworks|baby\s*tv|tooncast|paka\s*paka|el reino infantil|plim plim)\b|^clan(\s+tve)?$/ },

  // 7. Documentales y Cultura
  { category: 'Documentales y Cultura', re: /\b(national geographic|nat\s*geo|discovery(\s*(channel|turbo|world|science|theater|civilization|id))?|animal planet|investigation discovery|encuentro|tectv|tec tv|pluto tv history)\b|^history(\s*(2|latin america|en espanol))?$|^tlc(\s+(latin america|argentina))?$/ },

  // 8. Estilo de Vida y Variedades
  { category: 'Estilo de Vida y Variedades', re: /\b(discovery home\s*(&|and)?\s*health|discovery h\s*&\s*h|discovery hyh|hgtv|el gourmet|gourmet|food network|mas chic|lifetime|ciudad magazine|las estrellas|tlnovelas|canal rural|chacra tv|telemundo|argentinisima|telemax|metro tv)\b|^e(\s+(entertainment|latin america|latinoamerica))?$|^magazine$|^rural$/ },

  // 9. Música
  { category: 'Música', re: /^mtv(\s*(live|00s|80s|classic|hits|en espanol|latin america|pluto tv|rocks))?$|^cm(\s*\(?el canal de la musica\)?)?$|\bquiero(\s+musica)?\b|^htv$|\btelehit\b|^vh1(\s*(classic|queens of reality))?$|\bmuch\s*music\b/ },

  // 10. Internacionales
  { category: 'Internacionales', re: /\b(tve(\s+internacional)?|startve|antena 3|rai(\s*(italia|1|uno|news\s*24))?|tv5\s*monde)\b/ },

  // 11. Religiosos
  { category: 'Religiosos', re: /\b(ewtn|orbe\s*21|enlace|canal luz)\b/ }
];

const CURATED_247_RE =
  /\b(los simpson|the simpsons|simpsons|padre de familia|malcolm|el chavo|chapulin colorado|chespirito|cantinflas|alf|friends|the big bang theory|two and a half men|el principe del rap|mr\.?\s*bean|smallville|expedientes secretos|game of thrones|dragon ball|caballeros del zodiaco|super campeones|pokemon|naruto|one punch man|ranma|sakura card captor|samurai x|yu gi oh|animaniacs|pinky y cerebro|looney tunes|tom y jerry|scooby doo|los picapiedra|la pantera rosa|coraje el perro cobarde|la casa de los dibujos|bob esponja|hey arnold|johnny bravo|rugrats|los pitufos|doraemon|ed edd y eddy|pinguinos de madagascar|patoaventuras|peppa pig|chicas super poderosas|dinosaurios|comedy central south park|south park|rick and morty|samurai jack|boruto|avatar la leyenda de aang|garfield and friends|pluto tv|13 humor|distrito comedia|24\/7 canal de noticias|latina noticias 24\/7|cine adrenalina|cine en espanol|max anime|retrocrush|retro tv|vevo latino|vevo pop|el reino infantil)\b/;

const ALLOWED_DIRECTV_COUNTRIES = new Set([
  'ar', 'uy', 'cl', 'co', 'pe', 'py', 'bo', 'ec', 've', 'mx', 'es', 'us', 'uk', 'it', 'fr', 'de', 'ru', 'cr', 'qa', 'int', 'lat', 'br'
]);

const EXCLUDED_FOREIGN_HINTS =
  /\b(indonesia|india|hindi|asia|cee|emea|bulgary|malaysia|philippines|vietnam|thailand|taiwan|korea|japan|pakistan|turkey|turkiye|poland|romania|bulgaria|czech|hungary|belarus|ukraine|portugal|brasil|brazil|francais|germany|deutsch|italiano|netherlands|belgium|sweden|norway|denmark|finland|greece|australia|new zealand|africa|nigeria|kenya|egypt|saudi|houston|br|lenda|colecao|classico|filmes|cozinha|animais|desenhos|esportes|ficcao|nacionais|negocio|accao|comedia romantica pt|united states|united kingdom|canada)\b/;

export const EXCLUDED_STREAM_URL_RE =
  /tvkaista\.net|ythls\.onrender\.com|turnerlive\.warnermediacdn\.com|adultswim-vodlive\.cdn\.turner\.com|stmv1\.cnarlatam\.com|streaming\.thestream\.cyou|netplaygo\.com\.br|canal10junin-100056_all|service-stitcher\.clusters\.pluto\.tv|cfd-v4-service-channel-stitcher[^/]*\.prd\.pluto\.tv\/stitch\/|jmp2\.uk\/plu-|15\.204\.246\.24:8080\/(TelefeHD|elnueveHD|TyCSportsHD|AXNHD|TNTHD|NatGeoHD)\b|45\.188\.229\.33:8000\/play\/a1a5\b|190\.93\.224\.42\/COMEDY-CENTRAL|138\.121\.15\.230:9002\/(EL-GOURMET|NAT-GEO)\b|38\.250\.174\.39:8199\/play\/a03f\b|200\.115\.120\.1:8000\/play\/ca016\b/i;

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

  work = work.replace(/\[([^\]]+)\]/g, (_, inner) => {
    const flag = inner.trim();
    if (flag && !flags.includes(flag)) {
      flags.push(flag);
    }
    return ' ';
  });

  work = work.replace(/\(([^)]+)\)/g, (full, inner) => {
    const val = inner.trim();
    if (/^(\d{3,4}p|4k|8k|hd|sd|uhd|fhd)$/i.test(val)) {
      if (!quality) quality = val;
      return ' ';
    }
    return full;
  });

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

export function isExcludedAdultChannel(entryOrChannel) {
  if (!entryOrChannel || typeof entryOrChannel !== 'object') return false;
  const normName = normalizeChannelName(entryOrChannel.name || entryOrChannel.rawName || '');
  if (/\badult\b|adult\s*swim/i.test(normName)) return true;
  const tvgId = String(entryOrChannel.tvgId || '');
  if (/\badult\b|adult[\s_.-]*swim/i.test(tvgId)) return true;
  if (typeof entryOrChannel.url === 'string' && /adultswim-vodlive\.cdn\.turner\.com/i.test(entryOrChannel.url)) {
    return true;
  }
  if (Array.isArray(entryOrChannel.sources) && entryOrChannel.sources.some((s) => /adultswim-vodlive\.cdn\.turner\.com/i.test(s?.url || ''))) {
    return true;
  }
  return false;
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

  const isGlobalException = /\b(cnn|dw|france 24|euronews|bloomberg|al jazeera|tve|startve|antena 3|rai|tv5\s*monde|dreamworks|baby\s*tv)\b/.test(normName);
  if (!isGlobalException && EXCLUDED_FOREIGN_HINTS.test(normName)) {
    return null;
  }
  if (/\b(como ex|jovens e maes|noticias brasil)\b/.test(normName)) {
    return null;
  }

  for (const rule of DIRECTV_RULES) {
    if (rule.re.test(normName)) {
      return rule;
    }
  }
  return null;
}

export function isDirectvChannel(entryOrChannel) {
  if (isExcludedAdultChannel(entryOrChannel)) return false;
  if (entryOrChannel?.isPrincipal) return true;
  return Boolean(matchDirectvRule(entryOrChannel));
}

export function isExpandedPrincipalChannel(entryOrChannel) {
  const principal = resolvePrincipal(entryOrChannel);
  if (principal?.isPrincipal) return true;
  const lineupSpec = matchLineup66Slot(entryOrChannel);
  return Boolean(lineupSpec?.isPrincipal);
}

const ALLOWED_247_COUNTRIES = new Set([
  'ar', 'uy', 'cl', 'co', 'pe', 'py', 'bo', 'ec', 've', 'mx', 'es', 'us', 'cr', 'int', 'lat'
]);

export function is247Channel(entryOrChannel) {
  if (isExcludedAdultChannel(entryOrChannel)) return false;
  const normName = normalizeChannelName(entryOrChannel?.name || entryOrChannel?.rawName || '');
  if (!normName) return false;
  const normTvgId = normalizeTvgId(entryOrChannel?.tvgId || '');
  if (normTvgId) {
    const dotIdx = normTvgId.lastIndexOf('.');
    if (dotIdx !== -1) {
      const country = normTvgId.slice(dotIdx + 1);
      if (!ALLOWED_247_COUNTRIES.has(country)) return false;
    }
  }
  if (
    /portug|brasil|colecao|acao|inspiracao|sucessos|francais|germany|deutsch|sweden|denmark|norway|calca quadrada|lenda|classico|filmes|cozinha|animais|desenhos|esportes|ficcao|nacionais|negocio|united states|united kingdom|canada|collection\b|en francais/.test(
      normName
    )
  ) {
    return false;
  }
  if (normTvgId.startsWith('pluto.') && normTvgId.endsWith('.ar') && !/euronews/i.test(normTvgId)) {
    return true;
  }
  return CURATED_247_RE.test(normName);
}

export function normalizeGroupTitle(rawGroup, { directvRule = null, name = '' } = {}) {
  const raw = String(rawGroup || '').split(';')[0].trim();
  const lower = raw.toLowerCase();
  const normName = normalizeChannelName(name);

  if (CATEGORY_ORDER.includes(raw) && !directvRule) {
    return raw;
  }

  if (normName) {
    if (/\b(telefe internacional|el trece internacional|telemax|bravo tv|caras tv)\b/.test(normName)) {
      return 'Aire y Locales';
    }
    if (/\b(el reino infantil|reino infantil|bob esponja|chavo|chapulin colorado|samurai jack|naruto|boruto|avatar|mr bean|rugrats|hey arnold|garfield|plim plim|pluto tv junior|pluto tv kids|baby shark|nick jr|dragon ball|caballeros del zodiaco|super campeones|pokemon|one punch man|ranma|sakura|samurai x|yu gi oh|animaniacs|pinky|looney tunes|tom y jerry|scooby|picapiedra|pantera rosa|coraje|johnny bravo|pitufos|doraemon|ed edd|pinguinos|patoaventuras|peppa|chicas super)\b/.test(normName)) {
      return 'Infantiles y Juveniles';
    }
    if (/\b(pluto tv humor|13 humor|distrito comedia|pluto tv series|los simpson|simpsons|padre de familia|malcolm|chespirito|alf|el principe del rap|la casa de los dibujos|dinosaurios|south park|rick and morty)\b/.test(normName)) {
      return 'Estilo de Vida y Variedades';
    }
    if (/\b(pluto tv historia|historias de ultratumba|nuevos detectives|true crime|pluto tv policial|pluto tv documentales|pluto tv naturaleza|pluto tv misterios|pluto tv ciencia|tectv)\b/.test(normName)) {
      return 'Documentales y Cultura';
    }
    if (/\b(pluto tv cine|pluto tv terror|pluto tv novelas|cine adrenalina|friends|big bang theory|two and a half men|smallville|expedientes secretos|game of thrones|cantinflas|movieflix|the walking dead|jojo)\b/.test(normName)) {
      return 'Cine y Series';
    }
    if (/\b(vevo|la 100|cumbia mix|chamame|allegro hd|beats radio|kpop mix|urban mix|mtv rocks)\b/.test(normName)) {
      return 'Música';
    }
  }

  if (directvRule && directvRule.category) {
    return directvRule.category;
  }

  if (/\b(news|noticias|business|weather|info|actualidad)\b/i.test(lower)) return 'Noticias y Actualidad';
  if (/\b(sport|sports|deportes|motor)\b/i.test(lower)) return 'Deportes';
  if (/\b(premium)\b/i.test(lower)) return 'Cine y Series Premium';
  if (/\b(movie|movies|cinema|series|classic|cine|peliculas|películas|novelas|comedy|action|drama|cl[aá]sicos)\b/i.test(lower)) {
    return 'Cine y Series';
  }
  if (/\b(kids|animation|animaci[oó]n|children|infantil|juvenil|anime)\b/i.test(lower)) return 'Infantiles y Juveniles';
  if (/\b(documentary|documentales|science|ciencia|history|historia|nature|naturaleza|wild|cultura|education|educacion|educación|crimen|misterio)\b/i.test(lower)) {
    return 'Documentales y Cultura';
  }
  if (/\b(lifestyle|cooking|cocina|food|travel|fashion|home|estilo de vida|variedades|entretenimiento|entertainment|showbiz|aire libre|comedia|reality)\b/i.test(lower)) {
    return 'Estilo de Vida y Variedades';
  }
  if (/\b(music|musica|música)\b/i.test(lower)) return 'Música';
  if (/\b(internacional|international)\b/i.test(lower)) return 'Internacionales';
  if (/\b(religi|christian|catholic|gospel)\b/i.test(lower)) return 'Religiosos';
  if (/\b(aire|locales|nacionales|regional)\b/i.test(lower)) return 'Aire y Locales';

  return 'Aire y Locales' === raw ? 'Aire y Locales' : 'Otros';
}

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
          return !g || g.toLowerCase() === 'undefined' ? 'Otros' : g;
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
      if (current && (!current.group || current.group === 'Otros' || current.group === 'General')) {
        current.group = line.slice('#EXTGRP:'.length).trim();
      }
      continue;
    }

    if (line.startsWith('#')) {
      continue;
    }

    if (/^https?:\/\//i.test(line)) {
      if (
        current &&
        !/youtube\.com|youtu\.be|twitch\.tv|\.mpd(\?|$)/i.test(line) &&
        !EXCLUDED_STREAM_URL_RE.test(line) &&
        !isExcludedAdultChannel(current)
      ) {
        entries.push({
          ...current,
          url: line,
          sourceName: sourceMeta.name || '',
          sourceUrl: sourceMeta.url || ''
        });
      }
      current = null;
    } else {
      current = null;
    }
  }

  return entries;
}

export function isCuratedLineupChannel(ch) {
  if (!ch || isExcludedAdultChannel(ch)) return false;
  const normName = normalizeChannelName(ch.name || '');
  const isGlobal = /\b(cnn|dw|france 24|euronews|bloomberg|al jazeera|tve|startve|antena 3|rai|tv5\s*monde|rt\s*(en\s*)?espanol)\b/.test(normName);
  if (!isGlobal && EXCLUDED_FOREIGN_HINTS.test(normName)) {
    return false;
  }
  const normId = normalizeTvgId(ch.tvgId || '');
  if (ch.lineupRank || matchLineup66Slot(ch)) return true;
  if (ch.isPrincipal || ch.isDirectv) return true;
  if (ch.is247 || is247Channel(ch)) {
    if (normId && /\.(us|uk|ca|de|fr|it|pt|br|se|dk|no|nl|pl)$/i.test(normId)) {
      return /\b(el chavo|bob esponja|naruto|rick and morty|samurai jack|vevo latino|13 humor|distrito comedia|cine en espanol|cine hispano)\b/.test(normName);
    }
    return true;
  }
  if (normId.endsWith('.ar')) {
    if (
      /^(pluto\.|xtrema|cine|caras|canal|telefe|eltrece|america|cronica|a24|c5n|tn|nettv|encuentro|pakapaka|deportv|magazine|volver|quiero|garage|metro|telemax|argentinisima|24\/7|el12|eldoce|aire|bravo|construir|tvunlp|vtv|chaco|catamarca|salta|jujuy|ciudad|rtntv|santafe)/i.test(
        normId
      ) ||
      (ch.group && ch.group !== 'Otros' && ch.group !== 'General')
    ) {
      return true;
    }
  }
  return false;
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

  const normName = normalizeChannelName(entry.name || entry.rawName);
  if (ALIAS_TO_PRINCIPAL.has(normName)) {
    return ALIAS_TO_PRINCIPAL.get(normName);
  }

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

export function mergeChannels(entries, blocklistIds = new Set()) {
  const channelsMap = new Map();
  const byTvgId = new Map();
  const byNormName = new Map();

  for (const entry of entries) {
    if (!entry?.url || /^yt(live)?:\/\//i.test(entry.url) || EXCLUDED_STREAM_URL_RE.test(entry.url) || isExcludedAdultChannel(entry)) {
      continue;
    }
    const normTvgId = normalizeTvgId(entry.tvgId);
    if (normTvgId && blocklistIds.has(normTvgId)) {
      continue;
    }

    const principal = resolvePrincipal(entry);
    const normName = normalizeChannelName(entry.name || entry.rawName);
    if (!normName && !normTvgId) continue;

    const isPlutoStream = /pluto\.tv|\/api\/pluto-stream\//i.test(entry.url) || normTvgId.startsWith('pluto.');
    const allowPlutoLineupMatch = /^pluto\.(el-reino-infantil|plim-plim|euronews-espanol)/i.test(normTvgId);
    const lineupSpec = isPlutoStream && !allowPlutoLineupMatch
      ? null
      : matchLineup66Slot({
          name: entry.name || entry.rawName,
          rawName: entry.rawName,
          tvgId: normTvgId,
          tvgCountry: entry.tvgCountry
        });
    const directvRule = principal
      ? { category: principal.group }
      : lineupSpec
        ? { category: lineupSpec.group }
        : matchDirectvRule({ ...entry, tvgId: normTvgId });
    const expandedPrincipal =
      (principal && principal.isPrincipal) ||
      Boolean(lineupSpec?.isPrincipal) ||
      isExpandedPrincipalChannel({ ...entry, tvgId: normTvgId });
    const flagged247 = is247Channel({ ...entry, tvgId: normTvgId });
    const normalizedGroup = principal
      ? principal.group
      : lineupSpec
        ? lineupSpec.group
        : normalizeGroupTitle(entry.group, {
            directvRule,
            name: entry.name || entry.rawName
          });

    let canonicalKey = null;

    if (principal) {
      canonicalKey = `principal:${principal.key}`;
    } else if (lineupSpec) {
      canonicalKey = `lineup:${lineupSpec.rank}`;
    } else if (normTvgId && byTvgId.has(normTvgId)) {
      canonicalKey = byTvgId.get(normTvgId);
    } else if (!normTvgId && normName && byNormName.has(normName)) {
      canonicalKey = byNormName.get(normName);
    } else if (!normTvgId && normName) {
      const baseNorm = normName.replace(/\s+(hd|fhd|sd|uhd|4k)$/i, '').trim();
      if (baseNorm && baseNorm !== normName && byNormName.has(baseNorm)) {
        canonicalKey = byNormName.get(baseNorm);
      }
    }
    if (!canonicalKey && normTvgId && normName && byNormName.has(normName)) {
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
        name: principal ? principal.name : lineupSpec ? lineupSpec.name : entry.name || entry.rawName || 'Sin nombre',
        logo: entry.tvgLogo || '',
        group: normalizedGroup,
        quality: entry.quality || '',
        flags: [...(entry.flags || [])],
        aliases: principal ? [...principal.aliases] : [],
        isPrincipal: Boolean(expandedPrincipal),
        isDirectv: Boolean(principal || lineupSpec || directvRule),
        is247: Boolean(flagged247),
        lineupRank: lineupSpec ? lineupSpec.rank : null,
        sources: []
      };
      channelsMap.set(canonicalKey, channel);
    } else {
      if (!channel.tvgId && normTvgId) channel.tvgId = normTvgId;
      if (!channel.logo && entry.tvgLogo) channel.logo = entry.tvgLogo;
      if (!channel.lineupRank && lineupSpec) channel.lineupRank = lineupSpec.rank;
      if (expandedPrincipal) channel.isPrincipal = true;
      if (principal || lineupSpec || directvRule) channel.isDirectv = true;
      if (principal) {
        channel.group = principal.group;
      } else if (lineupSpec && lineupSpec.group) {
        channel.group = lineupSpec.group;
      } else if ((!channel.group || channel.group === 'Otros' || channel.group === 'General') && normalizedGroup !== 'Otros') {
        channel.group = normalizedGroup;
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
        server: entry.server || '',
        quality: entry.quality || '',
        referrer: entry.referrer || '',
        userAgent: entry.userAgent || '',
        status: 'unknown',
        latency: null,
        lastChecked: null
      });
    }
  }

  // Assign Aire y Locales for remaining .ar channels that lacked explicit category
  for (const ch of channelsMap.values()) {
    if ((!ch.group || ch.group === 'Otros' || ch.group === 'General') && ch.tvgId.endsWith('.ar') && !ch.tvgId.startsWith('pluto.')) {
      ch.group = 'Aire y Locales';
    }
  }

  const catRank = new Map(CATEGORY_ORDER.map((c, idx) => [c, idx]));
  const result = Array.from(channelsMap.values());

  function tierScore(ch) {
    if (ch.lineupRank) return 0;
    if (ch.isPrincipal) return 1;
    if (ch.isDirectv) return 2;
    if (ch.is247) return 3;
    if (ch.tvgId.endsWith('.ar')) return 4;
    if (/\.(uy|cl|co|pe|py|bo|ec|ve|mx|es)$/.test(ch.tvgId)) return 5;
    return 6;
  }

  result.sort((a, b) => {
    const ta = tierScore(a);
    const tb = tierScore(b);
    if (ta !== tb) return ta - tb;
    if (ta === 0) {
      return (a.lineupRank ?? 999) - (b.lineupRank ?? 999);
    }
    const ca = catRank.get(a.group) ?? 99;
    const cb = catRank.get(b.group) ?? 99;
    if (ca !== cb) return ca - cb;
    return a.name.localeCompare(b.name, 'es');
  });

  return result;
}

/**
 * Builds a balanced TV Zapping dial across all 11 categories + 24/7 marathons.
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

  return [
    ...pickBucket((ch) => ch.group === 'Aire y Locales' && (ch.isPrincipal || ch.lineupRank || (ch.tvgId || '').endsWith('.ar')), 14),
    ...pickBucket((ch) => ch.group === 'Noticias y Actualidad', 14),
    ...pickBucket((ch) => ch.group === 'Deportes', 18),
    ...pickBucket((ch) => ch.group === 'Cine y Series', 18),
    ...pickBucket((ch) => ch.group === 'Cine y Series Premium', 13),
    ...pickBucket((ch) => Boolean(ch.is247), 16),
    ...pickBucket((ch) => ch.group === 'Infantiles y Juveniles', 13),
    ...pickBucket((ch) => ch.group === 'Documentales y Cultura', 13),
    ...pickBucket((ch) => ch.group === 'Estilo de Vida y Variedades', 13),
    ...pickBucket((ch) => ch.group === 'Música', 8),
    ...pickBucket((ch) => ch.group === 'Internacionales', 6),
    ...pickBucket((ch) => ch.group === 'Religiosos', 4)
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
