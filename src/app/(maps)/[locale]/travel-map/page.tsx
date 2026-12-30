import { setRequestLocale } from 'next-intl/server';
import { topicMetadata } from '@/lib/topic-seo';
import guide from './guide.json';

type Props = { params: Promise<{ locale: string }> };
const language = (s: string): keyof typeof guide.copy => s === 'en' || s === 'zh' ? s : 'es';
const colors = ['#874125', '#23623f', '#135791', '#722c73', '#805d07'];
const conanp = 'https://descubreanp.conanp.gob.mx/es/conanp/ANP/_rid/c7829721a8324b0ea29cb5ef322c9671/_mto/3/_wst/maximized?imp_act=imp_step3&suri=97';

export async function generateMetadata({ params }: Props) {
  const l = language((await params).locale);
  const t = guide.copy[l];
  return topicMetadata(l, 'travel-map', t.title, t.description);
}

export default async function TravelMap({ params }: Props) {
  const l = language((await params).locale);
  setRequestLocale(l);
  const t = guide.copy[l];
  return <main className="mx-auto max-w-3xl px-5 py-10 leading-relaxed space-y-7" style={{color:'var(--text-primary)', overflowWrap:'anywhere'}}>
    <nav className="flex flex-wrap gap-5 underline">
      <a href={'/'+l}>← {t.home}</a>
      {Object.entries({es:'Español',en:'English',zh:'中文'}).map(([lang,label]) =>
        <a key={lang} href={'/'+lang+'/travel-map'} lang={lang} aria-current={lang===l?'page':undefined}>{label}</a>)}
    </nav>
    <h1 className="font-display text-3xl sm:text-5xl font-semibold">{t.title}</h1>
    <p>{t.intro}</p>
    <figure>
      <svg viewBox="0 0 360 260" role="img" aria-label={t.map} className="w-full rounded-2xl" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="260" fill="#faf4e6"/>
        <path d="M0 23Q50 10 90 24T206 30L270 94 226 140 157 121 98 162 0 109Z" fill="#dce6ce"/>
        <path d="M8 57Q28 23 51 42T95 50Q109 67 69 77T8 57" fill="#87c4cc"/>
        <path d="M33 59q9 -4 18 0t18 0M41 66q9 -4 18 0" fill="none" stroke="white" strokeWidth="2"/>
        <path d="M48 43Q97 55 154 111T125 218Q180 201 285 154" stroke="#bbad93" strokeWidth="8" fill="none"/>
        <path d="M7 176l21 -29 12 16 30 -41 27 43M222 94l20 -32 15 21 18 -30 27 41" stroke="#96a17c" strokeWidth="3" fill="none"/>
        <g fill="#343e34" fontSize="14" fontWeight="600">
          <text x="12" y="19">Zempoala</text><text x="154" y="95">Huitzilac</text>
          <text x="237" y="135">Tepoztlán</text><text x="79" y="248">Cuernavaca</text>
          <text x="325" y="23">N</text><path d="M330 28l-7 23 7 -5 7 5Z"/>
        </g>
        {[[111,217,162,206,194,220],[100,47,94,85,45,95],[154,111,119,76,48,43],[88,195,146,180,201,188],[285,154,312,167,241,190]].map(([x,y,u,v,a,b],i)=>
          <g key={i} fill={colors[i]}>
            <path d={`M${x} ${y}L${u} ${v}L${a} ${b}`} stroke={colors[i]} strokeWidth="3" strokeDasharray="5 4" fill="none"/>
            <circle cx={u} cy={v} r="4"/><circle cx={a} cy={b} r="5"/>
            <circle cx={x} cy={y} r="12"/><text x={x} y={y+5} textAnchor="middle" fill="white" fontSize="15">{i+1}</text>
          </g>)}
      </svg>
      <figcaption className="my-3">{t.map}</figcaption>
      {guide.routes.map((r,i)=><a key={i} className="flex gap-3 items-center min-h-12 underline" href={'#r'+i}>
        <span className="rounded-full w-7 text-center text-white" style={{background:colors[i]}}>{i+1}</span>{r.title[l]} · {r.duration[l]}
      </a>)}
    </figure>
    <aside className="space-y-3">
      <h2 className="text-2xl font-semibold">{t.tips}</h2>
      <p>{t.notice}</p><p>{t.road}</p><p>{t.kit}</p>
      <div className="flex gap-4 flex-wrap underline">
        <a href={conanp}>CONANP · {t.travel}</a>
        <a href="https://www.conanp.gob.mx/que_hacemos/pdf/programas_manejo/PM_LagunasZempoala.pdf">{t.rules} (PDF)</a>
        <a href="https://lugares.inah.gob.mx/es/node/4999">INAH · Palacio de Cortés</a>
        <a href="https://lugares.inah.gob.mx/es/node/4327">INAH · Tepoztlán</a>
        <a href="https://atlasturistico.morelos.gob.mx/ficha/dilao-campo-escultorico/">Morelos · Dilao</a>
      </div>
    </aside>
    {guide.routes.map((r,i)=><section id={'r'+i} key={i} style={{borderTop:'4px solid '+colors[i]}} className="pt-5 space-y-4">
      <h2 className="font-display text-2xl font-semibold">{i+1}. {r.title[l]} · {r.duration[l]}</h2>
      <p>{r.intro[l]}</p>
      <ol className="list-decimal pl-5 space-y-4">
        {r.stops.map(s=><li key={s.path}>
          <a className="underline font-semibold" href={'/'+l+s.path}>{s.name[l]}</a> · {s.min} {l==='zh'?'分钟':'min'}
          <p>{s.detail[l]}</p>
        </li>)}
      </ol>
    </section>)}
    <h2 className="text-2xl font-semibold">{t.faq}</h2>
    {[[t.q1,t.a1],[t.q2,t.a2],[t.q3,t.a3],[t.q4,t.a4]].map(([q,a])=>
      <details key={q}><summary className="cursor-pointer font-semibold">{q}</summary><p>{a}</p></details>)}
  </main>;
}
