import records from './regional-guide-content.json';
import type { NearbyPlace } from './nearby-places';

type Lang = keyof NearbyPlace['text'];

function translated<T>(es: T, en: T, zh: T): Record<Lang, T> {
  return { es, en, zh };
}

const labels = translated(
  { area: 'Estado de México', town: 'Casco histórico', inah: 'Patrimonio del INAH', museum: 'Museo', culture: 'Centro cultural', church: 'Conjunto religioso', private: 'Recinto recreativo', market: 'Mercado municipal', community: 'Centro comunitario', statepark: 'Parque estatal', minutes: 'minutos', schedule: 'Consulta el calendario del recinto antes de salir.', price: 'Consulta las tarifas del recinto para la fecha elegida.', free: 'Entrada libre en el horario ordinario.', openTown: 'Calles y plaza de acceso público. Cada recinto tiene su propio horario.', freeTown: 'Paseo por calles y plaza sin costo. Las visitas interiores tienen condiciones propias.', stay: 'Busca alojamiento en', qTime: '¿Cuánto tiempo conviene dedicarle?', qArrival: '¿Dónde empieza el recorrido?', qAdmission: '¿Cómo funciona la entrada?', qPhoto: '¿Desde dónde tomar fotos?', qVisit: '¿Qué conviene preparar?' },
  { area: 'State of Mexico', town: 'Historic centre', inah: 'INAH heritage site', museum: 'Museum', culture: 'Cultural centre', church: 'Religious complex', private: 'Recreational venue', market: 'Municipal market', community: 'Community centre', statepark: 'State park', minutes: 'minutes', schedule: 'See the venue’s calendar before setting out.', price: 'Check the venue’s admission prices for your date.', free: 'Free entry during regular hours.', openTown: 'The streets and plaza are public. Individual venues set their own hours.', freeTown: 'The public streets and plaza are free to visit. Venues set their own admission terms.', stay: 'Look for accommodation in', qTime: 'How long should I allow?', qArrival: 'Where does the visit start?', qAdmission: 'How does admission work?', qPhoto: 'Where can I take photos?', qVisit: 'What should I plan for?' },
  { area: '墨西哥州', town: '历史中心', inah: 'INAH 管理的文化遗产', museum: '博物馆', culture: '文化中心', church: '宗教建筑群', private: '休闲园区', market: '市集', community: '社区中心', statepark: '州立公园', minutes: '分钟', schedule: '出发前查看场馆日历。', price: '按出行日期查看场馆票价。', free: '常规开放时段免费。', openTown: '街道和广场为公共空间，各场馆有各自的开放时间。', freeTown: '街道和广场免费游览，室内场馆按各自规定入场。', stay: '可在此地寻找住宿', qTime: '建议留出多长时间？', qArrival: '从哪里开始游览？', qAdmission: '如何入场？', qPhoto: '可以在哪里拍照？', qVisit: '出发前要准备什么？' },
);

const managers: Record<string, Record<Lang, string>> = {
  inah: translated('Instituto Nacional de Antropología e Historia (INAH)', 'National Institute of Anthropology and History (INAH)', '墨西哥国家人类学与历史研究所（INAH）'),
  university: translated('Universidad Autónoma del Estado de México (UAEMéx)', 'Autonomous University of the State of Mexico (UAEMéx)', '墨西哥州自治大学（UAEMéx）'),
  citymuseum: translated('Ayuntamiento de Cuernavaca', 'City of Cuernavaca', '库埃纳瓦卡市政府'),
  museum: translated('Secretaría de Cultura de Morelos', 'Morelos Secretariat of Culture', '莫雷洛斯州文化部门'),
  church: translated('Parroquia local de Santiago Apóstol (templo)', 'Local Santiago Apóstol parish (church)', '圣雅各伯地方堂区（教堂）'),
  statepark: translated('Gobierno del Estado de Morelos', 'Government of Morelos', '莫雷洛斯州政府'),
  community: translated('Comunidad indígena de Amatlán de Quetzalcóatl', 'Indigenous community of Amatlán de Quetzalcóatl', '阿马特兰原住民社区'),
  'museo-arte-indigena-contemporaneo': translated('Universidad Autónoma del Estado de Morelos (UAEM)', 'Autonomous University of the State of Morelos (UAEM)', '莫雷洛斯州自治大学（UAEM）'),
  'centro-cultural-teopanzolco': translated('Centro Cultural Teopanzolco / Gobierno de Morelos', 'Teopanzolco Cultural Centre / Government of Morelos', '特奥潘索尔科文化中心／莫雷洛斯州政府'),
  'centro-cultural-pedro-lopez-elias': translated('Fundación Pedro López Elías, A.C.', 'Pedro López Elías Foundation', '佩德罗·洛佩斯·埃利亚斯基金会'),
  'hurricane-harbor-oaxtepec': translated('Six Flags México', 'Six Flags Mexico', '墨西哥六旗乐园'),
};

const transport: Record<string, Record<Lang, string>> = {
  Cuernavaca: translated('Desde Huitzilac baja a Cuernavaca por la carretera federal. En la ciudad, el centro histórico se recorre a pie; para Vista Hermosa o Acapantzingo, toma un taxi al domicilio indicado.', 'From Huitzilac take the federal road down to Cuernavaca. Explore the historic centre on foot and take a taxi to the listed address in Vista Hermosa or Acapantzingo.', '从维齐拉克走联邦公路下山到库埃纳瓦卡。可步行游览老城，前往 Vista Hermosa 或阿卡潘钦戈时，可乘出租车到所列地址。'),
  Tepoztlán: translated('Desde Cuernavaca, toma la carretera hacia Tepoztlán. El mercado se alcanza a pie desde la plaza; para Amatlán o recintos fuera del centro, acuerda también el traslado de regreso.', 'From Cuernavaca take the road towards Tepoztlán. Walk to the market from the plaza and arrange return transport if visiting Amatlán or venues outside the centre.', '从库埃纳瓦卡走通往特波斯特兰的公路。市集可从广场步行抵达，前往阿马特兰或镇中心外的场馆时，记得同时安排返程。'),
  Malinalco: translated('Desde Toluca ve por Tenango del Valle y toma el desvío de Jajalpa a Malinalco. La zona arqueológica y el museo quedan en el entorno de la calle Amajac.', 'From Toluca travel through Tenango del Valle and take the Jajalpa turn-off to Malinalco. The archaeological site and museum are both near Calle Amajac.', '从托卢卡经特南戈德尔巴列，在哈哈尔帕转入马利纳尔科方向。考古遗址和博物馆都在 Amajac 街一带。'),
  Jantetelco: translated('Desde Cuautla sigue la federal 160 hacia Izúcar de Matamoros. Toma el desvío de Hueyapan–Axochiapan y continúa por Santa Clara Montefalco hasta el poblado de Chalcatzingo.', 'From Cuautla follow Federal Highway 160 towards Izúcar de Matamoros. Take the Hueyapan–Axochiapan turn-off and continue via Santa Clara Montefalco to Chalcatzingo village.', '从夸乌特拉沿 160 号联邦公路往伊苏卡尔德马塔莫罗斯方向，在 Hueyapan–Axochiapan 转口离开主路，经圣克拉拉蒙特法尔科到查尔卡钦戈村。'),
};

const schedules: Record<string, string> = {
  'museo-ciudad-cuernavaca': 'https://cuernavaca.gob.mx/?p=61030',
  'museo-arte-indigena-contemporaneo': 'https://www.uaem.mx/sites/default/files/guia-2025-2026-20-comppdfhjFokQadC4.pdf#page=59',
  'hurricane-harbor-oaxtepec': 'https://www.sixflags.com/hurricaneharborox/park-hours',
};

const hours: Record<string, Record<Lang, string>> = {
  'centro-cultural-teopanzolco': translated('Campus de martes a domingo, 08:00–18:00. Funciones según cartelera.', 'Campus Tuesday–Sunday, 08:00–18:00. Performances follow the programme.', '园区周二至周日 08:00–18:00，演出按场次安排。'),
  'museo-juan-soriano': translated('De martes a domingo, 10:00–18:00 según el Atlas Turístico.', 'Tuesday–Sunday, 10:00–18:00, according to the tourism atlas.', '据州旅游图册，周二至周日 10:00–18:00 开放。'),
  'centro-cultural-pedro-lopez-elias': translated('Lunes a viernes, 09:00–19:00; sábado, 09:00–14:00 según el Atlas Turístico.', 'Monday–Friday 09:00–19:00 and Saturday 09:00–14:00, as listed by the tourism atlas.', '据州旅游图册，周一至周五 09:00–19:00，周六 09:00–14:00。'),
  chalcatzingo: translated('Todos los días, 09:00–18:00; último acceso a las 17:00 según el INAH.', 'Daily 09:00–18:00, with last entry at 17:00, according to INAH.', '据 INAH，每日 09:00–18:00，最后入场时间 17:00。'),
  'xochicalco': translated('Todos los días, 09:00–18:00 según el INAH.', 'Daily 09:00–18:00, according to INAH.', '据 INAH，每日 09:00–18:00。'),
  'jardin-etnobotanico': translated('Todos los días, 09:00–16:00 según el INAH.', 'Daily 09:00–16:00, according to INAH.', '据 INAH，每日 09:00–16:00。'),
  'zona-arqueologica-malinalco': translated('De martes a domingo, 10:00–17:00 según el INAH.', 'Tuesday–Sunday, 10:00–17:00, according to INAH.', '据 INAH，周二至周日 10:00–17:00。'),
  'museo-luis-mario-schneider': translated('De martes a domingo, 10:00–18:00 según la UAEMéx.', 'Tuesday–Sunday, 10:00–18:00, according to UAEMéx.', '据墨西哥州自治大学，周二至周日 10:00–18:00。'),
  'museo-ciudad-cuernavaca': translated('Cartelera municipal: martes a viernes, 10:00–17:00; sábados y domingos, 10:00–15:00.', 'City programme: Tuesday–Friday 10:00–17:00 and Saturday–Sunday 10:00–15:00.', '据市政府活动日程，周二至周五 10:00–17:00，周六、周日 10:00–15:00。'),
  'museo-arte-indigena-contemporaneo': translated('La guía universitaria indica atención de 10:00 a 17:00. Consulta el día de visita en la cartelera del museo, teléfono 777 310 5700.', 'The university guide lists 10:00–17:00. Check your date with the museum on 777 310 5700.', '据大学指南，接待时段为 10:00–17:00。出发日请查馆方日程或致电 777 310 5700。'),
  'exconvento-santiago-ocuituco': translated('Atlas Turístico de Morelos: 10:00–15:30, excepto martes. El acceso al templo sigue la programación parroquial.', 'Morelos Tourism Atlas: 10:00–15:30 except Tuesdays. Church access follows the parish schedule.', '据州旅游图册，周二关闭，其余日期 10:00–15:30。教堂内部按堂区安排开放。'),
  'quetzalcoatl-temachitiani': translated('El Atlas Turístico publica atención de 10:00–22:00. Los talleres y recorridos se organizan por reserva.', 'The Tourism Atlas lists service hours of 10:00–22:00. Workshops and walks are arranged by booking.', '据州旅游图册，接待时段为 10:00–22:00。工坊和步行活动按预约安排。'),
  'hurricane-harbor-oaxtepec': translated('Six Flags publica los días y horas de operación por fecha en su calendario.', 'Six Flags publishes opening days and hours by date on its calendar.', '六旗在开园日历中按日期公布开放日与营业时间。'),
  'mercado-municipal-tepoztlan': translated('Todos los días, 08:00–18:00 según el Atlas Turístico. Cada puesto lleva su horario.', 'The tourism atlas lists 08:00–18:00 daily. Individual stalls set their hours.', '州旅游图册列出每日 08:00–18:00，各摊位营业时间自定。'),
};
const fees: Record<string, Record<Lang, string>> = {
  'centro-cultural-teopanzolco': translated('El precio depende de la función.', 'Ticket prices vary by performance.', '票价按演出场次而定。'),
  chalcatzingo: translated('El INAH publica tarifa general de 145 MXN; 80 MXN para nacionales y residentes en México.', 'INAH lists general admission at MXN 145 and MXN 80 for Mexican nationals and residents.', 'INAH 公布的普通门票为 145 墨西哥比索，墨西哥公民及居民为 80 比索。'),
  'xochicalco': translated('Tarifa general publicada por el INAH: 210 MXN. Revisa descuentos en la ficha del sitio.', 'INAH lists general admission at MXN 210. Check the site listing for concessions.', 'INAH 公布的普通门票为 210 墨西哥比索。优惠条件见遗址页面。'),
  'zona-arqueologica-malinalco': translated('El INAH publica tarifa general de 155 MXN; 85 MXN para nacionales y residentes en México.', 'INAH lists general admission at MXN 155 and MXN 85 for Mexican nationals and residents.', 'INAH 公布的普通门票为 155 墨西哥比索，墨西哥公民及居民为 85 比索。'),
  'dilao-campo-escultorico': translated('El Atlas Turístico publica 100 MXN por adulto. Consulta el precio de la actividad si contratas un recorrido guiado.', 'The Tourism Atlas lists MXN 100 per adult. Ask about the activity price when booking a guided tour.', '州旅游图册列出的成人票为 100 墨西哥比索。预约导览时另问活动票价。'),
  'balneario-santa-isabel': translated('El Atlas Turístico publica 180 MXN por adulto. Consulta directamente el precio infantil y las actividades adicionales.', 'The Tourism Atlas lists MXN 180 per adult. Ask the park about child admission and optional activities.', '州旅游图册列出的成人票为 180 墨西哥比索。儿童及附加活动价格请向园方查询。'),
  'mercado-municipal-tepoztlan': translated('El acceso a los pasillos es gratuito. Cada puesto cobra sus productos y comidas.', 'The market aisles are free to enter. Individual stalls charge for food and goods.', '逛市场无需购票，餐饮和商品由各摊位分别收费。'),
  'museo-arte-indigena-contemporaneo': translated('Consulta el importe y las jornadas de acceso gratuito del museo.', 'Check the museum’s admission price and free-entry days.', '向馆方查询票价和免费开放日。'),
};

const free = new Set(['museo-juan-soriano', 'centro-cultural-pedro-lopez-elias', 'exconvento-santiago-ocuituco', 'jardin-etnobotanico', 'mercado-municipal-tepoztlan', 'museo-ciudad-cuernavaca']);

export const REGIONAL_GUIDES = records.map((record) => {
  function localize(lang: Lang) {
    const d = record.text[lang];
    const t = labels[lang];
    const town = record.group === 'town';
    const category = record.group === 'university' || record.group === 'citymuseum' ? 'museum' : record.group as 'town' | 'inah' | 'museum' | 'culture' | 'church' | 'private' | 'market' | 'community' | 'statepark';
    const manager = managers[record.slug]?.[lang] || managers[record.group]?.[lang] ||
      (town ? translated(`Ayuntamiento de ${record.city}`, `Municipality of ${record.city}`, `${record.city} 市镇政府`)[lang] : record.group === 'market' ? translated('Administración del mercado municipal', 'Municipal market administration', '市集管理处')[lang] : d.title);
    const duration = `${record.minutes} ${t.minutes}`;
    const fee = fees[record.slug]?.[lang] || (town ? t.freeTown : free.has(record.slug) ? t.free : t.price);
    return {
      text: { title: d.title, subtitle: d.subtitle, overview: d.history, highlights: d.details, walk: d.route[0] + '.', photo: d.photo, advice: d.advice },
      editorial: {
        about: d.about,
        route: d.route,
        faq: [
          { q: t.qTime, a: duration },
          { q: t.qArrival, a: d.route[0] + '.' },
          { q: t.qAdmission, a: fee },
          { q: t.qPhoto, a: d.photo },
          { q: t.qVisit, a: d.advice },
          d.faq,
        ],
      },
      manager,
      duration,
      fee,
      hours: hours[record.slug]?.[lang] || (town ? t.openTown : t.schedule),
      category: t[category],
      arrival: [transport[record.city]?.[lang], d.route[0] + '.'].filter(Boolean).join(' '),
      stay: lang === 'zh' ? `${t.stay}，${record.city}。` : `${t.stay} ${record.city}.`,
      region: record.state === 'Estado de México' ? t.area : lang === 'zh' ? '莫雷洛斯州' : 'Morelos',
    };
  }

  const es = localize('es');
  const en = localize('en');
  const zh = localize('zh');
  const place: NearbyPlace = {
    slug: record.slug,
    city: record.city,
    address: record.address,
    name: es.text.title,
    map: `${record.mapName}, ${record.address}`,
    image: `/nearby/${record.slug}.webp`,
    imageSource: record.imageSource,
    source: record.source,
    manager: es.manager,
    access: es.arrival,
    admission: es.fee,
    stay: es.stay,
    text: translated(es.text, en.text, zh.text),
  };
  return {
    place,
    group: record.group,
    isHistoricCentre: record.group === 'town',
    coordinates: record.coordinates,
    extraPhoto: record.extraPhoto && {
      src: `/nearby/${record.slug}-visit.webp`,
      source: record.extraPhoto.asset,
      caption: record.extraPhoto.caption,
    },
    editorial: translated(es.editorial, en.editorial, zh.editorial),
    management: translated(es.manager, en.manager, zh.manager),
    stay: translated(es.stay, en.stay, zh.stay),
    region: translated(es.region, en.region, zh.region),
    facts: {
      category: translated(es.category, en.category, zh.category),
      hours: translated(es.hours, en.hours, zh.hours),
      fee: translated(es.fee, en.fee, zh.fee),
      arrival: translated(es.arrival, en.arrival, zh.arrival),
      duration: translated(es.duration, en.duration, zh.duration),
      reference: schedules[record.slug] || record.source,
    },
  };
});
