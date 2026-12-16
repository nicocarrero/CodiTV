/**
 * Curated Argentine & International Cable/FTA lineup organized across 11 canonical categories.
 * Every channel pairs multi-CDN live HTTPS / Nuvia streams (zero YouTube links, max 3 live servers)
 * with verified HTTP-200 logos.
 */

export const LINEUP_66_SPECS = [
  // 1. Aire y Locales
  { rank: 1, name: 'Telefe', group: 'Aire y Locales', isPrincipal: true, re: /^telefe(\s+buenos aires)?$/i },
  { rank: 2, name: 'El Trece', group: 'Aire y Locales', isPrincipal: true, re: /^el trece(\s*\(?13\)?\s*argentina)?$/i },
  { rank: 3, name: 'América TV', group: 'Aire y Locales', isPrincipal: true, re: /^am[eé]rica tv$/i },
  { rank: 4, name: 'El Nueve', group: 'Aire y Locales', isPrincipal: true, re: /^el nueve(\s*\(?9\)?\s*(\|\s*)?argentina)?$/i },
  { rank: 5, name: 'TV Pública', group: 'Aire y Locales', isPrincipal: true, re: /^tv p[uú]blica(\s*\|\s*arg(entina)?)?$/i },
  { rank: 6, name: 'Net TV', group: 'Aire y Locales', isPrincipal: true, re: /^net tv$/i },
  { rank: 7, name: 'Bravo TV', group: 'Aire y Locales', isPrincipal: true, re: /^bravo tv$/i },
  { rank: 8, name: 'Telefe Internacional', group: 'Aire y Locales', isPrincipal: true, re: /^telefe\s*\|?\s*internacional$/i },
  { rank: 9, name: 'Canal 12 de Córdoba', group: 'Aire y Locales', isPrincipal: false, re: /^(canal 12 de c[oó]rdoba|el doce)$/i },
  { rank: 10, name: 'Canal de la Ciudad', group: 'Aire y Locales', isPrincipal: false, re: /^canal de la ciudad$/i },

  // 2. Noticias y Actualidad
  { rank: 11, name: 'TN', group: 'Noticias y Actualidad', isPrincipal: true, re: /^tn(\s+todo noticias)?$/i },
  { rank: 12, name: 'LN+', group: 'Noticias y Actualidad', isPrincipal: true, re: /^(ln\+|la naci[oó]n(\s*(\+|m[aá]s))?)$/i },
  { rank: 13, name: 'C5N', group: 'Noticias y Actualidad', isPrincipal: true, re: /^c5n$/i },
  { rank: 14, name: 'A24', group: 'Noticias y Actualidad', isPrincipal: true, re: /^a24$/i },
  { rank: 15, name: 'Crónica TV', group: 'Noticias y Actualidad', isPrincipal: true, re: /^cr[oó]nica(\s+tv)?$/i },
  { rank: 16, name: 'Canal 26', group: 'Noticias y Actualidad', isPrincipal: true, re: /^canal 26(\s+argentina)?$/i },
  { rank: 17, name: 'IP', group: 'Noticias y Actualidad', isPrincipal: true, re: /^ip(\s+(noticias|digital))?$/i },
  { rank: 18, name: 'Canal E', group: 'Noticias y Actualidad', isPrincipal: true, re: /^canal e$/i },
  { rank: 19, name: 'CNN en Español', group: 'Noticias y Actualidad', isPrincipal: true, re: /^cnn(\s+en\s+espa[nñ]ol|\s+chile)?$/i },
  { rank: 20, name: 'CNN International', group: 'Noticias y Actualidad', isPrincipal: false, re: /^cnn international$/i },
  { rank: 21, name: 'BBC News', group: 'Noticias y Actualidad', isPrincipal: false, re: /^bbc\s*(news|world news)(\s+europe)?$/i },
  { rank: 22, name: 'France 24', group: 'Noticias y Actualidad', isPrincipal: false, re: /^france 24(\s*(en\s*espa[nñ]ol|spanish))?$/i },
  { rank: 23, name: 'DW Español', group: 'Noticias y Actualidad', isPrincipal: false, re: /^dw(\s*(espa[nñ]ol|en espa[nñ]ol))?$/i },
  { rank: 24, name: 'RT en Español', group: 'Noticias y Actualidad', isPrincipal: false, re: /^rt\s*(en\s*)?espa[nñ]ol$/i },
  { rank: 25, name: 'Telesur', group: 'Noticias y Actualidad', isPrincipal: false, re: /^telesur$/i },
  { rank: 26, name: 'Bloomberg', group: 'Noticias y Actualidad', isPrincipal: false, re: /^bloomberg(\s*(tv|originals))?$/i },
  { rank: 27, name: 'Euronews Español', group: 'Noticias y Actualidad', isPrincipal: false, re: /^euronews(\s+espa[nñ]ol)?$/i },
  { rank: 28, name: 'Al Jazeera', group: 'Noticias y Actualidad', isPrincipal: false, re: /^al jazeera(\s+english)?$/i },

  // 3. Deportes
  { rank: 29, name: 'ESPN', group: 'Deportes', isPrincipal: true, re: /^espn(\s+latin america(\s+argentina)?)?$/i },
  { rank: 30, name: 'ESPN Argentina', group: 'Deportes', isPrincipal: true, re: /^espn\s*(argentina|ar)$/i },
  { rank: 31, name: 'TyC Sports', group: 'Deportes', isPrincipal: true, re: /^tyc sports(\s+internacional(\s*\(usa\))?)?$/i },
  { rank: 32, name: 'ESPN 2', group: 'Deportes', isPrincipal: true, re: /^espn 2(\s*(\|\s*sur|latin america(\s+argentina)?))?$/i },
  { rank: 33, name: 'ESPN 3', group: 'Deportes', isPrincipal: true, re: /^espn 3(\s*(\|\s*sur|latin america(\s+argentina)?))?$/i },
  { rank: 34, name: 'ESPN 4', group: 'Deportes', isPrincipal: false, re: /^espn 4(\s*(\|\s*sur|latin america(\s+argentina)?))?$/i },
  { rank: 35, name: 'ESPN 5', group: 'Deportes', isPrincipal: false, re: /^espn 5(\s+latin america(\s+argentina)?)?$/i },
  { rank: 36, name: 'ESPN 6', group: 'Deportes', isPrincipal: false, re: /^espn 6(\s+latin america(\s+argentina)?)?$/i },
  { rank: 37, name: 'ESPN 7', group: 'Deportes', isPrincipal: false, re: /^espn 7(\s+latin america(\s+argentina)?)?$/i },
  { rank: 38, name: 'FOX Sports', group: 'Deportes', isPrincipal: true, re: /^fox sports(\s*(1|argentina|latin america))?$/i },
  { rank: 39, name: 'FOX Sports 2', group: 'Deportes', isPrincipal: true, re: /^fox sports 2(\s*(latin america|argentina))?$/i },
  { rank: 40, name: 'FOX Sports 3', group: 'Deportes', isPrincipal: false, re: /^fox sports 3(\s*(latin america|argentina))?$/i },
  { rank: 41, name: 'DSports', group: 'Deportes', isPrincipal: true, re: /^(dsports|directv sports)(\s*(uruguay premium|argentina))?$/i },
  { rank: 42, name: 'DSports 2', group: 'Deportes', isPrincipal: false, re: /^(dsports|directv sports)\s*2$/i },
  { rank: 43, name: 'DSports+', group: 'Deportes', isPrincipal: false, re: /^(dsports|directv sports)\s*\+$/i },
  { rank: 44, name: 'ESPN Premium', group: 'Deportes', isPrincipal: true, re: /^espn premium(\s+argentina)?$/i },
  { rank: 45, name: 'TNT Sports', group: 'Deportes', isPrincipal: true, re: /^tnt sports(\s*(\|\s*argentina|\(argentina\)|premium))?$/i },
  { rank: 46, name: 'DeporTV', group: 'Deportes', isPrincipal: true, re: /^deportv$/i },
  { rank: 47, name: 'El Garage TV', group: 'Deportes', isPrincipal: false, re: /^(el\s+)?garage tv$/i },
  { rank: 48, name: 'Golf Channel', group: 'Deportes', isPrincipal: false, re: /^golf channel(\s+latin america)?$/i },
  { rank: 49, name: 'NBA TV', group: 'Deportes', isPrincipal: false, re: /^nba tv$/i },
  { rank: 50, name: 'Formula 1 TV', group: 'Deportes', isPrincipal: false, re: /^formula 1 tv(\s*\(f1\))?$/i },
  { rank: 51, name: 'Gol TV', group: 'Deportes', isPrincipal: false, re: /^gol\s*tv(\s+latin america)?$/i },
  { rank: 52, name: 'Win Sports', group: 'Deportes', isPrincipal: false, re: /^win sports$/i },
  { rank: 53, name: 'Win Sports+', group: 'Deportes', isPrincipal: false, re: /^win sports(\+|\s*plus)$/i },
  { rank: 54, name: 'TUDN', group: 'Deportes', isPrincipal: false, re: /^tudn(\s*\|\s*usa)?$/i },
  { rank: 55, name: 'Vix Deportes', group: 'Deportes', isPrincipal: false, re: /^vix deportes$/i },

  // 4. Cine y Series
  { rank: 56, name: 'Warner Channel', group: 'Cine y Series', isPrincipal: true, re: /^warner(\s*(channel|tv))?(\s*(south|latin america))?$/i },
  { rank: 57, name: 'Sony Channel', group: 'Cine y Series', isPrincipal: true, re: /^sony(\s+channel)?(\s*(\(argentina\)|andes|latin america))?$/i },
  { rank: 58, name: 'Star Channel', group: 'Cine y Series', isPrincipal: true, re: /^star channel(\s+latin america(\s+south)?)?$/i },
  { rank: 59, name: 'Universal TV', group: 'Cine y Series', isPrincipal: true, re: /^universal(\s*(tv|channel))?(\s+latin america)?$/i },
  { rank: 60, name: 'TNT', group: 'Cine y Series', isPrincipal: true, re: /^tnt(\s+latin america(\s+argentina)?)?$/i },
  { rank: 61, name: 'TNT Series', group: 'Cine y Series', isPrincipal: false, re: /^tnt series(\s+latin america(\s+south)?)?$/i },
  { rank: 62, name: 'Space', group: 'Cine y Series', isPrincipal: true, re: /^space(\s+(latin america|argentina|south))?$/i },
  { rank: 63, name: 'Cinecanal', group: 'Cine y Series', isPrincipal: true, re: /^cinecanal(\s+(south|latin america))?$/i },
  { rank: 64, name: 'FX', group: 'Cine y Series', isPrincipal: true, re: /^fx(\s+latin america(\s+south)?)?$/i },
  { rank: 65, name: 'AXN', group: 'Cine y Series', isPrincipal: true, re: /^axn(\s+latin america(\s+south)?)?$/i },
  { rank: 66, name: 'Studio Universal', group: 'Cine y Series', isPrincipal: false, re: /^studio universal(\s+latin america(\s+south)?)?$/i },
  { rank: 67, name: 'Cinemax', group: 'Cine y Series', isPrincipal: true, re: /^cinemax(\s+latin america)?$/i },
  { rank: 68, name: 'Paramount Network', group: 'Cine y Series', isPrincipal: false, re: /^paramount(\s*(network|latin america))?$/i },
  { rank: 69, name: 'AMC', group: 'Cine y Series', isPrincipal: false, re: /^amc(\s+(latin america|series latin america|en espanol))?$/i },
  { rank: 70, name: 'TCM', group: 'Cine y Series', isPrincipal: false, re: /^tcm(\s+latin america(\s+south)?)?$/i },
  { rank: 71, name: 'Europa Europa', group: 'Cine y Series', isPrincipal: false, re: /^europa europa$/i },
  { rank: 72, name: 'Film & Arts', group: 'Cine y Series', isPrincipal: false, re: /^film\s*(&|and)\s*arts$/i },
  { rank: 73, name: 'CINE.AR', group: 'Cine y Series', isPrincipal: true, re: /^cine\.?ar$/i },
  { rank: 74, name: 'Golden', group: 'Cine y Series', isPrincipal: false, re: /^golden(\s+latin america)?$/i },
  { rank: 75, name: 'Golden Edge', group: 'Cine y Series', isPrincipal: false, re: /^golden edge$/i },
  { rank: 76, name: 'A&E', group: 'Cine y Series', isPrincipal: false, re: /^a\s*&\s*e(\s+latin america)?$/i },
  { rank: 77, name: 'Comedy Central', group: 'Cine y Series', isPrincipal: false, re: /^comedy central(\s+(latin america|en espanol))?$/i },
  { rank: 78, name: 'USA Network', group: 'Cine y Series', isPrincipal: false, re: /^usa\s*network(\s+latin america)?$/i },
  { rank: 79, name: 'Volver', group: 'Cine y Series', isPrincipal: true, re: /^volver$/i },
  { rank: 80, name: 'SYFY', group: 'Cine y Series', isPrincipal: false, re: /^syfy(\s+(latin america|espanol))?$/i },

  // 5. Cine y Series Premium
  { rank: 81, name: 'HBO', group: 'Cine y Series Premium', isPrincipal: true, re: /^hbo(\s+latin america)?$/i },
  { rank: 82, name: 'HBO 2', group: 'Cine y Series Premium', isPrincipal: false, re: /^hbo 2(\s+latin america)?$/i },
  { rank: 83, name: 'HBO Plus', group: 'Cine y Series Premium', isPrincipal: false, re: /^hbo\s*(\+|plus)(\s+(oeste|latin america))?$/i },
  { rank: 84, name: 'HBO Family', group: 'Cine y Series Premium', isPrincipal: false, re: /^hbo family(\s+latin america)?$/i },
  { rank: 85, name: 'HBO Signature', group: 'Cine y Series Premium', isPrincipal: false, re: /^hbo signature(\s+latin america)?$/i },
  { rank: 86, name: 'HBO Mundi', group: 'Cine y Series Premium', isPrincipal: false, re: /^hbo mundi(\s+latin america)?$/i },
  { rank: 87, name: 'HBO Pop', group: 'Cine y Series Premium', isPrincipal: false, re: /^hbo pop(\s+latin america)?$/i },
  { rank: 88, name: 'HBO Xtreme', group: 'Cine y Series Premium', isPrincipal: false, re: /^hbo xtreme(\s+latin america)?$/i },
  { rank: 89, name: 'Universal Premiere', group: 'Cine y Series Premium', isPrincipal: false, re: /^universal premiere$/i },
  { rank: 90, name: 'Universal Cinema', group: 'Cine y Series Premium', isPrincipal: false, re: /^universal cinema$/i },
  { rank: 91, name: 'Universal Crime', group: 'Cine y Series Premium', isPrincipal: false, re: /^universal crime$/i },
  { rank: 92, name: 'Universal Comedy', group: 'Cine y Series Premium', isPrincipal: false, re: /^universal comedy$/i },
  { rank: 93, name: 'Universal Reality', group: 'Cine y Series Premium', isPrincipal: false, re: /^universal reality$/i },

  // 6. Infantiles y Juveniles
  { rank: 94, name: 'Disney Channel', group: 'Infantiles y Juveniles', isPrincipal: true, re: /^disney channel(\s+latin america)?$/i },
  { rank: 95, name: 'Disney Junior', group: 'Infantiles y Juveniles', isPrincipal: true, re: /^disney j(r\.?|unior)(\s+latin america(\s+south)?)?$/i },
  { rank: 96, name: 'Cartoon Network', group: 'Infantiles y Juveniles', isPrincipal: true, re: /^cartoon network(\s+latin america)?$/i },
  { rank: 97, name: 'Cartoonito', group: 'Infantiles y Juveniles', isPrincipal: false, re: /^cartoonito(\s+latin america)?$/i },
  { rank: 98, name: 'Nickelodeon', group: 'Infantiles y Juveniles', isPrincipal: true, re: /^nickelodeon(\s+(latin america|en espanol))?$/i },
  { rank: 99, name: 'Nick Jr.', group: 'Infantiles y Juveniles', isPrincipal: false, re: /^nick\s*jr\.?(\s+latin america)?$/i },
  { rank: 100, name: 'Discovery Kids', group: 'Infantiles y Juveniles', isPrincipal: true, re: /^discovery kids(\s+latin america)?$/i },
  { rank: 101, name: 'Pakapaka', group: 'Infantiles y Juveniles', isPrincipal: true, re: /^paka\s*paka$/i },
  { rank: 102, name: 'El Reino Infantil', group: 'Infantiles y Juveniles', isPrincipal: true, re: /^(pluto tv\s*)?el reino infantil$/i },
  { rank: 103, name: 'Baby TV', group: 'Infantiles y Juveniles', isPrincipal: false, re: /^baby\s*tv$/i },
  { rank: 104, name: 'Tooncast', group: 'Infantiles y Juveniles', isPrincipal: false, re: /^tooncast$/i },
  { rank: 106, name: 'DreamWorks', group: 'Infantiles y Juveniles', isPrincipal: false, re: /^dreamworks(\s+channel)?$/i },

  // 7. Documentales y Cultura
  { rank: 107, name: 'Discovery Channel', group: 'Documentales y Cultura', isPrincipal: true, re: /^discovery channel(\s+latin america(\s+south)?)?$/i },
  { rank: 108, name: 'National Geographic', group: 'Documentales y Cultura', isPrincipal: true, re: /^national geographic(\s+latin america)?$/i },
  { rank: 109, name: 'History', group: 'Documentales y Cultura', isPrincipal: true, re: /^history(\s+latin america(\s+south)?)?$/i },
  { rank: 110, name: 'History 2', group: 'Documentales y Cultura', isPrincipal: false, re: /^history\s*2(\s+latin america)?$/i },
  { rank: 111, name: 'Animal Planet', group: 'Documentales y Cultura', isPrincipal: false, re: /^animal planet(\s+latin america)?$/i },
  { rank: 112, name: 'Discovery Turbo', group: 'Documentales y Cultura', isPrincipal: false, re: /^discovery turbo(\s+latin america)?$/i },
  { rank: 113, name: 'Investigation Discovery (ID)', group: 'Documentales y Cultura', isPrincipal: false, re: /^(discovery\s*id|investigation discovery(\s*(\(id\)|latin america(\s+south)?))?)$/i },
  { rank: 114, name: 'TLC', group: 'Documentales y Cultura', isPrincipal: false, re: /^(discovery\s*)?tlc(\s+(latin america|argentina))?$/i },
  { rank: 115, name: 'Encuentro', group: 'Documentales y Cultura', isPrincipal: true, re: /^encuentro$/i },
  { rank: 116, name: 'Discovery Science', group: 'Documentales y Cultura', isPrincipal: false, re: /^discovery science$/i },
  { rank: 117, name: 'Discovery Civilization', group: 'Documentales y Cultura', isPrincipal: false, re: /^discovery civilization$/i },
  { rank: 118, name: 'Discovery World', group: 'Documentales y Cultura', isPrincipal: false, re: /^discovery world$/i },
  { rank: 119, name: 'Discovery Theater', group: 'Documentales y Cultura', isPrincipal: false, re: /^discovery theater$/i },

  // 8. Estilo de Vida y Variedades
  { rank: 120, name: 'El Gourmet', group: 'Estilo de Vida y Variedades', isPrincipal: true, re: /^(el\s+)?gourmet(\s+south)?$/i },
  { rank: 121, name: 'Food Network', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^food network$/i },
  { rank: 122, name: 'Discovery Home & Health', group: 'Estilo de Vida y Variedades', isPrincipal: true, re: /^discovery\s*(home\s*(&|and)\s*health|h\s*&\s*h|hyh)(\s+latin america(\s+south)?)?$/i },
  { rank: 123, name: 'Más Chic', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^m[aá]s chic$/i },
  { rank: 124, name: 'HGTV', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^hgtv(\s+latin america)?$/i },
  { rank: 125, name: 'E!', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^e!(\s+(entertainment|latin america))?$/i },
  { rank: 126, name: 'Lifetime', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^lifetime(\s+latin america)?$/i },
  { rank: 127, name: 'Ciudad Magazine', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^(ciudad\s+)?magazine$/i },
  { rank: 128, name: 'Las Estrellas', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^las estrellas(\s+latin america)?$/i },
  { rank: 129, name: 'Tlnovelas', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^tlnovelas(\s+latin america)?$/i },
  { rank: 130, name: 'Canal Rural', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^(canal\s+)?rural$/i },
  { rank: 131, name: 'Chacra TV', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^chacra tv$/i },
  { rank: 132, name: 'Telemundo Internacional', group: 'Estilo de Vida y Variedades', isPrincipal: false, re: /^telemundo internacional$/i },

  // 9. Música
  { rank: 133, name: 'MTV', group: 'Música', isPrincipal: true, re: /^mtv(\s+(latin america|en espanol))?$/i },
  { rank: 134, name: 'MTV 00s', group: 'Música', isPrincipal: false, re: /^mtv\s*(00s|classic)$/i },
  { rank: 135, name: 'Quiero Música', group: 'Música', isPrincipal: true, re: /^quiero(\s+m[uú]sica(\s+en mi idioma)?)?$/i },
  { rank: 136, name: 'CM', group: 'Música', isPrincipal: true, re: /^cm(\s*\(?el canal de la m[uú]sica\)?)?$/i },
  { rank: 137, name: 'HTV', group: 'Música', isPrincipal: true, re: /^htv$/i },
  { rank: 138, name: 'Telehit', group: 'Música', isPrincipal: false, re: /^telehit(\s+musica)?$/i },
  { rank: 139, name: 'VH1', group: 'Música', isPrincipal: false, re: /^vh1(\s+latin america)?$/i },

  // 10. Internacionales
  { rank: 140, name: 'TVE', group: 'Internacionales', isPrincipal: false, re: /^tve(\s+internacional(\s+am[eé]rica)?)?$/i },
  { rank: 141, name: 'StarTVE', group: 'Internacionales', isPrincipal: false, re: /^startve$/i },
  { rank: 142, name: 'Antena 3', group: 'Internacionales', isPrincipal: false, re: /^antena 3(\s+internacional)?$/i },
  { rank: 143, name: 'RAI Italia', group: 'Internacionales', isPrincipal: false, re: /^rai(\s+(italia|1|uno|news\s*24))?(\s+(north|south)\s+americas)?$/i },
  { rank: 144, name: 'TV5Monde', group: 'Internacionales', isPrincipal: false, re: /^tv5\s*monde(\s+(latin america|europe|france belgium switzerland monaco))?$/i },

  // 11. Religiosos
  { rank: 145, name: 'EWTN', group: 'Religiosos', isPrincipal: false, re: /^ewtn(\s+espa[nñ]ol)?$/i },
  { rank: 146, name: 'Canal Orbe 21', group: 'Religiosos', isPrincipal: false, re: /^(canal\s+)?orbe\s*21$/i },
  { rank: 147, name: 'Enlace', group: 'Religiosos', isPrincipal: false, re: /^enlace(\s+tbn)?$/i }
];

const entry = (tvgId, name, group, url, { logo = '', country = 'AR', extra = {} } = {}) => ({
  tvgId,
  tvgLogo: logo,
  tvgCountry: country,
  group,
  server: extra.server || '',
  userAgent: extra.userAgent || '',
  referrer: extra.referrer || '',
  rawName: name,
  name,
  quality: extra.quality || '',
  flags: [],
  url,
  sourceName: extra.server ? `Servidor ${extra.server}` : 'CodiTV Grilla Argentina',
  sourceUrl: 'coditv://curated-ar'
});

const L = {
  telefe: 'https://nuvia.jns.lol/api/logos/d4c7278b-69bf-49bc-915f-a2566a07f9de?v=25N_XwUyz9',
  telefeInt: 'https://nuvia.jns.lol/api/logos/37f8e92b-3fa2-451d-9dcf-0884d13d2b9e?v=DWBbCA2WJV',
  elTrece: 'https://nuvia.jns.lol/api/logos/4811f267-d91a-4213-b626-cc5fd958a8d2?v=esPwLePxmt',
  america: 'https://nuvia.jns.lol/api/logos/48e2161d-37c6-459a-8a34-74f581601748?v=NSSsHZ6ZsB',
  elNueve: 'https://nuvia.jns.lol/api/logos/a8779664-6e81-4d14-ae39-ce5e38ba83d2?v=VVCtmpV5SV',
  tvPublica: 'https://nuvia.jns.lol/api/logos/5e52c4f5-ea1f-4002-ab09-f3c505b880d9?v=DtydKufTJi',
  netTv: 'https://nuvia.jns.lol/api/logos/b66a0105-f873-44ab-94f8-cc7b4438bb8a?v=Lx-uQfDMWL',
  bravoTv: 'https://nuvia.jns.lol/api/logos/b7d69ca1-c0df-44d4-a820-4b8d030c38f6?v=pwdOM_Yqqy',
  canal12Cba: 'https://nuvia.jns.lol/api/logos/f39c8ac5-be40-427b-bcc4-d9fb781855c0?v=mK9qxzWNzl',
  ciudad: 'https://nuvia.jns.lol/api/logos/9be0d090-d35a-46be-9e80-5e13affa1a09?v=C_86hudvZg',
  tn: 'https://nuvia.jns.lol/api/logos/fd79715b-3efe-4243-95bb-2b37c14a6111?v=yptb4Tw06K',
  lnPlus: 'https://nuvia.jns.lol/api/logos/63a913b4-8880-4312-861b-ded0b8fe662f?v=sHNbEOLTJ1',
  c5n: 'https://nuvia.jns.lol/api/logos/d97d3a32-d54e-4084-8118-0431361f814b?v=FV4gYR_BXF',
  a24: 'https://nuvia.jns.lol/api/logos/4508a9fa-a5e9-43ca-bb96-919b063613e8?v=65104TF9oZ',
  cronica: 'https://nuvia.jns.lol/api/logos/18c2c7f5-4067-49f6-a940-98af2414b81c?v=8xLpwMyHyn',
  canal26: 'https://nuvia.jns.lol/api/logos/d60aad2b-f6e2-451d-a759-5b5ad6e6a9a8?v=TM-8DPoPV3',
  ip: 'https://nuvia.jns.lol/api/logos/5d7fc451-811f-4f47-a3b6-cd995153457f?v=7vblJHKYtt',
  canalE: 'https://i.ibb.co/y4pkxH3/Qtc8-M2-PG-400x400.jpg',
  cnnEs: 'https://nuvia.jns.lol/api/logos/fbc8b775-1c4f-4a86-8abe-4e43bed95c73?v=XxiE0w4e2s',
  cnnInt: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/CNN-International-Logo.svg/960px-CNN-International-Logo.svg.png',
  bbc: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_BBC_NEWS/images/LOGO_HD/image.png',
  france24: 'https://i.imgur.com/61MSiq9.png',
  dw: 'https://nuvia.jns.lol/api/logos/393f3d67-f9ee-4b14-9c1f-15b269b14ca7?v=iNza6IsnwZ',
  rt: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Russia-today-logo.svg/960px-Russia-today-logo.svg.png',
  telesur: 'https://i.imgur.com/KUpgeOf.png',
  bloomberg: 'https://i.imgur.com/OuogLHx.png',
  euronews: 'https://nuvia.jns.lol/api/logos/22e2acbf-dce8-4d60-8894-80f210db5227?v=vhfTsmb18-',
  aljazeera: 'https://nuvia.jns.lol/api/logos/ad8f5781-e9a4-4e1a-a07f-2c8c26e52803?v=7M7xJEvEt7',
  espn: 'https://nuvia.jns.lol/api/logos/fe00ff09-bc5d-4229-b06f-ec4ef5f6c5d6?v=MacV_z2tBU',
  espnAr: 'https://nuvia.jns.lol/api/logos/4baaae05-4682-4767-8b30-28241864924b?v=mp1D93kz2l',
  espn2: 'https://nuvia.jns.lol/api/logos/b1c29469-9408-4f64-ba90-651e4aadb041?v=mDomx48go2',
  espn3: 'https://nuvia.jns.lol/api/logos/85830b57-1919-488c-8546-de4d846aa1f9?v=-0VWfVL9h0',
  espn4: 'https://nuvia.jns.lol/api/logos/802440b4-dcdc-4abd-94b7-53a1408378b5?v=-Uh61InlhT',
  espn5: 'https://nuvia.jns.lol/api/logos/94421fba-9d07-4eb0-a1a4-78ac248c371f?v=9cAPyqsAzQ',
  espn6: 'https://nuvia.jns.lol/api/logos/992f84c3-5875-4e17-9be3-12da80dcdf6d?v=Dwoo8oWnD6',
  espn7: 'https://nuvia.jns.lol/api/logos/ae24a540-be2c-49f4-ad54-39b307701f70?v=ocG7BHObua',
  espnPrem: 'https://nuvia.jns.lol/api/logos/615847fc-a1eb-465a-be88-d804799bfeb8?v=KLlN7wrxqW',
  tyc: 'https://nuvia.jns.lol/api/logos/2f14bce2-f860-4418-ab70-7a352067cc86?v=Dclwb3JYQQ',
  fox: 'https://nuvia.jns.lol/api/logos/f2567999-8b40-4841-a52d-04e96acc8066?v=YtKBJNw8QZ',
  fox2: 'https://nuvia.jns.lol/api/logos/34e799ed-c595-4e8c-9dad-299297be6c8b?v=a43g29kX1y',
  fox3: 'https://nuvia.jns.lol/api/logos/17b9a187-523b-4e6f-b724-9822e80013fd?v=v-Z6MPVSi_',
  dsports: 'https://nuvia.jns.lol/api/logos/de2dc5a9-16f2-4649-b608-2ea03e118abc?v=pE_xyUzje5',
  dsports2: 'https://nuvia.jns.lol/api/logos/83e2c5fe-7e91-4167-a6a3-c12947715540?v=0-r8CFUkbZ',
  dsportsPlus: 'https://nuvia.jns.lol/api/logos/345651f3-fbf1-41c3-bc32-b56656c4410b?v=s3RvyqDOSu',
  tntSports: 'https://nuvia.jns.lol/api/logos/1700c3a7-312b-43d7-a440-11b4cb67c406?v=FWNSEuJjP1',
  deportv: 'https://nuvia.jns.lol/api/logos/1ab0eda8-0ef3-409f-b829-23d6d0fc4ffb?v=sXsRmiTZzH',
  garage: 'https://nuvia.jns.lol/api/logos/005613fa-86ac-4a30-aa7b-359ddbf2e894?v=geCYBsaTds',
  golf: 'https://nuvia.jns.lol/api/logos/cd5ee24b-2db3-45a7-a33e-c583b5cb0d16?v=Emxi0kGWKI',
  nba: 'https://nuvia.jns.lol/api/logos/8215134b-79db-4762-b2d3-9b4005807425?v=bUwRvTyXUW',
  f1: 'https://nuvia.jns.lol/api/logos/724d744e-82d3-4c74-a3ff-8e9149b86964?v=O4-dREwfLg',
  goltv: 'https://nuvia.jns.lol/api/logos/8b9b04d5-e594-4370-a600-ef660593a39e?v=LnVrB-3OHv',
  win: 'https://nuvia.jns.lol/api/logos/ff907b14-3389-4aca-91d4-a7a8d1a6ad46?v=WomGb1nv6F',
  winPlus: 'https://nuvia.jns.lol/api/logos/e1a6097d-5f12-4d0b-ad18-9123d25f308c?v=3IxI69Es7h',
  tudn: 'https://nuvia.jns.lol/api/logos/ed00f594-30a0-4401-af8d-a2f6d2ed5b42?v=AtpLrtaWib',
  vix: 'https://nuvia.jns.lol/api/logos/a894d851-4f8f-43f9-8dab-d66ef56e322d?v=gZd0yFtQ_d',
  warner: 'https://nuvia.jns.lol/api/logos/cb5abdb2-8704-40a6-985f-4408139e2337?v=0fMZQ8gHPq',
  sony: 'https://nuvia.jns.lol/api/logos/e29101b5-86c5-431c-b4a3-996f8391434a?v=7Wrfxn1xV8',
  star: 'https://nuvia.jns.lol/api/logos/da6c6204-cf2f-41f8-b207-d9826ae7b61b?v=MITXC2Ny6s',
  universal: 'https://nuvia.jns.lol/api/logos/e601ca72-d468-4c3e-924b-a2657d69e7db?v=M-vqV20WQR',
  tnt: 'https://nuvia.jns.lol/api/logos/82faa6c5-05f3-4122-ac3c-ce2ed65cdad1?v=7e3dlYn-Qe',
  tntSeries: 'https://nuvia.jns.lol/api/logos/218e34cd-5d6e-4837-a6da-5f310cd9aac8?v=xCEudZ43wp',
  space: 'https://nuvia.jns.lol/api/logos/d4c23994-17e9-4913-aa50-e8a0579f6b03?v=BTk_U9gSJE',
  cinecanal: 'https://nuvia.jns.lol/api/logos/f8ff7f88-655d-42c3-8fd1-f54e01196c1f?v=VRA3x7V54r',
  fx: 'https://nuvia.jns.lol/api/logos/37349997-a380-4fb0-8011-7159360ffe2a?v=NHxSDhfzSR',
  axn: 'https://nuvia.jns.lol/api/logos/d7890923-1015-46ac-80c4-86fd6616df8c?v=6MqsZtg-fA',
  studio: 'https://nuvia.jns.lol/api/logos/2d784cab-5b91-4c0d-8034-393e692f8e4b?v=AQp1sSWT_c',
  cinemax: 'https://nuvia.jns.lol/api/logos/6bd8fcc7-4543-46de-8ba6-3d29194088e9?v=EOd6l1Duve',
  paramount: 'https://nuvia.jns.lol/api/logos/be4d4165-9c10-4e2d-9f06-63dc7b4be0e8?v=0tZCTmH4Yn',
  amc: 'https://nuvia.jns.lol/api/logos/fbc85c2e-87aa-458d-ac11-06abc9991f41?v=lUhdmDYKkZ',
  tcm: 'https://nuvia.jns.lol/api/logos/fa0efd95-2f4b-4fff-a6e4-c1e40dd28e4c?v=PutATAUr05',
  europa: 'https://nuvia.jns.lol/api/logos/455fcffb-e81d-4408-a52c-29588040ae14?v=AKabSsxBrq',
  filmArts: 'https://nuvia.jns.lol/api/logos/f9dddf57-fdcf-4629-871f-b3064cf8d24c?v=ohOGg--LXE',
  cinear: 'https://nuvia.jns.lol/api/logos/85b6b3fe-2384-4b54-ba14-a8b79854f95f',
  golden: 'https://nuvia.jns.lol/api/logos/c7f738a9-9c4e-4f86-9c26-abb50deff197?v=HCUvMFndvW',
  goldenEdge: 'https://nuvia.jns.lol/api/logos/25936aff-a26d-44a6-8a26-41368c418270?v=IfWrl86bWw',
  aye: 'https://nuvia.jns.lol/api/logos/e15c3cdd-1586-4a62-bef6-8cb6bc459df7?v=Hf6bEt8BUA',
  comedy: 'https://nuvia.jns.lol/api/logos/fe4cd186-6437-4add-9b76-e24c67bef27e?v=f_af7ryAMW',
  usa: 'https://nuvia.jns.lol/api/logos/5c23f58e-8881-429e-92c2-ed77268fd2c2?v=-igpoCTuin',
  volver: 'https://nuvia.jns.lol/api/logos/876861bc-4608-4007-ad8c-47441fba541a?v=JOZIRikJBv',
  syfy: 'https://nuvia.jns.lol/api/logos/aee966c6-f1cb-45a0-b361-c34f1d526334?v=AUJAPzGkW0',
  hbo: 'https://nuvia.jns.lol/api/logos/1d563097-fb81-4bad-b99a-eae8c596f462?v=ErHsBBHqGh',
  hbo2: 'https://nuvia.jns.lol/api/logos/7cced02c-e088-41a5-8d6b-969b9d37e667?v=J9oBXB8iwp',
  hboPlus: 'https://nuvia.jns.lol/api/logos/5106b567-45cd-42db-a17f-67ba97cae3c6?v=FCIuv92mDi',
  hboFamily: 'https://nuvia.jns.lol/api/logos/b7db376c-37c3-40e7-83e7-736974bfebed?v=znO8s93NYy',
  hboSig: 'https://nuvia.jns.lol/api/logos/2158ca9b-f223-4c2b-ad66-2552b698d040?v=t0qlqUDcfb',
  hboMundi: 'https://nuvia.jns.lol/api/logos/6a52b089-5d80-4af9-b8c4-d8c7bd85f836?v=g1gfhvNxn9',
  hboPop: 'https://nuvia.jns.lol/api/logos/b57abf1f-c8ae-4df0-93b8-0ff28d923fe4?v=dYumIwW_xp',
  hboXtreme: 'https://nuvia.jns.lol/api/logos/f8317f2b-602b-40a2-95cd-9d9808c24b2e?v=91ebuaSbml',
  univPrem: 'https://nuvia.jns.lol/api/logos/e6eb5e24-419e-4fb2-bf98-bf4608e801da?v=8MwlK79Rh-',
  univCinema: 'https://nuvia.jns.lol/api/logos/3e89a395-fc04-489c-bf37-3d7434d2da28?v=t7DozDDSC6',
  univCrime: 'https://nuvia.jns.lol/api/logos/143983d1-87a6-4fa5-971a-f6420726b4eb?v=2Gwcy4FPFK',
  univComedy: 'https://nuvia.jns.lol/api/logos/161ca7b2-8c89-4679-be3f-559f087ea212?v=DLGH4lS5ox',
  univReality: 'https://nuvia.jns.lol/api/logos/6ec96564-244c-4448-8d06-8b6b9a17ec3c?v=7UWYlnvES4',
  disney: 'https://nuvia.jns.lol/api/logos/f7b958cb-7afb-4b13-8219-7ce037cac255?v=lEVf-HcdTh',
  disneyJr: 'https://nuvia.jns.lol/api/logos/176c5653-c1f8-40e1-949e-20a45b2e3525?v=1KW1Y-gSeJ',
  cn: 'https://nuvia.jns.lol/api/logos/bb1732bb-e2d0-4da1-b305-748423b6bb4b?v=4r90nIok4e',
  cartoonito: 'https://nuvia.jns.lol/api/logos/bb66fd44-5a52-49f7-8ec2-120e14427c1a?v=XjI_2gAe0M',
  nick: 'https://nuvia.jns.lol/api/logos/f2d008b2-f403-4c98-9034-eddb4927f60c?v=c-vSZLN3qF',
  nickJr: 'https://nuvia.jns.lol/api/logos/c85e699e-2e8c-4d92-b763-b4447a6dc73d?v=13uvStiWD4',
  dkids: 'https://nuvia.jns.lol/api/logos/bb8ed960-c520-442d-81e5-26a13ae571bd?v=W1vEq9qXYL',
  pakapaka: 'https://nuvia.jns.lol/api/logos/453f35f9-eb80-494d-afc9-4231b23cf368?v=qmbTjF24tF',
  reino: 'https://nuvia.jns.lol/api/logos/4e8b54ff-7b73-4cb9-a8ad-55782f90d1e2?v=-_LM0dDZrZ',
  babytv: 'https://nuvia.jns.lol/api/logos/a61a2075-2ebe-4327-9976-ce5d8b353f3b?v=3BUwz4VJ7w',
  tooncast: 'https://nuvia.jns.lol/api/logos/e49108b7-7960-4a26-bf1e-04a824c21c69?v=epp5yURxCT',
  dreamworks: 'https://nuvia.jns.lol/api/logos/f9722d78-2134-4c6e-960c-c36a2b7ba353?v=v2BtmRomEn',
  discovery: 'https://nuvia.jns.lol/api/logos/c01abb0c-b3b1-4fc4-9265-72a3c35bb1d4?v=i03GVhpUmU',
  natgeo: 'https://nuvia.jns.lol/api/logos/fa2f409b-1460-49b4-9cba-5c600103feb7?v=hDvRoiWbfa',
  history: 'https://nuvia.jns.lol/api/logos/202d7c25-4af6-44ce-be88-cac88e82a366?v=5-sPKdnEhW',
  history2: 'https://nuvia.jns.lol/api/logos/489c7921-66e3-456f-92bc-5deef13ea1f1?v=BiOBhcV2Ca',
  animal: 'https://nuvia.jns.lol/api/logos/1d975aaa-0720-4525-a7c0-073c8ffc95b2?v=OmLY42hks4',
  turbo: 'https://nuvia.jns.lol/api/logos/4d9ba43c-f3b6-4366-a67c-61d43fb830a0?v=DQJZadwH49',
  id: 'https://nuvia.jns.lol/api/logos/c926ac3f-7fe5-4d0a-bbef-f167a0548746?v=nwFsHoBqP7',
  tlc: 'https://nuvia.jns.lol/api/logos/300794b7-bebc-417b-be8f-cd27d30f414d?v=tDn0oMeSxm',
  encuentro: 'https://nuvia.jns.lol/api/logos/a793c91b-75f9-4db6-9648-faecd73aea4e?v=SeNMe51bdt',
  dscience: 'https://nuvia.jns.lol/api/logos/6b1594f1-e3ce-4437-b129-9613d2cb334d?v=R9VCVjKyaH',
  dciv: 'https://nuvia.jns.lol/api/logos/2b072d40-97a1-44c4-ae6a-2d48a5d7601e?v=VweJoCvN4X',
  dworld: 'https://nuvia.jns.lol/api/logos/d4c9466d-dfe9-470d-b249-14afd2738880?v=2tjS5q4XVE',
  dtheater: 'https://nuvia.jns.lol/api/logos/b56a4016-c819-40ad-94e4-4cee3f5f1c7c?v=y-tZ6H6NaF',
  gourmet: 'https://nuvia.jns.lol/api/logos/0d9dd642-7936-4333-b825-e5bb8a160804?v=fyR5WuE3ap',
  food: 'https://nuvia.jns.lol/api/logos/eaaf9f89-69a7-4384-bebf-67bd4c9047ff?v=Wj5Tbwah4a',
  hyh: 'https://nuvia.jns.lol/api/logos/fb822eaa-f6d5-4fa3-9911-86f2fced1280?v=D6_E8a4Uku',
  masChic: 'https://nuvia.jns.lol/api/logos/0105c41d-083d-4e68-a754-3c30e6022e72?v=vUVJywQepg',
  hgtv: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/HGTV_US_Logo_2015.svg/960px-HGTV_US_Logo_2015.svg.png',
  eEnt: 'https://nuvia.jns.lol/api/logos/0d2648bb-6819-4df9-af6c-bdc3ad6d17df?v=p0YCExxkdi',
  lifetime: 'https://nuvia.jns.lol/api/logos/3e7e3402-f8e6-4ace-8824-a15146d191b1?v=5oV8tjZAsB',
  ciudadMag: 'https://nuvia.jns.lol/api/logos/ecc8418d-78e7-4bfe-bcc3-27f7e4777b67?v=Tz4aWN_vSI',
  estrellas: 'https://nuvia.jns.lol/api/logos/8311d1bb-15c5-45b5-87ce-324ae3915616?v=G2rIXtMTtS',
  tlnovelas: 'https://nuvia.jns.lol/api/logos/ded524ed-4944-468c-9285-e3182a1ee14a?v=qNAiBZd7J-',
  rural: 'https://nuvia.jns.lol/api/logos/616358b5-f9a2-4aa6-8e1f-bb8b4e746147?v=uZdEEkr1o-',
  chacra: 'https://i.imgur.com/gy7AEfO.png',
  telemundo: 'https://nuvia.jns.lol/api/logos/0e5e4f9e-4611-4c7d-b7b3-1fcd696aa33f?v=bNzGYyqkMr',
  mtv: 'https://nuvia.jns.lol/api/logos/ad14b6b1-ce59-4420-976d-24d159f12e89?v=ESJiIV5x7Y',
  mtv00s: 'https://nuvia.jns.lol/api/logos/15bdf49f-c840-4db9-8cab-a85902314e91?v=jafrL_CW6D',
  quiero: 'https://nuvia.jns.lol/api/logos/ce3a351f-f6d7-4d57-9d13-5387b6509bed?v=K7x348FVij',
  cm: 'https://i.imgur.com/gwpETyS.png',
  htv: 'https://nuvia.jns.lol/api/logos/13135e5e-c28d-434c-8a9e-1a6869abd0ef?v=CS7hGNdQsE',
  telehit: 'https://nuvia.jns.lol/api/logos/18127632-24df-48cd-bc2a-059b712822a6?v=HKY5Ux35LW',
  vh1: 'https://nuvia.jns.lol/api/logos/b84e2fb1-3ba0-48ff-8790-47fb2c91c5cc?v=3EevakwBoU',
  tve: 'https://nuvia.jns.lol/api/logos/6587f94d-e520-4084-b22a-dfff61aa8868?v=wKLxF3TKQC',
  starTve: 'https://nuvia.jns.lol/api/logos/b3a7b4e0-2adb-4ef9-90f8-b4c5b361437f?v=_0WFPTco1P',
  antena3: 'https://nuvia.jns.lol/api/logos/1172c7ef-b53d-478b-81d1-e92828470d92?v=uMIs0JRyuv',
  rai: 'https://i.imgur.com/1nN4rEP.png',
  tv5: 'https://i.imgur.com/x8rjGhp.png',
  ewtn: 'https://nuvia.jns.lol/api/logos/9bcf4993-d14d-4af4-9aad-369a31e4990c?v=JlNHkNxFhx',
  orbe21: 'https://i.imgur.com/USD6Wn8.png',
  enlace: 'https://nuvia.jns.lol/api/logos/2b7df75c-78ad-4c21-81df-a31313df337f?v=Sa92EWa3da',
  losSimpson247: 'https://nuvia.jns.lol/api/logos/3f5c8f47-2930-4ad4-a884-9f83a4f03983?v=pnYkgwnK8e',
  padreFamilia247: 'https://nuvia.jns.lol/api/logos/280f490f-cb55-4aa0-ab27-dd5e6b964524?v=jw9csewbnE',
  southPark247: 'https://nuvia.jns.lol/api/logos/76f6de85-5cd6-4cb2-bccd-87dba3587611?v=HE-Xtgv1aJ',
  malcolm247: 'https://nuvia.jns.lol/api/logos/23968b92-b28e-450c-a5b4-76478a2a1d8c?v=Pi7hC0RGpN',
  chavo247: 'https://nuvia.jns.lol/api/logos/81a7143f-b845-4475-8190-885df81f4ca2?v=8lklWnDUWI',
  chapulin247: 'https://nuvia.jns.lol/api/logos/b1165eb4-1f6a-4bc0-af6e-072c84a3f98e?v=ESULm3-yuD',
  chespirito247: 'https://nuvia.jns.lol/api/logos/2b9e9c60-b5b6-4206-aec9-3844764e7df8?v=WN_M7ykF1b',
  cantinflas247: 'https://nuvia.jns.lol/api/logos/4e57a898-bdfa-489d-954b-e8d2f681bd19?v=7jt1Jl0HGx',
  alf247: 'https://nuvia.jns.lol/api/logos/a35d4370-089a-4a55-a1b0-80c12e0772fa?v=aYmGV-o-fM',
  friends247: 'https://nuvia.jns.lol/api/logos/2d67af18-2c61-47eb-bb55-83430df0d63d?v=fWu7OVXTTW',
  bigBang247: 'https://nuvia.jns.lol/api/logos/3a56fae3-948e-4705-bc60-c4616121a4e7?v=afNjycbbjx',
  twoHalfMen247: 'https://nuvia.jns.lol/api/logos/22fc0cc5-d887-457c-bea0-f9118da137a2?v=G6Udz0as3V',
  principeRap247: 'https://nuvia.jns.lol/api/logos/3e7db3b9-74d2-4269-be10-79ed5f109517?v=o4zfAsBYMQ',
  mrBean247: 'https://nuvia.jns.lol/api/logos/ef714836-b40a-4a38-ac06-c63a8bc2e877?v=aflIb1EVXW',
  smallville247: 'https://nuvia.jns.lol/api/logos/762fb058-4d48-4e6d-a14b-885b6b209a1f?v=5Npa5J8ReV',
  xFiles247: 'https://nuvia.jns.lol/api/logos/ede4aff5-448b-4977-a585-78c02c7a73d7?v=fWu7OVXTTW',
  got247: 'https://nuvia.jns.lol/api/logos/398f5dba-3d08-4525-9ef3-846a0bc239ad?v=-8P7rmYS9I',
  dragonBall247: 'https://nuvia.jns.lol/api/logos/3673264d-9c20-45e6-8fe3-a711032b99fe?v=1Xxz62RJdk',
  dragonBallZ247: 'https://nuvia.jns.lol/api/logos/e41c91d9-b3b3-459f-abc4-34aab7035f6b?v=ufh25GtiAX',
  dragonBallGT247: 'https://nuvia.jns.lol/api/logos/659c117a-22ac-49d9-84ae-9c318d5af548?v=b4LS_7BAqc',
  dragonBallSuper247: 'https://nuvia.jns.lol/api/logos/2f27511f-f9eb-4fdb-aced-78fc20fbd2ad?v=J5DIGQcqgj',
  caballeros247: 'https://nuvia.jns.lol/api/logos/7ce1ac9d-c5c8-4b3d-854a-071a7ac5df58?v=5ilIBjCgu_',
  superCampeones247: 'https://nuvia.jns.lol/api/logos/dd148a14-e293-4c70-8b27-017cfa5071c3?v=ftCcoXdgRM',
  pokemon247: 'https://nuvia.jns.lol/api/logos/4e0ce24a-92e9-49f4-8868-db36557a45dc?v=BKDkz-E1Cr',
  naruto247: 'https://nuvia.jns.lol/api/logos/d9ca0676-7382-4f5d-ab78-4aab60e7147a?v=j8S6s6RMBq',
  onePunch247: 'https://nuvia.jns.lol/api/logos/83fd57b1-ca8d-4240-bdbd-34e9de34eae5?v=mhX0LGnkde',
  ranma247: 'https://nuvia.jns.lol/api/logos/ae025411-3716-4385-8189-82121c5b2c84?v=PiYKZlhx0r',
  sakura247: 'https://nuvia.jns.lol/api/logos/070bede6-b54a-4a3d-9b68-b0dd0b44089d?v=Bos0NnPD_a',
  samuraiX247: 'https://nuvia.jns.lol/api/logos/aebd6d17-2852-4125-bd73-ddc82535f9ed?v=6PSKeVcxWH',
  yugioh247: 'https://nuvia.jns.lol/api/logos/036ac14d-45a4-4755-b6ec-4576883b1e14?v=ZYQZVQuXg5',
  animaniacs247: 'https://nuvia.jns.lol/api/logos/a613296d-f21f-4ab7-9986-7a967ceff946?v=lZM22EfJ9I',
  pinkyCerebro247: 'https://nuvia.jns.lol/api/logos/e4674f58-50ef-4121-a2ed-ce7e7c522cf3?v=Y6nPm8vVWT',
  looneyTunes247: 'https://nuvia.jns.lol/api/logos/f598720c-e779-458f-8011-953d3d360138?v=r2Hh6mQqHJ',
  tomJerry247: 'https://nuvia.jns.lol/api/logos/df3822e0-0ee1-40a6-916f-8e5b7a5b0a41?v=FsyKAQQdsl',
  scoobyDoo247: 'https://nuvia.jns.lol/api/logos/1bc8975e-256f-4afd-860d-bf0060be10cf?v=kvUEDPX-2Q',
  picapiedra247: 'https://nuvia.jns.lol/api/logos/4e359e99-039d-4ed8-938a-90f1dadeb5d3?v=KZyeAFsIrw',
  panteraRosa247: 'https://nuvia.jns.lol/api/logos/3659cdc4-0fea-41b1-a285-ed37dbdcec59?v=LaJ0TClK90',
  coraje247: 'https://nuvia.jns.lol/api/logos/60b6027c-66a9-45ca-a0d9-1c7b3266addc?v=n4zfXk9UI7',
  casaDibujos247: 'https://nuvia.jns.lol/api/logos/08c3879c-e89b-423f-974f-fac33e8082e7?v=fWu7OVXTTW',
  bobEsponja247: 'https://nuvia.jns.lol/api/logos/516a51d8-4fe7-4070-b7b9-49603af21e23?v=dKExIGR90W',
  heyArnold247: 'https://nuvia.jns.lol/api/logos/bd5abb06-583b-48e2-86de-de65a7e74b7a?v=TS30_VZK73',
  johnnyBravo247: 'https://nuvia.jns.lol/api/logos/1a77521a-e915-4446-ba81-ca68db86fd86?v=Gpw7ev6LZK',
  rugrats247: 'https://nuvia.jns.lol/api/logos/f88dfa69-738f-4499-b837-eed85a1fe4dc?v=fWu7OVXTTW',
  pitufos247: 'https://nuvia.jns.lol/api/logos/438dfab4-40ca-4354-9d7f-ae3c44acb1d3?v=TcryYBc2VY',
  doraemon247: 'https://nuvia.jns.lol/api/logos/bc728e81-a1ba-42a9-b6b1-0f7e0690fcb9?v=45VllcG1-A',
  edEddEddy247: 'https://nuvia.jns.lol/api/logos/46ad1524-468a-4f7e-88ee-7ac2296dbc28?v=fWu7OVXTTW',
  pinguinos247: 'https://nuvia.jns.lol/api/logos/cb987c18-7f6a-4d0b-98e6-fc71debfebde?v=IYs7hvcDWS',
  patoaventuras247: 'https://nuvia.jns.lol/api/logos/a7b9ce14-aaf4-4864-9a43-b80e138e568c?v=E1KUQM1qDk',
  peppaPig247: 'https://nuvia.jns.lol/api/logos/0e0852b8-8710-48cc-bb39-b759d8e1e33a?v=vGprcKfaXy',
  chicasSuper247: 'https://nuvia.jns.lol/api/logos/e3ae1734-a88d-47bd-aca1-d26fffe8ea21?v=fWu7OVXTTW',
  dinosaurios247: 'https://nuvia.jns.lol/api/logos/89eb3a43-b176-4ba7-a26c-60f2395d09dd?v=IYrZFxHt0-'
};

export const SUPPLEMENTAL_AR_ENTRIES = [
  // ================= 1. AIRE Y LOCALES =================
  entry('Telefe.ar', 'Telefe', 'Aire y Locales', '/api/nuvia-stream/ca2d8ad2-edff-45ca-bddc-dde02c45fef7.m3u8', {
    logo: L.telefe, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('Telefe.ar', 'Telefe', 'Aire y Locales', '/api/nuvia-stream/d4c7278b-69bf-49bc-915f-a2566a07f9de.m3u8', {
    logo: L.telefe, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('Telefe.ar', 'Telefe', 'Aire y Locales', 'https://cdnbarinas.tvzamora.com/telefe/index.m3u8', {
    logo: L.telefe, extra: { server: 'Directo CDN', quality: '720p' }
  }),

  entry('TelefeInternacional.ar', 'Telefe Internacional', 'Aire y Locales', '/api/nuvia-stream/37f8e92b-3fa2-451d-9dcf-0884d13d2b9e.m3u8', {
    logo: L.telefeInt, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('ElTrece.ar', 'El Trece', 'Aire y Locales', '/api/nuvia-stream/4811f267-d91a-4213-b626-cc5fd958a8d2.m3u8', {
    logo: L.elTrece, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ElTrece.ar', 'El Trece', 'Aire y Locales', 'https://live-01-02-eltrece.vodgc.net/eltrecetv/index.m3u8', {
    logo: L.elTrece, extra: { server: 'Directo VODGC', quality: '1080p' }
  }),
  entry('ElTrece.ar', 'El Trece', 'Aire y Locales', '/api/nuvia-stream/5755c1d4-573c-4869-9d9a-87ffd84a956d.m3u8', {
    logo: L.elTrece, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('AmericaTV.ar', 'América TV', 'Aire y Locales', '/api/nuvia-stream/48e2161d-37c6-459a-8a34-74f581601748.m3u8', {
    logo: L.america, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('AmericaTV.ar', 'América TV', 'Aire y Locales', 'https://america-live.argosworkspace.com/america/index.m3u8', {
    logo: L.america, extra: { server: 'Directo Argos', quality: '1080p' }
  }),

  entry('ElNueve.ar', 'El Nueve', 'Aire y Locales', '/api/nuvia-stream/a8779664-6e81-4d14-ae39-ce5e38ba83d2.m3u8', {
    logo: L.elNueve, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('ElNueve.ar', 'El Nueve', 'Aire y Locales', 'https://617c5175c970b.streamlock.net:4444/9linklivert/smil:9linkmultibr.smil/playlist.m3u8', {
    logo: L.elNueve, extra: { server: 'Directo Streamlock' }
  }),

  entry('TVPublica.ar', 'TV Pública', 'Aire y Locales', '/api/nuvia-stream/5e52c4f5-ea1f-4002-ab09-f3c505b880d9.m3u8', {
    logo: L.tvPublica, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TVPublica.ar', 'TV Pública', 'Aire y Locales', 'https://nd106.republicaservers.com/hls/c8094/index.m3u8', {
    logo: L.tvPublica, extra: { server: 'Directo Republica' }
  }),

  entry('NETTV.ar', 'Net TV', 'Aire y Locales', '/api/nuvia-stream/b66a0105-f873-44ab-94f8-cc7b4438bb8a.m3u8', {
    logo: L.netTv, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('NETTV.ar', 'Net TV', 'Aire y Locales', 'https://unlimited6-cl.dps.live/nettv/nettv.smil/playlist.m3u8', {
    logo: L.netTv, extra: { server: 'Directo DPS' }
  }),

  entry('BravoTV.ar', 'Bravo TV', 'Aire y Locales', '/api/nuvia-stream/b7d69ca1-c0df-44d4-a820-4b8d030c38f6.m3u8', {
    logo: L.bravoTv, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('ElDoce.ar', 'Canal 12 de Córdoba', 'Aire y Locales', '/api/nuvia-stream/f39c8ac5-be40-427b-bcc4-d9fb781855c0.m3u8', {
    logo: L.canal12Cba, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('CanaldelaCiudad.ar', 'Canal de la Ciudad', 'Aire y Locales', '/api/nuvia-stream/9be0d090-d35a-46be-9e80-5e13affa1a09.m3u8', {
    logo: L.ciudad, extra: { server: 'Orión HD', quality: '720p' }
  }),

  // ================= 2. NOTICIAS Y ACTUALIDAD =================
  entry('TodoNoticias.ar', 'TN', 'Noticias y Actualidad', '/api/nuvia-stream/07ab39d8-92b1-4086-987d-511f5f9dffc7.m3u8', {
    logo: L.tn, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TodoNoticias.ar', 'TN', 'Noticias y Actualidad', 'https://live-01-01-tn.vodgc.net/TN_DAI_Beta/index.m3u8', {
    logo: L.tn, extra: { server: 'Directo VODGC', quality: '1080p' }
  }),
  entry('TodoNoticias.ar', 'TN', 'Noticias y Actualidad', '/api/nuvia-stream/fd79715b-3efe-4243-95bb-2b37c14a6111.m3u8', {
    logo: L.tn, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('LaNacionPlus.ar', 'LN+', 'Noticias y Actualidad', '/api/nuvia-stream/63a913b4-8880-4312-861b-ded0b8fe662f.m3u8', {
    logo: L.lnPlus, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('C5N.ar', 'C5N', 'Noticias y Actualidad', '/api/nuvia-stream/d97d3a32-d54e-4084-8118-0431361f814b.m3u8', {
    logo: L.c5n, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('A24.ar', 'A24', 'Noticias y Actualidad', '/api/nuvia-stream/9fb5498f-e4a4-4db7-8613-7693c5a25192.m3u8', {
    logo: L.a24, extra: { server: 'Algol HLS', quality: '720p' }
  }),
  entry('A24.ar', 'A24', 'Noticias y Actualidad', '/api/nuvia-stream/4508a9fa-a5e9-43ca-bb96-919b063613e8.m3u8', {
    logo: L.a24, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('CronicaTV.ar', 'Crónica TV', 'Noticias y Actualidad', '/api/nuvia-stream/18c2c7f5-4067-49f6-a940-98af2414b81c.m3u8', {
    logo: L.cronica, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('Canal26.ar', 'Canal 26', 'Noticias y Actualidad', 'https://stream-gtlc.telecentro.net.ar/hls/canal26hls/main.m3u8', {
    logo: L.canal26, extra: { server: 'Directo Telecentro', quality: '1080p' }
  }),

  entry('IP.ar', 'IP', 'Noticias y Actualidad', '/api/nuvia-stream/5d7fc451-811f-4f47-a3b6-cd995153457f.m3u8', {
    logo: L.ip, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('CanalE.ar', 'Canal E', 'Noticias y Actualidad', 'https://unlimited1-us.dps.live/perfiltv/perfiltv.smil/playlist.m3u8', {
    logo: L.canalE, extra: { server: 'Directo DPS', quality: '720p' }
  }),

  entry('CNNenEspanol.us', 'CNN en Español', 'Noticias y Actualidad', '/api/nuvia-stream/fbc8b775-1c4f-4a86-8abe-4e43bed95c73.m3u8', {
    logo: L.cnnEs, country: 'US', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('CNNenEspanol.us', 'CNN en Español', 'Noticias y Actualidad', 'https://amg00803-cnnfast-amg00803c3-lg-es-5477.playouts.now.amagi.tv/playlist.m3u8', {
    logo: L.cnnEs, country: 'US', extra: { server: 'Directo Amagi', quality: '720p' }
  }),

  entry('CNNInternational.us', 'CNN International', 'Noticias y Actualidad', 'https://d3bp6dwmpbdajl.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ury0meh5m4nzm/index.m3u8', {
    logo: L.cnnInt, country: 'US', extra: { server: 'Directo CDN', quality: '1080p' }
  }),

  entry('BBCNews.uk', 'BBC News', 'Noticias y Actualidad', 'https://mumbai-edge.smartplaytv.in/BBCNews/index.m3u8', {
    logo: L.bbc, country: 'UK', extra: { server: 'Directo Edge', quality: '720p' }
  }),

  entry('France24Spanish.fr', 'France 24', 'Noticias y Actualidad', 'https://live.france24.com/hls/live/2037220-b/F24_ES_HI_HLS/master_5000.m3u8', {
    logo: L.france24, country: 'FR', extra: { server: 'Directo Oficial', quality: '1080p' }
  }),

  entry('DWEspanol.de', 'DW Español', 'Noticias y Actualidad', '/api/nuvia-stream/393f3d67-f9ee-4b14-9c1f-15b269b14ca7.m3u8', {
    logo: L.dw, country: 'DE', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DWEspanol.de', 'DW Español', 'Noticias y Actualidad', 'https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/index.m3u8', {
    logo: L.dw, country: 'DE', extra: { server: 'Directo Akamai', quality: '1080p' }
  }),

  entry('RTenEspanol.ru', 'RT en Español', 'Noticias y Actualidad', 'https://rt-esp.rttv.com/live/rtesp/playlist.m3u8', {
    logo: L.rt, country: 'RU', extra: { server: 'Directo Oficial', quality: '1080p' }
  }),

  entry('TeleSUR.ve', 'Telesur', 'Noticias y Actualidad', 'https://mblesmain01.telesur.ultrabase.net/mbliveMain/hd/playlist.m3u8', {
    logo: L.telesur, country: 'VE', extra: { server: 'Directo Oficial HD', quality: '720p' }
  }),
  entry('TeleSUR.ve', 'Telesur', 'Noticias y Actualidad', 'https://s1.tvdatta.com:3582/live/telesurlive.m3u8', {
    logo: L.telesur, country: 'VE', extra: { server: 'Directo Respaldo' }
  }),

  entry('BloombergTV.us', 'Bloomberg', 'Noticias y Actualidad', 'https://bloomberg.com/media-manifest/streams/qt.m3u8', {
    logo: L.bloomberg, country: 'US', extra: { server: 'Directo Oficial', quality: '720p' }
  }),

  entry('EuronewsSpanish.fr', 'Euronews Español', 'Noticias y Actualidad', '/api/nuvia-stream/22e2acbf-dce8-4d60-8894-80f210db5227.m3u8', {
    logo: L.euronews, country: 'FR', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('AlJazeeraEnglish.qa', 'Al Jazeera', 'Noticias y Actualidad', '/api/nuvia-stream/ad8f5781-e9a4-4e1a-a07f-2c8c26e52803.m3u8', {
    logo: L.aljazeera, country: 'QA', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  // ================= 3. DEPORTES =================
  entry('ESPNLatinAmerica.us', 'ESPN', 'Deportes', '/api/nuvia-stream/fe00ff09-bc5d-4229-b06f-ec4ef5f6c5d6.m3u8', {
    logo: L.espn, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ESPNLatinAmerica.us', 'ESPN', 'Deportes', 'https://cdnbarinas.tvzamora.com/espn/index.m3u8', {
    logo: L.espn, extra: { server: 'Directo CDN', quality: '720p' }
  }),
  entry('ESPNLatinAmerica.us', 'ESPN', 'Deportes', '/api/nuvia-stream/973342af-1ee4-4e41-8eec-ed426ab981c2.m3u8', {
    logo: L.espn, extra: { server: 'Thuban', quality: '432p' }
  }),

  entry('espnar', 'ESPN Argentina', 'Deportes', '/api/nuvia-stream/4baaae05-4682-4767-8b30-28241864924b.m3u8', {
    logo: L.espnAr, extra: { server: 'Perseo (ESPN AR)', quality: '432p' }
  }),
  entry('espnar', 'ESPN Argentina', 'Deportes', '/api/nuvia-stream/977f0e7d-5866-4ea4-b2ba-ac15589f1a31.m3u8', {
    logo: L.espnAr, extra: { server: 'Mira', quality: '720p' }
  }),

  entry('TyCSports.ar', 'TyC Sports', 'Deportes', '/api/nuvia-stream/a4ffb88f-eb40-4621-96fe-00a3a0e168e1.m3u8', {
    logo: L.tyc, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('TyCSports.ar', 'TyC Sports', 'Deportes', '/api/nuvia-stream/0a9a4815-a1c5-4a8a-b420-19aba4c3c138.m3u8', {
    logo: L.tyc, extra: { server: 'Algol HLS', quality: '720p' }
  }),
  entry('TyCSports.ar', 'TyC Sports', 'Deportes', 'https://amg26268-amg26268c14-freelivesports-emea-10267.playouts.now.amagi.tv/ts-us-e2-n2/playlist/amg26268-sportsstudio-tycsports-freelivesportsemea/playlist.m3u8', {
    logo: L.tyc, extra: { server: 'Directo Amagi' }
  }),

  entry('ESPN2LatinAmerica.us', 'ESPN 2', 'Deportes', '/api/nuvia-stream/b7a78720-7877-4222-baaf-896a317f6dcf.m3u8', {
    logo: L.espn2, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ESPN2LatinAmerica.us', 'ESPN 2', 'Deportes', 'https://cdnbarinas.tvzamora.com/espn2/index.m3u8', {
    logo: L.espn2, extra: { server: 'Directo CDN', quality: '720p' }
  }),
  entry('ESPN2LatinAmerica.us', 'ESPN 2', 'Deportes', '/api/nuvia-stream/05d1a296-25a7-475b-93b4-98f5c401654d.m3u8', {
    logo: L.espn2, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('ESPN3LatinAmerica.us', 'ESPN 3', 'Deportes', '/api/nuvia-stream/85830b57-1919-488c-8546-de4d846aa1f9.m3u8', {
    logo: L.espn3, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ESPN3LatinAmerica.us', 'ESPN 3', 'Deportes', 'https://cdnbarinas.tvzamora.com/espn3/index.m3u8', {
    logo: L.espn3, extra: { server: 'Directo CDN', quality: '720p' }
  }),
  entry('ESPN3LatinAmerica.us', 'ESPN 3', 'Deportes', '/api/nuvia-stream/b2ff2aaa-c269-4485-b001-dd2e131989f4.m3u8', {
    logo: L.espn3, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('ESPN4LatinAmerica.us', 'ESPN 4', 'Deportes', '/api/nuvia-stream/802440b4-dcdc-4abd-94b7-53a1408378b5.m3u8', {
    logo: L.espn4, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ESPN4LatinAmerica.us', 'ESPN 4', 'Deportes', '/api/nuvia-stream/63e2fc9f-626a-416c-b27b-8d8f9988af65.m3u8', {
    logo: L.espn4, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('ESPN5LatinAmerica.us', 'ESPN 5', 'Deportes', '/api/nuvia-stream/94421fba-9d07-4eb0-a1a4-78ac248c371f.m3u8', {
    logo: L.espn5, extra: { server: 'Algol HLS', quality: '720p' }
  }),
  entry('ESPN5LatinAmerica.us', 'ESPN 5', 'Deportes', '/api/nuvia-stream/453a564d-a7e6-4a4f-a741-01bbef987623.m3u8', {
    logo: L.espn5, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('ESPN6LatinAmerica.us', 'ESPN 6', 'Deportes', '/api/nuvia-stream/992f84c3-5875-4e17-9be3-12da80dcdf6d.m3u8', {
    logo: L.espn6, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ESPN6LatinAmerica.us', 'ESPN 6', 'Deportes', '/api/nuvia-stream/c5e5afdf-24b6-4724-bd4e-afd773ab3e21.m3u8', {
    logo: L.espn6, extra: { server: 'Mira', quality: '720p' }
  }),

  entry('ESPN7LatinAmerica.us', 'ESPN 7', 'Deportes', '/api/nuvia-stream/ae24a540-be2c-49f4-ad54-39b307701f70.m3u8', {
    logo: L.espn7, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ESPN7LatinAmerica.us', 'ESPN 7', 'Deportes', '/api/nuvia-stream/80e96841-fccf-4592-a525-23e683f3617a.m3u8', {
    logo: L.espn7, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('FoxSports.ar', 'FOX Sports', 'Deportes', '/api/nuvia-stream/f2567999-8b40-4841-a52d-04e96acc8066.m3u8', {
    logo: L.fox, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('FoxSports.ar', 'FOX Sports', 'Deportes', '/api/nuvia-stream/de3f14dd-8e28-4d1d-80a3-17c8bd1ecfb0.m3u8', {
    logo: L.fox, extra: { server: 'Thuban', quality: '432p' }
  }),

  entry('FoxSports2.ar', 'FOX Sports 2', 'Deportes', '/api/nuvia-stream/0f4519f5-d8da-4201-af9b-8861587eb845.m3u8', {
    logo: L.fox2, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('FoxSports2.ar', 'FOX Sports 2', 'Deportes', '/api/nuvia-stream/34e799ed-c595-4e8c-9dad-299297be6c8b.m3u8', {
    logo: L.fox2, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('FoxSports3.ar', 'FOX Sports 3', 'Deportes', '/api/nuvia-stream/17b9a187-523b-4e6f-b724-9822e80013fd.m3u8', {
    logo: L.fox3, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('FoxSports3.ar', 'FOX Sports 3', 'Deportes', '/api/nuvia-stream/f6cf05d8-62a5-472c-b103-fe46920008b4.m3u8', {
    logo: L.fox3, extra: { server: 'Orión HD', quality: '576p' }
  }),

  entry('DSports.ar', 'DSports', 'Deportes', '/api/nuvia-stream/de2dc5a9-16f2-4649-b608-2ea03e118abc.m3u8', {
    logo: L.dsports, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DSports.ar', 'DSports', 'Deportes', '/api/nuvia-stream/25529a63-df0b-408e-81a4-34bd33b34c20.m3u8', {
    logo: L.dsports, extra: { server: 'Perseo', quality: '432p' }
  }),

  entry('DSports2.ar', 'DSports 2', 'Deportes', '/api/nuvia-stream/b1895e11-70aa-4487-bf86-0513e33767ee.m3u8', {
    logo: L.dsports2, extra: { server: 'Algol HD', quality: '720p' }
  }),
  entry('DSports2.ar', 'DSports 2', 'Deportes', '/api/nuvia-stream/83e2c5fe-7e91-4167-a6a3-c12947715540.m3u8', {
    logo: L.dsports2, extra: { server: 'Thuban', quality: '432p' }
  }),

  entry('DSportsPlus.ar', 'DSports+', 'Deportes', '/api/nuvia-stream/74eec642-ec2a-47f9-9c26-804352adf270.m3u8', {
    logo: L.dsportsPlus, extra: { server: 'Algol HD', quality: '720p' }
  }),
  entry('DSportsPlus.ar', 'DSports+', 'Deportes', '/api/nuvia-stream/345651f3-fbf1-41c3-bc32-b56656c4410b.m3u8', {
    logo: L.dsportsPlus, extra: { server: 'Thuban', quality: '432p' }
  }),

  entry('espnpremium.ar', 'ESPN Premium', 'Deportes', '/api/nuvia-stream/615847fc-a1eb-465a-be88-d804799bfeb8.m3u8', {
    logo: L.espnPrem, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('espnpremium.ar', 'ESPN Premium', 'Deportes', '/api/nuvia-stream/aeeef633-5ceb-4cec-bfdd-03685241b111.m3u8', {
    logo: L.espnPrem, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('TNTSports.ar', 'TNT Sports', 'Deportes', '/api/nuvia-stream/1700c3a7-312b-43d7-a440-11b4cb67c406.m3u8', {
    logo: L.tntSports, extra: { server: 'Nuvia AR HLS', quality: '720p' }
  }),
  entry('TNTSports.ar', 'TNT Sports', 'Deportes', '/api/nuvia-stream/7ca94087-c90e-45bd-b49f-5ff312e0e3c2.m3u8', {
    logo: L.tntSports, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('DeporTV.ar', 'DeporTV', 'Deportes', '/api/nuvia-stream/1ab0eda8-0ef3-409f-b829-23d6d0fc4ffb.m3u8', {
    logo: L.deportv, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('GarageTV.ar', 'El Garage TV', 'Deportes', '/api/nuvia-stream/005613fa-86ac-4a30-aa7b-359ddbf2e894.m3u8', {
    logo: L.garage, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('GarageTV.ar', 'El Garage TV', 'Deportes', 'https://stream1.sersat.com/hls/garagetv.m3u8', {
    logo: L.garage, extra: { server: 'Directo Sersat' }
  }),

  entry('GolfChannelLatinAmerica.us', 'Golf Channel', 'Deportes', '/api/nuvia-stream/cd5ee24b-2db3-45a7-a33e-c583b5cb0d16.m3u8', {
    logo: L.golf, extra: { server: 'Mira Full HD', quality: '1080p' }
  }),
  entry('NBATV.us', 'NBA TV', 'Deportes', '/api/nuvia-stream/8215134b-79db-4762-b2d3-9b4005807425.m3u8', {
    logo: L.nba, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('Formula1TV.int', 'Formula 1 TV', 'Deportes', '/api/nuvia-stream/e2cb35f4-1994-46d4-a98e-5e77eed9157b.m3u8', {
    logo: L.f1, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('GolTV.uy', 'Gol TV', 'Deportes', '/api/nuvia-stream/8b9b04d5-e594-4370-a600-ef660593a39e.m3u8', {
    logo: L.goltv, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('WinSports.co', 'Win Sports', 'Deportes', '/api/nuvia-stream/ff907b14-3389-4aca-91d4-a7a8d1a6ad46.m3u8', {
    logo: L.win, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('WinSportsPlus.co', 'Win Sports+', 'Deportes', '/api/nuvia-stream/518ab85f-37ee-45fb-98e3-962ea11c142f.m3u8', {
    logo: L.winPlus, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TUDN.mx', 'TUDN', 'Deportes', '/api/nuvia-stream/ed00f594-30a0-4401-af8d-a2f6d2ed5b42.m3u8', {
    logo: L.tudn, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('VixDeportes.mx', 'Vix Deportes', 'Deportes', '/api/nuvia-stream/a894d851-4f8f-43f9-8dab-d66ef56e322d.m3u8', {
    logo: L.vix, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  // ================= 4. CINE Y SERIES =================
  entry('WarnerChannel.us', 'Warner Channel', 'Cine y Series', '/api/nuvia-stream/cb5abdb2-8704-40a6-985f-4408139e2337.m3u8', {
    logo: L.warner, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('WarnerChannel.us', 'Warner Channel', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/warner/index.m3u8', {
    logo: L.warner, extra: { server: 'Directo CDN' }
  }),
  entry('WarnerChannel.us', 'Warner Channel', 'Cine y Series', '/api/nuvia-stream/81beef60-8e07-4e25-8a44-c1e8d0113cdf.m3u8', {
    logo: L.warner, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('SonyChannel.ar', 'Sony Channel', 'Cine y Series', '/api/nuvia-stream/e29101b5-86c5-431c-b4a3-996f8391434a.m3u8', {
    logo: L.sony, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('SonyChannel.ar', 'Sony Channel', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/sony/index.m3u8', {
    logo: L.sony, extra: { server: 'Directo CDN' }
  }),

  entry('StarChannelLatinAmerica.us', 'Star Channel', 'Cine y Series', '/api/nuvia-stream/d0fa4e6b-2526-4ce1-bc4b-bc3ec4b5ebd7.m3u8', {
    logo: L.star, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('StarChannelLatinAmerica.us', 'Star Channel', 'Cine y Series', '/api/nuvia-stream/da6c6204-cf2f-41f8-b207-d9826ae7b61b.m3u8', {
    logo: L.star, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('UniversalTVLatinAmerica.us', 'Universal TV', 'Cine y Series', '/api/nuvia-stream/e601ca72-d468-4c3e-924b-a2657d69e7db.m3u8', {
    logo: L.universal, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('UniversalTVLatinAmerica.us', 'Universal TV', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/universalchannel/index.m3u8', {
    logo: L.universal, extra: { server: 'Directo CDN' }
  }),
  entry('UniversalTVLatinAmerica.us', 'Universal TV', 'Cine y Series', '/api/nuvia-stream/9f019578-849f-440f-bd5d-484d6e234c77.m3u8', {
    logo: L.universal, extra: { server: 'Algol' }
  }),

  entry('TNTLatinAmerica.us', 'TNT', 'Cine y Series', '/api/nuvia-stream/82faa6c5-05f3-4122-ac3c-ce2ed65cdad1.m3u8', {
    logo: L.tnt, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TNTLatinAmerica.us', 'TNT', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/tnthd/index.m3u8', {
    logo: L.tnt, extra: { server: 'Directo CDN' }
  }),

  entry('TNTSeriesLatinAmerica.us', 'TNT Series', 'Cine y Series', '/api/nuvia-stream/218e34cd-5d6e-4837-a6da-5f310cd9aac8.m3u8', {
    logo: L.tntSeries, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TNTSeriesLatinAmerica.us', 'TNT Series', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/tntseries/index.m3u8', {
    logo: L.tntSeries, extra: { server: 'Directo CDN' }
  }),

  entry('Space.ar', 'Space', 'Cine y Series', '/api/nuvia-stream/d4c23994-17e9-4913-aa50-e8a0579f6b03.m3u8', {
    logo: L.space, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('Space.ar', 'Space', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/space/index.m3u8', {
    logo: L.space, extra: { server: 'Directo CDN' }
  }),

  entry('Cinecanal.us', 'Cinecanal', 'Cine y Series', '/api/nuvia-stream/f8ff7f88-655d-42c3-8fd1-f54e01196c1f.m3u8', {
    logo: L.cinecanal, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('Cinecanal.us', 'Cinecanal', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/cinecanal/index.m3u8', {
    logo: L.cinecanal, extra: { server: 'Directo CDN' }
  }),

  entry('FXLatinAmerica.us', 'FX', 'Cine y Series', '/api/nuvia-stream/37349997-a380-4fb0-8011-7159360ffe2a.m3u8', {
    logo: L.fx, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('FXLatinAmerica.us', 'FX', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/fx/index.m3u8', {
    logo: L.fx, extra: { server: 'Directo CDN' }
  }),

  entry('AXNLatinAmerica.us', 'AXN', 'Cine y Series', '/api/nuvia-stream/06538074-2a88-463f-ac4e-97e1d145d2be.m3u8', {
    logo: L.axn, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('AXNLatinAmerica.us', 'AXN', 'Cine y Series', '/api/nuvia-stream/d7890923-1015-46ac-80c4-86fd6616df8c.m3u8', {
    logo: L.axn, extra: { server: 'Perseo Full HD', quality: '1080p' }
  }),

  entry('StudioUniversalLatinAmerica.us', 'Studio Universal', 'Cine y Series', '/api/nuvia-stream/2d784cab-5b91-4c0d-8034-393e692f8e4b.m3u8', {
    logo: L.studio, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('StudioUniversalLatinAmerica.us', 'Studio Universal', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/studiouniversal/index.m3u8', {
    logo: L.studio, extra: { server: 'Directo CDN' }
  }),

  entry('CinemaxLatinAmerica.us', 'Cinemax', 'Cine y Series', '/api/nuvia-stream/6bd8fcc7-4543-46de-8ba6-3d29194088e9.m3u8', {
    logo: L.cinemax, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('CinemaxLatinAmerica.us', 'Cinemax', 'Cine y Series', '/api/nuvia-stream/33244710-a0e2-422f-8aef-4eb68667247f.m3u8', {
    logo: L.cinemax, extra: { server: 'Mira', quality: '720p' }
  }),

  entry('ParamountNetwork.us', 'Paramount Network', 'Cine y Series', '/api/nuvia-stream/be4d4165-9c10-4e2d-9f06-63dc7b4be0e8.m3u8', {
    logo: L.paramount, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('AMCLatinAmerica.us', 'AMC', 'Cine y Series', '/api/nuvia-stream/82c01598-182c-4582-8636-c97894f3a2f1.m3u8', {
    logo: L.amc, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('AMCLatinAmerica.us', 'AMC', 'Cine y Series', '/api/nuvia-stream/fbc85c2e-87aa-458d-ac11-06abc9991f41.m3u8', {
    logo: L.amc, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('TCMLatinAmerica.us', 'TCM', 'Cine y Series', '/api/nuvia-stream/fa0efd95-2f4b-4fff-a6e4-c1e40dd28e4c.m3u8', {
    logo: L.tcm, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TCMLatinAmerica.us', 'TCM', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/tcm/index.m3u8', {
    logo: L.tcm, extra: { server: 'Directo CDN' }
  }),

  entry('EuropaEuropa.ar', 'Europa Europa', 'Cine y Series', '/api/nuvia-stream/455fcffb-e81d-4408-a52c-29588040ae14.m3u8', {
    logo: L.europa, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('EuropaEuropa.ar', 'Europa Europa', 'Cine y Series', 'https://iptv.bitred.cl/EUROPAEUROPA_HD/index.m3u8', {
    logo: L.europa, extra: { server: 'Directo Bitred HD' }
  }),

  entry('FilmandArts.ar', 'Film & Arts', 'Cine y Series', '/api/nuvia-stream/f9dddf57-fdcf-4629-871f-b3064cf8d24c.m3u8', {
    logo: L.filmArts, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('FilmandArts.ar', 'Film & Arts', 'Cine y Series', '/api/nuvia-stream/081e4efc-c068-4954-8590-992b7fd897ea.m3u8', {
    logo: L.filmArts, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('CINEAR.ar', 'CINE.AR', 'Cine y Series', '/api/nuvia-stream/85b6b3fe-2384-4b54-ba14-a8b79854f95f.m3u8', {
    logo: L.cinear, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('Golden.mx', 'Golden', 'Cine y Series', '/api/nuvia-stream/1d7acd1f-19ca-4cfb-a9a3-352b0c584b10.m3u8', {
    logo: L.golden, country: 'MX', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('GoldenEdge.mx', 'Golden Edge', 'Cine y Series', '/api/nuvia-stream/25936aff-a26d-44a6-8a26-41368c418270.m3u8', {
    logo: L.goldenEdge, country: 'MX', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('AELatinAmerica.us', 'A&E', 'Cine y Series', '/api/nuvia-stream/e15c3cdd-1586-4a62-bef6-8cb6bc459df7.m3u8', {
    logo: L.aye, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('AELatinAmerica.us', 'A&E', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/aye/index.m3u8', {
    logo: L.aye, extra: { server: 'Directo CDN' }
  }),

  entry('ComedyCentralLatinAmerica.us', 'Comedy Central', 'Cine y Series', '/api/nuvia-stream/fe4cd186-6437-4add-9b76-e24c67bef27e.m3u8', {
    logo: L.comedy, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ComedyCentralLatinAmerica.us', 'Comedy Central', 'Cine y Series', '/api/nuvia-stream/5b3350e8-5a50-40d7-9e77-57829cb6d8c4.m3u8', {
    logo: L.comedy, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('USANetworkLatinAmerica.us', 'USA Network', 'Cine y Series', 'https://cdnbarinas.tvzamora.com/usanetwork/index.m3u8', {
    logo: L.usa, extra: { server: 'Directo CDN', quality: '720p' }
  }),

  entry('Volver.ar', 'Volver', 'Cine y Series', '/api/nuvia-stream/876861bc-4608-4007-ad8c-47441fba541a.m3u8', {
    logo: L.volver, extra: { server: 'Orión', quality: '480p' }
  }),

  entry('SyFy.us', 'SYFY', 'Cine y Series', '/api/nuvia-stream/aee966c6-f1cb-45a0-b361-c34f1d526334.m3u8', {
    logo: L.syfy, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  // ================= 5. CINE Y SERIES PREMIUM (PACK HBO + UNIVERSAL+) =================
  entry('HBOLatinAmerica.us', 'HBO', 'Cine y Series Premium', '/api/nuvia-stream/5d41b211-05d6-455b-9a05-aa1fd24343bb.m3u8', {
    logo: L.hbo, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HBOLatinAmerica.us', 'HBO', 'Cine y Series Premium', 'https://cdnbarinas.tvzamora.com/hbohd/index.m3u8', {
    logo: L.hbo, extra: { server: 'Directo CDN', quality: '720p' }
  }),
  entry('HBOLatinAmerica.us', 'HBO', 'Cine y Series Premium', '/api/nuvia-stream/1d563097-fb81-4bad-b99a-eae8c596f462.m3u8', {
    logo: L.hbo, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('HBO2LatinAmerica.us', 'HBO 2', 'Cine y Series Premium', '/api/nuvia-stream/766adea9-8149-4aad-84f3-96580c12c03e.m3u8', {
    logo: L.hbo2, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HBO2LatinAmerica.us', 'HBO 2', 'Cine y Series Premium', 'https://cdnbarinas.tvzamora.com/hbo2/index.m3u8', {
    logo: L.hbo2, extra: { server: 'Directo CDN' }
  }),

  entry('HBOPlusLatinAmerica.us', 'HBO Plus', 'Cine y Series Premium', '/api/nuvia-stream/cf6d9c3c-1332-4f5c-8252-361ae592f9ae.m3u8', {
    logo: L.hboPlus, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HBOPlusLatinAmerica.us', 'HBO Plus', 'Cine y Series Premium', '/api/nuvia-stream/5106b567-45cd-42db-a17f-67ba97cae3c6.m3u8', {
    logo: L.hboPlus, extra: { server: 'Algol HD', quality: '720p' }
  }),

  entry('HBOFamilyLatinAmerica.us', 'HBO Family', 'Cine y Series Premium', '/api/nuvia-stream/5e143b24-ff5f-4a57-88aa-27869d473141.m3u8', {
    logo: L.hboFamily, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HBOFamilyLatinAmerica.us', 'HBO Family', 'Cine y Series Premium', '/api/nuvia-stream/b7db376c-37c3-40e7-83e7-736974bfebed.m3u8', {
    logo: L.hboFamily, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('HBOSignatureLatinAmerica.us', 'HBO Signature', 'Cine y Series Premium', '/api/nuvia-stream/2158ca9b-f223-4c2b-ad66-2552b698d040.m3u8', {
    logo: L.hboSig, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('HBOSignatureLatinAmerica.us', 'HBO Signature', 'Cine y Series Premium', 'https://cdnbarinas.tvzamora.com/hbosignature/index.m3u8', {
    logo: L.hboSig, extra: { server: 'Directo CDN' }
  }),

  entry('HBOMundi.us', 'HBO Mundi', 'Cine y Series Premium', '/api/nuvia-stream/97e4d1ae-a1bf-496a-9fb2-0e622fbe89a8.m3u8', {
    logo: L.hboMundi, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HBOMundi.us', 'HBO Mundi', 'Cine y Series Premium', '/api/nuvia-stream/6a52b089-5d80-4af9-b8c4-d8c7bd85f836.m3u8', {
    logo: L.hboMundi, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('HBOPop.us', 'HBO Pop', 'Cine y Series Premium', '/api/nuvia-stream/d628c920-6bb5-4837-acb0-81ca27a19792.m3u8', {
    logo: L.hboPop, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HBOPop.us', 'HBO Pop', 'Cine y Series Premium', '/api/nuvia-stream/b57abf1f-c8ae-4df0-93b8-0ff28d923fe4.m3u8', {
    logo: L.hboPop, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('HBOExtreme.us', 'HBO Xtreme', 'Cine y Series Premium', '/api/nuvia-stream/f8317f2b-602b-40a2-95cd-9d9808c24b2e.m3u8', {
    logo: L.hboXtreme, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HBOExtreme.us', 'HBO Xtreme', 'Cine y Series Premium', 'https://cdnbarinas.tvzamora.com/hboxtreme/index.m3u8', {
    logo: L.hboXtreme, extra: { server: 'Directo CDN' }
  }),

  entry('UniversalPremiere.us', 'Universal Premiere', 'Cine y Series Premium', '/api/nuvia-stream/93197265-0e55-4e45-9d00-30c00e588e44.m3u8', {
    logo: L.univPrem, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('UniversalPremiere.us', 'Universal Premiere', 'Cine y Series Premium', '/api/nuvia-stream/e6eb5e24-419e-4fb2-bf98-bf4608e801da.m3u8', {
    logo: L.univPrem, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('UniversalCinema.us', 'Universal Cinema', 'Cine y Series Premium', '/api/nuvia-stream/1259de5f-cf18-4df3-b160-8f0b9ded73de.m3u8', {
    logo: L.univCinema, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('UniversalCinema.us', 'Universal Cinema', 'Cine y Series Premium', '/api/nuvia-stream/3e89a395-fc04-489c-bf37-3d7434d2da28.m3u8', {
    logo: L.univCinema, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('UniversalCrime.us', 'Universal Crime', 'Cine y Series Premium', '/api/nuvia-stream/79259eed-687a-4df4-a873-66dee1a39b2c.m3u8', {
    logo: L.univCrime, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('UniversalCrime.us', 'Universal Crime', 'Cine y Series Premium', '/api/nuvia-stream/143983d1-87a6-4fa5-971a-f6420726b4eb.m3u8', {
    logo: L.univCrime, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('UniversalComedy.us', 'Universal Comedy', 'Cine y Series Premium', '/api/nuvia-stream/161ca7b2-8c89-4679-be3f-559f087ea212.m3u8', {
    logo: L.univComedy, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('UniversalComedy.us', 'Universal Comedy', 'Cine y Series Premium', '/api/nuvia-stream/710a48b4-42b3-43e9-8384-74647aca4844.m3u8', {
    logo: L.univComedy, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('UniversalReality.us', 'Universal Reality', 'Cine y Series Premium', '/api/nuvia-stream/3335d751-77d8-475a-aa4a-39acc50c64f7.m3u8', {
    logo: L.univReality, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('UniversalReality.us', 'Universal Reality', 'Cine y Series Premium', '/api/nuvia-stream/6ec96564-244c-4448-8d06-8b6b9a17ec3c.m3u8', {
    logo: L.univReality, extra: { server: 'Orión HD', quality: '720p' }
  }),

  // ================= 6. INFANTILES Y JUVENILES =================
  entry('DisneyChannelLatinAmerica.ar', 'Disney Channel', 'Infantiles y Juveniles', '/api/nuvia-stream/f7b958cb-7afb-4b13-8219-7ce037cac255.m3u8', {
    logo: L.disney, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DisneyChannelLatinAmerica.ar', 'Disney Channel', 'Infantiles y Juveniles', '/api/nuvia-stream/8422f241-d75c-438c-b7a4-944144f05c3f.m3u8', {
    logo: L.disney, extra: { server: 'Algol HD', quality: '720p' }
  }),

  entry('DisneyJrLatinAmerica.ar', 'Disney Junior', 'Infantiles y Juveniles', '/api/nuvia-stream/176c5653-c1f8-40e1-949e-20a45b2e3525.m3u8', {
    logo: L.disneyJr, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DisneyJrLatinAmerica.ar', 'Disney Junior', 'Infantiles y Juveniles', 'https://cdnbarinas.tvzamora.com/disneyjr/index.m3u8', {
    logo: L.disneyJr, extra: { server: 'Directo CDN' }
  }),

  entry('CartoonNetworkLatinAmerica.us', 'Cartoon Network', 'Infantiles y Juveniles', '/api/nuvia-stream/0f51910b-67a5-4736-9b23-cabf0b1edb25.m3u8', {
    logo: L.cn, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('CartoonNetworkLatinAmerica.us', 'Cartoon Network', 'Infantiles y Juveniles', 'https://cdnbarinas.tvzamora.com/cartoon_network/index.m3u8', {
    logo: L.cn, extra: { server: 'Directo CDN' }
  }),

  entry('CartoonitoLatinAmerica.us', 'Cartoonito', 'Infantiles y Juveniles', '/api/nuvia-stream/5a38208c-7e33-45a1-ade5-0a74da523cb9.m3u8', {
    logo: L.cartoonito, extra: { server: 'Algol HD', quality: '720p' }
  }),
  entry('CartoonitoLatinAmerica.us', 'Cartoonito', 'Infantiles y Juveniles', '/api/nuvia-stream/bb66fd44-5a52-49f7-8ec2-120e14427c1a.m3u8', {
    logo: L.cartoonito, extra: { server: 'Perseo Full HD', quality: '1080p' }
  }),

  entry('NickelodeonLatinAmerica.us', 'Nickelodeon', 'Infantiles y Juveniles', '/api/nuvia-stream/a3bb7f9b-b2a9-4207-8ac3-f5b620f6e4b2.m3u8', {
    logo: L.nick, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('NickelodeonLatinAmerica.us', 'Nickelodeon', 'Infantiles y Juveniles', 'https://cdnbarinas.tvzamora.com/nickelodeon/index.m3u8', {
    logo: L.nick, extra: { server: 'Directo CDN' }
  }),

  entry('NickJrLatinAmerica.us', 'Nick Jr.', 'Infantiles y Juveniles', '/api/nuvia-stream/c85e699e-2e8c-4d92-b763-b4447a6dc73d.m3u8', {
    logo: L.nickJr, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('NickJrLatinAmerica.us', 'Nick Jr.', 'Infantiles y Juveniles', 'https://streaming.onnethn.com/NICK_JR/playlist.m3u8', {
    logo: L.nickJr, extra: { server: 'Directo CDN' }
  }),

  entry('DiscoveryKidsLatinAmerica.us', 'Discovery Kids', 'Infantiles y Juveniles', '/api/nuvia-stream/bb8ed960-c520-442d-81e5-26a13ae571bd.m3u8', {
    logo: L.dkids, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DiscoveryKidsLatinAmerica.us', 'Discovery Kids', 'Infantiles y Juveniles', 'https://cdnbarinas.tvzamora.com/discoverykids/index.m3u8', {
    logo: L.dkids, extra: { server: 'Directo CDN' }
  }),

  entry('Pakapaka.ar', 'Pakapaka', 'Infantiles y Juveniles', '/api/nuvia-stream/453f35f9-eb80-494d-afc9-4231b23cf368.m3u8', {
    logo: L.pakapaka, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('ElReinoInfantil.ar', 'El Reino Infantil', 'Infantiles y Juveniles', '/api/nuvia-stream/4e8b54ff-7b73-4cb9-a8ad-55782f90d1e2.m3u8', {
    logo: L.reino, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('BabyTV.uk', 'Baby TV', 'Infantiles y Juveniles', '/api/nuvia-stream/a61a2075-2ebe-4327-9976-ce5d8b353f3b.m3u8', {
    logo: L.babytv, country: 'UK', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('Tooncast.us', 'Tooncast', 'Infantiles y Juveniles', '/api/nuvia-stream/d7210d0a-524f-4afc-8406-0e49a137bab3.m3u8', {
    logo: L.tooncast, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('Tooncast.us', 'Tooncast', 'Infantiles y Juveniles', '/api/nuvia-stream/e49108b7-7960-4a26-bf1e-04a824c21c69.m3u8', {
    logo: L.tooncast, extra: { server: 'Algol HD', quality: '720p' }
  }),

  entry('DreamWorksChannel.fr', 'DreamWorks', 'Infantiles y Juveniles', '/api/nuvia-stream/f9722d78-2134-4c6e-960c-c36a2b7ba353.m3u8', {
    logo: L.dreamworks, country: 'FR', extra: { server: 'Orión HD', quality: '720p' }
  }),

  // ================= 7. DOCUMENTALES Y CULTURA =================
  entry('DiscoveryChannelLatinAmerica.us', 'Discovery Channel', 'Documentales y Cultura', '/api/nuvia-stream/cb00639a-e0ce-4404-8e09-95fd58b9bb32.m3u8', {
    logo: L.discovery, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DiscoveryChannelLatinAmerica.us', 'Discovery Channel', 'Documentales y Cultura', '/api/nuvia-stream/c01abb0c-b3b1-4fc4-9265-72a3c35bb1d4.m3u8', {
    logo: L.discovery, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('NationalGeographicLatinAmerica.us', 'National Geographic', 'Documentales y Cultura', '/api/nuvia-stream/fa2f409b-1460-49b4-9cba-5c600103feb7.m3u8', {
    logo: L.natgeo, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('HistoryLatinAmerica.us', 'History', 'Documentales y Cultura', '/api/nuvia-stream/89c2f0f1-52d0-422a-b2b3-ab3aca6e47e1.m3u8', {
    logo: L.history, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('HistoryLatinAmerica.us', 'History', 'Documentales y Cultura', 'https://cdnbarinas.tvzamora.com/history/index.m3u8', {
    logo: L.history, extra: { server: 'Directo CDN' }
  }),

  entry('History2LatinAmerica.us', 'History 2', 'Documentales y Cultura', '/api/nuvia-stream/489c7921-66e3-456f-92bc-5deef13ea1f1.m3u8', {
    logo: L.history2, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('History2LatinAmerica.us', 'History 2', 'Documentales y Cultura', 'https://cdnbarinas.tvzamora.com/history2/index.m3u8', {
    logo: L.history2, extra: { server: 'Directo CDN' }
  }),

  entry('AnimalPlanetLatinAmerica.us', 'Animal Planet', 'Documentales y Cultura', '/api/nuvia-stream/1d975aaa-0720-4525-a7c0-073c8ffc95b2.m3u8', {
    logo: L.animal, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('AnimalPlanetLatinAmerica.us', 'Animal Planet', 'Documentales y Cultura', 'https://cdnbarinas.tvzamora.com/animal_planet/index.m3u8', {
    logo: L.animal, extra: { server: 'Directo CDN' }
  }),

  entry('DiscoveryTurboLatinAmerica.us', 'Discovery Turbo', 'Documentales y Cultura', '/api/nuvia-stream/e3d87aaf-d917-4255-ac21-63da6076ea4f.m3u8', {
    logo: L.turbo, extra: { server: 'Algol HD', quality: '720p' }
  }),
  entry('DiscoveryTurboLatinAmerica.us', 'Discovery Turbo', 'Documentales y Cultura', '/api/nuvia-stream/4d9ba43c-f3b6-4366-a67c-61d43fb830a0.m3u8', {
    logo: L.turbo, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('InvestigationDiscoveryLatinAmerica.us', 'Investigation Discovery (ID)', 'Documentales y Cultura', '/api/nuvia-stream/ed214214-bf59-431e-9ec0-542434a5ec41.m3u8', {
    logo: L.id, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('InvestigationDiscoveryLatinAmerica.us', 'Investigation Discovery (ID)', 'Documentales y Cultura', '/api/nuvia-stream/c926ac3f-7fe5-4d0a-bbef-f167a0548746.m3u8', {
    logo: L.id, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('TLCLatinAmerica.us', 'TLC', 'Documentales y Cultura', '/api/nuvia-stream/300794b7-bebc-417b-be8f-cd27d30f414d.m3u8', {
    logo: L.tlc, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TLCLatinAmerica.us', 'TLC', 'Documentales y Cultura', '/api/nuvia-stream/5eb12094-fc24-43a8-9684-a312cba46960.m3u8', {
    logo: L.tlc, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('Encuentro.ar', 'Encuentro', 'Documentales y Cultura', '/api/nuvia-stream/a793c91b-75f9-4db6-9648-faecd73aea4e.m3u8', {
    logo: L.encuentro, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('DiscoveryScience.us', 'Discovery Science', 'Documentales y Cultura', '/api/nuvia-stream/6b1594f1-e3ce-4437-b129-9613d2cb334d.m3u8', {
    logo: L.dscience, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('DiscoveryCivilization.br', 'Discovery Civilization', 'Documentales y Cultura', '/api/nuvia-stream/2b072d40-97a1-44c4-ae6a-2d48a5d7601e.m3u8', {
    logo: L.dciv, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DiscoveryWorld.us', 'Discovery World', 'Documentales y Cultura', '/api/nuvia-stream/08aac6f8-72a2-4aa6-8162-02d0bc70dc8a.m3u8', {
    logo: L.dworld, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('DiscoveryTheaterLatinAmerica.us', 'Discovery Theater', 'Documentales y Cultura', '/api/nuvia-stream/42367c79-c8d4-4a88-88f6-200103e13ae9.m3u8', {
    logo: L.dtheater, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  // ================= 8. ESTILO DE VIDA Y VARIEDADES =================
  entry('ElGourmet.ar', 'El Gourmet', 'Estilo de Vida y Variedades', '/api/nuvia-stream/0d9dd642-7936-4333-b825-e5bb8a160804.m3u8', {
    logo: L.gourmet, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('ElGourmet.ar', 'El Gourmet', 'Estilo de Vida y Variedades', 'https://cdnbarinas.tvzamora.com/elgourmet/index.m3u8', {
    logo: L.gourmet, extra: { server: 'Directo CDN' }
  }),
  entry('ElGourmet.ar', 'El Gourmet', 'Estilo de Vida y Variedades', '/api/nuvia-stream/5b85f118-108e-4ee7-9acd-d5aa4350a86c.m3u8', {
    logo: L.gourmet, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('FoodNetwork.us', 'Food Network', 'Estilo de Vida y Variedades', '/api/nuvia-stream/75102912-5277-4f1b-8f24-1ed38881a4a1.m3u8', {
    logo: L.food, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('FoodNetwork.us', 'Food Network', 'Estilo de Vida y Variedades', '/api/nuvia-stream/eaaf9f89-69a7-4384-bebf-67bd4c9047ff.m3u8', {
    logo: L.food, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('DiscoveryHomeandHealthLatinAmerica.us', 'Discovery Home & Health', 'Estilo de Vida y Variedades', '/api/nuvia-stream/fb822eaa-f6d5-4fa3-9911-86f2fced1280.m3u8', {
    logo: L.hyh, extra: { server: 'Algol HD', quality: '720p' }
  }),
  entry('DiscoveryHomeandHealthLatinAmerica.us', 'Discovery Home & Health', 'Estilo de Vida y Variedades', '/api/nuvia-stream/5f8fd842-2796-4251-846a-0a134869255d.m3u8', {
    logo: L.hyh, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('MasChic.ar', 'Más Chic', 'Estilo de Vida y Variedades', '/api/nuvia-stream/0105c41d-083d-4e68-a754-3c30e6022e72.m3u8', {
    logo: L.masChic, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  entry('HGTVLatinAmerica.us', 'HGTV', 'Estilo de Vida y Variedades', 'https://streaming.sattvgo.com.br/HGTV_HD/playlist.m3u8', {
    logo: L.hgtv, extra: { server: 'Directo HD', quality: '720p' }
  }),

  entry('ELatinAmerica.us', 'E!', 'Estilo de Vida y Variedades', '/api/nuvia-stream/0d2648bb-6819-4df9-af6c-bdc3ad6d17df.m3u8', {
    logo: L.eEnt, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('ELatinAmerica.us', 'E!', 'Estilo de Vida y Variedades', '/api/nuvia-stream/591ddba2-019f-4649-b9ba-bee56862a0a4.m3u8', {
    logo: L.eEnt, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('Lifetime.us', 'Lifetime', 'Estilo de Vida y Variedades', '/api/nuvia-stream/a7d98fa5-ce9d-4261-9825-9b5f3cc32b1a.m3u8', {
    logo: L.lifetime, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('Lifetime.us', 'Lifetime', 'Estilo de Vida y Variedades', '/api/nuvia-stream/3e7e3402-f8e6-4ace-8824-a15146d191b1.m3u8', {
    logo: L.lifetime, extra: { server: 'Orión HD', quality: '720p' }
  }),

  entry('CiudadMagazine.ar', 'Ciudad Magazine', 'Estilo de Vida y Variedades', '/api/nuvia-stream/ecc8418d-78e7-4bfe-bcc3-27f7e4777b67.m3u8', {
    logo: L.ciudadMag, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('CiudadMagazine.ar', 'Ciudad Magazine', 'Estilo de Vida y Variedades', 'https://live-01-07-ciudad.vodgc.net/live-01-07-ciudad.vodgc.net/index.m3u8', {
    logo: L.ciudadMag, extra: { server: 'Directo VODGC', quality: '720p' }
  }),

  entry('LasEstrellas.mx', 'Las Estrellas', 'Estilo de Vida y Variedades', '/api/nuvia-stream/d7e72230-0099-4074-8c55-473c9c48f22a.m3u8', {
    logo: L.estrellas, country: 'MX', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TlnovelasLatinAmerica.mx', 'Tlnovelas', 'Estilo de Vida y Variedades', '/api/nuvia-stream/8e08534f-3455-4436-b7bf-b6c96c9a03b0.m3u8', {
    logo: L.tlnovelas, country: 'MX', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('CanalRural.ar', 'Canal Rural', 'Estilo de Vida y Variedades', '/api/nuvia-stream/616358b5-f9a2-4aa6-8e1f-bb8b4e746147.m3u8', {
    logo: L.rural, extra: { server: 'Orión HD', quality: '720p' }
  }),
  entry('ChacraTV.ar', 'Chacra TV', 'Estilo de Vida y Variedades', 'https://media.cdnvid.com/public/1tgsjc7hs1kv.m3u8', {
    logo: L.chacra, extra: { server: 'Directo CDN', quality: '1080p' }
  }),
  entry('TelemundoInternacional.us', 'Telemundo Internacional', 'Estilo de Vida y Variedades', '/api/nuvia-stream/628f5da9-c123-4639-968c-8c29437adcc9.m3u8', {
    logo: L.telemundo, extra: { server: 'Nuvia Full HD', quality: '1080p' }
  }),
  entry('TelemundoInternacional.us', 'Telemundo Internacional', 'Estilo de Vida y Variedades', '/api/nuvia-stream/0e5e4f9e-4611-4c7d-b7b3-1fcd696aa33f.m3u8', {
    logo: L.telemundo, extra: { server: 'Orión HD', quality: '576p' }
  }),

  // ================= 9. MÚSICA =================
  entry('MTVLatinAmerica.us', 'MTV', 'Música', '/api/nuvia-stream/ad14b6b1-ce59-4420-976d-24d159f12e89.m3u8', {
    logo: L.mtv, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('MTVLatinAmerica.us', 'MTV', 'Música', 'https://cdnbarinas.tvzamora.com/mtv/index.m3u8', {
    logo: L.mtv, extra: { server: 'Directo CDN' }
  }),
  entry('MTVClassic.us', 'MTV 00s', 'Música', '/api/nuvia-stream/15bdf49f-c840-4db9-8cab-a85902314e91.m3u8', {
    logo: L.mtv00s, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('QuieroMusica.ar', 'Quiero Música', 'Música', '/api/nuvia-stream/ce3a351f-f6d7-4d57-9d13-5387b6509bed.m3u8', {
    logo: L.quiero, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('CMElCanaldelaMusica.ar', 'CM', 'Música', 'https://unlimited1-us.dps.live/cm/cm.smil/playlist.m3u8', {
    logo: L.cm, extra: { server: 'Directo DPS', quality: '720p' }
  }),
  entry('HTV.us', 'HTV', 'Música', '/api/nuvia-stream/13135e5e-c28d-434c-8a9e-1a6869abd0ef.m3u8', {
    logo: L.htv, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TeleHit.mx', 'Telehit', 'Música', '/api/nuvia-stream/18127632-24df-48cd-bc2a-059b712822a6.m3u8', {
    logo: L.telehit, country: 'MX', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('VH1.us', 'VH1', 'Música', '/api/nuvia-stream/b84e2fb1-3ba0-48ff-8790-47fb2c91c5cc.m3u8', {
    logo: L.vh1, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  // ================= 10. INTERNACIONALES =================
  entry('TVEInternacionalAmerica.es', 'TVE', 'Internacionales', '/api/nuvia-stream/6587f94d-e520-4084-b22a-dfff61aa8868.m3u8', {
    logo: L.tve, country: 'ES', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('TVEInternacionalAmerica.es', 'TVE', 'Internacionales', 'https://rtvelivestream-rtveplayplus.rtve.es/rtvesec/int/tvei_ame_main_1080.m3u8', {
    logo: L.tve, country: 'ES', extra: { server: 'Directo RTVE', quality: '1080p' }
  }),
  entry('TVEStar.es', 'StarTVE', 'Internacionales', '/api/nuvia-stream/b3a7b4e0-2adb-4ef9-90f8-b4c5b361437f.m3u8', {
    logo: L.starTve, country: 'ES', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('Antena3.es', 'Antena 3', 'Internacionales', '/api/nuvia-stream/1172c7ef-b53d-478b-81d1-e92828470d92.m3u8', {
    logo: L.antena3, country: 'ES', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('RaiItalia.it', 'RAI Italia', 'Internacionales', 'https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rai_uno/live.livx/playlist.m3u8', {
    logo: L.rai, country: 'IT', extra: { server: 'Directo Redge HD', quality: '1080p' }
  }),
  entry('RaiItalia.it', 'RAI Italia', 'Internacionales', 'https://d3k8wzt41aflvx.cloudfront.net/RAINEWS24/Live.m3u8', {
    logo: L.rai, country: 'IT', extra: { server: 'RAI News 24' }
  }),
  entry('TV5MondeLatinAmerica.fr', 'TV5Monde', 'Internacionales', 'https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/tv5_monde_fbs/live.livx/playlist.m3u8', {
    logo: L.tv5, country: 'FR', extra: { server: 'Directo Redge HD', quality: '720p' }
  }),

  // ================= 11. RELIGIOSOS =================
  entry('EWTN.us', 'EWTN', 'Religiosos', '/api/nuvia-stream/9bcf4993-d14d-4af4-9aad-369a31e4990c.m3u8', {
    logo: L.ewtn, extra: { server: 'Nuvia HLS', quality: '720p' }
  }),
  entry('CanalOrbe21.ar', 'Canal Orbe 21', 'Religiosos', 'https://stream.arcast.net:4443/canal21/ngrp:canal21_all/playlist.m3u8', {
    logo: L.orbe21, extra: { server: 'Directo Arcast', quality: '720p' }
  }),
  entry('Enlace.cr', 'Enlace', 'Religiosos', '/api/nuvia-stream/2b7df75c-78ad-4c21-81df-a31313df337f.m3u8', {
    logo: L.enlace, country: 'CR', extra: { server: 'Nuvia HLS', quality: '720p' }
  }),

  // ================= 12. MARATONES 24/7 EN ESPAÑOL LATINO =================
  entry('LosSimpson247.lat', 'Los Simpson 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/3f5c8f47-2930-4ad4-a884-9f83a4f03983.m3u8', {
    logo: L.losSimpson247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('PadreDeFamilia247.lat', 'Padre de Familia 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/280f490f-cb55-4aa0-ab27-dd5e6b964524.m3u8', {
    logo: L.padreFamilia247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('SouthPark247.lat', 'South Park 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/76f6de85-5cd6-4cb2-bccd-87dba3587611.m3u8', {
    logo: L.southPark247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Malcolm247.lat', 'Malcolm 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/23968b92-b28e-450c-a5b4-76478a2a1d8c.m3u8', {
    logo: L.malcolm247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('ElChavoDel8247.lat', 'El Chavo del 8 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/81a7143f-b845-4475-8190-885df81f4ca2.m3u8', {
    logo: L.chavo247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('ChapulinColorado247.lat', 'Chapulín Colorado 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/b1165eb4-1f6a-4bc0-af6e-072c84a3f98e.m3u8', {
    logo: L.chapulin247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Chespirito247.lat', 'Chespirito 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/2b9e9c60-b5b6-4206-aec9-3844764e7df8.m3u8', {
    logo: L.chespirito247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Cantinflas247.lat', 'Cantinflas 24/7', 'Cine y Series', '/api/nuvia-stream/4e57a898-bdfa-489d-954b-e8d2f681bd19.m3u8', {
    logo: L.cantinflas247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Alf247.lat', 'Alf 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/a35d4370-089a-4a55-a1b0-80c12e0772fa.m3u8', {
    logo: L.alf247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Friends247.lat', 'Friends 24/7', 'Cine y Series', '/api/nuvia-stream/2d67af18-2c61-47eb-bb55-83430df0d63d.m3u8', {
    logo: L.friends247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('BigBangTheory247.lat', 'The Big Bang Theory 24/7', 'Cine y Series', '/api/nuvia-stream/3a56fae3-948e-4705-bc60-c4616121a4e7.m3u8', {
    logo: L.bigBang247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('TwoAndAHalfMen247.lat', 'Two and a Half Men 24/7', 'Cine y Series', '/api/nuvia-stream/22fc0cc5-d887-457c-bea0-f9118da137a2.m3u8', {
    logo: L.twoHalfMen247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('PrincipeDelRap247.lat', 'El Príncipe del Rap 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/3e7db3b9-74d2-4269-be10-79ed5f109517.m3u8', {
    logo: L.principeRap247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('MrBean247.lat', 'Mr. Bean 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/ef714836-b40a-4a38-ac06-c63a8bc2e877.m3u8', {
    logo: L.mrBean247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Smallville247.lat', 'Smallville 24/7', 'Cine y Series', '/api/nuvia-stream/762fb058-4d48-4e6d-a14b-885b6b209a1f.m3u8', {
    logo: L.smallville247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('ExpedientesSecretosX247.lat', 'Los Expedientes Secretos X 24/7', 'Cine y Series', '/api/nuvia-stream/ede4aff5-448b-4977-a585-78c02c7a73d7.m3u8', {
    logo: L.xFiles247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('GameOfThrones247.lat', 'Game of Thrones 24/7', 'Cine y Series', '/api/nuvia-stream/398f5dba-3d08-4525-9ef3-846a0bc239ad.m3u8', {
    logo: L.got247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('DragonBall247.lat', 'Dragon Ball 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/3673264d-9c20-45e6-8fe3-a711032b99fe.m3u8', {
    logo: L.dragonBall247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('DragonBallZ247.lat', 'Dragon Ball Z 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/e41c91d9-b3b3-459f-abc4-34aab7035f6b.m3u8', {
    logo: L.dragonBallZ247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('DragonBallGT247.lat', 'Dragon Ball GT 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/659c117a-22ac-49d9-84ae-9c318d5af548.m3u8', {
    logo: L.dragonBallGT247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('DragonBallSuper247.lat', 'Dragon Ball Super 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/2f27511f-f9eb-4fdb-aced-78fc20fbd2ad.m3u8', {
    logo: L.dragonBallSuper247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('CaballerosZodiaco247.lat', 'Caballeros del Zodíaco 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/7ce1ac9d-c5c8-4b3d-854a-071a7ac5df58.m3u8', {
    logo: L.caballeros247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('SuperCampeones247.lat', 'Super Campeones 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/dd148a14-e293-4c70-8b27-017cfa5071c3.m3u8', {
    logo: L.superCampeones247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Pokemon247.lat', 'Pokémon 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/4e0ce24a-92e9-49f4-8868-db36557a45dc.m3u8', {
    logo: L.pokemon247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Naruto247.lat', 'Naruto 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/d9ca0676-7382-4f5d-ab78-4aab60e7147a.m3u8', {
    logo: L.naruto247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('OnePunchMan247.lat', 'One Punch Man 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/83fd57b1-ca8d-4240-bdbd-34e9de34eae5.m3u8', {
    logo: L.onePunch247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Ranma247.lat', 'Ranma 1/2 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/ae025411-3716-4385-8189-82121c5b2c84.m3u8', {
    logo: L.ranma247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('SakuraCardCaptor247.lat', 'Sakura Card Captor 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/070bede6-b54a-4a3d-9b68-b0dd0b44089d.m3u8', {
    logo: L.sakura247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('SamuraiX247.lat', 'Samurai X 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/aebd6d17-2852-4125-bd73-ddc82535f9ed.m3u8', {
    logo: L.samuraiX247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('YuGiOh247.lat', 'Yu-Gi-Oh! 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/036ac14d-45a4-4755-b6ec-4576883b1e14.m3u8', {
    logo: L.yugioh247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Animaniacs247.lat', 'Animaniacs 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/a613296d-f21f-4ab7-9986-7a967ceff946.m3u8', {
    logo: L.animaniacs247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('PinkyYCerebro247.lat', 'Pinky y Cerebro 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/e4674f58-50ef-4121-a2ed-ce7e7c522cf3.m3u8', {
    logo: L.pinkyCerebro247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('LooneyTunes247.lat', 'Looney Tunes 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/f598720c-e779-458f-8011-953d3d360138.m3u8', {
    logo: L.looneyTunes247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('TomYJerry247.lat', 'Tom y Jerry 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/df3822e0-0ee1-40a6-916f-8e5b7a5b0a41.m3u8', {
    logo: L.tomJerry247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('ScoobyDoo247.lat', 'Scooby-Doo 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/1bc8975e-256f-4afd-860d-bf0060be10cf.m3u8', {
    logo: L.scoobyDoo247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('LosPicapiedra247.lat', 'Los Picapiedra 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/4e359e99-039d-4ed8-938a-90f1dadeb5d3.m3u8', {
    logo: L.picapiedra247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('LaPanteraRosa247.lat', 'La Pantera Rosa 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/3659cdc4-0fea-41b1-a285-ed37dbdcec59.m3u8', {
    logo: L.panteraRosa247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Coraje247.lat', 'Coraje el Perro Cobarde 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/60b6027c-66a9-45ca-a0d9-1c7b3266addc.m3u8', {
    logo: L.coraje247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('LaCasaDeLosDibujos247.lat', 'La Casa de los Dibujos 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/08c3879c-e89b-423f-974f-fac33e8082e7.m3u8', {
    logo: L.casaDibujos247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('BobEsponja247.lat', 'Bob Esponja 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/516a51d8-4fe7-4070-b7b9-49603af21e23.m3u8', {
    logo: L.bobEsponja247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('HeyArnold247.lat', 'Hey Arnold 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/bd5abb06-583b-48e2-86de-de65a7e74b7a.m3u8', {
    logo: L.heyArnold247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('JohnnyBravo247.lat', 'Johnny Bravo 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/1a77521a-e915-4446-ba81-ca68db86fd86.m3u8', {
    logo: L.johnnyBravo247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Rugrats247.lat', 'Rugrats 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/f88dfa69-738f-4499-b837-eed85a1fe4dc.m3u8', {
    logo: L.rugrats247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('LosPitufos247.lat', 'Los Pitufos 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/438dfab4-40ca-4354-9d7f-ae3c44acb1d3.m3u8', {
    logo: L.pitufos247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Doraemon247.lat', 'Doraemon 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/bc728e81-a1ba-42a9-b6b1-0f7e0690fcb9.m3u8', {
    logo: L.doraemon247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('EdEddYEddy247.lat', 'Ed, Edd y Eddy 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/46ad1524-468a-4f7e-88ee-7ac2296dbc28.m3u8', {
    logo: L.edEddEddy247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('PinguinosMadagascar247.lat', 'Los Pingüinos de Madagascar 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/cb987c18-7f6a-4d0b-98e6-fc71debfebde.m3u8', {
    logo: L.pinguinos247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Patoaventuras247.lat', 'Patoaventuras 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/a7b9ce14-aaf4-4864-9a43-b80e138e568c.m3u8', {
    logo: L.patoaventuras247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('PeppaPig247.lat', 'Peppa Pig 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/0e0852b8-8710-48cc-bb39-b759d8e1e33a.m3u8', {
    logo: L.peppaPig247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('ChicasSuperPoderosas247.lat', 'Las Chicas Super Poderosas 24/7', 'Infantiles y Juveniles', '/api/nuvia-stream/e3ae1734-a88d-47bd-aca1-d26fffe8ea21.m3u8', {
    logo: L.chicasSuper247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  }),
  entry('Dinosaurios247.lat', 'Dinosaurios 24/7', 'Estilo de Vida y Variedades', '/api/nuvia-stream/89eb3a43-b176-4ba7-a26c-60f2395d09dd.m3u8', {
    logo: L.dinosaurios247, country: 'LAT', extra: { server: 'Nuvia 24/7', quality: '720p' }
  })
];

/**
 * Returns { rank, name, group, isPrincipal } if channel matches one of the canonical lineup slots,
 * keeping explicit AR/LatAm/International curated feeds while excluding foreign unrelated clones.
 */
export function matchLineup66Slot(ch) {
  if (!ch) return null;
  const rawName = String(ch.name || ch.rawName || '').trim();
  const tvgId = String(ch.tvgId || '').toLowerCase();
  const tvgCountry = String(ch.tvgCountry || '').toUpperCase();

  // Exclude unrelated regional non-LatAm variants (e.g. Warner TV CZ, Discovery Channel Indonesia, Rai 2/3/4/5)
  if (
    /\.(gr|cz|pl|ro|tr|pt|au|nl|ua|be|bg|hu|jp|pk|id|ir|se|dk|no|ca)$/i.test(tvgId) ||
    /\b(united states|uk|spain|espana|greece|mexico|colombia|chile|peru|uruguay|paraguay|ecuador|bolivia|venezuela|east|west|asia|black|crime|classic)\b/i.test(
      rawName
    )
  ) {
    if (!/dsports uruguay|mtv classic/i.test(rawName)) {
      return null;
    }
  }
  if (/\.it$/i.test(tvgId) && !/^raiitalia\.it$/i.test(tvgId)) {
    return null;
  }
  if (/\.fr$/i.test(tvgId) && !/^(france24spanish|euronewsspanish|tv5mondelatinamerica|dreamworkschannel)\.fr$/i.test(tvgId)) {
    return null;
  }
  if (/\.de$/i.test(tvgId) && !/^dwespanol\.de$/i.test(tvgId)) {
    return null;
  }
  if (/\.uk$/i.test(tvgId) && !/^(bbcnews|babytv)\.uk$/i.test(tvgId)) {
    return null;
  }
  if (/\.es$/i.test(tvgId) && !/^(tveinternacionalamerica|tvestar|antena3|axn)\.es$/i.test(tvgId)) {
    return null;
  }
  if (/\.ru$/i.test(tvgId) && !/^rtenespanol\.ru$/i.test(tvgId)) {
    return null;
  }

  // Exclude pure US English .us feeds unless explicitly LatinAmerica/South/Espanol or AR/curated US cable
  if (
    tvgId &&
    /\.us$/i.test(tvgId) &&
    tvgCountry !== 'AR' &&
    !/(latinamerica|latam|south|espanol|argentina|cnn|bloomberg|nbc|golfchannel|nbatv|hbo|universal|paramount|tooncast|foodnetwork|lifetime|mtv|htv|vh1|ewtn|syfy|tlc|discoveryscience|discoveryworld|discoveryhomeandhealth|amc|tcm|cinemax|cinecanal|comedycentral|cartoonnetwork|cartoonito|nickelodeon|nickjr|discoverykids|investigationdiscovery|animalplanet|discoveryturbo|history|fx|axn|studiouniversal|tnt|warner|starchannel|usanetwork|espn|dsports)/i.test(
      tvgId
    ) &&
    !/(latin america|argentina|espanol|south|sur)/i.test(rawName)
  ) {
    return null;
  }

  for (const spec of LINEUP_66_SPECS) {
    if (spec.re.test(rawName)) {
      return spec;
    }
  }
  return null;
}
