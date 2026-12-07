import enrichment from './nearby-visit-enrichment.json';

type Locale = 'es' | 'en' | 'zh';
export type VisitNotes = { experience: string; stay: string; faq: { q: string; a: string }[] };

export const NEARBY_VISIT_NOTES: Record<string, Record<Locale, VisitNotes>> = enrichment;

const atlasRatings: Record<string, { id: number; score: string }> = {
  'centro-cultural-teopanzolco': { id: 3089, score: '4.7' },
  'museo-juan-soriano': { id: 3070, score: '4.4' },
  'centro-cultural-pedro-lopez-elias': { id: 3087, score: '4.9' },
  'dilao-campo-escultorico': { id: 3097, score: '5.0' },
  xochicalco: { id: 3065, score: '4.5' },
  chalcatzingo: { id: 3081, score: '4.8' },
  'museo-ciudad-cuernavaca': { id: 3117, score: '5.0' },
  'museo-arte-indigena-contemporaneo': { id: 3084, score: '4.6' },
  'balneario-santa-isabel': { id: 3069, score: '3.9' },
  'hurricane-harbor-oaxtepec': { id: 3045, score: '3.5' },
};

export function getNearbyRating(slug: string, locale: Locale) {
  const rating = atlasRatings[slug];
  if (!rating) return;
  const source = {
    es: 'Tripadvisor · Atlas Turístico de Morelos, consultado el 7 dic. 2026',
    en: 'Tripadvisor · Morelos Tourism Atlas, accessed Dec 7, 2026',
    zh: 'Tripadvisor · 莫雷洛斯州旅游图册，2026 年 12 月 7 日查阅',
  }[locale];
  return {
    score: `${rating.score}/5`,
    source,
    href: `https://atlasturistico.morelos.gob.mx/recursos/${rating.id}/detalle-html/`,
  };
}

const precautions: Record<string, Record<Locale, string>> = {
  inah: {
    es: 'Camina por los pasos abiertos y observa las estructuras desde las áreas señalizadas. En los tramos de piedra, deja libre el paso al detenerte.',
    en: 'Use open paths and view the structures from marked areas. Keep the way clear when you stop on stone paths.',
    zh: '沿开放线路行走，从标识区域观察遗址。石路上停下来拍照或休息时，给同行游客留出通道。',
  },
  church: {
    es: 'Deja libre el acceso al templo y mantén el silencio durante el culto. Pregunta antes de fotografiar el interior.',
    en: 'Keep the church entrance clear and stay quiet during worship. Ask before photographing the interior.',
    zh: '保持礼拜入口畅通，宗教活动期间轻声参观。拍摄室内前先向堂区人员询问。',
  },
  museum: {
    es: 'Lee las normas de fotografía y deja espacio frente a vitrinas y puertas para quien esté recorriendo la sala.',
    en: 'Check the photography rules and leave clear space by display cases and doorways for other visitors.',
    zh: '先看展厅的摄影规定，在玻璃展柜和门口停留时给其他游客留出通道。',
  },
  town: {
    es: 'Recorre a pie las calles del centro y cruza en esquinas con buena visibilidad. Acuerda un punto de encuentro en la plaza.',
    en: 'Walk the central streets and cross at corners with good visibility. Pick a meeting point in the plaza.',
    zh: '步行走老城街区，在视线开阔的路口过街。多人同行可提前约好广场上的集合点。',
  },
  water: {
    es: 'Lee los avisos de cada zona de baño. Elige un punto de reunión visible y mantén supervisión activa de los menores junto al agua.',
    en: 'Read the signs at each bathing area. Choose a visible meeting point and supervise children actively near water.',
    zh: '先看各戏水区的现场标示，选一处好辨认的集合点。在水边活动时持续照看儿童。',
  },
  path: {
    es: 'Al detenerte para observar o fotografiar, busca un ensanche firme del camino. Respeta los tramos cerrados y vuelve por el recorrido señalizado.',
    en: 'Use firm, wider areas of the path for photo and observation stops. Respect closures and return along marked paths.',
    zh: '观察或拍照时找步道宽阔且稳固的位置。避开已关闭路段，沿标识路线返回。',
  },
};

const precautionAreas: Record<string, string> = {
  'teopanzolco-cuernavaca': 'inah', 'el-tepozteco': 'inah',
  'ex-convento-natividad-tepoztlan': 'church', 'catedral-cuernavaca': 'church',
  'palacio-de-cortes': 'museum', 'museo-robert-brady': 'museum', 'museo-arte-popular-morelos': 'museum',
  'hurricane-harbor-oaxtepec': 'water', 'balneario-santa-isabel': 'water', 'parque-ecoturistico-palmira': 'water',
};

export function getNearbyPrecaution(slug: string, group: string | undefined, locale: Locale) {
  const area = precautionAreas[slug] || (group === 'university' || group === 'citymuseum' ? 'museum' : group);
  return (precautions[area ?? ''] || precautions.path)[locale];
}
