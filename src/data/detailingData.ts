export type VehicleClassId = 'sedan' | 'crossover' | 'suv';

export interface VehicleClass {
  id: VehicleClassId;
  code: string;
  name: string;
  subtitle: string;
  examples: string;
  multiplier: number;
}

export type PaintConditionId = 'new' | 'used' | 'restoration';

export interface PaintCondition {
  id: PaintConditionId;
  name: string;
  description: string;
  prepAddonByn: number;
  note: string;
}

export interface CoreService {
  id: string;
  calculatorIds: string[];
  tag: string;
  title: string;
  subtitle: string;
  priceFrom: number;
  duration: string;
  warranty: string;
  specBadge: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface CalculatorServiceItem {
  id: string;
  category: 'protection' | 'polishing' | 'interior' | 'extras';
  name: string;
  shortDesc: string;
  basePriceByn: number;
  durationDays: number;
  warranty: string;
  popular?: boolean;
  exclusiveGroup?: string;
  isCore?: boolean;
  material?: string;
}

export interface PortfolioProject {
  id: string;
  category: 'ppf' | 'ceramic' | 'interior';
  categoryLabel: string;
  carModel: string;
  year: string;
  workSummary: string;
  priceByn: number;
  days: string;
  image: string;
  materials: string[];
  details: string[];
  clientGoal: string;
}

export interface WorkflowStage {
  step: string;
  title: string;
  metric: string;
  description: string;
}

export interface ClientReview {
  id: string;
  author: string;
  car: string;
  service: string;
  date: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  brand: 'GRAFiT',
  subtitle: 'Детейлинг-ателье • Минск',
  address: 'г. Минск, ул. Тимирязева, 65Б',
  landmark: 'Район ТЦ «Замок» и пр-та Победителей • тёплый охраняемый паркинг',
  phoneDisplay: '+375 (29) 684-55-00',
  phoneHref: 'tel:+375296845500',
  hours: 'Ежедневно 09:00 – 21:00',
  telegram: 'https://t.me/grafit_minsk',
  instagram: 'https://instagram.com/grafit.minsk',
  viber: 'viber://chat?number=%2B375296845500',
  yandexMapUrl: 'https://yandex.by/maps/157/minsk/?text=Минск%2C%20ул.%20Тимирязева%2C%2065Б',
  googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=Minsk+Timiryazeva+65B',
  coordinates: '53.9228° N, 27.5106° E',
  legal: 'ООО «Графит Детейлинг Лаб» • УНП 193648215',
};

export const VEHICLE_CLASSES: VehicleClass[] = [
  {
    id: 'sedan',
    code: 'КЛАСС I',
    name: 'Седан / Купе / Хэтчбек',
    subtitle: 'Компактные и бизнес-седаны, спорткупе',
    examples: 'BMW 3 / 5, Porsche 911, Audi A4 / A6, Mercedes C / E',
    multiplier: 1.0,
  },
  {
    id: 'crossover',
    code: 'КЛАСС II',
    name: 'Кроссовер / Универсал / EV',
    subtitle: 'Среднеразмерные SUV, лифтбеки, электрокары',
    examples: 'BMW X5, Zeekr 001, LiXiang L7, Porsche Macan, Volvo XC60',
    multiplier: 1.18,
  },
  {
    id: 'suv',
    code: 'КЛАСС III',
    name: 'Внедорожник / Премиум SUV',
    subtitle: 'Полноразмерные внедорожники, люксовые SUV и V-Class',
    examples: 'Range Rover, Mercedes G-Class / GLS, BMW X7, Li L9',
    multiplier: 1.35,
  },
];

export const PAINT_CONDITIONS: PaintCondition[] = [
  {
    id: 'new',
    name: 'Новый из салона',
    description: 'Пробег до 3 000 км, ЛКП без эксплуатационных царапин',
    prepAddonByn: 0,
    note: 'Достаточно деликатной детейлинг-мойки и обезжиривания перед защитой.',
  },
  {
    id: 'used',
    name: 'С пробегом (1–4 года)',
    description: 'Есть паутинка от моек, мелкие потертости и дорожный налёт',
    prepAddonByn: 260,
    note: 'Рекомендуем мягкую корректирующую полировку (+260 BYN) для зеркальной глубины.',
  },
  {
    id: 'restoration',
    name: 'Глубокое восстановление',
    description: 'Матовость лака, глубокие риски, следы битума и зимних реагентов',
    prepAddonByn: 490,
    note: 'Включает глубокую очистку глиной и многоэтапную абразивную коррекцию (+490 BYN).',
  },
];

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'ppf',
    calculatorIds: ['ppf-front'],
    tag: 'ЗАЩИТА №1 ОТ СКОЛОВ',
    title: 'Антигравийная оклейка PPF',
    subtitle: 'Полиуретан XPEL Ultimate Plus & SunTek 200 мкм',
    priceFrom: 2200,
    duration: '2–5 дней',
    warranty: 'Гарантия 10 лет',
    specBadge: '200 мкм • Self-Healing',
    image: './images/service-ppf.jpg',
    description:
      'Абсолютная броня от гравия на МКАД, пескоструя, притёртостей и зимней соли. Подворачиваем края плёнки без снятия сложных узлов — защита полностью невидима на кузове.',
    highlights: [
      'Самовосстановление мелких царапин под действием тепла',
      'Кристальный глянец или благородный сатиновый мат (Stealth)',
      'Компьютерный раскрой лекал или аккуратный подворот встык',
      'Официальная гарантия от пожелтения и расслоения',
    ],
  },
  {
    id: 'ceramic',
    calculatorIds: ['ceramic-9h'],
    tag: 'ГИДРОФОБ И ЗЕРКАЛО',
    title: 'Керамика 9H и жидкое стекло',
    subtitle: 'Многослойные составы Gyeon Q² Infinite & CarPro',
    priceFrom: 950,
    duration: '2 дня',
    warranty: 'До 3 лет',
    specBadge: '9H • Угол смачивания 115°',
    image: './images/service-ceramic.jpg',
    description:
      'Создаёт прочный кристаллический щит на молекулярном уровне. Кузов приобретает глубокий «мокрый» блеск, а грязь, реагенты и вода скатываются с поверхности на скорости.',
    highlights: [
      'Запекание слоёв инфракрасными лампами в чистой камере',
      'Устойчивость к агрессивным зимним реагентам в Минске',
      'Упрощение регулярных моек — грязь не въедается в лак',
      'Включает бесплатную контрольную коррекционную мойку через 14 дней',
    ],
  },
  {
    id: 'polishing',
    calculatorIds: ['polish-multi'],
    tag: 'КОРРЕКЦИЯ ЛКП',
    title: 'Детейлинг-полировка кузова',
    subtitle: 'Безопасный съём лака под контролем толщиномера',
    priceFrom: 690,
    duration: '1–2 дня',
    warranty: '0% голограмм',
    specBadge: 'Rupes BigFoot • Scangrip CRI 96+',
    image: './images/service-polishing.jpg',
    description:
      'Удаляем до 98% паутинки, следов некачественных моек, помутнений и царапин, возвращая автомобилю заводской или даже более глубокий выставочный глянец.',
    highlights: [
      'Замер толщины ЛКП в 40+ точках с фиксацией карты кузова',
      'Подбор связки паст Koch-Chemie под твёрдость именно вашего лака',
      'Многоуровневая проверка под тёплым и холодным светом Scangrip',
      'Оклейка всех уплотнителей, пластика и эмблем перед работой',
    ],
  },
  {
    id: 'interior',
    calculatorIds: ['interior-full'],
    tag: 'ЭСТЕТИКА САЛОНА',
    title: 'Детейлинг-химчистка и кожа',
    subtitle: 'Гипоаллергенная химия Koch-Chemie и защита Nappa',
    priceFrom: 420,
    duration: '1 день',
    warranty: 'Матовый заводской вид',
    specBadge: 'Озонация + Защита кожи',
    image: './images/service-interior.jpg',
    description:
      'Деликатная реставрация чистоты салона до состояния нового авто: никакого жирного блеска и резких отдушек. Только матовая чистая кожа, свежая алькантара и стерильные воздуховоды.',
    highlights: [
      'Питательный крем-консервант для кожи против заломов и окраса джинсами',
      'Бережная чистка потолка, алькантары, строчки и кнопок кистями',
      'Озонация салона и системы кондиционирования от запахов и бактерий',
      'Сушка профессиональными фенами до 100% сухости перед выдачей',
    ],
  },
];

export const QUICK_ADDONS = [
  { name: 'Антихром Shadow Line', price: 'от 450 BYN', desc: 'Плёнка Oracal 970 / окрас молдингов и решёток' },
  { name: 'Защита дисплеев и рояльного лака', price: 'от 240 BYN', desc: 'Гибридный полиуретан в салоне без бликов и царапин' },
  { name: 'Полировка + PPF на фары', price: 'от 280 BYN', desc: 'Восстановление прозрачности оптики и броня от сколов' },
  { name: 'Антидождь всех стёкол', price: 'от 160 BYN', desc: 'Премиальный состав Aquapel / Gyeon View до 12 месяцев' },
];

export const CALCULATOR_SERVICES: CalculatorServiceItem[] = [
  {
    id: 'ppf-front',
    category: 'protection',
    name: 'Оклейка зон риска полиуретаном PPF',
    shortDesc: 'Капот, бампер, крылья, фары, зеркала, стойки, полоса крыши, под ручки',
    basePriceByn: 2200,
    durationDays: 2,
    warranty: '10 лет',
    popular: true,
    exclusiveGroup: 'ppf',
    isCore: true,
    material: 'XPEL Ultimate Plus 200 мкм',
  },
  {
    id: 'ppf-full',
    category: 'protection',
    name: 'Полная оклейка всего кузова PPF (глянец)',
    shortDesc: 'Максимальная защита 100% окрашенных элементов кузова + оптика',
    basePriceByn: 5800,
    durationDays: 5,
    warranty: '10 лет',
    exclusiveGroup: 'ppf',
    isCore: true,
    material: 'XPEL / SunTek 200 мкм',
  },
  {
    id: 'ppf-satin',
    category: 'protection',
    name: 'Полная оклейка в матовый полиуретан (Stealth)',
    shortDesc: 'Превращает заводской глянец в благородный заводской сатин + полная броня',
    basePriceByn: 6300,
    durationDays: 5,
    warranty: '10 лет',
    exclusiveGroup: 'ppf',
    isCore: true,
    material: 'XPEL Stealth / LLumar Valor Matte',
  },
  {
    id: 'ceramic-9h',
    category: 'protection',
    name: 'Керамика кузова 9H (2 слоя + TopCoat)',
    shortDesc: 'Глубокий мокрый блеск, мощный гидрофоб и защита от реагентов',
    basePriceByn: 950,
    durationDays: 1.5,
    warranty: 'до 3 лет',
    popular: true,
    isCore: true,
    material: 'Gyeon Q² Infinite',
  },
  {
    id: 'polish-multi',
    category: 'polishing',
    name: 'Восстановительная детейлинг-полировка ЛКП',
    shortDesc: '2–3 этапа коррекции, удаление до 98% рисок и голограмм',
    basePriceByn: 690,
    durationDays: 1.5,
    warranty: '0% голограмм',
    popular: true,
    isCore: true,
    material: 'Koch-Chemie / Rupes',
  },
  {
    id: 'interior-full',
    category: 'interior',
    name: 'Детейлинг-химчистка салона + защита кожи',
    shortDesc: 'Глубокая чистка всех поверхностей, матовый консервант кожи и озонация',
    basePriceByn: 420,
    durationDays: 1,
    warranty: 'Контроль чистоты',
    isCore: true,
    material: 'Koch-Chemie / LeTech',
  },
  {
    id: 'interior-piano',
    category: 'extras',
    name: 'Оклейка рояльного лака и экранов в салоне',
    shortDesc: 'Защита центральной консоли, панелей и мультимедиа от микроцарапин',
    basePriceByn: 260,
    durationDays: 0.5,
    warranty: '5 лет',
    material: 'PPF Interior Matte/Gloss',
  },
  {
    id: 'anti-rain',
    category: 'extras',
    name: 'Антидождь всех стёкол + полировка от налёта',
    shortDesc: 'Идеальный обзор в ливень и мокрый снег на трассах',
    basePriceByn: 160,
    durationDays: 0.25,
    warranty: '12 мес',
    material: 'Gyeon Q² View',
  },
  {
    id: 'wheels-ceramic',
    category: 'extras',
    name: 'Керамика дисков и тормозных суппортов',
    shortDesc: 'Термостойкая защита до 800°C со снятием колёс и очисткой арок',
    basePriceByn: 340,
    durationDays: 0.5,
    warranty: '2 года',
    material: 'Gyeon Q² Rim',
  },
  {
    id: 'antichrome',
    category: 'extras',
    name: 'Антихром молдингов окон (Shadow Line)',
    shortDesc: 'Оклейка хромированных элементов чёрным глянцем с защитой от реагентов',
    basePriceByn: 460,
    durationDays: 1,
    warranty: '3 года',
    material: 'Oracal 970 Gloss Black',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'porsche-911',
    category: 'ceramic',
    categoryLabel: 'Полировка + Керамика',
    carModel: 'Porsche 911 GT3 (991.2)',
    year: '2024',
    workSummary: 'Восстановительная коррекция ЛКП, оклейка зон риска PPF и керамика 9H в 3 слоя',
    priceByn: 4180,
    days: '4 дня',
    image: './images/hero-car.jpg',
    materials: ['XPEL Ultimate Plus', 'Gyeon Q² Infinite', 'Koch-Chemie H9/M3'],
    details: [
      'Удаление 98% паутинки на мягком чёрном лаке Porsche Jet Black',
      'Оклейка передней части, порогов и зон за задними арками полиуретаном 200 мкм',
      'Керамическая защита кузова, дисков с демонтажом и антидождь всех стёкол',
    ],
    clientGoal: 'Подготовка автомобиля к трек-дням и летнему сезону без сколов и потери глубины чёрного цвета.',
  },
  {
    id: 'bmw-m4',
    category: 'ppf',
    categoryLabel: 'Оклейка PPF',
    carModel: 'BMW M4 Competition (G82)',
    year: '2024',
    workSummary: 'Полная оклейка кузова глянцевым полиуретаном с подворотом + защита карбона',
    priceByn: 6450,
    days: '5 дней',
    image: './images/service-ppf.jpg',
    materials: ['SunTek Reaction 200 мкм', 'Gyeon PPF Renew', 'LeTech Leather'],
    details: [
      'Полная оклейка 100% кузова с аккуратным подворотом всех видимых кромок',
      'Защита карбоновой крыши, диффузора и зеркал оптически прозрачным PPF',
      'Защита экранов iDrive 8 и глянцевых вставок салона от царапин',
    ],
    clientGoal: 'Абсолютная защита нового автомобиля из дилерского центра в Минске на круглогодичную эксплуатацию.',
  },
  {
    id: 'range-rover-amg',
    category: 'ppf',
    categoryLabel: 'Оклейка PPF',
    carModel: 'Range Rover Sport SV & AMG GT',
    year: '2025',
    workSummary: 'Полный матовый полиуретан Stealth на Range Rover + 3-слойная керамика на AMG',
    priceByn: 8200,
    days: '6 дней',
    image: './images/studio-minsk.jpg',
    materials: ['XPEL Stealth 200 мкм', 'CarPro CQuartz Finest', 'Gyeon Q² Rim'],
    details: [
      'Преображение чёрного глянца Range Rover в глубокий заводской сатин XPEL Stealth',
      'Полный комплекс антихрома + бронирование лобового стекла ClearPlex',
      'Корпоративный дуэт-проект для постоянного клиента ателье в Минске',
    ],
    clientGoal: 'Придать внедорожнику брутальный матовый образ без перекраса и с пожизненной сохранностью заводского ЛКП.',
  },
  {
    id: 'interior-nappa',
    category: 'interior',
    categoryLabel: 'Салон и кожа',
    carModel: 'Mercedes-AMG GT 63 S (Салон Nappa)',
    year: '2025',
    workSummary: 'Детейлинг-химчистка коньячной Nappa, защита от окрашивания и оклейка консоли',
    priceByn: 890,
    days: '1.5 дня',
    image: './images/service-interior.jpg',
    materials: ['LeTech Expert Line', 'Koch-Chemie Pol Star', 'PPF Interior Matte'],
    details: [
      'Деликатное удаление следов джинсов и блеска с перфорированной кожи Nappa',
      'Нанесение защитного барьера LeTech Leather Protection Cream на все сиденья',
      'Оклейка карбоновой и глянцевой центральной консоли в матовый защитный полиуретан',
    ],
    clientGoal: 'Вернуть салону первозданный матовый вид нового автомобиля и защитить светлую кожу от износа.',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Диагностика ЛКП и приёмка',
    metric: '40+ точек замера',
    description:
      'Осматриваем автомобиль под лампами Scangrip, составляем карту толщины лака, фиксируем все сколы и согласовываем точную смету в BYN без скрытых доплат.',
  },
  {
    step: '02',
    title: 'Трёхфазная детейлинг-мойка',
    metric: 'pH-нейтральная химия',
    description:
      'Бесконтактная очистка, ручная мойка крупнопористой губкой, удаление металлических вкраплений, битума и реагентов из самых сложных стыков.',
  },
  {
    step: '03',
    title: 'Коррекция и полировка',
    metric: 'До 98% глянца',
    description:
      'Подбираем связку паст и кругов под конкретный тип лака. Снимаем минимально возможные 2–4 мкм, полностью убирая риски и голограммы.',
  },
  {
    step: '04',
    title: 'Защита в стерильной зоне',
    metric: 'Контроль влажности',
    description:
      'В изолированном боксе без пыли укладываем полиуретан XPEL / SunTek или наносим слои керамики 9H с инфракрасной сушкой каждого слоя.',
  },
  {
    step: '05',
    title: 'Контроль качества и гарантия',
    metric: 'Паспорт проекта',
    description:
      'Проводим финальную приёмку вместе с вами под дневным и инспекционным светом. Выдаём гарантийный сертификат и памятку по уходу.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'r1',
    author: 'Алексей В.',
    car: 'Zeekr 001 (2024)',
    service: 'Оклейка зон риска PPF + керамика + экраны',
    date: 'Февраль 2025',
    rating: 5,
    text: 'Пригнал новый Zeekr сразу с автовоза на Тимирязева. Ребята сделали идеальные подвороты — стыков плёнки не видно даже в упор. Плюс поклеили матовую защиту на огромный центральный экран, теперь никаких отпечатков и бликов. Рекомендую!',
  },
  {
    id: 'r2',
    author: 'Дмитрий К.',
    car: 'BMW X5 G05',
    service: 'Восстановительная полировка + Gyeon 9H',
    date: 'Январь 2025',
    rating: 5,
    text: 'Чёрный сапфир за три минских зимы превратился в матовую паутинку. После двух дней в GRAFiT машину реально не узнал — отражение как в чёрном зеркале. Отдельный респект за фотоотчёт в Telegram на каждом этапе.',
  },
  {
    id: 'r3',
    author: 'Елена М.',
    car: 'Porsche Macan GTS',
    service: 'Полный матовый PPF + химчистка кожи',
    date: 'Декабрь 2024',
    rating: 5,
    text: 'Долго выбирала студию в Минске, чтобы перевести кузов в сатин и не переживать за разборку салона и датчиков. Сделали максимально бережно, всё в срок, машина ночевала в тёплом охраняемом боксе. Качество — космос.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Что лучше выбрать для дорог Минска и МКАД: полиуретан PPF или керамику 9H?',
    answer:
      'Это разные классы защиты, которые идеально дополняют друг друга. Полиуретановая плёнка толщиной 200 мкм физически защищает от камней, пескоструя, веток и мелких притёртостей на парковке — её обязательно ставят на переднюю часть (зоны риска). Керамика 9H не спасает от гравия, но даёт феноменальный «мокрый» блеск, мощный гидрофоб и защиту от зимней соли и реагентов. Оптимальная связка для Минска: PPF на зоны риска + керамика на весь кузов (включая плёнку).',
  },
  {
    question: 'Разбираете ли вы автомобиль при оклейке плёнкой PPF?',
    answer:
      'Мы придерживаемся принципа минимально необходимого вмешательства. Для большинства современных автомобилей (BMW, Porsche, Mercedes, Zeekr, LiXiang) оклейка выполняется без снятия бамперов, фар и дверных карт — с аккуратным заведением краёв плёнки в технологические зазоры. В случаях, когда требуется частичный демонтаж ручек или шильдиков, мы заранее согласовываем это с вами.',
  },
  {
    question: 'Сколько служит полиуретановая плёнка и как работает гарантия?',
    answer:
      'Оригинальный полиуретан XPEL Ultimate Plus, SunTek и LLumar Valor служит 7–10 лет, не желтеет, не мутнеет и затягивает мелкие царапины при нагреве на солнце или горячей воде. На все работы и материал вы получаете официальный гарантийный сертификат с прописанным сроком и рекомендациями по мойке.',
  },
  {
    question: 'Где хранится автомобиль, пока идут работы (2–5 дней)?',
    answer:
      'Ваше авто круглосуточно находится внутри нашего закрытого отапливаемого помещения на ул. Тимирязева, 65Б под 24/7 видеонаблюдением, пультовой охраной и контролем доступа. Дополнительно по желанию мы отправляем ежедневные фото- и видеоотчёты этапов работы в Telegram или Viber.',
  },
  {
    question: 'Какие способы оплаты доступны и можно ли оплатить от юридического лица?',
    answer:
      'Принимаем наличные BYN, банковские карты (Visa, MasterCard, Белкарт), безналичный расчёт с полным пакетом документов для юридических лиц, а также беспроцентную рассрочку по картам «Халва» и «Карта покупок» до 6 месяцев.',
  },
];

export function formatByn(value: number): string {
  return `${Math.round(value).toLocaleString('ru-RU')} BYN`;
}
