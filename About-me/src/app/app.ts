import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, ViewChild, afterNextRender, inject } from '@angular/core';

type LocaleCode = 'en' | 'ru' | 'kk';
type SectionId = 'home' | 'about' | 'skills' | 'courses' | 'contacts' | 'references';

interface SiteCopy {
  brand: string; headerHome: string; headerProjects: string; headerInterests: string; mainNavigation: string; personalWebsite: string; heroAlt: string;
  landingKicker: string; landingTitle: string; tagline: string; scroll: string;
  chooseLanguage: string; menu: string[]; hello: string; name: string; caption: string; online: string;
  mySpace: string; nav: { id: SectionId; label: string; icon: string }[];
  nowPlaying: string; playlist: string; autoplayBlocked: string; previous: string; next: string; play: string; pause: string; musicVideoTitle: string;
  welcome: string; getToKnow: string; homeTitle: string; greeting: string; intro: string[]; readMore: string;
  skillsTitle: string; skillsIntro: string; skills: { category: string; items: string[] }[];
  coursesTitle: string; courses: { category: string; items: string[] }[];
  factsTitle: string; facts: { label: string; value: string }[]; thingsTitle: string; things: string[];
  guestbook: string; guestbookPrompt: string; sayHello: string; aboutTitle: string; aboutLead: string; aboutBody: string;
  contactTitle: string; contactOutro: string; referencesTitle: string; referencesIntro: string;
  references: { label: string; href?: string; detail?: string }[];
  copyright: string; footerNote: string; privacyNote: string; statusReady: string; statusWonder: string; start: string; taskTitle: string;
  journeyKicker: string; journeyTitle: string; journeyIntro: string;
  journey: { kicker: string; title: string; body: string }[];
  projectsKicker: string; projectsTitle: string; projectsIntro: string;
  projects: { kicker: string; title: string; body: string[] }[];
  interestsKicker: string; interestsTitle: string; interestsIntro: string;
  interests: { kicker: string; title: string; body: string[] }[];
  photoMemory: string; addMedia: string; preview: string; addScreenshot: string; addProjectMedia: string;
  favoriteMoment: string; photosOrClip: string;
}

const SITE_COPY: Record<LocaleCode, SiteCopy> = {
  en: {
    brand: 'My Space', headerHome: 'Home', headerProjects: 'Projects', headerInterests: 'Interests', mainNavigation: 'Main navigation', personalWebsite: 'Personal website', heroAlt: 'A bright futuristic city beside a clear blue lagoon',
    landingKicker: 'A PERSONAL CORNER OF THE INTERNET', landingTitle: 'Welcome to my world',
    tagline: 'Projects, interests, and little things that keep my faith in life alive.', scroll: 'SCROLL TO EXPLORE',
    chooseLanguage: 'Choose language', menu: ['File', 'Edit', 'View', 'Favorites', 'Help'], hello: "HELLO, I'M",
    name: 'Ravil Kabirov', caption: 'Probably playing video games', online: 'Online now', mySpace: 'My Space',
    nav: [{ id: 'home', label: 'Home', icon: '⌂' }, { id: 'about', label: 'About me', icon: '☺' }, { id: 'skills', label: 'My Skills', icon: '✦' }, { id: 'courses', label: 'Completed Courses', icon: '▣' }, { id: 'contacts', label: 'Contact', icon: '✉' }, { id: 'references', label: 'References', icon: '▤' }],
    nowPlaying: 'NOW PLAYING', playlist: 'My playlist · 2004', autoplayBlocked: 'Click play to start', previous: 'Previous track', next: 'Next track', play: 'Play music', pause: 'Pause music', musicVideoTitle: 'Music video by Ravil Kabirov',
    welcome: 'WELCOME TO MY WORLD', getToKnow: 'Get to know me', homeTitle: 'A Little About Me', greeting: 'Glad you stopped by!',
    intro: ["Hi, my name is Ravil. We all have little things that keep our curiosity alive and give us a reason to stay interested in the world around us.", "In my little corner of the internet, I'll try to share the things that make me believe there's still so much to appreciate about this world."], readMore: 'Read more',
    skillsTitle: 'My Skills', skillsIntro: 'Tools and technologies I use in my studies and projects.', skills: [
      { category: 'Programming', items: ['Java', 'Python', 'JavaScript', 'C++ (basics)'] },
      { category: 'Web Development', items: ['CSS', 'Angular'] },
      { category: 'Data and Machine Learning Practice', items: ['pandas', 'scikit learn', 'JupyterLab'], },
    ], coursesTitle: 'Completed Courses', courses: [
      { category: 'Programming and Web Development', items: ['Programming Fundamentals I', 'Programming Fundamentals II', 'Object-Oriented Programming', 'Web Development'] },
      { category: 'Computer Science and Systems', items: ['Algorithms and Data Structures', 'Computer Architecture', 'IT Infrastructure and Computer Networks', 'Information and Communication Technologies'] },
      { category: 'Data', items: ['Databases', 'Data Storage and Analysis', 'Statistics'] },
      { category: 'Mathematics', items: ['Discrete Structures', 'Linear Algebra for Engineers', 'Calculus I'] },
    ],
    factsTitle: 'Quick Facts', facts: [{ label: 'BASED IN', value: 'Almaty, Kazakhstan' }, { label: 'STUDYING', value: 'Kazakh-British Technical University (KBTU) · Information Systems' }, { label: 'SCHOOL', value: 'КГУОШ №50' }, { label: 'INTO', value: 'Technology & Creativity' }],
    thingsTitle: 'Things I Like', things: ['Technology', 'Video Games', 'Music', 'Vintage', 'Nature'], guestbook: 'Guestbook', guestbookPrompt: 'Leave a little note in my digital guestbook!', sayHello: 'Say hello',
    aboutTitle: 'My Story', aboutLead: 'My story is pretty much like something you\'d see in a movie:', aboutBody: '“Born into a humble family on the outskirts of the city, started studying and working hard, went from rags to riches, and conquered the world.” Well, almost the same story — just without the part about rising to the top and conquering the world. Long story short, I love learning new things while playing video games and exploring several completely different fields at the same time. Ever heard of an IT musician?',
    contactTitle: 'Contact', contactOutro: "And honestly, that's all you need to know about me.", referencesTitle: 'References', referencesIntro: "Here are links to materials created by other people. It would be a shame not to give credit where it's due.",
    references: [{ label: 'Animated background', href: 'https://moewalls.com/landscape/bliss-windows-xp-live-wallpaper/' }, { label: 'Stock photos from Asadal.com (2000s–2010s)', href: 'https://frutigeraeroarchive.org/' }, { label: 'Collage 1', detail: 'Pinterest — Sanni Love' }, { label: 'Collage 2', detail: 'Reddit — aleeshanicolew' }, { label: 'Collage 3', detail: "Couldn't find the original creator. Sorry!" }],
    copyright: 'Made at the last minute after pulling an all-nighter.', footerNote: 'Anyone out there actually interested?', privacyNote: 'Privacy: this portfolio stores your language choice in your browser. It has no contact form or visitor analytics. YouTube and external links follow their own privacy practices.', statusReady: 'Ready', statusWonder: 'The Internet is full of wonder ✦', start: 'start', taskTitle: 'My Personal Space',
    journeyKicker: 'A PATH THROUGH TIME', journeyTitle: 'My Journey', journeyIntro: 'Four chapters, connected by the moments that brought me here.',
    journey: [
      { kicker: 'CHAPTER 01 · THE BEGINNING', title: 'Early years', body: 'Getting my first lessons in life, knowledge, and values from my parents.' },
      { kicker: 'CHAPTER 02 · NEW INTERESTS', title: 'Discovering what I love', body: 'I started attending music school. This was when many of the interests that would stay with me for years first began to emerge.' },
      { kicker: 'CHAPTER 03 · LEARNING & MAKING', title: 'University entry', body: 'Passed the national university entrance exam (UNT) and enrolled at KBTU, majoring in Information Systems.' },
      { kicker: 'CHAPTER 04 · WHAT’S NEXT', title: 'Where I’m going', body: 'After getting a taste of performing professionally, I now hope to find my place in the job market as an IT specialist. At the moment, I’m working towards finding a career opportunity in Deep Learning.' },
    ],
    projectsKicker: 'A LITTLE MORE ABOUT ME', projectsTitle: 'Projects', projectsIntro: 'A few things I’m building, learning, and bringing to life.',
    projects: [
      { kicker: 'PROJECT 01 · MACHINE LEARNING', title: 'Machine Learning', body: ["My team and I are training a machine learning model to predict customer behavior from banking data and determine whether a customer is likely to subscribe to a long-term deposit.", "It’s a fascinating experience that helps me understand how the industry works and where to go next. I’m especially interested in Deep Learning, so this knowledge will be a strong foundation."] },
      { kicker: 'PROJECT 02 · ONLINE LEARNING', title: '“Basis” Online Teaching Portal', body: ["We’re developing a centralized system for teachers and students, with features ranging from gamified learning to a built-in AI assistant that can generate tests from uploaded materials.", "We’re building a complete information system from scratch through release. It lets me experience the entire development pipeline firsthand."] },
    ],
    interestsKicker: 'OFF THE DESKTOP', interestsTitle: 'Things I Enjoy', interestsIntro: 'A few interests that help me take a break and avoid burning out from everyday life.',
    interests: [
      { kicker: 'INTEREST 01 · VIDEO GAMES', title: 'Video Games', body: ["Video games are my biggest source of inspiration. In a way, most of my other interests stem from them. I’m not the type to spend months grinding the same online game. Instead, I prefer story-driven games on the highest difficulty, sometimes going for 100% completion!", "I’m particularly fascinated by PlayStation 2 games. Their aesthetics draw me in, and that era was full of experimental and unusual games."] },
      { kicker: 'INTEREST 02 · MUSIC', title: 'Music', body: ["I graduated from music school and still work on improving my piano skills. Over the past few years, I’ve become passionate about singing while playing piano. That grew into songwriting; I’m arranging demos of original songs that I hope to release. The music on this page was also written by me!", "Over the past year, I’ve performed with live bands at various venues. It’s a wonderful experience, especially with people who share your interests and personality."] },
      { kicker: 'INTEREST 03 · VIDEO MAKING', title: 'Video Making', body: ["This interest grew from my love of video games. Since childhood, I’ve watched game reviews and video essays. Now I enjoy finding something new or unusual and sharing it.", "I’ve only recently started making videos, and I hope to release a few interesting ones in the future."] },
    ],
    photoMemory: 'PHOTO / MEMORY', addMedia: 'A photo or video can go here', preview: 'IMAGE / VIDEO PREVIEW', addScreenshot: 'Add a screenshot or a short clip', addProjectMedia: 'Project image or video', favoriteMoment: 'Add a favorite moment', photosOrClip: 'Photos or a short clip',
  },
  ru: {
    brand: 'Моё пространство', headerHome: 'Главная', headerProjects: 'Проекты', headerInterests: 'Интересы', mainNavigation: 'Главная навигация', personalWebsite: 'Персональный сайт', heroAlt: 'Яркий футуристический город у чистой голубой лагуны',
    landingKicker: 'МОЙ УГОЛОК ИНТЕРНЕТА', landingTitle: 'Добро пожаловать в мой мир',
    tagline: 'Проекты, интересы и небольшие вещи, которые поддерживают веру в жизнь.', scroll: 'ЛИСТАЙТЕ НИЖЕ',
    chooseLanguage: 'Выбрать язык', menu: ['Файл', 'Правка', 'Вид', 'Избранное', 'Справка'], hello: 'ПРИВЕТ, Я', name: 'Равиль Кабиров', caption: 'Скорее всего играю', online: 'Сейчас в сети', mySpace: 'Моё пространство',
    nav: [{ id: 'home', label: 'Главная', icon: '⌂' }, { id: 'about', label: 'Обо мне', icon: '☺' }, { id: 'skills', label: 'Мои навыки', icon: '✦' }, { id: 'courses', label: 'Пройденные курсы', icon: '▣' }, { id: 'contacts', label: 'Контакты', icon: '✉' }, { id: 'references', label: 'Источники', icon: '▤' }],
    nowPlaying: 'СЕЙЧАС ИГРАЕТ', playlist: 'Мой плейлист · 2004', autoplayBlocked: 'Нажмите ▶, чтобы включить', previous: 'Предыдущий трек', next: 'Следующий трек', play: 'Включить музыку', pause: 'Поставить музыку на паузу', musicVideoTitle: 'Музыкальное видео Равиля Кабирова',
    welcome: 'ДОБРО ПОЖАЛОВАТЬ В МОЙ МИР', getToKnow: 'Познакомиться поближе', homeTitle: 'Немного обо мне', greeting: 'Рад, что вы заглянули!',
    intro: ['Привет, меня зовут Равиль. У всех нас есть вещи, которые поддерживают огонёк интереса и любознательности.', 'В моём уголке интернета я попытаюсь рассказать о том, что помогает мне не терять веру в наш мир.'], readMore: 'Подробнее',
    skillsTitle: 'Мои навыки', skillsIntro: 'Инструменты, которыми я пользуюсь в учёбе и проектах.', skills: [
      { category: 'Программирование', items: ['Java', 'Python', 'JavaScript', 'C++ (основы)'] },
      { category: 'Веб-разработка', items: ['CSS', 'Angular'] },
      { category: 'Практика работы с данными и машинного обучения', items: ['pandas', 'scikit learn', 'JupyterLab'] },
    ], coursesTitle: 'Пройденные курсы', courses: [
      { category: 'Программирование и веб-разработка', items: ['Основы программирования I', 'Основы программирования II', 'Объектно-ориентированное программирование', 'Веб-разработка'] },
      { category: 'Информатика и системы', items: ['Алгоритмы и структуры данных', 'Архитектура компьютеров', 'ИТ-инфраструктура и компьютерные сети', 'Информационные и коммуникационные технологии'] },
      { category: 'Данные', items: ['Базы данных', 'Хранение и анализ данных', 'Статистика'] },
      { category: 'Математика', items: ['Дискретные структуры', 'Линейная алгебра для инженеров', 'Математический анализ 1'] },
    ],
    factsTitle: 'Коротко обо мне', facts: [{ label: 'ГОРОД', value: 'Алматы, Казахстан' }, { label: 'УЧЁБА', value: 'Kazakh-British Technical University (KBTU) · Информационные системы' }, { label: 'ШКОЛА', value: 'КГУОШ №50' }, { label: 'ИНТЕРЕСЫ', value: 'Технологии и креативность' }],
    thingsTitle: 'Что мне нравится', things: ['Технологии', 'Видеоигры', 'Музыка', 'Винтаж', 'Природа'], guestbook: 'Guestbook', guestbookPrompt: 'Оставьте небольшую заметку в моей гостевой книге!', sayHello: 'Написать привет',
    aboutTitle: 'Моя история', aboutLead: 'Моя история похожа на то, что показывают в фильмах:', aboutBody: '«Родился в небогатой семье на окраине города, начал учиться и развиваться, поднялся из грязи в князи и покорил мир». Почти то же самое, но без «поднялся и покорил мир». Если вкратце, я люблю изучать новое, параллельно играя в видеоигры и развиваясь в нескольких противоположных направлениях. Слышали когда-нибудь об IT-музыканте?',
    contactTitle: 'Контакты', contactOutro: 'А большего вам и не надо :)', referencesTitle: 'Источники', referencesIntro: 'Здесь собраны материалы других авторов, которых было бы некрасиво не упомянуть.',
    references: [{ label: 'Анимационный фон', href: 'https://moewalls.com/landscape/bliss-windows-xp-live-wallpaper/' }, { label: 'Фотографии Asadal.com (2000–2010-е)', href: 'https://frutigeraeroarchive.org/' }, { label: 'Коллаж 1', detail: 'Pinterest — Sanni Love' }, { label: 'Коллаж 2', detail: 'Reddit — aleeshanicolew' }, { label: 'Коллаж 3', detail: 'Автор не найден, простите!' }],
    copyright: 'Сделано в последний момент с переработками.', footerNote: 'Есть здесь те, кому интересно?', privacyNote: 'Приватность: сайт хранит выбранный язык в браузере. Здесь нет формы обратной связи и аналитики посетителей. YouTube и внешние ссылки работают по собственным правилам конфиденциальности.', statusReady: 'Готово', statusWonder: 'Интернет полон чудес ✦', start: 'пуск', taskTitle: 'Моё пространство',
    journeyKicker: 'МОЙ ПУТЬ', journeyTitle: 'Мой путь', journeyIntro: 'Четыре главы и события, которые привели меня сюда.',
    journey: [
      { kicker: 'ГЛАВА 01 · НАЧАЛО', title: 'Ранние годы', body: 'Набираю свой первый багаж знаний и воспитания от родителей.' },
      { kicker: 'ГЛАВА 02 · НОВЫЕ ИНТЕРЕСЫ', title: 'Поиск любимого дела', body: 'Я пошёл в музыкальную школу. Тогда начали появляться интересы, которые останутся со мной надолго.' },
      { kicker: 'ГЛАВА 03 · УЧЁБА И ТВОРЧЕСТВО', title: 'Поступление в университет', body: 'Сдал ЕНТ и поступил в КБТУ на специальность «Информационные системы».' },
      { kicker: 'ГЛАВА 04 · ЧТО ДАЛЬШЕ', title: 'К чему я иду', body: 'Попробовав себя в коммерческих выступлениях, я хочу найти своё место на рынке труда как IT-специалист. Сейчас я стремлюсь найти работу в области Deep Learning.' },
    ],
    projectsKicker: 'НЕМНОГО ОБО МНЕ', projectsTitle: 'Проекты', projectsIntro: 'То, что я создаю, изучаю и постепенно воплощаю в жизнь.',
    projects: [
      { kicker: 'ПРОЕКТ 01 · МАШИННОЕ ОБУЧЕНИЕ', title: 'Машинное обучение', body: ['Мы с командой учим модель машинного обучения предугадывать поведение клиентов на основе банковских данных и определять, согласятся ли они на долгосрочный депозит.', 'Это интересный опыт: он помогает понять, как устроена индустрия и куда двигаться дальше. Сейчас меня особенно увлекает Deep Learning, поэтому эти знания станут хорошей основой.'] },
      { kicker: 'ПРОЕКТ 02 · ОНЛАЙН-ОБУЧЕНИЕ', title: 'Платформа «Basis»', body: ['Мы разрабатываем централизованную систему для учителей и студентов: от геймифицированного обучения до встроенного ИИ-ассистента, который составляет тесты на основе загруженных материалов.', 'Мы создаём цельную информационную систему с нуля до выпуска. Так я могу пройти весь процесс разработки на практике.'] },
    ],
    interestsKicker: 'ВНЕ КОМПЬЮТЕРА', interestsTitle: 'Чем я увлекаюсь', interestsIntro: 'Интересы, которые помогают мне отвлекаться и не выгорать от повседневности.',
    interests: [
      { kicker: 'ИНТЕРЕС 01 · ВИДЕОИГРЫ', title: 'Видеоигры', body: ['Видеоигры — мой главный источник вдохновения, из которого во многом растут остальные интересы. Я не люблю надолго засиживаться в одной онлайн-игре: вместо этого прохожу разные сюжетные игры на максимальной сложности, иногда даже на 100%.', 'Особенно меня привлекают игры для PlayStation 2. Их геймплей не всегда безупречен, зато меня увлекает эстетика и экспериментальный дух той эпохи.'] },
      { kicker: 'ИНТЕРЕС 02 · МУЗЫКА', title: 'Музыка', body: ['Я окончил музыкальную школу и до сих пор совершенствую навыки игры на пианино. В последние годы мне особенно нравится одновременно играть и петь. Это увлечение привело меня к написанию собственных песен. Сейчас я аранжирую демо, которыми однажды хочу поделиться. Кстати, музыка на этой странице тоже написана мной!', 'За последний год я выступал в лайв-бэндах на разных площадках. Это интересный опыт, особенно когда рядом люди, которые по-настоящему разделяют твои интересы и характер.'] },
      { kicker: 'ИНТЕРЕС 03 · ВИДЕО', title: 'Создание видео', body: ['Это увлечение выросло из любви к видеоиграм. С детства я смотрел обзоры и видеоэссе об играх. Теперь мне интересно находить необычное и рассказывать об этом.', 'Я начал этим заниматься совсем недавно и надеюсь выпустить несколько интересных роликов.'] },
    ],
    photoMemory: 'ФОТО / ВОСПОМИНАНИЕ', addMedia: 'Здесь может быть фото или видео', preview: 'ПРЕВЬЮ ИЗОБРАЖЕНИЯ / ВИДЕО', addScreenshot: 'Добавьте скриншот или короткий ролик', addProjectMedia: 'Изображение или видео проекта', favoriteMoment: 'Добавьте любимый момент', photosOrClip: 'Фото или короткий ролик',
  },
  kk: {
    brand: 'Менің кеңістігім', headerHome: 'Басты бет', headerProjects: 'Жобалар', headerInterests: 'Қызығушылықтар', mainNavigation: 'Негізгі навигация', personalWebsite: 'Жеке веб-сайт', heroAlt: 'Мөлдір көк лагуна жанындағы жарқын футуристік қала',
    landingKicker: 'ИНТЕРНЕТТЕГІ ШАҒЫН БҰРЫШЫМ', landingTitle: 'Әлеміме қош келдіңіз',
    tagline: 'Жобалар, қызығушылықтар және өмірге деген сенімді жоғалтпауға көмектесетін кішкентай дүниелер.', scroll: 'ТӨМЕНГЕ ӨТУ',
    chooseLanguage: 'Тілді таңдау', menu: ['Файл', 'Өңдеу', 'Көрініс', 'Таңдаулылар', 'Анықтама'], hello: 'СӘЛЕМ, МЕН', name: 'Равиль Кабиров', caption: 'Бәлкім, ойын ойнап отырған шығармын', online: 'Қазір желіде', mySpace: 'Менің кеңістігім',
    nav: [{ id: 'home', label: 'Басты бет', icon: '⌂' }, { id: 'about', label: 'Мен туралы', icon: '☺' }, { id: 'skills', label: 'Дағдыларым', icon: '✦' }, { id: 'courses', label: 'Өткен курстарым', icon: '▣' }, { id: 'contacts', label: 'Байланыс', icon: '✉' }, { id: 'references', label: 'Дереккөздер', icon: '▤' }],
    nowPlaying: 'ҚАЗІР ОЙНАП ТҰР', playlist: 'Менің плейлистім · 2004', autoplayBlocked: 'Қосу үшін ▶ басыңыз', previous: 'Алдыңғы трек', next: 'Келесі трек', play: 'Музыканы қосу', pause: 'Музыканы кідірту', musicVideoTitle: 'Равиль Кабировтың музыкалық видеосы',
    welcome: 'ӘЛЕМІМЕ ҚОШ КЕЛДІҢІЗ', getToKnow: 'Жақынырақ танысу', homeTitle: 'Мен туралы аздап', greeting: 'Келгеніңізге қуаныштымын!',
    intro: ['Сәлем, менің атым — Равиль. Әрқайсымыздың бойымыздағы қызығушылық пен ізденімпаздықты сақтап тұратын өз дүниелеріміз бар.', 'Осы кішкентай интернет-бұрышымда мені қоршаған әлемге деген сенімімді жоғалтпауға көмектесетін нәрселер туралы айтып көргім келеді.'], readMore: 'Толығырақ',
    skillsTitle: 'Дағдыларым', skillsIntro: 'Оқуым мен жобаларымда қолданатын құралдар мен технологиялар.', skills: [
      { category: 'Бағдарламалау', items: ['Java', 'Python', 'JavaScript', 'C++ (негіздері)'] },
      { category: 'Веб-әзірлеу', items: ['CSS', 'Angular'] },
      { category: 'Деректер және машиналық оқыту тәжірибесі', items: ['pandas', 'scikit learn', 'JupyterLab'] },
    ], coursesTitle: 'Өткен курстарым', courses: [
      { category: 'Бағдарламалау және веб-әзірлеу', items: ['Бағдарламалау негіздері I', 'Бағдарламалау негіздері II', 'Объектіге бағытталған бағдарламалау', 'Веб-әзірлеу'] },
      { category: 'Информатика және жүйелер', items: ['Алгоритмдер және деректер құрылымы', 'Компьютер архитектурасы', 'IT инфрақұрылымы және компьютерлік желілер', 'Ақпараттық-коммуникациялық технологиялар'] },
      { category: 'Деректер', items: ['Деректер қоры', 'Деректерді сақтау және талдау', 'Статистика'] },
      { category: 'Математика', items: ['Дискретті құрылымдар', 'Инженерлерге арналған сызықтық алгебра', 'Математикалық талдау 1'] },
    ],
    factsTitle: 'Қысқаша мәлімет', facts: [{ label: 'ҚАЛА', value: 'Алматы, Қазақстан' }, { label: 'ОҚУ ОРНЫ', value: 'Қазақ-Британ техникалық университеті (ҚБТУ) · Ақпараттық жүйелер' }, { label: 'МЕКТЕП', value: 'КГУОШ №50' }, { label: 'ҚЫЗЫҒУШЫЛЫҚТАРЫМ', value: 'Технология және шығармашылық' }],
    thingsTitle: 'Маған ұнайтын дүниелер', things: ['Технология', 'Бейнеойындар', 'Музыка', 'Винтаж', 'Табиғат'], guestbook: 'Guestbook', guestbookPrompt: 'Қонақтар кітабына шағын жазба қалдырыңыз!', sayHello: 'Сәлем жолдау',
    aboutTitle: 'Менің тарихым', aboutLead: 'Менің өмір жолым фильмдерде көрсетілетін оқиғаларға ұқсайды:', aboutBody: '«Қаланың шетіндегі жағдайы аса жақсы емес отбасында дүниеге келді, білім алып, дамуға тырысты, жоқшылықтан шығып, бүкіл әлемді бағындырды». Шамамен солай, тек соңғы «биікке көтеріліп, әлемді бағындыру» деген бөлігін алып тастасақ. Қысқаша айтқанда, мен жаңа нәрселерді үйренгенді жақсы көремін. Сонымен қатар бейнеойын ойнап, бір-біріне мүлдем ұқсамайтын бірнеше бағытта қатар дамуға тырысамын. IT маманы әрі музыкант дегенді естіп пе едіңіз?',
    contactTitle: 'Байланыс', contactOutro: 'Әзірге сіздерге осының өзі жеткілікті шығар :)', referencesTitle: 'Пайдаланылған материалдар', referencesIntro: 'Бұл жерде басқа авторлардың еңбектеріне сілтемелер берілген. Оларды атап өтпеу әдепсіздік болар еді.',
    references: [{ label: 'Анимациялық фон', href: 'https://moewalls.com/landscape/bliss-windows-xp-live-wallpaper/' }, { label: 'Asadal.com фотосуреттері (2000–2010 жж.)', href: 'https://frutigeraeroarchive.org/' }, { label: 'Коллаж 1', detail: 'Pinterest — Sanni Love' }, { label: 'Коллаж 2', detail: 'Reddit — aleeshanicolew' }, { label: 'Коллаж 3', detail: 'Авторын таба алмадым, кешіріңіз!' }],
    copyright: 'Соңғы сәтте, түнгі жұмыстан кейін жасалды.', footerNote: 'Мұнда қызығатын біреу бар ма өзі?', privacyNote: 'Құпиялық: сайт таңдалған тілді браузерде сақтайды. Мұнда кері байланыс формасы да, келушілер аналитикасы да жоқ. YouTube пен сыртқы сілтемелер өз құпиялық ережелеріне бағынады.', statusReady: 'Дайын', statusWonder: 'Интернет ғажайыптарға толы ✦', start: 'бастау', taskTitle: 'Менің кеңістігім',
    journeyKicker: 'МЕНІҢ ЖОЛЫМ', journeyTitle: 'Менің жолым', journeyIntro: 'Мені бүгінгі күнімге жеткізген төрт кезең.',
    journey: [
      { kicker: '01-ТАРАУ · БАСТАУЫ', title: 'Балалық шақ', body: 'Өмірдегі алғашқы білімім мен тәрбиемді ата-анамнан алдым.' },
      { kicker: '02-ТАРАУ · ЖАҢА ҚЫЗЫҒУШЫЛЫҚТАР', title: 'Ұнататын істерімді табу', body: 'Музыкалық мектепке бардым. Дәл осы кезеңде кейін өмірімнің бір бөлігіне айналатын қызығушылықтарым қалыптаса бастады.' },
      { kicker: '03-ТАРАУ · ОҚУ ЖӘНЕ ІЗДЕНІС', title: 'Университетке түсу', body: 'ҰБТ тапсырып, «Ақпараттық жүйелер» мамандығы бойынша ҚБТУ-ға оқуға түстім.' },
      { kicker: '04-ТАРАУ · АЛДАҒЫ МАҚСАТТАР', title: 'Алдағы мақсаттарым', body: 'Коммерциялық сахнада өнер көрсетіп көргеннен кейін, IT маманы ретінде еңбек нарығында өз орнымды тапқым келеді. Қазір Deep Learning саласында жұмыс істеуге мүмкіндік іздеп жүрмін.' },
    ],
    projectsKicker: 'МЕН ТУРАЛЫ ТАҒЫ БІРЕР СӨЗ', projectsTitle: 'Жобалар', projectsIntro: 'Қазір жасап, үйреніп және жүзеге асырып жатқан дүниелерім.',
    projects: [
      { kicker: '01-ЖОБА · MACHINE LEARNING', title: 'Machine Learning', body: ['Біздің командамыз банк деректеріне сүйене отырып, клиенттердің мінез-құлқын болжайтын және олардың ұзақ мерзімді депозит ашуға келісу ықтималдығын анықтайтын машиналық оқыту моделін әзірлеп жатыр.', 'Бұл тәжірибе саланың қалай жұмыс істейтінін түсініп, әрі қарай қай бағытта даму керектігін анықтауға көмектеседі. Қазір мені әсіресе Deep Learning қызықтырады, сондықтан жинаған білімім жақсы негіз болады.'] },
      { kicker: '02-ЖОБА · ОНЛАЙН ОҚЫТУ', title: '«Basis» онлайн оқыту платформасы', body: ['Біз оқытушылар мен студенттерге арналған орталықтандырылған жүйе әзірлеп жатырмыз. Онда ойын элементтері бар оқу процесінен бастап, жүктелген материалдар бойынша тест құрастыратын кіріктірілген ЖИ көмекшісіне дейін түрлі мүмкіндік бар.', 'Бұл жобада толыққанды ақпараттық жүйені нөлден бастап дайын өнімге дейін әзірлеп, бүкіл жұмыс процесін іс жүзінде байқап көруге болады.'] },
    ],
    interestsKicker: 'КОМПЬЮТЕРДЕН ТЫС', interestsTitle: 'Маған ұнайтын істер', interestsIntro: 'Күнделікті тіршіліктен демалып, шаршап-шалдығудан сақтайтын қызығушылықтарым.',
    interests: [
      { kicker: '1-ҚЫЗЫҒУШЫЛЫҚ · БЕЙНЕОЙЫНДАР', title: 'Бейнеойындар', body: ['Бейнеойындар — менің ең басты шабыт көзім. Басқа қызығушылықтарымның көбі осы дүниеден бастау алады. Бір онлайн ойынға айлап байланып отырмаймын: оқиғасы қызық ойындарды ең жоғары қиындық деңгейінде өтіп, кейде 100%-ға жеткізгенді ұнатамын!', 'Мені әсіресе PlayStation 2 ойындары қызықтырады. Олардың геймплейі әрдайым үздік болмаса да, ерекше эстетикасы мен тәжірибеден қорықпайтын сипаты тартады.'] },
      { kicker: '2-ҚЫЗЫҒУШЫЛЫҚ · МУЗЫКА', title: 'Музыка', body: ['Музыкалық мектепті бітірдім, бірақ пианинода ойнау шеберлігімді әлі де жетілдіріп келемін. Соңғы жылдары әнді бір уақытта әрі ойнап, әрі орындауға қызығамын. Кейін бұл өз әндерімді жазуға ұласты. Қазір демо-нұсқаларын аранжировкалап жүрмін және болашақта жариялағым келеді. Айтпақшы, осы парақшадағы музыканы да өзім жаздым!', 'Соңғы бір жылда түрлі мекемелерде лайв-бэнд құрамында өнер көрсетуге мүмкіндік алдым. Қызығушылықтарың мен көзқарастарыңды бөлісетін адамдармен бірге жұмыс істеу — ерекше тәжірибе.'] },
      { kicker: '3-ҚЫЗЫҒУШЫЛЫҚ · ВИДЕО ЖАСАУ', title: 'Видео жасау', body: ['Бұл қызығушылығым бейнеойындарға деген әуестігімнен бастау алды. Бала кезімнен ойындар туралы шолулар мен видео-эсселерді көрдім. Қазір жаңа, ерекше дүниелерді тауып, олар туралы айтып бергім келеді.', 'Бұл іспен жақында ғана айналыса бастадым. Алдағы уақытта бірнеше қызықты бейнеролик шығарсам деймін.'] },
    ],
    photoMemory: 'ФОТО / ЕСТЕЛІК', addMedia: 'Мұнда фото немесе видео қосуға болады', preview: 'СУРЕТ / ВИДЕО АЛДЫН АЛА КӨРІНІСІ', addScreenshot: 'Скриншот немесе қысқа видео қосыңыз', addProjectMedia: 'Жоба суреті немесе видеосы', favoriteMoment: 'Ұнаған сәтті қосыңыз', photosOrClip: 'Фото немесе қысқа видео',
  },
};

@Component({ selector: 'app-root', standalone: true, templateUrl: './app.html' })
export class App implements AfterViewInit {
  @ViewChild('audioPlayer') private audioPlayer?: ElementRef<HTMLAudioElement>;
  private readonly changeDetector = inject(ChangeDetectorRef);
  activeSection: SectionId = 'home';
  isLanguageMenuOpen = false;
  isPlaying = false;
  autoplayBlocked = false;
  currentTrackIndex = 0;
  locale: LocaleCode = 'en';
  readonly translations = SITE_COPY;
  readonly languages: { code: LocaleCode; label: string }[] = [
    { code: 'en', label: 'English' }, { code: 'ru', label: 'Русский' }, { code: 'kk', label: 'Қазақша' },
  ];
  readonly tracks = [
    { title: 'Frutiger Strannoe', src: '/audio/frutiger-strannoe.mp3' },
    { title: 'Frutiger Aero', src: '/audio/frutiger-aero.mp3' },
    { title: 'Masayoshi', src: '/audio/masayoshi.mp3' },
  ];
  readonly journeyPhotos = [
    '/images/journey-01.jpg',
    '/images/journey-02.jpg',
    '/images/journey-03.jpg',
    '/images/journey-04.jpg',
  ];
  readonly projectImages = ['/images/project-machine-learning.png', '/images/project-basis.jpg'];
  readonly interestImages = ['/images/interest-ps2-games.png', '', '/images/interest-video-making.png'];

  get t(): SiteCopy { return this.translations[this.locale]; }
  get currentTrack(): { title: string; src: string } { return this.tracks[this.currentTrackIndex]; }
  get activeSectionLabel(): string { return this.t.nav.find((section) => section.id === this.activeSection)?.label ?? this.t.headerHome; }
  get activeSectionIcon(): string { return this.t.nav.find((section) => section.id === this.activeSection)?.icon ?? '⌂'; }

  constructor() {
    afterNextRender(() => {
      const saved = window.localStorage.getItem('site-locale');
      if (saved === 'en' || saved === 'ru' || saved === 'kk') this.locale = saved;
      document.documentElement.lang = this.locale;
      document.title = this.t.taskTitle;
      this.changeDetector.markForCheck();
    });
  }

  ngAfterViewInit(): void { if (typeof window !== 'undefined') void this.play(); }

  setLocale(locale: LocaleCode): void {
    this.locale = locale;
    this.isLanguageMenuOpen = false;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('site-locale', locale);
      document.documentElement.lang = locale;
      document.title = this.t.taskTitle;
    }
  }

  async play(): Promise<void> {
    const audio = this.audioPlayer?.nativeElement;
    if (!audio) return;
    try { await audio.play(); this.isPlaying = true; this.autoplayBlocked = false; }
    catch { this.isPlaying = false; this.autoplayBlocked = true; }
  }

  pause(): void { this.audioPlayer?.nativeElement.pause(); this.isPlaying = false; }
  togglePlayback(): void { if (this.isPlaying) this.pause(); else void this.play(); }

  changeTrack(direction: -1 | 1): void {
    this.currentTrackIndex = (this.currentTrackIndex + direction + this.tracks.length) % this.tracks.length;
    const audio = this.audioPlayer?.nativeElement;
    if (!audio) return;
    audio.src = this.currentTrack.src;
    audio.load();
    void this.play();
  }

  onTrackEnded(): void { this.changeTrack(1); }
  selectSection(id: SectionId): void { this.activeSection = id; }
  toggleLanguageMenu(): void { this.isLanguageMenuOpen = !this.isLanguageMenuOpen; }
}
