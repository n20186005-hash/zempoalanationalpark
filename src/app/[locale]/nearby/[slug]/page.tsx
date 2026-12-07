import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { NEARBY_PLACES } from '@/lib/nearby-places';
import { SITE_URL } from '@/lib/site';
import { NEARBY_EDITORIAL } from '@/lib/nearby-editorial';
import { NEARBY_VISITOR_FACTS } from '@/lib/nearby-visitor-facts';
import { REGIONAL_GUIDES } from '@/lib/regional-guides';
import { getNearbyPrecaution, getNearbyRating, NEARBY_VISIT_NOTES } from '@/lib/nearby-visit-details';

const detailPhoto = {
  'museo-arte-popular-morelos': {
    src: '/nearby/museo-arte-popular-morelos-collection.webp',
    source: 'https://commons.wikimedia.org/wiki/File:Mascaras_talladas_en_madera_en_el_MMAPO.jpg',
    caption: { es: 'Máscaras de madera expuestas en el MMAPO', en: 'Carved wooden masks on view at MMAPO', zh: '馆内展出的木雕面具' },
  },
};

const wording = {
  es: { home: 'Inicio', nearby: 'Lugares cercanos', info: 'Información básica', type: 'Tipo de atractivo', address: 'Dirección', access: 'Acceso', manager: 'Acerca del lugar y su administración', open: 'Horarios', fee: 'Tarifas', transport: 'Cómo llegar', feature: 'Descubre sus atractivos', walk: 'Recorrido recomendado', photo: 'Puntos para fotografiar', advice: 'Consejos de visita', stay: 'Alojamiento cercano', reviews: 'Opiniones', reviewText: 'Lee las experiencias y valoraciones de los visitantes en la ficha de este lugar en Google Maps.', source: 'Fuente de información', map: 'Ver este lugar en Google Maps', regional: 'Esta visita se realiza por separado de las lagunas del parque nacional.', history: 'Contexto histórico', detail: 'Arquitectura, paisaje y detalles', faq: 'Preguntas frecuentes', route: 'Paseo paso a paso', explore: 'Explora el lugar', tips: 'Planifica la visita', duration: 'Tiempo sugerido', location: 'Ubicación', rating: 'Opiniones en Google Maps', reviewLink: 'Leer opiniones', guide: 'Guía de acceso y dirección', official: 'Consultar fuente de horarios y tarifas' },
  en: { home: 'Home', nearby: 'Nearby places', info: 'Visitor information', type: 'Place type', address: 'Address', access: 'Access', manager: 'About this place and its management', open: 'Opening hours', fee: 'Admission', transport: 'Getting there', feature: 'Discover the highlights', walk: 'Suggested visit', photo: 'Photography viewpoints', advice: 'Visitor tips', stay: 'Where to stay', reviews: 'Visitor reviews', reviewText: 'Read visitors’ experiences and ratings on this specific place’s Google Maps listing.', source: 'Information source', map: 'View this place in Google Maps', regional: 'This is a separate excursion from the national park lakes.', history: 'Historical background', detail: 'Architecture and what to observe', faq: 'Frequently asked questions', route: 'Step-by-step walk', explore: 'Explore the place', tips: 'Plan your visit', duration: 'Suggested time', location: 'Location', rating: 'Google Maps reviews', reviewLink: 'Read reviews', guide: 'Directions and location', official: 'Check official opening and price details' },
  zh: { home: '首页', nearby: '周边景点', info: '基本资料', type: '景点类型', address: '具体地址', access: '交通与入口', manager: '关于景点与管理主体', open: '开放时间', fee: '门票与费用', transport: '交通方式', feature: '发现景点魅力', walk: '推荐游览路线', photo: '拍摄机位', advice: '游览须知', stay: '周边住宿', reviews: '游客评价', reviewText: '可通过该景点独立的 Google Maps 地点页面阅读游客体验和评分。', source: '资料来源', map: '在 Google Maps 查看此景点', regional: '这是需要单独安排行程的周边景点，与国家公园湖泊不在同一步行线路。', history: '历史背景', detail: '建筑特色与观察重点', faq: '常见问答', route: '分步游览路线', explore: '探索景点', tips: '游览建议', duration: '建议游览时长', location: '所在地', rating: 'Google Maps 游客评价', reviewLink: '查看评价', guide: '交通指南与位置', official: '核对官方开放与票价信息' }
};

// The source dataset retains local Spanish access notes; visitor-facing copy uses the selected language.
const managementNames: Record<string, Record<'es' | 'en' | 'zh', string>> = {
  'jardin-borda-cuernavaca': { es: 'Centro Cultural Jardín Borda / Secretaría de Cultura de Morelos', en: 'Jardín Borda Cultural Centre / Morelos Ministry of Culture', zh: 'Jardín Borda 文化中心／莫雷洛斯州文化部门' },
  'teopanzolco-cuernavaca': { es: 'Instituto Nacional de Antropología e Historia (INAH)', en: 'National Institute of Anthropology and History (INAH)', zh: '墨西哥国家人类学与历史研究所（INAH）' },
  'ex-convento-natividad-tepoztlan': { es: 'INAH (museo) / comunidad parroquial (templo)', en: 'INAH (museum) / parish community (church)', zh: 'INAH（博物馆）／地方堂区（教堂）' },
  'el-tepozteco': { es: 'INAH, zona arqueológica', en: 'INAH, archaeological site', zh: 'INAH 考古遗址管理部门' },
  'palacio-de-cortes': { es: 'Instituto Nacional de Antropología e Historia (INAH)', en: 'National Institute of Anthropology and History (INAH)', zh: '墨西哥国家人类学与历史研究所（INAH）' },
  'catedral-cuernavaca': { es: 'Diócesis de Cuernavaca', en: 'Diocese of Cuernavaca', zh: 'Cuernavaca 天主教教区' },
  'museo-robert-brady': { es: 'Museo Robert Brady', en: 'Robert Brady Museum', zh: 'Robert Brady 博物馆' },
  'museo-arte-popular-morelos': { es: 'Museo Morelense de Arte Popular / instituciones culturales de Morelos', en: 'Morelos Folk Art Museum / Morelos cultural institutions', zh: '莫雷洛斯民间艺术博物馆／州文化机构' },
  'parque-ecologico-chapultepec': { es: 'Administración del Parque Estatal Urbano Barranca de Chapultepec / Gobierno de Morelos', en: 'Chapultepec Urban Ravine State Park administration / Morelos government', zh: 'Chapultepec 州立城市峡谷公园管理处／莫雷洛斯州政府' }
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = NEARBY_PLACES.find(p => p.slug === slug);
  if (!place) return {};
  const cover = detailPhoto[slug as keyof typeof detailPhoto];
  const l = (locale === 'zh' || locale === 'en' ? locale : 'es') as 'es' | 'en' | 'zh';
  const current = `${SITE_URL}/${locale}/nearby/${slug}`;
  return { title: `${place.text[l].title} | Lagunas de Zempoala`, description: place.text[l].subtitle + '. ' + place.text[l].overview,
    alternates: { canonical: current, languages: { 'es-MX': `${SITE_URL}/es/nearby/${slug}`, en: `${SITE_URL}/en/nearby/${slug}`, 'zh-CN': `${SITE_URL}/zh/nearby/${slug}`, 'x-default': `${SITE_URL}/es/nearby/${slug}` } },
    openGraph: { title: place.text[l].title, description: place.text[l].subtitle, url: current, images: [new URL(cover?.src || place.image, SITE_URL).href] } };
}

export default async function NearbyPlacePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const place = NEARBY_PLACES.find(p => p.slug === slug);
  if (!place || !['es', 'en', 'zh'].includes(locale)) notFound();
  const cover = detailPhoto[slug as keyof typeof detailPhoto];
  setRequestLocale(locale);
  const l = locale as 'es' | 'en' | 'zh';
  const t = wording[l], d = place.text[l];
  const regional = REGIONAL_GUIDES.find((guide) => guide.place.slug === slug);
  const editorial = (regional?.editorial || NEARBY_EDITORIAL[slug])?.[l];
  const notes = NEARBY_VISIT_NOTES[slug]?.[l];
  const questions = [...(editorial?.faq || []), ...(notes?.faq || [])].filter((item, index, list) => list.findIndex((question) => question.q === item.q) === index);
  const rating = getNearbyRating(slug, l);
  const charm = {
    es: { title: 'Descubre el lugar', history: 'Historia y contexto', architecture: 'Arquitectura y paisaje', core: 'Qué hacer durante la visita', townManager: `Espacios públicos del centro: ${regional?.management[l]}.` },
    en: { title: 'Discover the attraction', history: 'History and context', architecture: 'Architecture and landscape', core: 'What to do during your visit', townManager: `Public spaces in the historic centre: ${regional?.management[l]}.` },
    zh: { title: '发现景点魅力', history: '历史与背景', architecture: '建筑与景观', core: '核心游览体验', townManager: `老城公共空间由${regional?.management[l]}管理。` },
  }[l];
  const facts = regional?.facts || NEARBY_VISITOR_FACTS[slug];
  const nearbyLinks = NEARBY_PLACES.filter((candidate) => candidate.slug !== slug && candidate.city === place.city).slice(0, 4);
  const mapsSearch = 'https://www.google.com/maps/search/?api=1&query=';
  const reviewUrl = mapsSearch + encodeURIComponent(place.map);
  const mapUrl = regional?.coordinates ? mapsSearch + encodeURIComponent(regional.coordinates) : reviewUrl;
  const address = slug === 'palacio-de-cortes' && l !== 'es' ? place.address.replace(' (entrada por Jardín Juárez)', l === 'en' ? ' (entrance via Jardín Juárez)' : '（从 Jardín Juárez 进入）') : place.address;
  const management = regional?.management[l] || managementNames[slug]?.[l] || place.manager;
  const about = {
    es: { title: `Acerca de ${d.title}`, manager: `Gestión del lugar: ${management}.`, listing: 'Buscar por nombre en Google Maps' },
    en: { title: `About ${d.title}`, manager: `Site management: ${management}.`, listing: 'Find this place by name in Google Maps' },
    zh: { title: `关于${d.title}`, manager: `这里由${management}负责管理。`, listing: '按景点名称在 Google Maps 搜索' },
  }[l];
  const region = regional?.region[l] || (l === 'zh' ? '莫雷洛斯州' : 'Morelos');
  const cards = [[t.type, facts?.category[l] || d.title], [t.address, address], [t.location, `${place.city}, ${region}`], [t.duration, facts?.duration[l] || d.walk], [t.access, facts?.arrival[l] || d.walk], [t.manager, management]];
  const opening = facts?.hours[l] || place.access;
  const transportText = facts?.arrival[l] || place.access;
  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="mb-10"><h2 className="font-display text-2xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h2><div className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</div></section>;
  const jsonLd = { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: d.title, inLanguage: locale, description: d.overview, image: new URL(cover?.src || place.image, SITE_URL).href, address: { '@type': 'PostalAddress', streetAddress: address, addressLocality: place.city, addressRegion: regional?.region.es || 'Morelos', addressCountry: 'MX' }, url: `${SITE_URL}/${locale}/nearby/${slug}`, hasMap: mapUrl };
  return <main className="section-padding" style={{ paddingTop: '7rem' }}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <article className="max-w-3xl mx-auto px-4">
      <nav className="mb-8 text-sm" style={{ color: 'var(--text-muted)' }}><a href={`/${locale}`} className="underline">{t.home}</a> / <a href={`/${locale}#nearby-attractions`} className="underline">{t.nearby}</a> / {d.title}</nav>
      <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{d.title}</h1>
      <p className="text-lg mb-5" style={{ color: 'var(--text-secondary)' }}>{d.subtitle}</p>
      <div className="flex flex-wrap gap-3 mb-9 text-sm"><span className="rounded-full px-4 py-3" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>{place.city}, {region}</span><span className="rounded-full px-4 py-3" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>{opening}</span><a className="rounded-full px-4 py-3 underline" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }} href={rating?.href || reviewUrl} target="_blank" rel="noopener noreferrer">{rating ? `${rating.score} · Tripadvisor` : t.rating}</a><a className="rounded-full px-4 py-3 text-white font-semibold" style={{ background: 'var(--accent)' }} target="_blank" rel="noopener noreferrer" href={mapUrl}>{t.map}</a></div>
      <figure className="rounded-2xl overflow-hidden mb-10" style={{ border: '1px solid var(--border-color)' }}><img src={cover?.src || place.image} alt={cover?.caption[l] || d.title} className="w-full max-h-[460px] object-cover" /><figcaption className="text-xs p-3" style={{ color: 'var(--text-muted)' }}>{cover?.caption[l] || d.title} · <a className="underline" href={cover?.source || place.imageSource} rel="noopener noreferrer" target="_blank">{t.source}</a></figcaption></figure>
      <Section title={t.explore}><p>{d.overview}</p></Section>
      <Section title={t.tips}><p>{d.advice}</p><p className="mt-3">{facts?.duration[l]}</p></Section>
      <Section title={t.feature}><p>{d.highlights}</p></Section>
      <section aria-labelledby="about-attraction" className="rounded-2xl p-6 mb-10" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
        <h2 id="about-attraction" className="font-display text-2xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{about.title}</h2>
        <p className="font-semibold mb-3">{regional?.isHistoricCentre ? charm.townManager : about.manager}</p>
        <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{editorial?.about || d.overview}</p>
        <a className="underline text-sm mt-3 inline-block" href={place.source} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{t.source}</a>
      </section>
      <Section title={t.info}>
        <table className="w-full table-fixed text-sm">
          <tbody>
            {cards.map(([label, value]) => (
              <tr key={label} className="border-b align-top" style={{ borderColor: 'var(--border-color)' }}>
                <th scope="row" className="w-2/5 sm:w-1/3 py-3 pr-4 text-start font-semibold" style={{ color: 'var(--text-primary)' }}>{label}</th>
                <td className="py-3 break-words">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Section title={t.open}><p>{opening}</p><a className="underline text-sm mt-3 inline-block" href={facts?.reference || place.source} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{t.official}</a></Section>
      <Section title={t.fee}><p>{facts?.fee[l] || place.admission}</p></Section>
      <Section title={t.transport}><p>{transportText}</p></Section>
      <Section title={charm.title}>
        <div className="space-y-5">
          {NEARBY_EDITORIAL[slug]?.[l] && <>
            <div><h3 className="font-semibold mb-2">{charm.history}</h3><p>{NEARBY_EDITORIAL[slug][l].history}</p></div>
            <div><h3 className="font-semibold mb-2">{charm.architecture}</h3><p>{NEARBY_EDITORIAL[slug][l].details}</p></div>
          </>}
          {notes && <div><h3 className="font-semibold mb-2">{charm.core}</h3><p>{notes.experience}</p></div>}
        </div>
      </Section>
      <Section title={t.route}>
        {!regional && <p className="mb-3">{d.walk}</p>}
        <ol className="list-decimal pl-6 space-y-3">
          {editorial?.route.map((step, i) => <li key={i}>{step}</li>)}
        </ol>
      </Section>
      <Section title={t.advice}><p>{getNearbyPrecaution(slug, regional?.group, l)}</p><p className="mt-3">{t.regional}</p></Section>
      <Section title={t.photo}><p>{d.photo}</p></Section>
      {regional?.extraPhoto && (
        <figure className="rounded-2xl overflow-hidden mb-10" style={{ border: '1px solid var(--border-color)' }}>
          <img src={regional.extraPhoto.src} alt={`${d.title} · ${regional.extraPhoto.caption[l]}`} loading="lazy" className="w-full max-h-[460px] object-cover" />
          <figcaption className="text-xs p-3" style={{ color: 'var(--text-muted)' }}>{regional.extraPhoto.caption[l]} · <a className="underline" href={regional.extraPhoto.source} target="_blank" rel="noopener noreferrer">{t.source}</a></figcaption>
        </figure>
      )}
      <Section title={t.stay}><p>{notes?.stay || regional?.stay[l] || place.stay}</p></Section>
      <section className="mb-10"><h2 className="font-display text-2xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{t.reviews}</h2>{rating && <p className="mb-3"><strong>{rating.score}</strong> · <a className="underline" href={rating.href} target="_blank" rel="noopener noreferrer">{rating.source}</a></p>}<p className="mb-3" style={{ color: 'var(--text-secondary)' }}>{t.reviewText}</p><a className="underline" href={reviewUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{t.reviewLink} · {d.title}</a></section>
      <section className="rounded-2xl p-6" style={{ background: 'var(--bg-tertiary)' }}><h2 className="font-display text-2xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{t.guide}</h2><p className="mb-3">{address}</p><p className="mb-3 text-sm" style={{ color: 'var(--text-secondary)' }}>{transportText}</p><a className="underline" href={mapUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{t.map}</a>{regional?.coordinates && <p className="mt-3 text-sm"><a className="underline" href={reviewUrl} target="_blank" rel="noopener noreferrer">{about.listing}</a></p>}<p className="mt-4 text-sm"><a className="underline" href={place.source} target="_blank" rel="noopener noreferrer">{t.source}</a></p></section>
      {questions.length > 0 && (
        <div className="mt-10">
          <Section title={t.faq}>
            <div className="space-y-3">
              {questions.map(({ q, a }) => (
                <div key={q} className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
                  <h3 className="font-semibold mb-2">{q}</h3>
                  <p className="text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      )}
      {nearbyLinks.length > 0 && <div className="mt-10"><Section title={t.nearby}><ul className="space-y-2">{nearbyLinks.map((candidate) => <li key={candidate.slug}><a className="underline" href={`/${locale}/nearby/${candidate.slug}`}>{candidate.text[l].title}</a></li>)}</ul></Section></div>}
    </article>
  </main>;
}
