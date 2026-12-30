'use client';

import { useLocale, useMessages, useTranslations } from 'next-intl';
import { TOPIC_KEYS } from '@/lib/topic-seo';

type NearbyCard = { slug: string; title: string; image: string; location: string };

export default function TopicLinks({ places }: { places: NearbyCard[] }) {
  const locale = useLocale();
  const t = useTranslations('topics');
  const messages = useMessages() as any;
  const topics = TOPIC_KEYS.map((k) => ({
    key: k,
    title: messages?.topics?.[k]?.title || k,
  }));
  const nearby = {
    es: { heading: 'Lugares cercanos para combinar la visita', description: 'Lugares de interés en los alrededores y excursiones por Morelos y el Estado de México. Organiza el transporte por separado.', lake: 'Laguna de Zempoala · lago principal', church: 'Parroquia de San Juan Bautista · Huitzilac' },
    en: { heading: 'Nearby places to explore', description: 'Nearby sights and regional day trips in Morelos and the State of Mexico. Plan transport to each destination.', lake: 'Laguna de Zempoala · main lake', church: 'San Juan Bautista Parish · Huitzilac' },
    zh: { heading: '周边游览', description: '从国家公园周边到莫雷洛斯州、墨西哥州的文化与自然景点，前往各地请单独安排交通。', lake: 'Laguna de Zempoala · 国家公园主湖', church: 'San Juan Bautista · Huitzilac 历史教堂' },
  }[locale as 'es' | 'en' | 'zh'] || { heading: 'Nearby places', description: '', lake: 'Laguna de Zempoala', church: 'San Juan Bautista Parish' };

  return (
    <section className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-12" id="nearby-attractions">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3 text-center" style={{ color: 'var(--text-primary)' }}>{nearby.heading}</h2>
          <p className="text-center mb-6 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>{nearby.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {([['laguna-zempoala', nearby.lake, '/gallery/lagunas-zempoala-park-scene-1.jpg'], ['parroquia-san-juan-bautista-huitzilac', nearby.church, 'https://exploramorelos.com/wp-content/uploads/2020/09/huitzilac-001-ret-1920x1024.jpg']] as const).map(([slug, label, image]) => <a key={slug} href={`/${locale}/${slug}`} className="block rounded-2xl p-5 transition-all hover:-translate-y-0.5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)', color: 'var(--text-primary)' }}><img src={image} alt={label} loading="lazy" referrerPolicy="no-referrer" onError={(event) => { if (slug === 'parroquia-san-juan-bautista-huitzilac' && event.currentTarget.dataset.fallback !== 'used') { event.currentTarget.dataset.fallback = 'used'; event.currentTarget.src = 'https://static.wixstatic.com/media/66e22b_3d54755070e3464f91b6058917f8088c~mv2.jpg'; } }} className="w-full h-36 object-cover rounded-lg mb-3"/><span className="font-display font-semibold text-lg">{label}</span><p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>{messages?.topics?.[slug]?.subtitle}</p></a>)}
            {places.map((place) => <a key={place.slug} href={`/${locale}/nearby/${place.slug}`} className="block rounded-2xl p-5 transition-all hover:-translate-y-0.5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)', color: 'var(--text-primary)' }}><img src={place.image} alt={place.title} loading="lazy" className="w-full h-36 object-cover rounded-lg mb-3"/><span className="font-display text-base font-semibold">{place.title}</span><p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{place.location}</p></a>)}
          </div>
        </div>
        <h2
          className="font-display text-2xl sm:text-3xl font-semibold mb-6 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('guidesTitle')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a href={`/${locale}/travel-map`} className="rounded-2xl p-5 text-base font-semibold transition-all hover:-translate-y-0.5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)', color: 'var(--text-primary)' }}>
            {locale === 'zh' ? '五条主题路线地图' : locale === 'en' ? 'Map of five themed routes' : 'Mapa de cinco rutas temáticas'}
          </a>
          {topics.map((tp) => (
            <a
              key={tp.key}
              href={`/${locale}/${tp.key}`}
              className="rounded-2xl p-5 transition-all hover:-translate-y-0.5"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="text-base font-semibold">{tp.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
