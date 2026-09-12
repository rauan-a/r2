export type Locale = "ru" | "en";

export interface Fact {
  title: string;
  body: string;
}

export interface Project {
  name: string;
  url: string;
  tagRu: string;
  tagEn: string;
}

export const projects: Project[] = [
  {
    name: "poplateutepia",
    url: "https://poplateutepia.vercel.app",
    tagRu: "Веб-проект",
    tagEn: "Web project"
  },
  {
    name: "monabeautyhome",
    url: "https://monabeautyhome.vercel.app",
    tagRu: "Веб-проект",
    tagEn: "Web project"
  },
  {
    name: "veration-auto",
    url: "https://veration-auto.vercel.app",
    tagRu: "Веб-проект",
    tagEn: "Web project"
  },
  {
    name: "k7group",
    url: "https://k7group.vercel.app",
    tagRu: "Веб-проект",
    tagEn: "Web project"
  }
];

export const translations: Record<
  Locale,
  {
    meta: { title: string; description: string };
    nav: { about: string; works: string; contact: string; menu: string; close: string };
    hero: { role: string; marquee: string[]; scroll: string };
    about: { heading: string; intro: string; facts: Fact[] };
    works: { heading: string; intro: string; open: string };
    contact: { heading: string; intro: string; telegram: string; youtube: string };
    footer: { line: string };
  }
> = {
  ru: {
    meta: {
      title: "Рауан Абулханов — разработчик сайтов | Rauan Abulkhanov",
      description:
        "Рауан Абулханов (Абулханов Рауан Маратович) — студент и разработчик сайтов из Актау. Портфолио проектов, контакты и YouTube-канал @norwiie."
    },
    nav: { about: "обо мне", works: "работы", contact: "контакты", menu: "меню", close: "закрыть" },
    hero: {
      role: "разработчик сайтов",
      marquee: [
        "родился в актау",
        "учусь на финансиста",
        "3 разряд по шахматам",
        "код пишу быстрее, чем говорю — а говорю быстро",
        "путь к миллиарду продолжается"
      ],
      scroll: "листай вниз"
    },
    about: {
      heading: "Обо мне",
      intro:
        "Собрал себя из книг по финансам, спортзала и слишком большого количества открытых вкладок с документацией. Вот факты, которые уже не скрыть.",
      facts: [
        {
          title: "Актау",
          body: "Родился у Каспийского моря. Соленый ветер въелся в характер — не сгибаюсь на ветру."
        },
        {
          title: "English B1 → B2",
          body: "B1 подтверждён сертификатом. B2 пока держится на честном слове и фильмах без субтитров."
        },
        {
          title: "Финансы",
          body: "Учусь считать чужие деньги, чтобы однажды считать свои. Параллельно читаю книги по психологии — на случай, если цифры совпадут не с тем человеком."
        },
        {
          title: "Язык без тормозов",
          body: "Подвешен так, что дедлайны иногда сдвигаются сами — просто от разговора."
        },
        {
          title: "Воркаут",
          body: "Турник вместо будильника."
        },
        {
          title: "Шахматы · 3 разряд",
          body: "Играю в долгую — и на доске, и в проектах."
        },
        {
          title: "Кикбоксинг · 3 года",
          body: "Учит держать удар — в ринге и в код-ревью."
        },
        {
          title: "Лезгинка · 5 лет",
          body: "Пять лет на сцене — теперь дедлайны танцую с той же уверенностью."
        },
        {
          title: "Бокс · 1 год",
          body: "Новый навык. Пока учусь не пропускать — ни удары, ни баги."
        }
      ]
    },
    works: {
      heading: "Работы",
      intro: "Несколько сайтов, которые уже живут в проде.",
      open: "открыть"
    },
    contact: {
      heading: "Контакты",
      intro: "Быстрее всего — в Telegram. Всё остальное — на YouTube-канале.",
      telegram: "написать в Telegram",
      youtube: "смотреть на YouTube"
    },
    footer: { line: "Сделано без единой рамки-заглушки." }
  },
  en: {
    meta: {
      title: "Rauan Abulkhanov — web developer | Рауан Абулханов",
      description:
        "Rauan Abulkhanov (full name: Abulkhanov Rauan Maratovich) — a student and web developer from Aktau, Kazakhstan. Portfolio, contacts, and the @norwiie YouTube channel."
    },
    nav: { about: "about", works: "work", contact: "contact", menu: "menu", close: "close" },
    hero: {
      role: "web developer",
      marquee: [
        "born in aktau",
        "studying finance",
        "class 3 chess rank",
        "i type faster than i talk — and i talk fast",
        "the road to a billion continues"
      ],
      scroll: "scroll down"
    },
    about: {
      heading: "About",
      intro:
        "Built out of finance books, a gym floor, and too many open documentation tabs. These facts are already out.",
      facts: [
        {
          title: "Aktau",
          body: "Born by the Caspian Sea. The salt wind got into my character — I don't bend easily."
        },
        {
          title: "English B1 → B2",
          body: "B1 is certified. B2 is currently held together by confidence and subtitle-free movies."
        },
        {
          title: "Finance",
          body: "Learning to count other people's money so I can eventually count my own. Reading psychology on the side, in case the numbers don't add up with the right person."
        },
        {
          title: "A sharp tongue",
          body: "Talk my way through most rooms — deadlines have been known to move themselves."
        },
        {
          title: "Workout",
          body: "A pull-up bar instead of an alarm clock."
        },
        {
          title: "Chess · Class 3",
          body: "I play the long game — on the board and in projects."
        },
        {
          title: "Kickboxing · 3 years",
          body: "Teaches you to take a hit — in the ring and in code review."
        },
        {
          title: "Lezginka · 5 years",
          body: "Five years on stage — now I bring the same confidence to deadlines."
        },
        {
          title: "Boxing · 1 year",
          body: "The newest skill. Still learning not to miss — punches or bugs."
        }
      ]
    },
    works: {
      heading: "Work",
      intro: "A few sites already live in production.",
      open: "open"
    },
    contact: {
      heading: "Contact",
      intro: "Fastest way in is Telegram. Everything else lives on the YouTube channel.",
      telegram: "message on Telegram",
      youtube: "watch on YouTube"
    },
    footer: { line: "Built without a single placeholder frame." }
  }
};
