import { Language, TabId, TipCategory, TipFilter } from './types';

export interface UIStrings {
  appName: string;
  appTagline: string;
  nav: Record<TabId, string>;
  pwa: {
    installBtn: string;
    installIOSBtn: string;
    iosTitle: string;
    iosSteps: string;
    close: string;
    offlineBadge: string;
  };
  home: {
    greeting: string;
    subtitle: string;
    contributionTitle: string;
    pointsLabel: string;
    completedTipsLabel: string;
    quizStatusLabel: string;
    noQuizYet: string;
    dailyTipLabel: string;
    anotherTipBtn: string;
    markDoneBtn: string;
    markedDoneBtn: string;
    quickNavTitle: string;
    quickCards: {
      tips: { title: string; desc: string };
      quiz: { title: string; desc: string };
      assistant: { title: string; desc: string };
      facts: { title: string; desc: string };
    };
  };
  tips: {
    title: string;
    subtitle: string;
    completedCounter: string;
    pointsSuffix: string;
    doneButton: string;
    undoneButton: string;
    categories: Record<TipFilter, string>;
    categoryNames: Record<TipCategory, string>;
  };
  quiz: {
    title: string;
    subtitle: string;
    startBtn: string;
    resumeHint: string;
    questionLabel: string;
    ofLabel: string;
    prevBtn: string;
    resultTitle: string;
    scoreLabel: string;
    recommendationsTitle: string;
    retakeBtn: string;
    shareBtn: string;
    copiedNotice: string;
    shareTemplate: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    welcomeTitle: string;
    welcomeText: string;
    promptsTitle: string;
    prompts: [string, string, string, string];
    inputPlaceholder: string;
    sendLabel: string;
    clearBtn: string;
    typingLabel: string;
    offlineError: string;
    missingKeyError: string;
    genericError: string;
    retryBtn: string;
  };
  facts: {
    title: string;
    subtitle: string;
    expandBtn: string;
    collapseBtn: string;
    totalCountLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  ru: {
    appName: 'ЭкоТоҷикистон',
    appTagline: 'Бережём воду, горы и воздух родного края',
    nav: {
      home: 'Главная',
      tips: 'Советы',
      quiz: 'Эко-тест',
      assistant: 'ИИ-чат',
      facts: 'Факты',
    },
    pwa: {
      installBtn: 'Установить',
      installIOSBtn: 'На экран',
      iosTitle: 'Добавить на экран «Домой»',
      iosSteps:
        '1. Нажмите кнопку «Поделиться» в нижней панели Safari.\n2. Выберите пункт «На экран «Домой»» и подтвердите.',
      close: 'Закрыть',
      offlineBadge: 'Офлайн-режим: советы, тест и факты доступны без интернета',
    },
    home: {
      greeting: 'Салом! Бережём природу Таджикистана',
      subtitle: 'Простые ежедневные привычки для чистого воздуха, экономной воды и зелёных городов.',
      contributionTitle: 'Мой эко-вклад',
      pointsLabel: 'эко-баллов',
      completedTipsLabel: 'советов выполнено',
      quizStatusLabel: 'эко-профиль',
      noQuizYet: 'Тест не пройден',
      dailyTipLabel: 'Эко-совет дня',
      anotherTipBtn: 'Другой совет',
      markDoneBtn: 'Сделал(а)!',
      markedDoneBtn: 'Выполнено',
      quickNavTitle: 'Разделы помощника',
      quickCards: {
        tips: {
          title: 'Советы на каждый день',
          desc: 'Вода, свет, отходы, воздух и посадка деревьев',
        },
        quiz: {
          title: 'Эко-тест (10 вопросов)',
          desc: 'Узнайте свой уровень и получите личный план',
        },
        assistant: {
          title: 'ИИ-эко-помощник',
          desc: 'Задайте любой вопрос с учётом климата Таджикистана',
        },
        facts: {
          title: 'Факты о Таджикистане',
          desc: 'Ледники Памира, реки, озёра и редкие животные',
        },
      },
    },
    tips: {
      title: 'Советы на каждый день',
      subtitle: 'Отмечайте полезные действия, чтобы копить баллы в «Мой эко-вклад».',
      completedCounter: 'Выполнено',
      pointsSuffix: 'баллов',
      doneButton: 'Сделал(а)!',
      undoneButton: 'Сделано',
      categories: {
        all: 'Все',
        water: 'Вода',
        electricity: 'Электричество',
        waste: 'Мусор',
        air: 'Воздух',
        trees: 'Деревья',
      },
      categoryNames: {
        water: 'Вода',
        electricity: 'Электричество',
        waste: 'Мусор',
        air: 'Воздух',
        trees: 'Деревья',
      },
    },
    quiz: {
      title: 'Эко-тест',
      subtitle: '10 коротких вопросов о ваших повседневных привычках дома, на базаре и в городе.',
      startBtn: 'Начать тест',
      resumeHint: 'Прошлый результат',
      questionLabel: 'Вопрос',
      ofLabel: 'из',
      prevBtn: 'Назад',
      resultTitle: 'Ваш результат',
      scoreLabel: 'из 20 баллов',
      recommendationsTitle: '3 персональных совета для вас',
      retakeBtn: 'Пройти заново',
      shareBtn: 'Поделиться результатом',
      copiedNotice: 'Результат скопирован в буфер обмена',
      shareTemplate:
        'Мой результат в эко-тесте «ЭкоТоҷикистон»: {level} ({score} из 20 баллов). Бережём природу Таджикистана вместе!',
    },
    assistant: {
      title: 'ИИ-эко-помощник',
      subtitle: 'Практические советы с учётом климата, гор и быта Таджикистана',
      welcomeTitle: 'Спросите эко-помощника',
      welcomeText:
        'Помогу экономить воду в летнюю жару, сортировать отходы, утеплить дом к зиме и подобрать деревья для двора.',
      promptsTitle: 'Популярные вопросы',
      prompts: [
        'Как организовать капельный полив огорода из подручных бутылок?',
        'Что делать с осенней листвой во дворе, чтобы не сжигать её?',
        'Какие неприхотливые деревья лучше посадить осенью в Таджикистане?',
        'Как уменьшить счёт за электричество и сохранить тепло в доме зимой?',
      ],
      inputPlaceholder: 'Напишите вопрос об экологии…',
      sendLabel: 'Отправить',
      clearBtn: 'Очистить',
      typingLabel: 'печатает…',
      offlineError: 'Нет подключения к интернету. ИИ-чат заработает, когда появится сеть.',
      missingKeyError:
        'ИИ-помощник временно не настроен: отсутствует серверный ключ Gemini API.',
      genericError: 'Не удалось получить ответ. Проверьте интернет и попробуйте снова.',
      retryBtn: 'Повторить',
    },
    facts: {
      title: 'Факты о Таджикистане',
      subtitle: 'Удивительная природа гор, ледников, рек и заповедников нашей страны.',
      expandBtn: 'Подробнее',
      collapseBtn: 'Свернуть',
      totalCountLabel: 'проверенных фактов',
    },
  },
  tj: {
    appName: 'ЭкоТоҷикистон',
    appTagline: 'Об, кӯҳҳо ва ҳавои диёрамонро эҳтиёт мекунем',
    nav: {
      home: 'Асосӣ',
      tips: 'Маслиҳатҳо',
      quiz: 'Эко-санҷиш',
      assistant: 'Ёрдамчӣ',
      facts: 'Далелҳо',
    },
    pwa: {
      installBtn: 'Насб кардан',
      installIOSBtn: 'Ба экран',
      iosTitle: 'Ба экрани асосӣ илова кунед',
      iosSteps:
        '1. Дар панели поёнии Safari тугмаи «Мубодила» (Share)-ро пахш кунед.\n2. Банди «Ба экрани асосӣ» (Add to Home Screen)-ро интихоб намоед.',
      close: 'Пӯшидан',
      offlineBadge: 'Ҳолати офлайн: маслиҳатҳо, санҷиш ва далелҳо бе интернет дастрасанд',
    },
    home: {
      greeting: 'Салом! Табиати Тоҷикистонро ҳифз кунем',
      subtitle: 'Одатҳои содаи ҳаррӯза барои ҳавои тоза, сарфаи об ва шаҳру деҳоти сарсабз.',
      contributionTitle: 'Саҳми экологии ман',
      pointsLabel: 'холи экологӣ',
      completedTipsLabel: 'маслиҳат иҷро шуд',
      quizStatusLabel: 'сатҳи экологӣ',
      noQuizYet: 'Санҷиш нагузаштааст',
      dailyTipLabel: 'Маслиҳати рӯз',
      anotherTipBtn: 'Маслиҳати дигар',
      markDoneBtn: 'Иҷро кардам!',
      markedDoneBtn: 'Иҷро шуд',
      quickNavTitle: 'Бахшҳои барнома',
      quickCards: {
        tips: {
          title: 'Маслиҳатҳои ҳаррӯза',
          desc: 'Об, барқ, партовҳо, ҳаво ва ниҳолшинонӣ',
        },
        quiz: {
          title: 'Эко-санҷиш (10 савол)',
          desc: 'Сатҳи худро санҷед ва маслиҳати шахсӣ гиред',
        },
        assistant: {
          title: 'Ёрдамчии зеҳни сунъӣ',
          desc: 'Савол диҳед бо назардошти иқлими Тоҷикистон',
        },
        facts: {
          title: 'Далелҳо дар бораи Тоҷикистон',
          desc: 'Пиряхҳои Помир, дарёҳо, кӯлҳо ва ҳайвоноти нодир',
        },
      },
    },
    tips: {
      title: 'Маслиҳатҳои ҳаррӯза',
      subtitle: 'Амалҳои муфидро қайд кунед ва ба «Саҳми экологии ман» хол ҷамъ намоед.',
      completedCounter: 'Иҷрошуда',
      pointsSuffix: 'хол',
      doneButton: 'Иҷро кардам!',
      undoneButton: 'Иҷро шуд',
      categories: {
        all: 'Ҳама',
        water: 'Об',
        electricity: 'Барқ',
        waste: 'Партовҳо',
        air: 'Ҳаво',
        trees: 'Дарахтон',
      },
      categoryNames: {
        water: 'Об',
        electricity: 'Барқ',
        waste: 'Партовҳо',
        air: 'Ҳаво',
        trees: 'Дарахтон',
      },
    },
    quiz: {
      title: 'Эко-санҷиш',
      subtitle: '10 саволи кӯтоҳ дар бораи одатҳои ҳаррӯзаи шумо дар хона, бозор ва кӯча.',
      startBtn: 'Оғози санҷиш',
      resumeHint: 'Натиҷаи охирин',
      questionLabel: 'Саволи',
      ofLabel: 'аз',
      prevBtn: 'Ақиб',
      resultTitle: 'Натиҷаи шумо',
      scoreLabel: 'аз 20 хол',
      recommendationsTitle: '3 маслиҳати шахсӣ барои шумо',
      retakeBtn: 'Аз нав гузаштан',
      shareBtn: 'Мубодилаи натиҷа',
      copiedNotice: 'Натиҷа ба ҳофизаи муваққатӣ нусхабардорӣ шуд',
      shareTemplate:
        'Натиҷаи ман дар эко-санҷиши «ЭкоТоҷикистон»: {level} ({score} аз 20 хол). Табиати Тоҷикистонро якҷоя эҳтиёт кунем!',
    },
    assistant: {
      title: 'Ёрдамчии экологӣ',
      subtitle: 'Маслиҳатҳои амалӣ бо назардошти иқлим, кӯҳҳо ва шароити Тоҷикистон',
      welcomeTitle: 'Аз ёрдамчӣ пурсед',
      welcomeText:
        'Дар сарфаи об дар гармои тобистон, ҷудо кардани партовҳо, гарм нигоҳ доштани хона дар зимистон ва интихоби ниҳолҳо кумак мекунам.',
      promptsTitle: 'Саволҳои маъмул',
      prompts: [
        'Чӣ тавр бо зарфҳои пластикӣ обёрии қатрагӣ сохтан мумкин аст?',
        'Хазони тирамоҳиро дар ҳавлӣ бе сӯзондан чӣ кор кардан лозим?',
        'Тирамоҳ дар Тоҷикистон кадом дарахтонро шинондан беҳтар аст?',
        'Дар зимистон чӣ тавр барқро сарфа карда, хонаро гарм нигоҳ дорем?',
      ],
      inputPlaceholder: 'Саволи экологии худро нависед…',
      sendLabel: 'Фиристодан',
      clearBtn: 'Тоза кардан',
      typingLabel: 'менависад…',
      offlineError: 'Пайвастшавӣ ба интернет нест. Чат пас аз барқарор шудани шабака кор мекунад.',
      missingKeyError:
        'Ёрдамчӣ муваққатан танзим нашудааст: калиди серверии Gemini API мавҷуд нест.',
      genericError: 'Гирифтани ҷавоб имконпазир нашуд. Интернетро санҷида, дубора кӯшиш кунед.',
      retryBtn: 'Такрор кардан',
    },
    facts: {
      title: 'Далелҳо оид ба Тоҷикистон',
      subtitle: 'Табиати беҳамтои кӯҳҳо, пиряхҳо, дарёҳо ва мамнӯъгоҳҳои кишварамон.',
      expandBtn: 'Муфассалтар',
      collapseBtn: 'Пӯшидан',
      totalCountLabel: 'далели санҷидашуда',
    },
  },
};
