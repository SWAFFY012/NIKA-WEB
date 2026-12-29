export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  duration: string;
  description?: string;
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  image: string;
  items: ServiceItem[];
}

export interface ReviewItem {
  id: string;
  author: string;
  service: string;
  date: string;
  rating: number;
  text: string;
}

export const SALON_INFO = {
  name: "Ника",
  fullName: "Салон красоты «Ника»",
  tagline: "Камерная студия красоты у метро Пионерская",
  address: "Москва, ул. Кастанаевская, 54, корп. 3",
  addressDetail: "ТЦ «Давыдково», 1 этаж, павильоны 8 и 11",
  metro: ["Пионерская", "Славянский бульвар"],
  hours: "Ежедневно с 10:00 до 21:00",
  rating: "5.0",
  reviewsCount: "120+ отзывов на Яндекс Картах",
  phoneDisplay: "+7 (999) 000-00-00",
  phoneRaw: "+79990000000",
  whatsappNumber: "79990000000",
  telegramUsername: "nnurzhannaa",
  yandexMapsUrl:
    "https://yandex.ru/maps/org/nika/88537370719/?ll=37.467732%2C55.735787&z=16",
  yandexMapEmbedUrl:
    "https://yandex.ru/map-widget/v1/?ll=37.467732%2C55.735787&mode=poi&poi%5Bpoint%5D=37.467732%2C55.735787&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D88537370719&z=16",
};

export const HERO_IMAGES = {
  main: "https://sil-beauty.ru/media/f/images/6dUlYWSNrQI8Lowotxn3eAT9ay4.png",
  secondary:
    "https://sil-beauty.ru/media/f/images/HVZDNFYi7QgSDyf12zzriOCxHY.jpeg",
  interior1:
    "https://sil-beauty.ru/media/f/images/XI9aAu5S9nxp2OBfu6NCPSbYdw.jpg",
  interior2:
    "https://sil-beauty.ru/media/f/images/fwwnkNrYp6Uoudg7FaMQ9cfBz0.webp",
};

export const SHOWCASE_DIRECTIONS = [
  {
    id: "hair",
    labelTop: "01",
    labelBottom: "Волосы",
    description:
      "Женские, мужские и детские стрижки, сложные окрашивания, горячие ножницы и бережный уход для живого блеска.",
    image:
      "https://sil-beauty.ru/media/f/images/ubcYEWYzzHtwgAjaA4rAnnoycWE.jpeg",
    priceFrom: "от 500 ₽",
  },
  {
    id: "nails",
    labelTop: "02",
    labelBottom: "Ногти",
    description:
      "Комбинированный и аппаратный маникюр, выравнивание базой, укрепление гелем, наращивание и эстетичный педикюр.",
    image:
      "https://sil-beauty.ru/media/f/images/gxoHc6OMr7ZAdCRCzofGwGFY.jpg",
    priceFrom: "от 550 ₽",
  },
  {
    id: "cosmetology",
    labelTop: "03",
    labelBottom: "Косметология",
    description:
      "Комбинированная чистка лица и деликатный пилинг.",
    image:
      "https://sil-beauty.ru/media/f/images/jrTrLjLrFDD4By5aHUFJZCsoHQ0.jpg",
    priceFrom: "от 1 800 ₽",
  },
  {
    id: "brows",
    labelTop: "04",
    labelBottom: "Брови и ресницы",
    description:
      "Архитектура и окрашивание бровей, долговременная укладка, уход за ресницами и комплексы в 4 руки.",
    image:
      "https://sil-beauty.ru/media/f/images/iIKq8cNsbqEQIn2SFcwvKBxn0c.jpg",
    priceFrom: "от 700 ₽",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "hair",
    title: "Парикмахерский зал",
    shortTitle: "Волосы",
    subtitle: "Стрижки, укладки, окрашивание и восстановление",
    image:
      "https://sil-beauty.ru/media/f/images/3xhP2co6irjp3UyWAoHZM3SqYeA.jpeg",
    items: [
      {
        id: "hair-women",
        name: "Женская стрижка",
        price: 800,
        priceLabel: "от 800 ₽",
        duration: "60 мин",
        description: "Мытьё головы, стрижка по форме и лёгкая укладка",
        popular: true,
      },
      {
        id: "hair-kare",
        name: "Стрижка «Каре» / «Боб-каре» / «Каскад»",
        price: 1000,
        priceLabel: "от 1 000 ₽",
        duration: "60–75 мин",
        description: "Точная геометрия на средние и длинные волосы",
        popular: true,
      },
      {
        id: "hair-hot-scissors",
        name: "Стрижка горячими ножницами",
        price: 1500,
        priceLabel: "от 1 500 ₽",
        duration: "60 мин",
        description: "Запаивание кончиков для защиты от сечения",
      },
      {
        id: "hair-trim",
        name: "Подравнивание волос одним срезом",
        price: 500,
        priceLabel: "от 500 ₽",
        duration: "30 мин",
      },
      {
        id: "hair-bangs",
        name: "Оформление чёлки",
        price: 300,
        priceLabel: "300 ₽",
        duration: "15 мин",
      },
      {
        id: "hair-men",
        name: "Мужская стрижка",
        price: 600,
        priceLabel: "от 600 ₽",
        duration: "40 мин",
        popular: true,
      },
      {
        id: "hair-beard",
        name: "Оформление бороды и усов",
        price: 400,
        priceLabel: "от 400 ₽",
        duration: "25 мин",
      },
      {
        id: "hair-kids",
        name: "Детская стрижка",
        price: 500,
        priceLabel: "от 500 ₽",
        duration: "30 мин",
      },
      {
        id: "hair-styling",
        name: "Укладка с мытьём головы",
        price: 400,
        priceLabel: "от 400 ₽",
        duration: "40 мин",
      },
      {
        id: "hair-color",
        name: "Окрашивание / тонирование волос",
        price: 2500,
        priceLabel: "от 2 500 ₽",
        duration: "120 мин",
        description: "Подбор оттенка, бережное окрашивание и уход",
        popular: true,
      },
    ],
  },
  {
    id: "nails",
    title: "Ногтевой сервис",
    shortTitle: "Ногти",
    subtitle: "Безупречный маникюр, педикюр и укрепление",
    image:
      "https://sil-beauty.ru/media/f/images/PS3mMNe61MUHbu9Sq59FFUaZzZA.jpg",
    items: [
      {
        id: "nails-classic",
        name: "Классический маникюр",
        price: 550,
        priceLabel: "550 ₽",
        duration: "40 мин",
      },
      {
        id: "nails-combi",
        name: "Комбинированный маникюр",
        price: 750,
        priceLabel: "750 ₽",
        duration: "45 мин",
        popular: true,
      },
      {
        id: "nails-hardware",
        name: "Аппаратный маникюр",
        price: 850,
        priceLabel: "850 ₽",
        duration: "50 мин",
      },
      {
        id: "nails-gel",
        name: "Маникюр + покрытие гель-лаком",
        price: 2000,
        priceLabel: "от 2 000 ₽",
        duration: "90 мин",
        description: "Выравнивание базой, чистая кутикула, стойкий глянец",
        popular: true,
      },
      {
        id: "nails-strengthen",
        name: "Укрепление гелем / акриловой пудрой",
        price: 2200,
        priceLabel: "от 2 200 ₽",
        duration: "100 мин",
      },
      {
        id: "nails-extension",
        name: "Наращивание ногтей",
        price: 2800,
        priceLabel: "от 2 800 ₽",
        duration: "120 мин",
      },
      {
        id: "nails-correction",
        name: "Коррекция нарощенных ногтей",
        price: 2400,
        priceLabel: "от 2 400 ₽",
        duration: "100 мин",
      },
      {
        id: "nails-pedicure",
        name: "Педикюр с покрытием гель-лаком",
        price: 2200,
        priceLabel: "от 2 200 ₽",
        duration: "90 мин",
        popular: true,
      },
      {
        id: "nails-men",
        name: "Мужской маникюр",
        price: 850,
        priceLabel: "от 850 ₽",
        duration: "45 мин",
      },
      {
        id: "nails-remove",
        name: "Снятие старого покрытия",
        price: 400,
        priceLabel: "400–600 ₽",
        duration: "20 мин",
      },
    ],
  },
  {
    id: "cosmetology",
    title: "Косметология",
    shortTitle: "Косметология",
    subtitle: "Чистка лица, пилинг и депиляция",
    image:
      "https://sil-beauty.ru/media/f/images/Lsyod8BuIUjdiKZyl1vDmx699kU.jpg",
    items: [
      {
        id: "cosmo-clean",
        name: "Комбинированная чистка лица",
        price: 2500,
        priceLabel: "от 2 500 ₽",
        duration: "75 мин",
        popular: true,
      },
      {
        id: "cosmo-peeling",
        name: "Деликатный пилинг лица",
        price: 1800,
        priceLabel: "от 1 800 ₽",
        duration: "45 мин",
      },
      {
        id: "cosmo-depilation",
        name: "Депиляция (шугаринг / воск)",
        price: 900,
        priceLabel: "от 900 ₽",
        duration: "30–60 мин",
      },
    ],
  },
  {
    id: "brows",
    title: "Брови, ресницы и комплексы",
    shortTitle: "Брови и уход",
    subtitle: "Выразительный взгляд и экономия времени в 4 руки",
    image:
      "https://sil-beauty.ru/media/f/images/bFTJjis7LF3R9ILhUGO6rkIRPc.jpg",
    items: [
      {
        id: "brows-arch",
        name: "Архитектура и окрашивание бровей",
        price: 1100,
        priceLabel: "от 1 100 ₽",
        duration: "40 мин",
        popular: true,
      },
      {
        id: "brows-lamination",
        name: "Долговременная укладка бровей",
        price: 1600,
        priceLabel: "от 1 600 ₽",
        duration: "50 мин",
      },
      {
        id: "lashes-tint",
        name: "Окрашивание и уход за ресницами",
        price: 700,
        priceLabel: "от 700 ₽",
        duration: "30 мин",
      },
      {
        id: "complex-4hands",
        name: "Комплекс в 4 руки (маникюр + педикюр)",
        price: 4000,
        priceLabel: "от 4 000 ₽",
        duration: "100 мин",
        description: "Одновременная работа двух мастеров — экономия 1,5 часов",
        popular: true,
      },
      {
        id: "piercing",
        name: "Пирсинг (прокол ушей)",
        price: 1200,
        priceLabel: "от 1 200 ₽",
        duration: "20 мин",
      },
    ],
  },
];

export const GALLERY_WORKS = [
  {
    id: "w1",
    title: "Сложное окрашивание и уход",
    category: "Волосы",
    image:
      "https://sil-beauty.ru/media/f/images/ubcYEWYzzHtwgAjaA4rAnnoycWE.jpeg",
  },
  {
    id: "w2",
    title: "Нюдовый маникюр с укреплением",
    category: "Ногти",
    image:
      "https://sil-beauty.ru/media/f/images/gxoHc6OMr7ZAdCRCzofGwGFY.jpg",
  },
  {
    id: "w3",
    title: "Ламинирование и архитектура бровей",
    category: "Брови",
    image:
      "https://sil-beauty.ru/media/f/images/iIKq8cNsbqEQIn2SFcwvKBxn0c.jpg",
  },
  {
    id: "w4",
    title: "Эстетический уход за лицом",
    category: "Косметология",
    image:
      "https://sil-beauty.ru/media/f/images/jrTrLjLrFDD4By5aHUFJZCsoHQ0.jpg",
  },
  {
    id: "w5",
    title: "Тонирование и мягкие волны",
    category: "Волосы",
    image:
      "https://sil-beauty.ru/media/f/images/3xhP2co6irjp3UyWAoHZM3SqYeA.jpeg",
  },
  {
    id: "w6",
    title: "Эстетичный педикюр",
    category: "Ногти",
    image:
      "https://sil-beauty.ru/media/f/images/PS3mMNe61MUHbu9Sq59FFUaZzZA.jpg",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Елена М.",
    service: "Женская стрижка и укладка",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Хожу в «Нику» уже больше года. Всегда очень уютно, мастера слышат пожелания с полуслова, а стрижка держит форму даже спустя два месяца.",
  },
  {
    id: "r2",
    author: "Анна К.",
    service: "Маникюр с покрытием гель-лак",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Идеально чистый комби-маникюр и тонкое покрытие под кутикулу. Носится 4 недели без единого скола, инструменты всегда стерильные.",
  },
  {
    id: "r3",
    author: "Марина С.",
    service: "Комплекс в 4 руки",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Обожаю услугу в 4 руки — за полтора часа сразу и маникюр, и педикюр. Очень удобно, когда рядом с домом такой уровень сервиса.",
  },
  {
    id: "r5",
    author: "Дмитрий Р.",
    service: "Мужская стрижка",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Отличная парикмахерская в ТЦ Давыдково. Быстро, аккуратно, адекватные цены и всегда вежливый администратор.",
  },
  {
    id: "r6",
    author: "Ксения Т.",
    service: "Оформление бровей",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Наконец-то нашла мастера, который делает естественные брови без перетемнения. Очень приятная атмосфера и вкусный кофе.",
  },
  {
    id: "r7",
    author: "Ольга В.",
    service: "Окрашивание и тонирование",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Попала на сложное окрашивание — оттенок получился невероятно естественным и живым, волосы после ухода мягкие и блестящие.",
  },
  {
    id: "r8",
    author: "Наталья П.",
    service: "Педикюр с покрытием гель-лак",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Очень бережный мастер, всё чисто, аккуратно и без спешки. Кабинет уютный, кресла удобные — настоящий отдых после работы.",
  },
  {
    id: "r9",
    author: "Виктория Д.",
    service: "Комбинированная чистка лица",
    date: "Яндекс Карты · 5.0",
    rating: 5,
    text: "Делала чистку и лёгкий пилинг. Кожа буквально засияла уже на следующий день, покраснения прошли за пару часов.",
  },
];

export const MARQUEE_ITEMS = [
  "Женские и мужские стрижки",
  "Сложное окрашивание",
  "Маникюр и педикюр",
  "Услуги в 4 руки",
  "Косметология",
  "Архитектура бровей",
  "Рейтинг 5.0 на Яндекс Картах",
];
