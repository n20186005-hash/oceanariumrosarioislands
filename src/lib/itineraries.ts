import type { GuideSlug } from './visitorGuide';

type Itinerary = {
  stops: GuideSlug[];
  sources: { name: string; url: string }[];
  copy: Record<'es' | 'en' | 'zh', { title: string; summary: string; planning: string; steps: string[] }>;
};

export const itineraries = {
  'la-bodeguita-round-trip': {
    stops: ['muelle-la-bodeguita', 'plaza-de-la-aduana', 'plaza-de-los-coches'],
    sources: [
      { name: 'Corpoturismo', url: 'https://cartagenadeindias.travel/wp-content/uploads/2025/06/PREGUNTAS-FRECUENTES.pdf' },
      { name: 'Alcaldía de Cartagena', url: 'https://www.cartagena.gov.co/noticias/nuevo-convenio-otorgado-5-anos-alcaldia-cartagena-corporacion-turismo-aunan-esfuerzos-para-administracion-operacion-muelle-bodeguita' },
    ],
    copy: {
      es: {
        title: 'La Bodeguita y el Centro Histórico antes y después del Oceanario',
        summary: 'Organiza el embarque hacia las Islas del Rosario y reserva las plazas del Centro Histórico para la vuelta.',
        planning: 'Pide al operador el nombre del muelle, la puerta, la hora de presentación y el punto de regreso. Confirma si la escala incluye entrada al Oceanario, y qué cargos se pagan en el muelle. Deja las visitas a las plazas para después de regresar si la salida es temprano.',
        steps: [
          'En la avenida Blas de Lezo, busca la puerta que figura en tu confirmación. Presenta la reserva y confirma con la tripulación la escala del Oceanario y el punto de encuentro para volver.',
          'Al desembarcar en La Bodeguita, toma la avenida hacia el Centro. Cruza por el paso señalizado y entra a la Plaza de la Aduana para ver su frente porticado.',
          'Sigue hasta la plaza triangular junto a la Torre del Reloj. El Portal de los Dulces queda bajo las arcadas. Acuerda la recogida del taxi fuera del arco para evitar el tránsito peatonal.',
        ],
      },
      en: {
        title: 'La Bodeguita pier and the old town before and after the Oceanarium',
        summary: 'Plan your Rosario Islands boarding first, then walk through the old town squares on your return.',
        planning: 'Ask the boat operator for the pier name, gate, check-in time and return point. Confirm whether the stop includes Oceanarium admission and which fees are collected at the pier. For an early departure, save the squares for after the boat trip.',
        steps: [
          'On Avenida Blas de Lezo, look for the gate on your confirmation. Show your booking and ask the crew where to meet again after the Oceanarium stop.',
          'After getting off at La Bodeguita, follow the avenue toward the old town. Use the marked crossing and enter Plaza de la Aduana to see its arcaded frontage.',
          'Continue to the triangular square by the Clock Tower. Look for the sweet stalls under the arches. Arrange taxi pickup away from the gateway, where pedestrian traffic is heaviest.',
        ],
      },
      zh: {
        title: '博德吉塔码头往返海洋馆与卡塔赫纳老城',
        summary: '先安排罗萨里奥群岛登船，返航后再步行游览老城两座广场。',
        planning: '向船方确认出发码头、入口、报到时间和回程下船点。订船时问清是否包含海洋馆门票，以及哪些费用需在码头支付。若早班出发，把广场留到返航之后。',
        steps: [
          '到布拉斯·德莱索大道后，按订位确认单找码头入口。出示预订资料，向船员确认海洋馆停靠点和返程集合处。',
          '在博德吉塔下船后，沿大道朝老城步行。走标示的过街通道，进海关广场看沿广场展开的拱廊。',
          '继续走到钟楼旁的三角形马车广场，在拱廊下找糖果摊。叫车时把上车点约在钟楼门洞外，避开穿门的人流。',
        ],
      },
    },
  },
  'san-diego-architecture-walk': {
    stops: ['plaza-fernandez-madrid', 'plaza-san-diego', 'convento-santa-clara', 'la-serrezuela', 'las-bovedas'],
    sources: [
      { name: 'PEMP Cartagena', url: 'https://pemp.cartagena.gov.co/sites/default/files/2026-08/Aprobado.pdf' },
      { name: 'Sofitel Legend Santa Clara', url: 'https://sofitel.accor.com/en/hotels/1871.html' },
      { name: 'La Serrezuela', url: 'https://laserrezuela.co/historia' },
    ],
    copy: {
      es: {
        title: 'Ruta de arquitectura a pie por San Diego, Cartagena',
        summary: 'De la Plaza Fernández de Madrid a Las Bóvedas, pasando por Santa Clara y La Serrezuela.',
        planning: 'Reserva una o dos horas. El paseo exterior no requiere reserva. Consulta al hotel si quieres entrar al antiguo convento y revisa el horario de La Serrezuela.',
        steps: [
          'Empieza en la Plaza Fernández de Madrid y compara la escala del monumento con los balcones de las casas.',
          'Sigue a la Plaza de San Diego. Desde una esquina, observa cómo el espacio abierto enmarca el antiguo convento.',
          'Bordea Santa Clara por la calle del Torno para ver sus muros y su fachada desde el espacio público.',
          'Ve a la carrera 11 y entra a La Serrezuela en horario de apertura. Compara las galerías de madera desde la planta baja y un nivel superior abierto.',
          'Termina en Las Bóvedas. Recorre la fachada para ver cómo se repiten los arcos junto a la muralla.',
        ],
      },
      en: {
        title: 'San Diego architecture walking route in Cartagena',
        summary: 'Walk from Plaza Fernández de Madrid to Las Bóvedas via Santa Clara and La Serrezuela.',
        planning: 'Allow one to two hours. The outdoor walk requires no booking. Ask the hotel about entering the former convent and check La Serrezuela’s opening hours.',
        steps: [
          'Start in Plaza Fernández de Madrid and compare the scale of the monument with the surrounding houses and balconies.',
          'Continue to Plaza de San Diego. From a corner, see how the open square frames the former convent.',
          'Follow Calle del Torno past Santa Clara to see the walls and façade from public space.',
          'Go to Carrera 11 and enter La Serrezuela during opening hours. Compare the wooden galleries from the ground floor and an open upper level.',
          'Finish at Las Bóvedas. Walk along the frontage to see the repeated arches beside the wall.',
        ],
      },
      zh: {
        title: '卡塔赫纳圣迭戈建筑步行路线',
        summary: '从费尔南德斯·德马德里广场出发，经圣克拉拉旧修道院和拉塞雷苏埃拉，走到地牢拱廊。',
        planning: '预留一至两小时。步行看外观无需预约。若要进入旧修道院，先向酒店查询，并查看拉塞雷苏埃拉的开放时间。',
        steps: [
          '从费尔南德斯·德马德里广场出发，比较纪念像与四周民居和阳台的尺度。',
          '走到圣迭戈广场，从角落看开阔的广场怎样衬出旧修道院的轮廓。',
          '沿托尔诺街绕过圣克拉拉，在公共空间看外墙和建筑立面。',
          '走向第11大道，在开放时段进入拉塞雷苏埃拉，从底层和开放的上层对照观察木质环廊。',
          '最后到地牢拱廊，沿立面走一段，看连续拱门与城墙的衔接。',
        ],
      },
    },
  },
  'baru-by-road': {
    stops: ['aviario-nacional-baru', 'playa-blanca-baru', 'playa-tranquila'],
    sources: [
      { name: 'Colombia Travel', url: 'https://colombia.travel/es/cartagena-de-indias/conoce-la-playa-de-baru' },
      { name: 'Alcaldía de Cartagena', url: 'https://www.cartagena.gov.co/noticias/datt-realiza-controles-via-baru' },
    ],
    copy: {
      es: {
        title: 'Barú por carretera: Aviario Nacional y playas',
        summary: 'Una salida terrestre con una parada de observación de aves y dos opciones de playa.',
        planning: 'Si contratas un traslado, separa los horarios del Aviario, la playa y la vuelta. Acuerda el punto en carretera donde te recogerán. Playa Tranquila es una extensión a pie por la costa si el acceso está habilitado, o en una lancha local que acuerdes en Playa Blanca.',
        steps: [
          'Sal de Cartagena por carretera hacia el Aviario Nacional. Revisa las entradas en el canal oficial y dedica la primera parte del día al recorrido de los hábitats.',
          'Sigue por la vía a Playa Blanca. Antes de bajar del vehículo, acuerda el lugar de recogida. Ya en la playa, confirma el precio por sombra, sillas y comida antes de usar el servicio.',
          'Si quieres continuar a Playa Tranquila, pregunta por el acceso costero del día. Si eliges lancha, fija el precio de ida y vuelta y la hora de regreso a Playa Blanca antes de embarcar.',
        ],
      },
      en: {
        title: 'Barú by road: National Aviary and beaches',
        summary: 'A mainland departure with a birdwatching stop and two beach options.',
        planning: 'If you book a driver, agree on separate times for the aviary, the beach and the return. Set a meeting point on the road. Playa Tranquila is an optional coastal walk when the path is open, or an onward trip by local boat arranged at Playa Blanca.',
        steps: [
          'Leave Cartagena by road for the National Aviary. Check tickets with the aviary and spend the first part of the day walking through its bird habitats.',
          'Continue by road to Playa Blanca. Agree on your pickup spot before leaving the vehicle. At the beach, confirm prices for shade, chairs and food before ordering.',
          'To continue to Playa Tranquila, ask about coastal access that day. If you use a local boat, settle the round-trip fare and the time it will bring you back to Playa Blanca before boarding.',
        ],
      },
      zh: {
        title: '巴鲁半岛陆路一日游：国家鸟园与两处沙滩',
        summary: '从卡塔赫纳走公路，上午看鸟，之后在白沙滩和宁静海滩中安排停留。',
        planning: '包车时分别约好鸟园、海滩和返程时间，并确认公路上的接车位置。沿岸步行通道开放时可从白沙滩走到宁静海滩，也可在白沙滩约当地小船继续前往。',
        steps: [
          '从卡塔赫纳走公路去国家鸟园。先在园方渠道查看门票，留出上午沿步道看不同的鸟类栖息区。',
          '乘车前往白沙滩。下车之前确认回程接车位置。到海滩后，先问清遮阳设施、座椅和餐饮费用再使用。',
          '想继续去宁静海滩，先问当天的沿岸步行条件。若改乘小船，上船前谈好往返价格和送回白沙滩的时间。',
        ],
      },
    },
  },
  'bocachica-forts': {
    stops: ['fuerte-san-fernando', 'bateria-angel-san-rafael', 'fuerte-san-jose'],
    sources: [
      { name: 'Fortificaciones Cartagena', url: 'https://www.fortificacionescartagena.com/en/plan-your-visit/fortifications-of-bocachica/' },
    ],
    copy: {
      es: {
        title: 'Fortificaciones de Bocachica: San Fernando, Ángel San Rafael y San José',
        summary: 'Dos visitas en Tierra Bomba y una vista del fuerte que vigila la orilla opuesta del canal.',
        planning: 'Pide una lancha con destino a Bocachica y acuerda el punto de desembarque y la vuelta antes de salir de Cartagena. Lleva agua y calzado para el tramo de subida, y revisa en Fortificaciones Cartagena el acceso a cada recinto.',
        steps: [
          'Desde el desembarque en Bocachica, ve al Fuerte de San Fernando. Desde sus zonas de visita, mira hacia el canal para reconocer el paso que protegían las dos orillas.',
          'Sigue por tierra hacia la batería del Ángel San Rafael. Reserva margen para la subida y para regresar al embarcadero dentro del horario acordado.',
          'Identifica el Fuerte de San José enfrente, desde la orilla o desde la lancha. Si quieres desembarcar allí, coordina transporte y acceso por separado antes de la salida.',
        ],
      },
      en: {
        title: 'Bocachica fortifications: San Fernando, Ángel San Rafael and San José',
        summary: 'Visit two defenses on Tierra Bomba and see the fort that guards the opposite bank of the channel.',
        planning: 'Book a boat that stops in Bocachica and agree on the landing and return time before leaving Cartagena. Bring water and shoes for the uphill segment, and check Fortificaciones Cartagena for access to each site.',
        steps: [
          'From the Bocachica landing, head to Fort San Fernando. Look across the channel from the visitor areas to see the passage defended from both shores.',
          'Continue overland to the Ángel San Rafael battery. Allow extra time for the uphill walk and for getting back to the landing by your agreed pickup time.',
          'Pick out Fort San José across the water from the shore or your boat. For a landing there, arrange separate transport and confirm access before setting out.',
        ],
      },
      zh: {
        title: '博卡奇卡海防路线：圣费尔南多堡、圣拉斐尔炮台与圣何塞堡',
        summary: '上蒂埃拉邦巴岛看两处工事，再隔着航道看对岸的圣何塞堡。',
        planning: '在卡塔赫纳出发前，确认船会停靠博卡奇卡，并约定下船点和回程时间。带饮水和适合走坡路的鞋，各遗址开放情况以卡塔赫纳防御工事管理方的公告为准。',
        steps: [
          '从博卡奇卡下船点前往圣费尔南多堡。站在开放的参观区域看向水道，辨认两岸工事夹守的来船通道。',
          '沿陆路继续到圣拉斐尔炮台。上坡及返回码头都预留时间，按约定时间回到乘船点。',
          '从岸边或船上辨认航道对面的圣何塞堡。若要登岸参观，出发前另约船并确认上岸安排。',
        ],
      },
    },
  },
} satisfies Record<string, Itinerary>;

export type ItinerarySlug = keyof typeof itineraries;

export const itinerarySlugs = Object.keys(itineraries) as ItinerarySlug[];

export const itineraryLabels = {
  es: { heading: 'Itinerarios desde Cartagena', home: 'Destinos cercanos', plan: 'Antes de salir', stops: 'Paradas del itinerario', sources: 'Fuentes', map: 'Abrir mapa de esta parada' },
  en: { heading: 'Itineraries from Cartagena', home: 'Nearby places', plan: 'Before you leave', stops: 'Itinerary stops', sources: 'Sources', map: 'Open map for this stop' },
  zh: { heading: '从卡塔赫纳出发的游览路线', home: '周边景点', plan: '出发前', stops: '游览顺序', sources: '参考资料', map: '打开此站地图' },
};
