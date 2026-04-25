export interface TourItineraryDay {
  day: number;
  title: { ru: string; kk: string; en: string };
  description: { ru: string; kk: string; en: string };
}

export interface Tour {
  slug: string;
  title: { ru: string; kk: string; en: string };
  country: string;
  flag: string;
  region: 'asia' | 'europe' | 'kpop';
  startDate: string;
  endDate: string;
  duration: number;
  groupSize: number;
  spotsLeft?: number;
  priceKZT: number;
  priceUSD: number;
  oldPriceKZT?: number;
  departureCity: string;
  cover: string;
  coverDesktop: string;
  gallery: string[];
  shortDescription: { ru: string; kk: string; en: string };
  highlights: { ru: string[]; kk: string[]; en: string[] };
  itinerary: TourItineraryDay[];
  included: { ru: string[]; kk: string[]; en: string[] };
  notIncluded: { ru: string[]; kk: string[]; en: string[] };
  kpopArtist?: string;
  concertVenue?: string;
}

export const tours: Tour[] = [
  {
    slug: 'bts-seoul-busan',
    title: {
      ru: 'BTS TOUR Сеул + Пусан',
      kk: 'BTS TOUR Сеул + Пусан',
      en: 'BTS TOUR Seoul + Busan',
    },
    country: 'Южная Корея',
    flag: '🇰🇷',
    region: 'kpop',
    startDate: '2026-06-10',
    endDate: '2026-06-18',
    duration: 8,
    groupSize: 10,
    spotsLeft: 3,
    priceKZT: 920000,
    priceUSD: 1980,
    oldPriceKZT: 1050000,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&q=80',
      'https://images.unsplash.com/photo-1533050487297-09b450131914?w=800&q=80',
      'https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?w=800&q=80',
    ],
    shortDescription: {
      ru: 'Концерт BTS + главные локации Сеула и Пусана. Билет на концерт включён в стоимость. Группа 10 человек, вылет из Алматы.',
      kk: 'BTS концерті + Сеул мен Пусанның негізгі орындары. Концерт билеті бағаға кіреді. 10 адамдық топ, Алматыдан ұшу.',
      en: 'BTS concert + top locations in Seoul and Busan. Concert ticket included in price. Group of 10, departure from Almaty.',
    },
    highlights: {
      ru: ['Билет на концерт BTS включён', 'Квартал Хондэ и стрит-фуд', 'Пусан — пляж Хэундэ и рыбный рынок', 'K-beauty шопинг в Мёндоне', 'Ночные виды Сеула с башни N Seoul Tower'],
      kk: ['BTS концерт билеті кіреді', 'Хондэ кварталы және стрит-фуд', 'Пусан — Хэундэ жағажайы және балық базары', 'Мёндондағы K-beauty шопинг', 'N Seoul Tower-дан Сеулдің түнгі көрінісі'],
      en: ['BTS concert ticket included', 'Hongdae district and street food', 'Busan — Haeundae beach and fish market', 'K-beauty shopping in Myeongdong', 'Seoul night views from N Seoul Tower'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Прилёт. Заселение. Хондэ', kk: 'Ұшып жету. Орналасу. Хондэ', en: 'Arrival. Check-in. Hongdae' }, description: { ru: 'Встречаемся в аэропорту Инчхон, едем в отель в Хондэ. Первый ужин — корейский BBQ в небольшом ресторане без туристов.', kk: 'Инчхон әуежайында кездесіп, Хондэдегі қонақүйге барамыз. Бірінші кешкі ас — туристтерсіз шағын мейрамханадағы корейлік BBQ.', en: "We meet at Incheon airport and head to our hotel in Hongdae. First dinner — Korean BBQ at a small local restaurant." } },
      { day: 2, title: { ru: 'Сеул: дворцы и стрит-фуд', kk: 'Сеул: сарайлар мен стрит-фуд', en: 'Seoul: palaces and street food' }, description: { ru: 'Дворец Кёнбоккун, квартал Инсадон, пробуем тток и хотток на рынке Кванджан.', kk: 'Кёнбоккун сарайы, Инсадон кварталы, Кванджан базарында ттеок пен хоттеок татып көреміз.', en: 'Gyeongbokgung Palace, Insadong district, trying tteok and hotteok at Gwangjang Market.' } },
      { day: 3, title: { ru: 'Мёндон + N Seoul Tower', kk: 'Мёндон + N Seoul Tower', en: 'Myeongdong + N Seoul Tower' }, description: { ru: 'K-beauty шопинг в Мёндоне, подъём на N Seoul Tower с видами на весь Сеул.', kk: 'Мёндондағы K-beauty шопинг, бүкіл Сеулге шолу үшін N Seoul Tower-ға шығу.', en: 'K-beauty shopping in Myeongdong, ascent to N Seoul Tower for panoramic views of Seoul.' } },
      { day: 4, title: { ru: 'День концерта BTS 🎤', kk: 'BTS концерті күні 🎤', en: 'BTS Concert Day 🎤' }, description: { ru: 'Весь день — подготовка к концерту, фандом-встречи, фанкафе. Вечером — сам концерт. Незабываемо!', kk: 'Бүкіл күн — концертке дайындық, фандом-кездесулер, фанкафе. Кешке — концерттің өзі. Ұмытылмас!', en: 'The whole day — preparing for the concert, fandom meetings, fan cafes. In the evening — the concert itself. Unforgettable!' } },
      { day: 5, title: { ru: 'Переезд в Пусан', kk: 'Пусанға жол', en: 'Travel to Busan' }, description: { ru: 'На KTX-поезде в Пусан. Заселяемся у моря, первый ужин — свежие морепродукты на рыбном рынке Чагальчи.', kk: 'KTX пойызымен Пусанға жол. Теңіз жанына орналасып, алғашқы кешкі ас — Чагальчи балық базарындағы жаңа теңіз өнімдері.', en: 'KTX train to Busan. Settling in by the sea, first dinner — fresh seafood at Jagalchi fish market.' } },
      { day: 6, title: { ru: 'Пусан: пляж и храм в море', kk: 'Пусан: жағажай және теңіздегі ғибадатхана', en: 'Busan: beach and sea temple' }, description: { ru: 'Хэундэ, храм Хэдонг Ёнгунса прямо над морем, кофе у океана.', kk: 'Хэундэ, теңіздің үстіндегі Хэдонг Ёнгунса ғибадатханасы, мұхит жанындағы кофе.', en: 'Haeundae, Haedong Yonggungsa temple right above the sea, coffee by the ocean.' } },
      { day: 7, title: { ru: 'Свободный день и шопинг', kk: 'Бос күн және шопинг', en: 'Free day and shopping' }, description: { ru: 'Свободное время для личных планов, последний шопинг в дьюти-фри.', kk: 'Жеке жоспарлар үшін бос уақыт, дьюти-фридегі соңғы шопинг.', en: 'Free time for personal plans, last duty-free shopping.' } },
      { day: 8, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Трансфер в аэропорт, вылет в Алматы с сумками корейских покупок и воспоминаниями на всю жизнь.', kk: 'Әуежайға трансфер, Алматыға ұшу. Корейлік сатып алулармен толы сөмкелер және өмір бойы есте қалатын естеліктер.', en: 'Transfer to the airport, flight back to Almaty with bags full of Korean purchases and memories for a lifetime.' } },
    ],
    included: {
      ru: ['Авиабилеты Алматы–Сеул–Алматы', 'Билет на концерт BTS', 'Проживание 7 ночей (4* отель)', 'Трансферы и внутренние переезды', 'Гид-сопровождение Акерке', 'Встречи в аэропорту', 'KTX билеты Сеул–Пусан', 'Входные билеты к локациям'],
      kk: ['Алматы–Сеул–Алматы авиабилеттері', 'BTS концерт билеті', '7 түн тұру (4* қонақүй)', 'Трансфер және ішкі сапарлар', 'Акерке гид ретінде', 'Әуежайда қарсы алу', 'Сеул–Пусан KTX билеттері', 'Нысандарға кіру билеттері'],
      en: ['Almaty–Seoul–Almaty flights', 'BTS concert ticket', '7 nights accommodation (4* hotel)', 'Transfers and internal trips', 'Akerke as personal guide', 'Airport pickup', 'Seoul–Busan KTX tickets', 'Entrance tickets to sites'],
    },
    notIncluded: {
      ru: ['Питание (кроме завтраков)', 'Личный шопинг', 'Виза (если требуется)', 'Страховка'],
      kk: ['Тамақтану (таңғы астан басқа)', 'Жеке шопинг', 'Виза (қажет болса)', 'Сақтандыру'],
      en: ['Meals (except breakfasts)', 'Personal shopping', 'Visa (if required)', 'Travel insurance'],
    },
    kpopArtist: 'BTS',
    concertVenue: 'KSPO Dome, Сеул',
  },
  {
    slug: 'seoul-jeju',
    title: {
      ru: 'Сеул + Чеджу',
      kk: 'Сеул + Чеджу',
      en: 'Seoul + Jeju',
    },
    country: 'Южная Корея',
    flag: '🇰🇷',
    region: 'kpop',
    startDate: '2026-04-15',
    endDate: '2026-04-22',
    duration: 7,
    groupSize: 10,
    spotsLeft: 5,
    priceKZT: 600000,
    priceUSD: 1290,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80',
      'https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?w=800&q=80',
    ],
    shortDescription: {
      ru: 'Сеул — кварталы, кафе, дворцы — и перелёт на остров Чеджу, где вулкан, водопады и мандариновые сады.',
      kk: 'Сеул — кварталдар, кафелер, сарайлар — және жанартау, сарқырамалар мен мандарин бақтары бар Чеджу аралына ұшу.',
      en: 'Seoul — districts, cafes, palaces — and a flight to Jeju Island with its volcano, waterfalls and mandarin gardens.',
    },
    highlights: {
      ru: ['Сеул: дворец Кёнбоккун, Хондэ, Мёндон', 'Перелёт Сеул–Чеджу включён', 'Вулкан Халласан и водопад Чончжиён', 'Мандариновые сады и локальная кухня', 'K-beauty шопинг'],
      kk: ['Сеул: Кёнбоккун, Хондэ, Мёндон', 'Сеул–Чеджу ұшу кіреді', 'Халласан жанартауы және Чончжиён сарқырамасы', 'Мандарин бақтары және жергілікті тағам', 'K-beauty шопинг'],
      en: ['Seoul: Gyeongbokgung, Hongdae, Myeongdong', 'Seoul–Jeju flight included', 'Hallasan Volcano and Cheonjiyeon Waterfall', 'Mandarin gardens and local cuisine', 'K-beauty shopping'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Прилёт в Сеул', kk: 'Сеулге ұшып жету', en: 'Arrival in Seoul' }, description: { ru: 'Инчхон, заселение, знакомство с группой за корейским BBQ.', kk: 'Инчхон, орналасу, корейлік BBQ-мен топпен танысу.', en: 'Incheon, check-in, group introduction over Korean BBQ.' } },
      { day: 2, title: { ru: 'Сеул: дворцы и традиции', kk: 'Сеул: сарайлар мен дәстүрлер', en: 'Seoul: palaces and traditions' }, description: { ru: 'Дворец Кёнбоккун, переодевание в ханбок, квартал Инсадон.', kk: 'Кёнбоккун сарайы, хanbок киіп, Инсадон кварталы.', en: 'Gyeongbokgung Palace, hanbok dress-up, Insadong district.' } },
      { day: 3, title: { ru: 'Хондэ и ночной рынок', kk: 'Хондэ және түнгі базар', en: 'Hongdae and night market' }, description: { ru: 'Квартал Хондэ, K-pop магазины, ночной стрит-фуд.', kk: 'Хондэ кварталы, K-pop дүкендері, түнгі стрит-фуд.', en: 'Hongdae district, K-pop shops, night street food.' } },
      { day: 4, title: { ru: 'Перелёт на Чеджу', kk: 'Чеджуға ұшу', en: 'Flight to Jeju' }, description: { ru: 'Перелёт из Кимпхо, заселение, первый вечер на острове.', kk: 'Гимпходан ұшу, орналасу, аралдағы бірінші кеш.', en: 'Flight from Gimpo, check-in, first evening on the island.' } },
      { day: 5, title: { ru: 'Вулкан и водопады', kk: 'Жанартау және сарқырамалар', en: 'Volcano and waterfalls' }, description: { ru: 'Халласан, водопад Чончжиён, Чунмун-риджорт.', kk: 'Халласан, Чончжиён сарқырамасы, Чунмун-ридждзорт.', en: 'Hallasan, Cheonjiyeon Waterfall, Jungmun Resort.' } },
      { day: 6, title: { ru: 'Мандарины и свободный день', kk: 'Мандариндер мен бос күн', en: 'Mandarins and free day' }, description: { ru: 'Мандариновые фермы, Сонсан Ильчхулбон — скала-кратер на рассвете.', kk: 'Мандарин фермалары, Сонсан Ильчулбон — таң атқанда кратер жартасы.', en: 'Mandarin farms, Seongsan Ilchulbong — crater cliff at sunrise.' } },
      { day: 7, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Трансфер Чеджу–Инчхон–Алматы.', kk: 'Трансфер Чеджу–Инчхон–Алматы.', en: 'Transfer Jeju–Incheon–Almaty.' } },
    ],
    included: {
      ru: ['Авиабилеты', 'Внутренний перелёт Сеул–Чеджу', 'Проживание 6 ночей', 'Трансферы', 'Гид-сопровождение'],
      kk: ['Авиабилеттер', 'Сеул–Чеджу ішкі ұшу', '6 түн тұру', 'Трансферлер', 'Гид'],
      en: ['Flights', 'Internal Seoul–Jeju flight', '6 nights accommodation', 'Transfers', 'Guide'],
    },
    notIncluded: {
      ru: ['Питание', 'Личный шопинг', 'Страховка'],
      kk: ['Тамақтану', 'Жеке шопинг', 'Сақтандыру'],
      en: ['Meals', 'Personal shopping', 'Travel insurance'],
    },
    kpopArtist: 'NewJeans',
    concertVenue: 'KSPO Dome, Сеул',
  },
  {
    slug: 'bali-island',
    title: {
      ru: 'Бали — изучаем остров',
      kk: 'Бали — аралды зерттейміз',
      en: 'Bali — exploring the island',
    },
    country: 'Индонезия',
    flag: '🇮🇩',
    region: 'asia',
    startDate: '2026-05-10',
    endDate: '2026-05-18',
    duration: 8,
    groupSize: 9,
    spotsLeft: 4,
    priceKZT: 770000,
    priceUSD: 1650,
    oldPriceKZT: 890000,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
      'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?w=800&q=80',
    ],
    shortDescription: {
      ru: 'Убуд, Семиньяк, рисовые террасы Тегаллаланг, храм на воде и лучший закат на Бали — всё в одном туре.',
      kk: 'Убуд, Семиньяк, Тегалаланг күріш террасалары, судағы ғибадатхана және Балидегі ең жақсы күн батысы — бір турда барлығы.',
      en: 'Ubud, Seminyak, Tegallalang rice terraces, water temple and the best sunset in Bali — all in one tour.',
    },
    highlights: {
      ru: ['Убуд: рисовые поля и Monkey Forest', 'Закат у храма Танах Лот', 'Спа и традиционный балийский массаж', 'Местные варунги — еда как у местных', 'Семиньяк: пляж, сёрфинг, закатные бары'],
      kk: ['Убуд: күріш алқаптары және Monkey Forest', 'Танах Лот ғибадатханасындағы күн батысы', 'Спа және дәстүрлі балилік массаж', 'Жергілікті варунгилер — жергілікті халықтай тамақтану', 'Семиньяк: жағажай, серфинг, күн батысы барлары'],
      en: ['Ubud: rice fields and Monkey Forest', 'Sunset at Tanah Lot temple', 'Spa and traditional Balinese massage', 'Local warungs — eating like locals', 'Seminyak: beach, surfing, sunset bars'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Прилёт. Убуд', kk: 'Ұшып жету. Убуд', en: 'Arrival. Ubud' }, description: { ru: 'Встреча в аэропорту Денпасар, переезд в Убуд. Ужин в варунге в джунглях.', kk: 'Денпасар әуежайында кездесу, Убудқа жол. Орманда варунгіде кешкі ас.', en: 'Meeting at Denpasar airport, drive to Ubud. Dinner at a jungle warungu.' } },
      { day: 2, title: { ru: 'Убуд: рисовые террасы', kk: 'Убуд: күріш террасалары', en: 'Ubud: rice terraces' }, description: { ru: 'Тегаллаланг на рассвете, Monkey Forest, рынок Убуда.', kk: 'Таңертеңгі Тегалаланг, Monkey Forest, Убуд базары.', en: 'Tegallalang at dawn, Monkey Forest, Ubud market.' } },
      { day: 3, title: { ru: 'Храмы и культура', kk: 'Ғибадатханалар мен мәдениет', en: 'Temples and culture' }, description: { ru: 'Храм Пура Бесаких на вулкане Агунг, закат у Бесаких.', kk: 'Агунг жанартауындағы Пура Бесаких ғибадатханасы, Бесакихтегі күн батысы.', en: 'Pura Besakih temple on Mount Agung, sunset at Besakih.' } },
      { day: 4, title: { ru: 'Спа-день', kk: 'Спа күні', en: 'Spa day' }, description: { ru: 'Традиционный балийский массаж и спа. Свободное время в Убуде.', kk: 'Дәстүрлі балилік массаж және спа. Убудта бос уақыт.', en: 'Traditional Balinese massage and spa. Free time in Ubud.' } },
      { day: 5, title: { ru: 'Семиньяк', kk: 'Семиньяк', en: 'Seminyak' }, description: { ru: 'Переезд в Семиньяк, пляж, сёрфинг-урок для желающих.', kk: 'Семиньякқа жол, жағажай, қалаушыларға серфинг сабағы.', en: 'Drive to Seminyak, beach, surfing lesson for those who want.' } },
      { day: 6, title: { ru: 'Танах Лот', kk: 'Танах Лот', en: 'Tanah Lot' }, description: { ru: 'Закат у знаменитого храма Танах Лот — обязательный Бали.', kk: 'Атақты Танах Лот ғибадатханасындағы күн батысы — міндетті Бали.', en: 'Sunset at the famous Tanah Lot temple — the must-see of Bali.' } },
      { day: 7, title: { ru: 'Свободный день', kk: 'Бос күн', en: 'Free day' }, description: { ru: 'Пляж, последний шопинг, прощальный ужин в закатном ресторане.', kk: 'Жағажай, соңғы шопинг, күн батысы мейрамханасындағы қоштасу кешкі асы.', en: 'Beach, last shopping, farewell dinner at a sunset restaurant.' } },
      { day: 8, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Трансфер в аэропорт Денпасар, вылет в Алматы.', kk: 'Денпасар әуежайына трансфер, Алматыға ұшу.', en: 'Transfer to Denpasar airport, flight to Almaty.' } },
    ],
    included: {
      ru: ['Авиабилеты Алматы–Бали–Алматы', 'Проживание 7 ночей', 'Трансферы', 'Гид-сопровождение Акерке', 'Традиционный спа-массаж'],
      kk: ['Алматы–Бали–Алматы авиабилеттері', '7 түн тұру', 'Трансферлер', 'Акерке гид', 'Дәстүрлі спа-массаж'],
      en: ['Almaty–Bali–Almaty flights', '7 nights accommodation', 'Transfers', 'Akerke as guide', 'Traditional spa massage'],
    },
    notIncluded: {
      ru: ['Питание', 'Сёрфинг-уроки', 'Личный шопинг', 'Страховка'],
      kk: ['Тамақтану', 'Серфинг сабақтары', 'Жеке шопинг', 'Сақтандыру'],
      en: ['Meals', 'Surfing lessons', 'Personal shopping', 'Travel insurance'],
    },
  },
  {
    slug: 'bangkok-kl-bali',
    title: {
      ru: 'Бангкок → Куала-Лумпур → Бали',
      kk: 'Бангкок → Куала-Лумпур → Бали',
      en: 'Bangkok → Kuala Lumpur → Bali',
    },
    country: 'Азия',
    flag: '🌏',
    region: 'asia',
    startDate: '2026-07-05',
    endDate: '2026-07-15',
    duration: 10,
    groupSize: 10,
    priceKZT: 850000,
    priceUSD: 1820,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
    ],
    shortDescription: {
      ru: '10 дней через три страны: уличная еда Бангкока, небоскрёбы Куала-Лумпура и закаты Бали. Авторский маршрут с гидом.',
      kk: 'Үш ел арқылы 10 күн: Бангкоктың стрит-фуды, Куала-Лумпурдың аспан тіреген үйлері және Балидің күн батыстары. Гидпен авторлық маршрут.',
      en: '10 days across three countries: Bangkok street food, Kuala Lumpur skyscrapers, and Bali sunsets. Author\'s route with a guide.',
    },
    highlights: {
      ru: ['Бангкок: храм Ват Пхо, плавучий рынок', 'Куала-Лумпур: Петронас и Чайнатаун', 'Бали: Убуд и Семиньяк', 'Стрит-фуд во всех трёх столицах', 'Три страны за 10 дней'],
      kk: ['Бангкок: Ват Пхо ғибадатханасы, жүзгіш базар', 'Куала-Лумпур: Петронас және Чайнатаун', 'Бали: Убуд және Семиньяк', 'Үш астанадағы стрит-фуд', '10 күнде үш ел'],
      en: ['Bangkok: Wat Pho temple, floating market', 'Kuala Lumpur: Petronas and Chinatown', 'Bali: Ubud and Seminyak', 'Street food in all three capitals', 'Three countries in 10 days'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Бангкок: прилёт', kk: 'Бангкок: ұшып жету', en: 'Bangkok: arrival' }, description: { ru: 'Прилёт в Суварнабхуми, заселение, первый тук-тук и стрит-фуд на ночном рынке.', kk: 'Суварнабхумиге ұшып жету, орналасу, алғашқы тук-тук және түнгі базардағы стрит-фуд.', en: 'Arrival at Suvarnabhumi, check-in, first tuk-tuk and street food at the night market.' } },
      { day: 2, title: { ru: 'Бангкок: храмы и еда', kk: 'Бангкок: ғибадатханалар мен тағам', en: 'Bangkok: temples and food' }, description: { ru: 'Ват Пхо, Ват Арун, плавучий рынок Дамноен Садуак.', kk: 'Ват Пхо, Ват Арун, Дамноен Садуак жүзгіш базары.', en: 'Wat Pho, Wat Arun, Damnoen Saduak floating market.' } },
      { day: 3, title: { ru: 'Бангкок: шопинг', kk: 'Бангкок: шопинг', en: 'Bangkok: shopping' }, description: { ru: 'Чатучак, рынок Асиатик у реки, прощальный ужин.', kk: 'Чатучак, өзен жанындағы Азиатик базары, қоштасу кешкі асы.', en: 'Chatuchak, Asiatique riverfront market, farewell dinner.' } },
      { day: 4, title: { ru: 'Куала-Лумпур', kk: 'Куала-Лумпур', en: 'Kuala Lumpur' }, description: { ru: 'Перелёт в КЛ, башни Петронас, Чайнатаун, Centralmarket.', kk: 'КЛ-ға ұшу, Петронас мұнаралары, Чайнатаун, Centralmarket.', en: 'Flight to KL, Petronas Towers, Chinatown, Central Market.' } },
      { day: 5, title: { ru: 'КЛ: Бату Кейвс', kk: 'КЛ: Бату Кейвс', en: 'KL: Batu Caves' }, description: { ru: 'Индуистские пещеры Бату, Малайская кухня — лемак и сатай.', kk: 'Бату үңгірлері, Малайзия тағамы — лемак пен сатай.', en: 'Batu Caves, Malaysian cuisine — nasi lemak and satay.' } },
      { day: 6, title: { ru: 'Бали: прилёт', kk: 'Бали: ұшып жету', en: 'Bali: arrival' }, description: { ru: 'Перелёт на Бали, Убуд, джунгли, первый ужин у свечей.', kk: 'Балиға ұшу, Убуд, орман, алғашқы шам жарығындағы кешкі ас.', en: 'Flight to Bali, Ubud, jungle, first candlelit dinner.' } },
      { day: 7, title: { ru: 'Бали: культура', kk: 'Бали: мәдениет', en: 'Bali: culture' }, description: { ru: 'Тегаллаланг, Monkey Forest, балийский танец Кечак.', kk: 'Тегалаланг, Monkey Forest, балилік Кечак биі.', en: 'Tegallalang, Monkey Forest, Balinese Kecak dance.' } },
      { day: 8, title: { ru: 'Семиньяк и море', kk: 'Семиньяк пен теңіз', en: 'Seminyak and the sea' }, description: { ru: 'Переезд в Семиньяк, пляж, закатные бары.', kk: 'Семиньякқа жол, жағажай, күн батысы барлары.', en: 'Drive to Seminyak, beach, sunset bars.' } },
      { day: 9, title: { ru: 'Танах Лот', kk: 'Танах Лот', en: 'Tanah Lot' }, description: { ru: 'Закат у Танах Лот, прощальный ужин с группой.', kk: 'Танах Лоттағы күн батысы, топпен қоштасу кешкі асы.', en: 'Sunset at Tanah Lot, farewell dinner with the group.' } },
      { day: 10, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Трансфер в аэропорт, вылет в Алматы.', kk: 'Әуежайға трансфер, Алматыға ұшу.', en: 'Transfer to airport, flight to Almaty.' } },
    ],
    included: {
      ru: ['Авиабилеты (все перелёты)', 'Проживание 9 ночей', 'Трансферы', 'Гид-сопровождение Акерке'],
      kk: ['Авиабилеттер (барлық ұшулар)', '9 түн тұру', 'Трансферлер', 'Акерке гид'],
      en: ['All flights', '9 nights accommodation', 'Transfers', 'Akerke as guide'],
    },
    notIncluded: {
      ru: ['Питание', 'Личный шопинг', 'Страховка', 'Визы'],
      kk: ['Тамақтану', 'Жеке шопинг', 'Сақтандыру', 'Визалар'],
      en: ['Meals', 'Personal shopping', 'Insurance', 'Visas'],
    },
  },
  {
    slug: 'japan-tokyo-kyoto',
    title: {
      ru: 'Япония: Токио + Киото',
      kk: 'Жапония: Токио + Киото',
      en: 'Japan: Tokyo + Kyoto',
    },
    country: 'Япония',
    flag: '🇯🇵',
    region: 'asia',
    startDate: '2026-09-20',
    endDate: '2026-09-29',
    duration: 9,
    groupSize: 8,
    spotsLeft: 2,
    priceKZT: 900000,
    priceUSD: 1940,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
    ],
    shortDescription: {
      ru: 'Токио — аниме, улица Такэсита, рамен. Киото — храмы, гейши, сад Рёандзи. Переезд на синкансэне включён.',
      kk: 'Токио — аниме, Такэсита көшесі, рамен. Киото — ғибадатханалар, гейшалар, Рёандзи бағы. Синкансэнмен жол кіреді.',
      en: 'Tokyo — anime, Takeshita street, ramen. Kyoto — temples, geishas, Ryoanji garden. Shinkansen trip included.',
    },
    highlights: {
      ru: ['Токио: Синдзюку, Харадзюку, Акихабара', 'Синкансэн Токио–Киото включён', 'Киото: сотня храмов и Арасияма', 'Гора Фудзи (вид из Хаконэ)', 'Японская кухня: рамен, онигири, такояки'],
      kk: ['Токио: Синдзюку, Харадзюку, Акихабара', 'Токио–Киото синкансэні кіреді', 'Киото: жүздеген ғибадатхана және Арасияма', 'Фудзи тауы (Хаконэден көрініс)', 'Жапон тағамы: рамен, онигири, такояки'],
      en: ['Tokyo: Shinjuku, Harajuku, Akihabara', 'Tokyo–Kyoto Shinkansen included', 'Kyoto: hundreds of temples and Arashiyama', 'Mount Fuji (view from Hakone)', 'Japanese cuisine: ramen, onigiri, takoyaki'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Токио: прилёт', kk: 'Токио: ұшып жету', en: 'Tokyo: arrival' }, description: { ru: 'Нарита, трансфер, заселение. Первый ужин — рамен в Синдзюку.', kk: 'Нарита, трансфер, орналасу. Алғашқы кешкі ас — Синдзюкудегі рамен.', en: 'Narita, transfer, check-in. First dinner — ramen in Shinjuku.' } },
      { day: 2, title: { ru: 'Токио: Харадзюку и Сибуя', kk: 'Токио: Харадзюку және Сибуя', en: 'Tokyo: Harajuku and Shibuya' }, description: { ru: 'Харадзюку, Такэсита-стрит, Сибуя Кроссинг, шопинг.', kk: 'Харадзюку, Такэсита көшесі, Сибуя кроссинг, шопинг.', en: 'Harajuku, Takeshita Street, Shibuya Crossing, shopping.' } },
      { day: 3, title: { ru: 'Акихабара и Асакуса', kk: 'Акихабара және Асакуса', en: 'Akihabara and Asakusa' }, description: { ru: 'Электронный район Акихабара, храм Сэнсодзи в Асакусе.', kk: 'Акихабара электрондық ауданы, Асакусадағы Сэнсодзи ғибадатханасы.', en: 'Akihabara electronics district, Senso-ji temple in Asakusa.' } },
      { day: 4, title: { ru: 'Хаконэ: Фудзи', kk: 'Хаконэ: Фудзи', en: 'Hakone: Fuji' }, description: { ru: 'День-поездка в Хаконэ, вид на Фудзи с озера Аси, горячие источники.', kk: 'Хаконэге бір күндік саяхат, Аши көлінен Фудзи көрінісі, ыстық бұлақтар.', en: 'Day trip to Hakone, Mt. Fuji view from Lake Ashi, hot springs.' } },
      { day: 5, title: { ru: 'Синкансэн в Киото', kk: 'Киотоға синкансэн', en: 'Shinkansen to Kyoto' }, description: { ru: 'Утром на синкансэне в Киото, Арасияма — бамбуковый лес.', kk: 'Таңертең синкансэнмен Киотоға, Арасияма — бамбук орманы.', en: 'Morning Shinkansen to Kyoto, Arashiyama — bamboo forest.' } },
      { day: 6, title: { ru: 'Киото: дзен-храмы', kk: 'Киото: дзен-ғибадатханалар', en: 'Kyoto: zen temples' }, description: { ru: 'Рёандзи (каменный сад), Гинкакудзи, квартал Хигасияма.', kk: 'Рёандзи (тас бақ), Гинкакудзи, Хигасияма кварталы.', en: 'Ryoanji (rock garden), Ginkakuji, Higashiyama district.' } },
      { day: 7, title: { ru: 'Фусими Инари', kk: 'Фусими Инари', en: 'Fushimi Inari' }, description: { ru: 'Тысячи тории на горе Инари, чайная церемония.', kk: 'Инари тауындағы мыңдаған тории, шай рәсімі.', en: 'Thousands of torii gates on Mount Inari, tea ceremony.' } },
      { day: 8, title: { ru: 'Осака', kk: 'Осака', en: 'Osaka' }, description: { ru: 'Замок Осака, Дотонбори — стрит-фуд: такояки и окономияки.', kk: 'Осака замоги, Дотонбори — стрит-фуд: такояки және окономияки.', en: 'Osaka Castle, Dotonbori — street food: takoyaki and okonomiyaki.' } },
      { day: 9, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Трансфер Осака–Кансай, вылет в Алматы.', kk: 'Осака–Кансай трансфері, Алматыға ұшу.', en: 'Transfer Osaka–Kansai, flight to Almaty.' } },
    ],
    included: {
      ru: ['Авиабилеты', 'Синкансэн Токио–Киото', 'Проживание 8 ночей', 'Трансферы', 'Гид-сопровождение'],
      kk: ['Авиабилеттер', 'Токио–Киото синкансэні', '8 түн тұру', 'Трансферлер', 'Гид'],
      en: ['Flights', 'Tokyo–Kyoto Shinkansen', '8 nights accommodation', 'Transfers', 'Guide'],
    },
    notIncluded: {
      ru: ['Питание', 'Виза в Японию', 'Страховка', 'Личный шопинг'],
      kk: ['Тамақтану', 'Жапония визасы', 'Сақтандыру', 'Жеке шопинг'],
      en: ['Meals', 'Japan visa', 'Insurance', 'Personal shopping'],
    },
  },
  {
    slug: 'barcelona-budapest',
    title: {
      ru: 'Барселона + Будапешт',
      kk: 'Барселона + Будапешт',
      en: 'Barcelona + Budapest',
    },
    country: 'Испания / Венгрия',
    flag: '🇪🇸',
    region: 'europe',
    startDate: '2026-08-05',
    endDate: '2026-08-13',
    duration: 8,
    groupSize: 9,
    spotsLeft: 6,
    priceKZT: 650000,
    priceUSD: 1400,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    shortDescription: {
      ru: 'Гауди и тапас в Барселоне + купальни и руины в Будапеште. Две страны, один незабываемый тур.',
      kk: 'Барселонадағы Гауди мен тапас + Будапештегі купальни мен қирандылар. Екі ел, бір ұмытылмас тур.',
      en: 'Gaudí and tapas in Barcelona + thermal baths and ruins in Budapest. Two countries, one unforgettable tour.',
    },
    highlights: {
      ru: ['Барселона: Саграда Фамилия, Парк Гуэль', 'Тапас и сангрия на Рамбле', 'Будапешт: купальни Сечени', 'Замок Буда и Рыбацкий бастион', 'Руинные бары Будапешта ночью'],
      kk: ['Барселона: Сагарда Фамилия, Гуэль паркі', 'Рамблада тапас пен сангрия', 'Будапешт: Сечени купальнялары', 'Буда замоги және Балықшы бастионы', 'Будапештің қирандылар барлары түні'],
      en: ['Barcelona: Sagrada Familia, Park Güell', 'Tapas and sangria on Las Ramblas', 'Budapest: Széchenyi Baths', 'Buda Castle and Fisherman\'s Bastion', 'Budapest ruin bars at night'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Барселона: прилёт', kk: 'Барселона: ұшып жету', en: 'Barcelona: arrival' }, description: { ru: 'Прилёт в Барселону, заселение, первые тапас в баре у рынка Бокерия.', kk: 'Барселонаға ұшып жету, орналасу, Бокерия базары жанындағы барда алғашқы тапас.', en: 'Arrival in Barcelona, check-in, first tapas at a bar near La Boqueria market.' } },
      { day: 2, title: { ru: 'Гауди-день', kk: 'Гауди күні', en: 'Gaudí day' }, description: { ru: 'Саграда Фамилия, Парк Гуэль, Каса Батльо — весь Гауди за один день.', kk: 'Саграда Фамилия, Гуэль паркі, Каса Батльо — бір күнде барлық Гауди.', en: 'Sagrada Familia, Park Güell, Casa Batlló — all of Gaudí in one day.' } },
      { day: 3, title: { ru: 'Пляж и Готика', kk: 'Жағажай және Готика', en: 'Beach and Gothic Quarter' }, description: { ru: 'Барселонета, Готический квартал, рынок Санта Катерина.', kk: 'Барселонета, Готикалық квартал, Санта Катерина базары.', en: 'Barceloneta beach, Gothic Quarter, Santa Caterina market.' } },
      { day: 4, title: { ru: 'Перелёт в Будапешт', kk: 'Будапештке ұшу', en: 'Flight to Budapest' }, description: { ru: 'Перелёт в Будапешт, заселение, прогулка по набережной Дуная.', kk: 'Будапештке ұшу, орналасу, Дунай жағалауымен серуен.', en: 'Flight to Budapest, check-in, walk along the Danube embankment.' } },
      { day: 5, title: { ru: 'Будапешт: замки и купальни', kk: 'Будапешт: замоктар мен купальнялар', en: 'Budapest: castles and baths' }, description: { ru: 'Замок Буда, Рыбацкий бастион, купальни Сечени.', kk: 'Буда замоги, Балықшы бастионы, Сечени купальнялары.', en: 'Buda Castle, Fisherman\'s Bastion, Széchenyi Baths.' } },
      { day: 6, title: { ru: 'Будапешт: Пешт', kk: 'Будапешт: Пешт', en: 'Budapest: Pest' }, description: { ru: 'Большой рынок, проспект Андраши, Еврейский квартал.', kk: 'Үлкен базар, Андраши даңғылы, Еврей кварталы.', en: 'Great Market Hall, Andrássy Avenue, Jewish Quarter.' } },
      { day: 7, title: { ru: 'Руинные бары и свободный день', kk: 'Қирандылар барлары және бос күн', en: 'Ruin bars and free day' }, description: { ru: 'Свободное время, ночные руинные бары Будапешта.', kk: 'Бос уақыт, Будапештің түнгі қирандылар барлары.', en: 'Free time, Budapest\'s night ruin bars.' } },
      { day: 8, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Трансфер в аэропорт Ферихедь, вылет в Алматы.', kk: 'Ферихедь әуежайына трансфер, Алматыға ұшу.', en: 'Transfer to Ferihegy airport, flight to Almaty.' } },
    ],
    included: {
      ru: ['Авиабилеты', 'Внутренний перелёт Барселона–Будапешт', 'Проживание 7 ночей', 'Трансферы', 'Гид-сопровождение'],
      kk: ['Авиабилеттер', 'Барселона–Будапешт ішкі ұшу', '7 түн тұру', 'Трансферлер', 'Гид'],
      en: ['Flights', 'Internal Barcelona–Budapest flight', '7 nights accommodation', 'Transfers', 'Guide'],
    },
    notIncluded: {
      ru: ['Питание', 'Страховка', 'Личный шопинг'],
      kk: ['Тамақтану', 'Сақтандыру', 'Жеке шопинг'],
      en: ['Meals', 'Insurance', 'Personal shopping'],
    },
  },
  {
    slug: 'portugal-lisbon-porto',
    title: {
      ru: 'Португалия: Лиссабон + Порту',
      kk: 'Португалия: Лиссабон + Порту',
      en: 'Portugal: Lisbon + Porto',
    },
    country: 'Португалия',
    flag: '🇵🇹',
    region: 'europe',
    startDate: '2026-10-10',
    endDate: '2026-10-18',
    duration: 8,
    groupSize: 9,
    priceKZT: 680000,
    priceUSD: 1460,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=800&q=80',
    ],
    shortDescription: {
      ru: 'Паштел-де-ната в Белеме, фаду в портовом баре, синие азулежу и Атлантика на горизонте. Португалия — как её никто не ждёт.',
      kk: 'Белемдегі паштел-де-ната, порт барындағы фаду, көк азулежу және горизонттағы Атлантика. Ешкім күтпеген Португалия.',
      en: 'Pastéis de nata in Belém, fado in a port bar, blue azulejos and the Atlantic on the horizon. Portugal as no one expects it.',
    },
    highlights: {
      ru: ['Лиссабон: Алфама, монастырь Жеронимуш', 'Паштел-де-ната в Белеме — самые вкусные', 'Порту: мост Луиша I, погреба портвейна', 'Синтра — дворцы в горах', 'Атлантический океан на мысе Рока'],
      kk: ['Лиссабон: Алфама, Жеронимуш монастыры', 'Белемдегі паштел-де-ната — ең дәмді', 'Порту: Луиша I көпірі, портвейн жертөлелері', 'Синтра — тауларда сарайлар', 'Рока мүйісіндегі Атлант мұхиты'],
      en: ['Lisbon: Alfama, Jerónimos Monastery', 'Pastéis de nata in Belém — the tastiest', 'Porto: Luís I Bridge, port wine cellars', 'Sintra — palaces in the mountains', 'Atlantic Ocean at Cape Roca'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Лиссабон: прилёт', kk: 'Лиссабон: ұшып жету', en: 'Lisbon: arrival' }, description: { ru: 'Приземление, заселение в Алфаме, первый кускуш в таверне.', kk: 'Ұшып жету, Алфамаға орналасу, таверна — алғашқы кескуш.', en: 'Landing, check-in in Alfama, first cuscuz at a tavern.' } },
      { day: 2, title: { ru: 'Алфама и Белем', kk: 'Алфама және Белем', en: 'Alfama and Belém' }, description: { ru: 'Мавританская Алфама, монастырь Жеронимуш, паштел-де-ната в Pastéis de Belém.', kk: 'Мавр Алфамасы, Жеронимуш монастыры, Pastéis de Belém-дегі паштел-де-ната.', en: 'Moorish Alfama, Jerónimos Monastery, pastéis de nata at Pastéis de Belém.' } },
      { day: 3, title: { ru: 'Синтра', kk: 'Синтра', en: 'Sintra' }, description: { ru: 'День в Синтре: дворец Пена, замок Мавров, лес Регалейра.', kk: 'Синтрадағы күн: Пена сарайы, Маврлар замоги, Регалейра орманы.', en: 'Day in Sintra: Pena Palace, Castle of the Moors, Regaleira park.' } },
      { day: 4, title: { ru: 'Мыс Рока и море', kk: 'Рока мүйісі және теңіз', en: 'Cape Roca and the sea' }, description: { ru: 'Крайний запад Европы — мыс Рока, Каскайш, океанская прогулка.', kk: 'Еуропаның ең батысы — Рока мүйісі, Каскайш, мұхит серуені.', en: 'Westernmost point of Europe — Cape Roca, Cascais, ocean walk.' } },
      { day: 5, title: { ru: 'Порту: прибытие', kk: 'Порту: жету', en: 'Porto: arrival' }, description: { ru: 'Поезд в Порту, мост Луиша I, закат над Дору.', kk: 'Портуға пойыз, Луиша I көпірі, Дору үстіндегі күн батысы.', en: 'Train to Porto, Luís I Bridge, sunset over the Douro.' } },
      { day: 6, title: { ru: 'Порту: портвейн и Болхан', kk: 'Порту: портвейн және Болхан', en: 'Porto: port wine and Bolhão' }, description: { ru: 'Погреба портвейна на берегу Вила-Нова-де-Гайя, рынок Болхан.', kk: 'Вила-Нова-де-Гайа жағасындағы портвейн жертөлелері, Болхан базары.', en: 'Port wine cellars on the Vila Nova de Gaia bank, Bolhão market.' } },
      { day: 7, title: { ru: 'Свободный день в Порту', kk: 'Портуда бос күн', en: 'Free day in Porto' }, description: { ru: 'Вольный день — старый город, плитка азулежу, кофе с пастелями.', kk: 'Бос күн — ескі қала, азулежу плиткасы, паштелмен кофе.', en: 'Free day — old town, azulejo tiles, coffee with pastéis.' } },
      { day: 8, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Перелёт Порту–Лиссабон, вылет в Алматы.', kk: 'Порту–Лиссабон ұшу, Алматыға ұшу.', en: 'Porto–Lisbon flight, departure to Almaty.' } },
    ],
    included: {
      ru: ['Авиабилеты', 'Поезд Лиссабон–Порту', 'Проживание 7 ночей', 'Трансферы', 'Гид-сопровождение'],
      kk: ['Авиабилеттер', 'Лиссабон–Порту пойызы', '7 түн тұру', 'Трансферлер', 'Гид'],
      en: ['Flights', 'Lisbon–Porto train', '7 nights accommodation', 'Transfers', 'Guide'],
    },
    notIncluded: {
      ru: ['Питание', 'Страховка', 'Личный шопинг'],
      kk: ['Тамақтану', 'Сақтандыру', 'Жеке шопинг'],
      en: ['Meals', 'Insurance', 'Personal shopping'],
    },
  },
  {
    slug: 'paris-loire',
    title: {
      ru: 'Париж + замки Луары',
      kk: 'Париж + Луара замоктары',
      en: 'Paris + Loire Valley Castles',
    },
    country: 'Франция',
    flag: '🇫🇷',
    region: 'europe',
    startDate: '2026-11-01',
    endDate: '2026-11-09',
    duration: 8,
    groupSize: 8,
    spotsLeft: 7,
    priceKZT: 720000,
    priceUSD: 1550,
    departureCity: 'Алматы',
    cover: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    coverDesktop: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508050919630-b135583b29ab?w=800&q=80',
    ],
    shortDescription: {
      ru: 'Эйфелева башня, Монмартр, круассан в 7 утра — и замки долины Луары на один день. Классический Париж без суеты.',
      kk: 'Эйфель мұнарасы, Монмартр, таңғы 7-де круассан — және бір күндік Луара алқабының замоктары. Шуылсыз классикалық Париж.',
      en: 'Eiffel Tower, Montmartre, a croissant at 7am — and Loire Valley castles for a day. Classic Paris without the hustle.',
    },
    highlights: {
      ru: ['Париж: Эйфель, Лувр, Монмартр', 'Завтрак в парижском кафе каждый день', 'Замки Луары: Шамбор и Шенонсо', 'Прогулка на кораблике по Сене', 'Маленькие bistro за пределами туристических мест'],
      kk: ['Париж: Эйфель, Лувр, Монмартр', 'Күн сайын Париж кафесінде таңғы ас', 'Луара замоктары: Шамбор және Шенонсо', 'Сена өзенінде кеме серуені', 'Туристік орындардан тыс шағын бистро'],
      en: ['Paris: Eiffel, Louvre, Montmartre', 'Breakfast at a Parisian café every day', 'Loire castles: Chambord and Chenonceau', 'Seine river cruise', 'Small bistros off the tourist track'],
    },
    itinerary: [
      { day: 1, title: { ru: 'Париж: прилёт', kk: 'Париж: ұшып жету', en: 'Paris: arrival' }, description: { ru: 'CDG, заселение, первый круассан, вечерняя прогулка у Сены.', kk: 'CDG, орналасу, алғашқы круассан, кешкі Сена серуені.', en: 'CDG, check-in, first croissant, evening walk along the Seine.' } },
      { day: 2, title: { ru: 'Эйфель и Монмартр', kk: 'Эйфель және Монмартр', en: 'Eiffel and Montmartre' }, description: { ru: 'Эйфелева башня утром, Монмартр, Сакре-Кёр, художники Пляс-дю-Тертр.', kk: 'Таңертеңгі Эйфель мұнарасы, Монмартр, Сакре-Кёр, Пляс-дю-Тертр суретшілері.', en: 'Eiffel Tower in the morning, Montmartre, Sacré-Cœur, artists of Place du Tertre.' } },
      { day: 3, title: { ru: 'Лувр и Маре', kk: 'Лувр және Маре', en: 'Louvre and Le Marais' }, description: { ru: 'Лувр (без спешки, берём аудиогид), квартал Маре, фалафель на улице Розьер.', kk: 'Лувр (асықпай, аудиогид аламыз), Маре кварталы, Розье көшесіндегі фалафель.', en: 'Louvre (no rush, audio guide), Le Marais district, falafel on Rue des Rosiers.' } },
      { day: 4, title: { ru: 'Замки Луары', kk: 'Луара замоктары', en: 'Loire castles' }, description: { ru: 'День в Луарской долине: Шамбор, Шенонсо — замок на воде.', kk: 'Луара алқабында бір күн: Шамбор, Шенонсо — судағы замок.', en: 'Day in the Loire Valley: Chambord, Chenonceau — the castle on water.' } },
      { day: 5, title: { ru: 'Сен-Жермен и кораблик', kk: 'Сен-Жермен және кеме', en: 'Saint-Germain and boat cruise' }, description: { ru: 'Сен-Жермен-де-Пре, кораблик по Сене, Нотр-Дам (снаружи).', kk: 'Сен-Жермен-де-Пре, Сена бойымен кеме, Нотр-Дам (сыртынан).', en: 'Saint-Germain-des-Prés, Seine boat cruise, Notre-Dame (exterior).' } },
      { day: 6, title: { ru: 'Версаль', kk: 'Версаль', en: 'Versailles' }, description: { ru: 'Полдня в Версале: дворец и сады, вечером — Париж своим ходом.', kk: 'Версальда жарты күн: сарай мен бақтар, кешке — өз бетімен Париж.', en: 'Half-day at Versailles: palace and gardens, evening — free time in Paris.' } },
      { day: 7, title: { ru: 'Свободный день в Париже', kk: 'Парижде бос күн', en: 'Free day in Paris' }, description: { ru: 'Шопинг, личные открытия, последний ужин всей группой.', kk: 'Шопинг, жеке ашылымдар, бүкіл топпен соңғы кешкі ас.', en: 'Shopping, personal discoveries, final group dinner.' } },
      { day: 8, title: { ru: 'Вылет домой', kk: 'Үйге ұшу', en: 'Departure home' }, description: { ru: 'Ранний подъём, трансфер в CDG, вылет в Алматы.', kk: 'Ерте тұру, CDG-ге трансфер, Алматыға ұшу.', en: 'Early rise, transfer to CDG, flight to Almaty.' } },
    ],
    included: {
      ru: ['Авиабилеты', 'Проживание 7 ночей', 'Трансферы', 'Кораблик по Сене', 'Гид-сопровождение'],
      kk: ['Авиабилеттер', '7 түн тұру', 'Трансферлер', 'Сена кемесі', 'Гид'],
      en: ['Flights', '7 nights accommodation', 'Transfers', 'Seine cruise', 'Guide'],
    },
    notIncluded: {
      ru: ['Питание', 'Входные билеты в музеи', 'Страховка', 'Личный шопинг'],
      kk: ['Тамақтану', 'Мұражай кіру билеттері', 'Сақтандыру', 'Жеке шопинг'],
      en: ['Meals', 'Museum entrance tickets', 'Insurance', 'Personal shopping'],
    },
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export function getToursByRegion(region: 'asia' | 'europe' | 'kpop'): Tour[] {
  return tours.filter((t) => t.region === region);
}
