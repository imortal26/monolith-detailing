/**
 * Единая конфигурация лендинга студии автодетейлинга.
 * Базовые значения объединяются с ./content.json при загрузке страницы,
 * поэтому контакты, цены и акции можно менять прямо в content.json без сборки.
 */

export const DEFAULT_CONFIG = {
  studio: {
    name: 'MONOLITH DETAILING',
    tagline: 'Студия защиты и детейлинга',
    city: 'Москва',
    address: 'ул. Промышленная, 11, стр. 4 (бокс № 3)',
    workingHours: 'Ежедневно с 10:00 до 21:00',
    phoneDisplay: '+7 (495) 000-00-00',
    phoneRaw: '+74950000000',
    telegramUsername: 'monolith_detailing',
    whatsappPhone: '74950000000',
    email: 'studio@monolith-detailing.ru',
    navigatorUrl: 'https://yandex.ru/maps/?text=Москва%20Промышленная%2011',
    mapWidgetUrl: '',
    legalNote: 'ИП / ООО «Монолит Детейлинг» · Работаем по договору с гарантией на материалы и монтаж'
  },
  analytics: {
    yandexMetrikaId: ''
  },
  forms: {
    endpointUrl: '',
    web3FormsAccessKey: '',
    quizBonus: 'Антидождь на переднюю полусферу (стёкла + зеркала) в подарок при записи с сайта'
  },
  carClasses: [
    { id: 'sedan', label: 'Седан', hint: 'A/B/C/D/E-класс' },
    { id: 'crossover', label: 'Кроссовер', hint: 'Среднеразмерные SUV' },
    { id: 'suv', label: 'Внедорожник', hint: 'Крупные SUV и минивэны' }
  ],
  services: [
    {
      id: 'ppf',
      title: 'Полиуретановая плёнка',
      subtitle: 'Защита кузова от сколов, пескоструя и реагентов',
      priceFrom: 48000,
      duration: '1–2 дня',
      materials: 'LLumar PPF Gloss, SunTek Ultra',
      image: './images/service-ppf.jpg',
      items: [
        'Толщина полиуретана 190–200 мкм с самовосстановлением',
        'Подворот плёнки за края деталей без видимых стыков',
        'Раскрой по электронным лекалам или подрезка с контролем зазора'
      ]
    },
    {
      id: 'polish',
      title: 'Восстановительная полировка',
      subtitle: 'Удаление до 95% рисок, голограмм и матовости лака',
      priceFrom: 22000,
      duration: '1–2 дня',
      materials: 'Koch Chemie, Rupes BigFoot',
      image: './images/service-polish.jpg',
      items: [
        'Многоступенчатая коррекция с замером толщины ЛКП',
        'Выведение глубоких царапин без перегрева и пробития лака',
        'Подготовка поверхности под керамическое покрытие или плёнку'
      ]
    },
    {
      id: 'ceramic',
      title: 'Керамическая защита',
      subtitle: 'Глубокий мокрый блеск и выраженный гидрофобный эффект',
      priceFrom: 24000,
      duration: '1 день',
      materials: 'Gyeon Q² Mohs EVO, Krytex 9H',
      image: './images/service-ceramic.jpg',
      items: [
        'Защита от УФ-выгорания, птичьего помёта и дорожной химии',
        'Двухслойное или трёхслойное нанесение с ИК-сушкой в боксе',
        'Облегчённая мойка: грязь и вода сходят с кузова потоком'
      ]
    },
    {
      id: 'interior',
      title: 'Глубокая химчистка салона',
      subtitle: 'Деликатная очистка кожи, алькантары, пластика и текстиля',
      priceFrom: 16000,
      duration: '1 день',
      materials: 'Koch Chemie, Colourlock, LeTech',
      image: './images/service-interior.jpg',
      items: [
        'Безопасная чистка паром, торнадором и мягкими кистями',
        'Консервация матовой кожи и защита от окрашивания джинсами',
        'Озонация салона и устранение стойких запахов'
      ]
    }
  ],
  riskPackages: {
    standard: {
      id: 'standard',
      name: 'Стандарт',
      badge: 'Базовый',
      featured: false,
      subtitle: 'Базовая защита передней части от камней на трассе',
      prices: { sedan: 48000, crossover: 54000, suv: 62000 },
      duration: '1 день',
      film: 'LLumar / SunTek 190 мкм',
      zones: ['bumper', 'hood_strip', 'headlights', 'mirrors', 'handles'],
      features: [
        'Передний бампер полностью',
        'Полоса на капот (50 см) и кромки крыльев',
        'Передняя оптика (фары и ПТФ)',
        'Корпуса боковых зеркал',
        'Зоны под дверными ручками',
        'Гарантия на монтаж — 5 лет'
      ]
    },
    optima: {
      id: 'optima',
      name: 'Оптима',
      badge: 'Выбор 74% клиентов',
      featured: true,
      subtitle: 'Оптимальный комплект для ежедневной езды по городу и трассе',
      prices: { sedan: 68000, crossover: 76000, suv: 86000 },
      duration: '1–2 дня',
      film: 'LLumar Valor / SunTek Ultra 200 мкм',
      zones: ['bumper', 'hood_full', 'fenders_full', 'headlights', 'mirrors', 'pillars', 'roof_strip', 'handles'],
      features: [
        'Капот и передние крылья целиком с подворотом',
        'Передний бампер и оптика целиком',
        'Стойки лобового стекла и полоса на крышу',
        'Боковые зеркала и зоны под ручками',
        'Внутренние пороги и кромки дверей',
        'Гидрофобный топ-коут в структуре плёнки'
      ]
    },
    maximum: {
      id: 'maximum',
      name: 'Максимум',
      badge: 'Полный кузов',
      featured: false,
      subtitle: 'Полная оклейка всех окрашенных элементов кузова без исключений',
      prices: { sedan: 195000, crossover: 225000, suv: 255000 },
      duration: '3–5 дней',
      film: 'Полная оклейка LLumar / SunTek 200 мкм',
      zones: ['bumper', 'hood_full', 'fenders_full', 'headlights', 'mirrors', 'pillars', 'roof_strip', 'handles', 'doors', 'rear', 'roof_full'],
      features: [
        'Все окрашенные элементы кузова 100%',
        'Передняя и задняя оптика + глянцевые стойки',
        'Внутренние пороги и зона погрузки багажника',
        'Нанесение керамики поверх плёнки (top-layer)',
        'Контрольный осмотр и коррекция через 14 дней',
        'Расширенная гарантия до 7 лет по договору'
      ]
    }
  },
  quizMatrix: {
    services: [
      {
        id: 'ppf_risk',
        title: 'Зоны риска ПУ-плёнкой',
        desc: 'Бампер, капот, крылья, фары, зеркала и стойки',
        duration: '1–2 дня',
        ranges: {
          sedan: [48000, 68000],
          crossover: [54000, 76000],
          suv: [62000, 86000]
        }
      },
      {
        id: 'ppf_full',
        title: 'Полная оклейка кузова',
        desc: 'Глянцевый или матовый (сатин) полиуретан 200 мкм',
        duration: '3–5 дней',
        ranges: {
          sedan: [195000, 225000],
          crossover: [225000, 260000],
          suv: [255000, 295000]
        }
      },
      {
        id: 'polish_ceramic',
        title: 'Полировка + керамика',
        desc: 'Восстановление глянца + 2–3 слоя керамики 9H',
        duration: '2–3 дня',
        ranges: {
          sedan: [38000, 48000],
          crossover: [44000, 56000],
          suv: [50000, 64000]
        }
      },
      {
        id: 'interior_clean',
        title: 'Глубокая химчистка салона',
        desc: 'Разборная/безразборная чистка + консервация кожи',
        duration: '1 день',
        ranges: {
          sedan: [16000, 22000],
          crossover: [19000, 26000],
          suv: [22000, 30000]
        }
      }
    ]
  },
  cases: [
    {
      id: 'case-1',
      car: 'Porsche Cayenne Coupe',
      service: 'Оклейка зон риска «Оптима» + керамика на двери',
      materials: 'SunTek Ultra 200 мкм, Gyeon Q² Mohs EVO',
      duration: '2 дня',
      price: '84 000 ₽',
      image: './images/service-ppf.jpg',
      note: 'Авто из салона с пробегом 120 км. Полный подворот плёнки на капоте и крыльях, стыки не видны.'
    },
    {
      id: 'case-2',
      car: 'BMW 5 Series (G30)',
      service: 'Восстановительная полировка + 3 слоя керамики',
      materials: 'Koch Chemie H9/F6/M3, Krytex 9H + Mega 8',
      duration: '2,5 дня',
      price: '48 000 ₽',
      image: './images/service-polish.jpg',
      note: 'Убрали плотную сетку царапин после автоматических моек, вернули глубину чёрного металлика.'
    },
    {
      id: 'case-3',
      car: 'LiXiang L9',
      service: 'Полная защита кузова матовым полиуретаном + салон',
      materials: 'LLumar Valor Matte, Koch Chemie Pol Star, LeTech',
      duration: '4 дня',
      price: '265 000 ₽',
      image: './images/service-interior.jpg',
      note: 'Премиальный сатин без шагрени, защита глянцевых вставок салона и пропитка светлой кожи Nappa.'
    }
  ],
  boxFeatures: [
    {
      title: 'Раздельные чистая и мокрая зоны',
      desc: 'Мойка и химчистка изолированы от зоны оклейки и полировки — под плёнку не попадает пыль и влага.'
    },
    {
      title: 'Профессиональный свет и климат',
      desc: 'Гексагональный свет 5000K + контрольные лампы Scangrip, стабильная температура и фильтрация воздуха.'
    },
    {
      title: 'Фиксированная смета до старта',
      desc: 'Осматриваем ЛКП при вас с толщиномером, согласуем итоговую стоимость до рубля — без скрытых доплат.'
    },
    {
      title: 'Фотоотчёт по каждому этапу',
      desc: 'Присылаем в Telegram фото до/после подготовки, нанесения плёнки или керамики, пока авто в работе.'
    }
  ],
  reviews: [
    {
      author: 'Алексей К.',
      car: 'BMW X5 G05',
      source: 'Яндекс.Карты · 5,0',
      text: 'Забирал новую из салона и сразу пригнал на «Оптиму» + керамику на оставшиеся детали. За 2 дня всё сделали с подворотами, даже в упор не видно, где плёнка.'
    },
    {
      author: 'Дмитрий В.',
      car: 'Audi A6 C8',
      source: 'Яндекс.Карты · 5,0',
      text: 'Чёрный цвет был весь в паутинке после прошлых моек. Сделали восстановительную полировку и 2 слоя Gyeon — машина блестит глубже, чем новая.'
    },
    {
      author: 'Ирина М.',
      car: 'Mercedes-Benz GLC',
      source: '2ГИС · 5,0',
      text: 'Делала глубокую химчистку светлого салона и озонацию. Убрали следы от джинсов с сиденья, кожа стала матовой и без жирного блеска.'
    }
  ],
  faq: [
    {
      q: 'Сколько времени занимает оклейка зон риска и когда можно забирать авто?',
      a: 'Пакет «Стандарт» выполняется за 1 рабочий день, «Оптима» — 1–2 дня с обязательной выдержкой краёв в тёплом боксе. Через 10–14 дней приглашаем на бесплатный контрольный осмотр и мойку.'
    },
    {
      q: 'Как вы работаете с плёнкой: режете по кузову или по лекалам?',
      a: 'Сложные элементы и бамперы кроим на плоттере по оригинальным электронным лекалам, а капот и крылья укладываем с запасом и аккуратным подворотом без касания ножом лака.'
    },
    {
      q: 'Что лучше для нового автомобиля — плёнка или керамика?',
      a: 'Керамика защищает от химии, УФ-лучей и даёт сильный глянец и гидрофоб, но не спасает от летящих камней. Идеальная связка: полиуретан на зоны риска + керамика на остальные детали кузова.'
    },
    {
      q: 'Вы даёте официальную гарантию на работы и материалы?',
      a: 'Да, при приёмке оформляем акт осмотра и договор. Гарантия на монтаж плёнки — 5–7 лет (от отклеивания и пузырей), на сам полиуретан LLumar/SunTek — до 10 лет от пожелтения.'
    }
  ]
};

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function deepMerge(target, source) {
  const output = { ...target };
  if (!isObject(source)) return output;

  for (const key of Object.keys(source)) {
    const srcVal = source[key];
    const tgtVal = target[key];
    if (isObject(srcVal) && isObject(tgtVal)) {
      output[key] = deepMerge(tgtVal, srcVal);
    } else if (Array.isArray(srcVal) && Array.isArray(tgtVal)) {
      // Для массивов услуг/пакетов аккуратно объединяем по индексу или id, сохраняя дефолтные поля (zones, badge и т.д.)
      output[key] = srcVal.map((item, idx) => {
        if (isObject(item) && isObject(tgtVal[idx])) {
          return deepMerge(tgtVal[idx], item);
        }
        return item;
      });
    } else if (srcVal !== undefined) {
      output[key] = srcVal;
    }
  }
  return output;
}

export async function loadSiteConfig() {
  try {
    const response = await fetch(`./content.json?v=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const remote = await response.json();
    return deepMerge(DEFAULT_CONFIG, remote);
  } catch (err) {
    console.warn('[siteConfig] Fallback to DEFAULT_CONFIG:', err);
    return DEFAULT_CONFIG;
  }
}

export function formatRub(amount) {
  return new Intl.NumberFormat('ru-RU').format(Number(amount) || 0) + ' ₽';
}
