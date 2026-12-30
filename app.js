(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const htmlEl = document.documentElement;
  const EMAIL = 'titanik11990@gmail.com';
  const TELEGRAM_URL = 'https://t.me/choto_schemto0';
  const ANON_BOT_URL = 'https://t.me/Anonroll_bot?start=1500866593';

  // ---------- Translations ----------
  const translations = {
    en: {
      'skip': 'Skip to content',
      'meta.title': 'Neon Ghost — Digital design & frontend development',
      'meta.desc': 'Independent digital designer and frontend developer. Landing pages, interfaces and frontend builds for startups and small teams — expressive, fast and thoughtful.',
      'brand.caption': 'Independent digital creator',
      'nav.main': 'Main navigation',
      'nav.mobile': 'Mobile navigation',
      'nav.work': 'Work',
      'nav.about': 'About',
      'nav.expertise': 'Expertise',
      'nav.process': 'Process',
      'nav.cases': 'Case studies',
      'menu.open': 'Open navigation',
      'menu.close': 'Close navigation',
      'lang.switch': 'Switch language: EN',
      'lang.current': 'EN',
      'theme.light': 'Light theme',
      'theme.dark': 'Dark theme',
      'contact.short': 'Let’s talk',
      'hero.availability': 'Open to new collaborations',
      'hero.title': 'Digital craft.<br>Human feeling.',
      'hero.description': 'I’m Neon Ghost. I design and build expressive web experiences where a clear idea meets an interface you want to explore.',
      'hero.offer': 'Landing pages, interfaces and frontend builds for startups and small teams.',
      'hero.explore': 'Explore my work',
      'hero.contact': 'Have something in mind?',
      'hero.note': 'From the first sketch<br>to the last interaction.',
      'hero.chip': 'Designed to feel<br><strong>a little different.</strong>',
      'hero.caption': 'Clarity, with character.',
      'hero.bottom.left': 'Design-minded. Detail-driven.',
      'hero.bottom.right': 'Scroll to discover',
      'hero.art': 'An abstract violet and red glass knot',
      'hero.study': 'Glass study',
      'work.kicker': 'A few things I’ve built',
      'work.title': 'Selected work',
      'work.subtitle': 'Five different worlds.<br>The same attention to detail.',
      'work.footnote': 'Independent concept projects. Open a case to explore more screens and try the live demo.',
      'projects.code': 'Code',
      'projects.nexus.tag': 'AI workspace',
      'projects.nexus.title': 'NEXUS',
      'projects.nexus.desc': 'A focused space to think, create and organise.',
      'projects.nexus.tags.0': 'Product design',
      'projects.nexus.tags.1': 'Frontend',
      'projects.nexus.tags.2': 'Interactive prototype',
      'projects.nexus.case': 'Open NEXUS case study',
      'projects.nexus.source': 'NEXUS source code on GitHub',
      'projects.velocity.tag': 'Automotive marketplace',
      'projects.velocity.title': 'VELOCITY',
      'projects.velocity.desc': 'Automotive discovery with a quieter kind of luxury.',
      'projects.velocity.tags.0': 'Web design',
      'projects.velocity.tags.1': 'Marketplace',
      'projects.velocity.tags.2': 'Interactive prototype',
      'projects.velocity.label': 'A considered collection.',
      'projects.velocity.cta': 'Find what moves you.',
      'projects.velocity.case': 'Open VELOCITY case study',
      'projects.velocity.source': 'VELOCITY source code on GitHub',
      'projects.travel.tag': 'Travel discovery',
      'projects.travel.title': 'TRAVELVERSE',
      'projects.travel.desc': 'A little curiosity. A whole new horizon.',
      'projects.travel.tags.0': 'Travel',
      'projects.travel.tags.1': 'Interactive prototype',
      'projects.travel.strong': 'Take the<br>long way.',
      'projects.travel.span': 'Somewhere unforgettable.',
      'projects.travel.case': 'Open TRAVELVERSE case study',
      'projects.travel.source': 'TRAVELVERSE source code on GitHub',
      'projects.cyber.tag': 'Fintech dashboard',
      'projects.cyber.title': 'CYBERBANK',
      'projects.cyber.desc': 'Complex information, made clear.',
      'projects.cyber.tags.0': 'Dashboard',
      'projects.cyber.tags.1': 'Interactive prototype',
      'projects.cyber.label': 'Total balance',
      'projects.cyber.overview': 'Portfolio overview',
      'projects.cyber.case': 'Open CYBERBANK case study',
      'projects.cyber.source': 'CYBERBANK source code on GitHub',
      'projects.food.tag': 'Food delivery',
      'projects.food.title': 'FOODORA',
      'projects.food.desc': 'From a craving to a personalised cart.',
      'projects.food.tags.0': 'E-commerce',
      'projects.food.tags.1': 'Interactive prototype',
      'projects.food.word': 'Good food.<br>Good mood.',
      'projects.food.case': 'Open FOODORA case study',
      'projects.food.source': 'FOODORA source code on GitHub',
      'about.kicker': 'The person behind the pixels',
      'about.title': 'Good design is<br>more than a look.',
      'about.desc1': 'It’s how a page flows. How a button responds. How quickly someone finds what they came for.',
      'about.desc2': 'I bring design and frontend development together, turning ideas into considered interfaces with a distinct point of view. I care about the details that make an experience feel natural — not just impressive.',
      'about.github': 'Find me on GitHub',
      'about.art.top': 'A curious mind.<br>A considered approach.',
      'expertise.kicker': 'From idea to interaction',
      'expertise.title': 'What I bring',
      'expertise.subtitle': 'A small toolkit.<br>A lot of possibility.',
      'expertise.items.0.title': 'Interface design',
      'expertise.items.0.desc': 'A strong visual direction, thoughtful hierarchy and layouts that give your content room to breathe.',
      'expertise.items.0.detail': 'Visual identity · Layout · UI systems',
      'expertise.items.1.title': 'Frontend development',
      'expertise.items.1.desc': 'Responsive websites built with care, from the smallest screen to a full desktop experience.',
      'expertise.items.1.detail': 'HTML · CSS · JavaScript',
      'expertise.items.2.title': 'Interactive experiences',
      'expertise.items.2.desc': 'Useful interactions, clear feedback and details that help an interface feel like a finished product.',
      'expertise.items.2.detail': 'Prototyping · Motion · User flows',
      'process.kicker': 'How I work',
      'process.title': 'From first message<br>to launch.',
      'process.subtitle': 'Four calm steps.<br>No black boxes.',
      'process.steps.0.title': 'Brief',
      'process.steps.0.desc': 'We talk about the goal, audience and scope. You get a clear plan, timeline and price before anything starts.',
      'process.steps.1.title': 'Structure & prototype',
      'process.steps.1.desc': 'I map the flow and key screens, so we agree on how the experience works before polishing the visuals.',
      'process.steps.2.title': 'Design & build',
      'process.steps.2.desc': 'I design the interface and build it in clean HTML, CSS and JavaScript — responsive, fast and accessible.',
      'process.steps.3.title': 'Launch & polish',
      'process.steps.3.desc': 'We test on real devices, fix the small things and hand over the code with a short guide for what’s next.',
      'process.formats.title': 'Ways to work together',
      'process.formats.0.title': 'Landing page',
      'process.formats.0.desc': 'One focused page that explains the offer and turns visitors into leads.',
      'process.formats.1.title': 'Website or web app',
      'process.formats.1.desc': 'Multi-section sites, dashboards and services with a clear structure and room to grow.',
      'process.formats.2.title': 'Frontend from a design',
      'process.formats.2.desc': 'A precise, responsive build of an existing layout — with motion, states and working interactions.',
      'contact.availability': 'Let’s make something worth exploring',
      'contact.title': 'Your next idea.<br>Our next conversation.',
      'contact.desc': 'A new website, a better interface, or something that doesn’t quite have a name yet. I’d love to hear it.',
      'contact.telegram': 'Talk on Telegram',
      'contact.anonymous': 'Message anonymously',
      'contact.anonymous.note': 'Prefer to stay anonymous? The bot passes your message to me — no name or email needed.',
      'contact.form.label': 'Send a message',
      'contact.form.name': 'Your name',
      'contact.form.email': 'Your email',
      'contact.form.message': 'Message',
      'contact.form.name.ph': 'Your name',
      'contact.form.email.ph': 'you@example.com',
      'contact.form.message.ph': 'Tell me about your project…',
      'contact.form.send': 'Send message',
      'contact.form.sending': 'Sending…',
      'contact.form.sendingStatus': 'Sending your message…',
      'contact.form.note': 'Nothing is stored on this site. The button opens your mail app with the message ready to send.',
      'contact.form.noteRemote': 'Messages are sent through Formspree and go straight to my inbox — nothing is stored on this site.',
      'contact.form.required': 'Please fill in all fields.',
      'contact.form.invalidEmail': 'Please enter a valid email address.',
      'contact.form.mailto': `Your mail app should open with the message ready to send. If nothing happens, write to <a href="mailto:${EMAIL}">${EMAIL}</a> or <a href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram</a>.`,
      'contact.form.success': 'Thank you — your message has been sent. I’ll get back to you soon.',
      'contact.form.error': `The message could not be sent. Please write directly to <a href="mailto:${EMAIL}">${EMAIL}</a>, on <a href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram</a>, or anonymously via <a href="${ANON_BOT_URL}" target="_blank" rel="noopener noreferrer">the bot</a>.`,
      'contact.email.direct': 'Or write directly:',
      'contact.email.address': EMAIL,
      'contact.email.copy': 'Copy email',
      'contact.email.copied': 'Email copied. Let’s start a conversation.',
      'contact.email.copyFallback': 'Please select and copy the email address, or click it to open your email app.',
      'contact.note': 'Prefer a direct line? Email and Telegram reach me without any middlemen — or stay anonymous via the bot.',
      'footer.copy': 'Made with intention. © <span id="year">2026</span> Neon Ghost.',
      'footer.top': 'Back to top',
      'notfound.meta.title': 'Page not found — Neon Ghost',
      'notfound.meta.desc': 'This page doesn’t exist or has moved. Head back to the home page or explore the case studies.',
      'notfound.kicker': 'Error 404',
      'notfound.title': 'This page drifted<br>off the map.',
      'notfound.desc': 'The link may be old, or the address has a typo. Everything worth seeing is one click away.',
      'notfound.home': 'Back to home',
      'notfound.cases': 'See case studies',
      'notfound.quick': 'Or jump straight to:',
      'case.meta.title': 'Case studies — Neon Ghost',
      'case.meta.desc': 'Detailed case studies of Neon Ghost projects: NEXUS, VELOCITY, TRAVELVERSE, CYBERBANK and FOODORA — challenge, key features, real screenshots, live demos and source code.',
      'case.kicker': 'Selected case studies',
      'case.title': 'Behind the work',
      'case.listTitle': 'Case studies',
      'case.desc': 'Each project below is a frontend concept with an interactive prototype. Every case covers the challenge, my role, the stack, real screenshots from the live demo, and links to try it and read the code.',
      'case.nav.label': 'Jump to a case study',
      "projects.demo": "Live demo",
      "cv.download": "Download CV",
      "case.label.result": "Prototype outcome",
      "projects.nexus.demoAria": "NEXUS live demo",
      "case.nexus.result": "The workspace includes searchable and pinned local chats, demo plans and downloadable visual studies. AI responses and billing are simulated.",
      "projects.velocity.demoAria": "VELOCITY live demo",
      "case.velocity.result": "Visitors can filter the catalogue, compare up to three vehicles, save enquiries and calculate an illustrative valuation. Vehicle photos include attribution.",
      "projects.travel.demoAria": "TRAVEL live demo",
      "case.travel.result": "Visitors can explore destination guides and sample itineraries, search flight, hotel and activity options, and save or reorder a local trip plan.",
      "projects.cyber.demoAria": "CYBER live demo",
      "case.cyber.result": "Paper orders update balances, positions, allocation and activity together. Balance history and CSV export use local demo records.",
      "projects.food.demoAria": "FOOD live demo",
      "case.food.result": "Visitors can browse restaurant menus, search dishes, customise a cart and review confirmed demo orders in local history. No real orders are sent.",
      "gallery.open": "Enlarge screenshot",
      "gallery.title": "Screenshot viewer",
      "gallery.zoomIn": "Zoom in",
      "gallery.zoomOut": "Zoom out",
      "gallery.close": "Close",
      'case.context': 'Concept project · 2026 · Frontend-only',
      'case.label.challenge': 'Challenge',
      'case.label.solution': 'Solution',
      'case.label.features': 'Key features',
      'case.label.shots': "Screens from the prototype",
      'case.mobile': 'Mobile layout',
      'case.video': 'Watch the 12-second screen preview',
      'case.next': 'Next case',
      'case.meta.role': 'Role',
      'case.meta.stack': 'Stack',
      'case.meta.type': 'Type',
      'case.live': 'Open live demo',
      'case.nexus.role': 'Product design · Frontend',
      'case.nexus.stack': 'HTML · CSS · JavaScript',
      'case.nexus.type': 'Interactive prototype',
      'case.nexus.challenge': 'Build an AI workspace that feels like one orbit instead of disconnected tools — chat, image generation, code assistant, documents, billing, and command palette in a single interface.',
      'case.nexus.solution': 'A landing page plus a dashboard with sidebar navigation, local chat history, command palette (⌘K), usage metrics, and demo billing. All interactions are frontend-only; real AI and payments require a backend.',
      'case.nexus.features.0': 'Landing page with an interactive AI chat preview',
      'case.nexus.features.1': 'Workspace dashboard with sidebar navigation and usage metrics',
      'case.nexus.features.2': "Local demo chat with separate conversations and export",
      'case.nexus.features.3': 'Command palette (⌘K), demo billing and separate tool views',
      'case.nexus.shot1': 'Landing page and workspace preview',
      'case.nexus.shot2': 'Workspace overview with usage metrics',
      'case.nexus.shot3': 'Chat with locally saved conversations',
      'case.velocity.role': 'Web design · Marketplace',
      'case.velocity.stack': 'HTML · CSS · JavaScript',
      'case.velocity.type': 'Interactive prototype',
      'case.velocity.challenge': 'A curated car marketplace where filtering by make, price, year, body type, and fuel works instantly, with favourites saved in the browser.',
      'case.velocity.solution': "Expandable filters, saved favourites, vehicle details and a local valuation form support the browsing flow.",
      'case.velocity.features.0': 'Instant filtering by make, price, year, body type and fuel',
      'case.velocity.features.1': 'Collapsible advanced search and one-click filter reset',
      'case.velocity.features.2': 'Favourites saved in the browser (localStorage)',
      'case.velocity.features.3': 'Toast notifications and a responsive mobile menu',
      'case.velocity.shot1': 'Landing page and vehicle search',
      'case.velocity.shot2': 'Vehicle inventory with prices and favourites',
      'case.velocity.shot3': 'Vehicle details and local enquiry',
      'case.travel.role': 'Travel · Interactive prototype',
      'case.travel.stack': 'HTML · CSS · JavaScript',
      'case.travel.type': 'Interactive prototype',
      'case.travel.challenge': 'A travel discovery experience where users can browse destinations by category, save places to a personal planner, and see an estimated trip value.',
      'case.travel.solution': "A destination grid, sample search results and a local trip planner with reordering and cost calculation.",
      'case.travel.features.0': "Destination filters for beaches, mountains, cities and adventures",
      'case.travel.features.1': 'Save places to a personal trip planner',
      'case.travel.features.2': 'Estimated trip value recalculated as you save',
      'case.travel.features.3': "Search tabs for flights, hotels and activities",
      'case.travel.shot1': 'Landing page and trip search',
      'case.travel.shot2': 'Destinations with category filters',
      'case.travel.shot3': 'Trip planner with saved places and estimated cost',
      'case.cyber.role': 'Dashboard · Interactive prototype',
      'case.cyber.stack': 'HTML · CSS · JavaScript',
      'case.cyber.type': 'Interactive prototype',
      'case.cyber.challenge': 'A fintech dashboard where portfolio, markets, transactions, and paper trading fit in one sidebar-navigated interface without overwhelming the user.',
      'case.cyber.solution': "Five dashboard views, market filters, a simulated trading ledger and locally saved security preferences.",
      'case.cyber.features.0': 'Five views — Dashboard, Markets, Portfolio, Transactions and Security — in one sidebar',
      'case.cyber.features.1': "Portfolio overview and calculated position values",
      'case.cyber.features.2': 'Paper trading: pick an asset, buy or sell, place a simulated order',
      'case.cyber.features.3': "Locally saved security preferences",
      'case.cyber.shot1': 'Dashboard with portfolio overview',
      'case.cyber.shot2': 'Market filters and paper trading',
      'case.cyber.shot3': 'Portfolio positions and their calculated values',
      'case.food.role': 'E-commerce · Interactive prototype',
      'case.food.stack': 'HTML · CSS · JavaScript',
      'case.food.type': 'Interactive prototype',
      'case.food.challenge': 'A food delivery marketplace with restaurant categories, dish customisation (size, extras), cart with subtotal/delivery/total, and search.',
      'case.food.solution': 'Restaurant cards with tags and ratings, a dish modal with size/extra selection and live price recalculation, a cart drawer with quantity controls, and keyboard shortcuts ( / to search, Escape to close).',
      'case.food.features.0': 'Restaurant cards with tags, ratings and delivery times',
      'case.food.features.1': 'Dish modal with sizes and extras that recalculates the price live',
      'case.food.features.2': 'Cart drawer with quantity controls, delivery fee and total',
      'case.food.features.3': "Search, favourites and local demo checkout",
      'case.food.shot1': 'Landing page and menu categories',
      'case.food.shot2': 'Restaurants with ratings and delivery times',
      'case.food.shot3': 'Dish options and live price calculation'
    },
    ru: {
      'skip': 'Перейти к содержанию',
      'meta.title': 'Neon Ghost — цифровой дизайн и frontend-разработка',
      'meta.desc': 'Независимый цифровой дизайнер и frontend-разработчик. Лендинги, интерфейсы и frontend-сборка для стартапов и небольших команд — выразительно, быстро и продуманно.',
      'brand.caption': 'Независимый цифровой дизайнер',
      'nav.main': 'Основная навигация',
      'nav.mobile': 'Мобильная навигация',
      'nav.work': 'Работа',
      'nav.about': 'Обо мне',
      'nav.expertise': 'Экспертиза',
      'nav.process': 'Процесс',
      'nav.cases': 'Кейсы',
      'menu.open': 'Открыть навигацию',
      'menu.close': 'Закрыть навигацию',
      'lang.switch': 'Сменить язык: RU',
      'lang.current': 'RU',
      'theme.light': 'Светлая тема',
      'theme.dark': 'Тёмная тема',
      'contact.short': 'Связаться',
      'hero.availability': 'Открыт к новым проектам',
      'hero.title': 'Цифровой дизайн.<br>Человеческий подход.',
      'hero.description': 'Я — Neon Ghost. Проектирую и разрабатываю выразительные сайты и интерфейсы для стартапов и небольших команд.',
      'hero.offer': 'Лендинги, веб-интерфейсы и frontend-разработка.',
      'hero.explore': 'Посмотреть работы',
      'hero.contact': 'Есть идея?',
      'hero.note': 'От первого эскиза<br>до последнего взаимодействия.',
      'hero.chip': 'Спроектировано так, чтобы<br><strong>ощущалось иначе.</strong>',
      'hero.caption': 'Ясность с характером.',
      'hero.bottom.left': 'Мыслим дизайном. Держим фокус на деталях.',
      'hero.bottom.right': 'Прокрутить к работам',
      'hero.art': 'Абстрактный фиолетово-красный стеклянный узел',
      'hero.study': 'Стеклянная форма',
      'work.kicker': 'Несколько реализованных проектов',
      'work.title': 'Отобранные работы',
      'work.subtitle': 'Пять разных миров.<br>То же внимание к деталям.',
      'work.footnote': 'Независимые концепт-проекты. Откройте кейс, чтобы увидеть больше экранов и попробовать демо-версию.',
      'projects.code': 'Код',
      'projects.nexus.tag': 'Рабочее пространство с ИИ',
      'projects.nexus.title': 'NEXUS',
      'projects.nexus.desc': 'Рабочее пространство для заметок, идей и задач.',
      'projects.nexus.tags.0': 'Дизайн продукта',
      'projects.nexus.tags.1': 'Frontend',
      'projects.nexus.tags.2': 'Интерактивный прототип',
      'projects.nexus.case': 'Открыть кейс NEXUS',
      'projects.nexus.source': 'Исходный код NEXUS на GitHub',
      'projects.velocity.tag': 'Автомобильный маркетплейс',
      'projects.velocity.title': 'VELOCITY',
      'projects.velocity.desc': 'Каталог автомобилей с акцентом на сдержанный премиальный стиль.',
      'projects.velocity.tags.0': 'Веб-дизайн',
      'projects.velocity.tags.1': 'Маркетплейс',
      'projects.velocity.tags.2': 'Интерактивный прототип',
      'projects.velocity.label': 'Продуманная коллекция.',
      'projects.velocity.cta': 'Найдите то, что движет вами.',
      'projects.velocity.case': 'Открыть кейс VELOCITY',
      'projects.velocity.source': 'Исходный код VELOCITY на GitHub',
      'projects.travel.tag': 'Поиск путешествий',
      'projects.travel.title': 'TRAVELVERSE',
      'projects.travel.desc': 'Немного любопытства. Целый новый горизонт.',
      'projects.travel.tags.0': 'Путешествия',
      'projects.travel.tags.1': 'Интерактивный прототип',
      'projects.travel.strong': 'Проезжайте<br>длинным путём.',
      'projects.travel.span': 'Куда-то незабываемое.',
      'projects.travel.case': 'Открыть кейс TRAVELVERSE',
      'projects.travel.source': 'Исходный код TRAVELVERSE на GitHub',
      'projects.cyber.tag': 'Финтех-дашборд',
      'projects.cyber.title': 'CYBERBANK',
      'projects.cyber.desc': 'Понятный обзор финансов и операций.',
      'projects.cyber.tags.0': 'Дашборд',
      'projects.cyber.tags.1': 'Интерактивный прототип',
      'projects.cyber.label': 'Общий баланс',
      'projects.cyber.overview': 'Обзор портфеля',
      'projects.cyber.case': 'Открыть кейс CYBERBANK',
      'projects.cyber.source': 'Исходный код CYBERBANK на GitHub',
      'projects.food.tag': 'Доставка еды',
      'projects.food.title': 'FOODORA',
      'projects.food.desc': 'Выбор блюд и настройка заказа в корзине.',
      'projects.food.tags.0': 'Электронная коммерция',
      'projects.food.tags.1': 'Интерактивный прототип',
      'projects.food.word': 'Хорошая еда.<br>Хорошее настроение.',
      'projects.food.case': 'Открыть кейс FOODORA',
      'projects.food.source': 'Исходный код FOODORA на GitHub',
      'about.kicker': 'Человек за пикселями',
      'about.title': 'Хороший дизайн — это<br>не просто внешний вид.',
      'about.desc1': 'Это то, как течёт страница. Как реагирует кнопка. Как быстро человек находит то, зачем пришёл.',
      'about.desc2': 'Я объединяю дизайн и frontend-разработку, превращая идеи в обдуманные интерфейсы с чёткой точкой зрения. Особое внимание уделяю деталям, которые делают интерфейс понятным и удобным.',
      'about.github': 'Найдите меня на GitHub',
      'about.art.top': 'Любопытный ум.<br>Обдуманный подход.',
      'expertise.kicker': 'От идеи до взаимодействия',
      'expertise.title': 'Чем могу помочь',
      'expertise.subtitle': 'Маленький набор инструментов.<br>Разные задачи.',
      'expertise.items.0.title': 'Дизайн интерфейса',
      'expertise.items.0.desc': 'Сильное визуальное направление, продуманная иерархия и макеты, которые дают контенту место.',
      'expertise.items.0.detail': 'Визуальная идентичность · Макеты · UI-системы',
      'expertise.items.1.title': 'Frontend-разработка',
      'expertise.items.1.desc': 'Адаптивные сайты для телефонов, планшетов и компьютеров.',
      'expertise.items.1.detail': 'HTML · CSS · JavaScript',
      'expertise.items.2.title': 'Интерактивные прототипы',
      'expertise.items.2.desc': 'Полезные взаимодействия, понятная обратная связь и детали, которые делают интерфейс законченным продуктом.',
      'expertise.items.2.detail': 'Прототипирование · Движение · Пользовательские потоки',
      'process.kicker': 'Как я работаю',
      'process.title': 'От первого сообщения<br>до запуска.',
      'process.subtitle': 'Четыре этапа с понятным результатом на каждом.',
      'process.steps.0.title': 'Брифинг',
      'process.steps.0.desc': 'Обсуждаем цель, аудиторию и объём. До старта вы получаете понятный план, сроки и стоимость.',
      'process.steps.1.title': 'Структура и прототип',
      'process.steps.1.desc': 'Продумываю сценарий и ключевые экраны, чтобы согласовать сценарий до финального дизайна.',
      'process.steps.2.title': 'Дизайн и сборка',
      'process.steps.2.desc': 'Проектирую интерфейс и собираю его на чистых HTML, CSS и JavaScript — адаптивно, быстро и доступно.',
      'process.steps.3.title': 'Запуск и полировка',
      'process.steps.3.desc': 'Тестируем на реальных устройствах, правим мелочи и передаю код с короткой инструкцией, что дальше.',
      'process.formats.title': 'Форматы работы',
      'process.formats.0.title': 'Лендинг',
      'process.formats.0.desc': 'Одна сфокусированная страница, которая объясняет предложение и превращает посетителей в заявки.',
      'process.formats.1.title': 'Сайт или веб-приложение',
      'process.formats.1.desc': 'Многостраничные сайты, дашборды и сервисы с понятной структурой и запасом для роста.',
      'process.formats.2.title': 'Frontend по дизайну',
      'process.formats.2.desc': 'Точная адаптивная сборка готового макета — с анимацией, состояниями и рабочими элементами управления.',
      'contact.availability': 'Давайте создадим то, что захочется исследовать',
      'contact.title': 'Обсудим ваш проект?',
      'contact.desc': 'Новый веб-сайт, более качественный интерфейс или нечто, что пока не имеет названия. Я с удовольствием вас выслушаю.',
      'contact.telegram': 'Написать в Telegram',
      'contact.anonymous': 'Написать анонимно',
      'contact.anonymous.note': 'Хотите остаться анонимным? Бот передаст сообщение мне — имя и email не нужны.',
      'contact.form.label': 'Отправить сообщение',
      'contact.form.name': 'Ваше имя',
      'contact.form.email': 'Ваш email',
      'contact.form.message': 'Сообщение',
      'contact.form.name.ph': 'Ваше имя',
      'contact.form.email.ph': 'you@example.com',
      'contact.form.message.ph': 'Расскажите о проекте…',
      'contact.form.send': 'Отправить сообщение',
      'contact.form.sending': 'Отправляем…',
      'contact.form.sendingStatus': 'Отправляем сообщение…',
      'contact.form.note': 'На сайте ничего не сохраняется. Кнопка откроет почтовое приложение с готовым письмом.',
      'contact.form.noteRemote': 'Сообщения отправляются через Formspree и приходят мне на почту — на сайте ничего не сохраняется.',
      'contact.form.required': 'Пожалуйста, заполните все поля.',
      'contact.form.invalidEmail': 'Укажите корректный email.',
      'contact.form.mailto': `Почтовое приложение должно открыться с готовым письмом. Если ничего не произошло, напишите на <a href="mailto:${EMAIL}">${EMAIL}</a> или в <a href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram</a>.`,
      'contact.form.success': 'Спасибо — сообщение отправлено. Скоро отвечу.',
      'contact.form.error': `Не удалось отправить сообщение. Напишите напрямую на <a href="mailto:${EMAIL}">${EMAIL}</a>, в <a href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram</a> или анонимно через <a href="${ANON_BOT_URL}" target="_blank" rel="noopener noreferrer">бота</a>.`,
      'contact.email.direct': 'Или напишите напрямую:',
      'contact.email.address': EMAIL,
      'contact.email.copy': 'Скопировать email',
      'contact.email.copied': 'Email скопирован. Давайте начнём разговор.',
      'contact.email.copyFallback': 'Пожалуйста, выделите и скопируйте адрес электронной почты или нажмите на него, чтобы открыть почтовое приложение.',
      'contact.note': 'Удобнее напрямую? Email и Telegram приведут ко мне без посредников — а через бота можно написать анонимно.',
      'footer.copy': 'Сделано с заботой. © <span id="year">2026</span> Neon Ghost.',
      'footer.top': 'Наверх',
      'notfound.meta.title': 'Страница не найдена — Neon Ghost',
      'notfound.meta.desc': 'Такой страницы нет или она переехала. Вернитесь на главную или посмотрите кейсы.',
      'notfound.kicker': 'Ошибка 404',
      'notfound.title': 'Эта страница<br>потерялась.',
      'notfound.desc': 'Возможно, ссылка устарела или в адресе опечатка. Всё интересное — в одном клике.',
      'notfound.home': 'На главную',
      'notfound.cases': 'Смотреть кейсы',
      'notfound.quick': 'Или сразу перейти:',
      'case.meta.title': 'Кейсы проектов — Neon Ghost',
      'case.meta.desc': 'Подробные кейсы проектов Neon Ghost: NEXUS, VELOCITY, TRAVELVERSE, CYBERBANK и FOODORA — задача, ключевые возможности, реальные скриншоты, живые демо и исходный код.',
      'case.kicker': 'Избранные кейсы',
      'case.title': 'За кулисами работ',
      'case.listTitle': 'Кейсы',
      'case.desc': 'Каждый проект ниже — фронтенд-концепт с интерактивным прототипом. В кейсе — задача, моя роль, стек, реальные скриншоты живой демо-версии и ссылки, чтобы попробовать её и посмотреть код.',
      'case.nav.label': 'Перейти к кейсу',
      "projects.demo": "Демо",
      "cv.download": "Скачать CV",
      "case.label.result": "Итог прототипа",
      "projects.nexus.demoAria": "NEXUS — открыть демо",
      "case.nexus.result": "В пространстве доступны поиск и закрепление локальных чатов, учебные тарифы и скачивание визуальных эскизов. Ответы ИИ и оплата имитируются.",
      "projects.velocity.demoAria": "VELOCITY — открыть демо",
      "case.velocity.result": "Посетители могут фильтровать каталог, сравнивать до трёх автомобилей, сохранять запросы и рассчитывать учебную оценку. У фотографий указаны авторы и лицензии.",
      "projects.travel.demoAria": "TRAVEL — открыть демо",
      "case.travel.result": "Доступны гиды по направлениям, примеры маршрутов и поиск учебных вариантов перелёта, проживания и занятий. План сохраняется локально, его можно менять.",
      "projects.cyber.demoAria": "CYBER — открыть демо",
      "case.cyber.result": "Учебные заявки одновременно обновляют баланс, позиции, распределение и операции. История баланса и экспорт CSV используют локальные записи.",
      "projects.food.demoAria": "FOOD — открыть демо",
      "case.food.result": "Можно открыть меню ресторанов, найти блюда, настроить корзину и посмотреть подтверждённые демо-заказы в локальной истории. Реальные заказы не отправляются.",
      "gallery.open": "Увеличить скриншот",
      "gallery.title": "Просмотр скриншота",
      "gallery.zoomIn": "Увеличить",
      "gallery.zoomOut": "Уменьшить",
      "gallery.close": "Закрыть",
      'case.context': 'Концепт-проект · 2026 · Только фронтенд',
      'case.label.challenge': 'Задача',
      'case.label.solution': 'Решение',
      'case.label.features': 'Ключевые возможности',
      'case.label.shots': "Экраны прототипа",
      'case.mobile': 'Мобильная версия',
      'case.video': 'Смотреть обзор экранов · 12 секунд',
      'case.next': 'Следующий кейс',
      'case.meta.role': 'Роль',
      'case.meta.stack': 'Стек',
      'case.meta.type': 'Тип',
      'case.live': 'Открыть демо',
      'case.nexus.role': 'Дизайн продукта · Frontend',
      'case.nexus.stack': 'HTML · CSS · JavaScript',
      'case.nexus.type': 'Интерактивный прототип',
      'case.nexus.challenge': 'Создать рабочее пространство с ИИ, которое ощущается как одна орбита, а не разрозненные инструменты — чат, генерация изображений, помощник по коду, документы, биллинг и командная палитра в одном интерфейсе.',
      'case.nexus.solution': 'Лендинг и кабинет с боковой навигацией, локальной историей чата, командной палитрой (⌘K), метриками использования и учебным биллингом. Все взаимодействия только на фронтенде; настоящий ИИ и платежи требуют бэкенда.',
      'case.nexus.features.0': 'Лендинг с интерактивным превью ИИ-чата',
      'case.nexus.features.1': 'Дашборд с боковой навигацией и метриками использования',
      'case.nexus.features.2': "Учебный чат с отдельными диалогами и экспортом",
      'case.nexus.features.3': 'Командная палитра (⌘K), учебный биллинг и отдельные инструменты',
      'case.nexus.shot1': 'Лендинг и превью рабочего пространства',
      'case.nexus.shot2': 'Обзор рабочего пространства с метриками',
      'case.nexus.shot3': 'Чат с локально сохранёнными диалогами',
      'case.velocity.role': 'Веб-дизайн · Маркетплейс',
      'case.velocity.stack': 'HTML · CSS · JavaScript',
      'case.velocity.type': 'Интерактивный прототип',
      'case.velocity.challenge': 'Каталог автомобилей, где фильтрация по марке, цене, году, типу кузова и топливу работает мгновенно, а избранное сохраняется в браузере.',
      'case.velocity.solution': "Раскрывающиеся фильтры, избранное, карточки автомобилей и локальная форма оценки помогают работать с каталогом.",
      'case.velocity.features.0': 'Мгновенная фильтрация по марке, цене, году, типу кузова и топливу',
      'case.velocity.features.1': 'Раскрывающийся расширенный поиск и сброс фильтров в один клик',
      'case.velocity.features.2': 'Избранное, которое сохраняется в браузере (localStorage)',
      'case.velocity.features.3': 'Всплывающие уведомления и адаптивное мобильное меню',
      'case.velocity.shot1': 'Лендинг и поиск автомобилей',
      'case.velocity.shot2': 'Каталог с ценами и избранным',
      'case.velocity.shot3': 'Характеристики автомобиля и локальный запрос',
      'case.travel.role': 'Путешествия · Интерактивный прототип',
      'case.travel.stack': 'HTML · CSS · JavaScript',
      'case.travel.type': 'Интерактивный прототип',
      'case.travel.challenge': 'Сервис поиска путешествий, где пользователи могут просматривать направления по категориям, сохранять места в личный планировщик и видеть оценочную стоимость поездки.',
      'case.travel.solution': "Каталог направлений, учебные результаты поиска и локальный планировщик с изменением порядка и расчётом стоимости.",
      'case.travel.features.0': "Фильтры направлений по пляжам, горам, городам и приключениям",
      'case.travel.features.1': 'Сохранение мест в личный планировщик поездки',
      'case.travel.features.2': 'Оценочная стоимость поездки, которая пересчитывается при сохранении',
      'case.travel.features.3': "Вкладки поиска авиабилетов, отелей и активностей",
      'case.travel.shot1': 'Лендинг и поиск поездок',
      'case.travel.shot2': 'Направления с фильтрами по категориям',
      'case.travel.shot3': 'Планировщик с сохранёнными местами и стоимостью',
      'case.cyber.role': 'Дашборд · Интерактивный прототип',
      'case.cyber.stack': 'HTML · CSS · JavaScript',
      'case.cyber.type': 'Интерактивный прототип',
      'case.cyber.challenge': 'Финтех-дашборд, где портфель, рынки, транзакции и учебная торговля помещаются в одном интерфейсе с боковой навигацией без перегрузки пользователя.',
      'case.cyber.solution': "Пять разделов панели, фильтры рынка, учебный журнал сделок и локальные настройки безопасности.",
      'case.cyber.features.0': 'Пять разделов — Dashboard, Markets, Portfolio, Transactions и Security — в одной боковой навигации',
      'case.cyber.features.1': "Обзор портфеля и расчёт стоимости позиций",
      'case.cyber.features.2': 'Учебная торговля: выбор актива, покупка или продажа, оформление учебной заявки',
      'case.cyber.features.3': "Локальное сохранение настроек безопасности",
      'case.cyber.shot1': 'Панель с обзором портфеля',
      'case.cyber.shot2': 'Фильтры рынка и учебная торговля',
      'case.cyber.shot3': 'Позиции портфеля и расчёт их стоимости',
      'case.food.role': 'Электронная коммерция · Интерактивный прототип',
      'case.food.stack': 'HTML · CSS · JavaScript',
      'case.food.type': 'Интерактивный прототип',
      'case.food.challenge': 'Маркетплейс доставки еды с категориями ресторанов, настройкой блюд (размер, дополнения), корзиной с промежуточной суммой, доставкой и итогом, а также поиском.',
      'case.food.solution': 'Карточки ресторанов с тегами и рейтингами, модальное окно блюда с выбором размера и дополнений и пересчётом цены в реальном времени, выдвижная корзина с управлением количеством и клавиатурные сокращения (/ для поиска, Escape для закрытия).',
      'case.food.features.0': 'Карточки ресторанов с тегами, рейтингами и временем доставки',
      'case.food.features.1': 'Модальное окно блюда с размерами и дополнениями и пересчётом цены на лету',
      'case.food.features.2': 'Выдвижная корзина с количеством, стоимостью доставки и итогом',
      'case.food.features.3': "Поиск, избранное и локальное оформление демо-заказа",
      'case.food.shot1': 'Лендинг и категории меню',
      'case.food.shot2': 'Рестораны с рейтингами и временем доставки',
      'case.food.shot3': 'Параметры блюда и пересчёт цены'
    }
  };

  Object.assign(translations.en,{"case.single":"Full case study","case.meta.role":"Implementation","case.all":"All projects","case.nexus.trial":"Open the chat","case.nexus.role":"Chat navigation and local storage","case.nexus.result":"Rename, pin or archive a conversation and restore it later. Chat replies and subscriptions are simulated.","case.nexus.shot2":"Workspace overview with local activity","case.nexus.shot3":"Chat history, search and archive","case.velocity.trial":"Compare cars","case.velocity.role":"Inventory filters and comparison logic","case.velocity.result":"Compare up to three models, explore their photos and calculate a monthly payment at a fixed rate. Enquiries stay on this device.","case.velocity.shot2":"Vehicle catalogue and filters","case.velocity.shot3":"Side-by-side comparison","case.travel.trial":"Plan a trip","case.travel.role":"Trip calendar and cost calculation","case.travel.result":"Explore four destinations on a map. The planner separates sample prices for selected dates from general destination estimates.","case.travel.shot2":"Map and destination guides","case.travel.shot3":"Trip calendar and estimated budget","case.cyber.trial":"Explore the markets","case.cyber.role":"Portfolio calculations and transaction history","case.cyber.result":"Simulated trades update fractional holdings, asset allocation and account history. The journal can be filtered and exported to CSV.","case.cyber.shot2":"Practice order screen","case.cyber.shot3":"Transaction history and filters","case.food.trial":"Browse restaurants","case.food.role":"Menu search and checkout flow","case.food.result":"Customise a dish, use TASTE10 for 10% off food, then follow or repeat a simulated order. No real delivery or payment takes place.","case.food.shot2":"Restaurant catalogue","case.food.shot3":"Coffee size and extras"});
  Object.assign(translations.ru,{"case.single":"Кейс целиком","case.meta.role":"Реализация","case.all":"Все проекты","case.nexus.trial":"Открыть чат","case.nexus.role":"Навигация по чатам и хранение данных","case.nexus.result":"Диалог можно переименовать, закрепить, отправить в архив и вернуть. Ответы чата и подписки имитируются.","case.nexus.shot2":"Обзор активности на устройстве","case.nexus.shot3":"История чатов, поиск и архив","case.velocity.trial":"Сравнить автомобили","case.velocity.role":"Фильтры каталога и логика сравнения","case.velocity.result":"Можно сравнить до трёх моделей, открыть фотографии и рассчитать платёж по фиксированной ставке. Запросы хранятся на устройстве.","case.velocity.shot2":"Каталог и фильтры","case.velocity.shot3":"Сравнение характеристик","case.travel.trial":"Спланировать поездку","case.travel.role":"Календарь поездки и расчёт расходов","case.travel.result":"На карте доступны четыре направления. В календаре стоимость выбранных услуг и ориентировочный бюджет направления показаны отдельно.","case.travel.shot2":"Карта и гиды по направлениям","case.travel.shot3":"Календарь и расчёт бюджета","case.cyber.trial":"Открыть рынки","case.cyber.role":"Расчёты портфеля и журнал операций","case.cyber.result":"Учебные сделки обновляют дробные позиции, структуру портфеля и историю счёта. Журнал можно фильтровать и выгружать в CSV.","case.cyber.shot2":"Учебная заявка","case.cyber.shot3":"История операций и фильтры","case.food.trial":"Выбрать ресторан","case.food.role":"Поиск по меню и оформление заказа","case.food.result":"Выберите добавки, примените TASTE10 для скидки 10% на блюда и проследите за статусом демо-заказа. Его можно повторить. Оплата и доставка имитируются.","case.food.shot2":"Каталог ресторанов","case.food.shot3":"Объём и добавки для кофе"});
  Object.assign(translations.en,{"case.nexus.hint":"Start a conversation, then rename or archive it.","case.velocity.hint":"Choose two listings and compare the highlighted specifications.","case.travel.hint":"Select Kyoto on the map, then search for a hotel and add it to your budget.","case.cyber.hint":"Buy half a share in the simulator and check the journal.","case.food.hint":"Search for a flat white, choose your milk and try TASTE10."});
  Object.assign(translations.ru,{"case.nexus.hint":"Начните диалог, затем переименуйте его или отправьте в архив.","case.velocity.hint":"Выберите два автомобиля и сравните выделенные характеристики.","case.travel.hint":"Выберите Киото на карте, найдите отель и добавьте его в бюджет.","case.cyber.hint":"Купите половину акции в симуляторе и проверьте запись в журнале.","case.food.hint":"Найдите флэт уайт, выберите молоко и примените промокод TASTE10."});
  const LANG_KEY = 'ng-lang';
  const THEME_KEY = 'ng-theme';
  const PAGE_RAW = document.body.getAttribute('data-page');
  const PAGE = PAGE_RAW === 'projects' || PAGE_RAW === '404' ? PAGE_RAW : 'home';

  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const preferredLanguage = browserLanguages.find((language) => /^(ru|en)(?:-|$)/i.test(language || ''));
  let currentLang = /^ru(?:-|$)/i.test(preferredLanguage || '') ? 'ru' : 'en';
  try {
    const storedLang = localStorage.getItem(LANG_KEY);
    if (storedLang === 'en' || storedLang === 'ru') currentLang = storedLang;
  } catch (error) { /* storage unavailable */ }

  const t = (key) => (translations[currentLang] && translations[currentLang][key]);

  // ---------- Theme ----------
  const themeToggle = $('.theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const systemLight = window.matchMedia('(prefers-color-scheme: light)');

  const getTheme = () => (htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  function updateThemeUI() {
    const isLight = getTheme() === 'light';
    if (themeMeta) themeMeta.setAttribute('content', isLight ? '#f7f3ff' : '#0f0a1b');
    if (!themeToggle) return;
    themeToggle.setAttribute('aria-pressed', String(isLight));
    const label = $('.theme-toggle-label', themeToggle);
    if (label) label.textContent = t(isLight ? 'theme.light' : 'theme.dark') || '';
  }

  function setTheme(theme, persist = true) {
    htmlEl.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (error) { /* storage unavailable */ }
    }
    updateThemeUI();
  }

  themeToggle?.addEventListener('click', () => {
    setTheme(getTheme() === 'light' ? 'dark' : 'light');
  });

  const onMediaChange = (mediaQuery, handler) => {
    if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', handler);
    else if (mediaQuery.addListener) mediaQuery.addListener(handler);
  };

  const hasStoredTheme = () => {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      return stored === 'light' || stored === 'dark';
    } catch (error) {
      return false;
    }
  };

  if (!htmlEl.getAttribute('data-theme')) {
    setTheme(hasStoredTheme() ? localStorage.getItem(THEME_KEY) : (systemLight.matches ? 'light' : 'dark'), false);
  }

  onMediaChange(systemLight, (event) => {
    if (!hasStoredTheme()) setTheme(event.matches ? 'light' : 'dark', false);
  });

  // ---------- Mobile navigation ----------
  const menuToggle = $('.menu-toggle');
  const mobileNav = $('#mobile-nav');

  function updateMenuLabel() {
    if (!menuToggle) return;
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open') || (open ? 'Close navigation' : 'Open navigation'));
  }

  function setMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
    updateMenuLabel();
  }

  menuToggle?.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  $$('a', mobileNav || document.createElement('div')).forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav && !mobileNav.hidden) {
      setMenu(false);
      menuToggle?.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (mobileNav && !mobileNav.hidden && !event.target.closest('.site-header')) setMenu(false);
  });

  const desktopMedia = window.matchMedia('(min-width: 821px)');
  onMediaChange(desktopMedia, (event) => {
    if (event.matches) setMenu(false);
  });

  // ---------- Toast ----------
  const toast = $('.toast');
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 4500);
  }

  // ---------- Copy email ----------
  const copyButton = $('.copy-email');

  copyButton?.addEventListener('click', async () => {
    let message = t('contact.email.copied') || 'Email copied.';
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(EMAIL);
    } catch (error) {
      message = t('contact.email.copyFallback') || `Please copy the address manually: ${EMAIL}`;
    }
    showToast(message);
  });

  // ---------- Contact form ----------
  const contactForm = $('.contact-form');
  const formStatus = contactForm ? $('.form-status', contactForm) : null;
  const formNote = contactForm ? $('.form-note', contactForm) : null;
  const submitButton = contactForm ? $('.form-submit', contactForm) : null;
  const submitLabel = submitButton ? $('.button-label', submitButton) : null;
  const formEndpoint = contactForm ? (contactForm.getAttribute('data-endpoint') || '').trim() : '';
  const endpointReady = /^https:\/\/\S+$/i.test(formEndpoint) && !/YOUR_FORM_ID|example\.com/i.test(formEndpoint);
  let formStatusState = null;

  if (formNote) {
    formNote.setAttribute('data-i18n', endpointReady ? 'contact.form.noteRemote' : 'contact.form.note');
    // Keep the visible English note in sync on the first paint as well, when
    // the other translation rewrites are skipped to save DOM work.
    if (currentLang === 'en') {
      const noteText = translations.en[formNote.getAttribute('data-i18n')];
      if (noteText) formNote.textContent = noteText;
    }
  }

  function renderFormStatus() {
    if (!formStatus) return;
    formStatus.className = 'form-status' + (formStatusState ? ` is-${formStatusState.type}` : '');
    formStatus.innerHTML = formStatusState ? (t(formStatusState.key) || '') : '';
  }

  function setFormStatus(key, type) {
    formStatusState = key ? { key, type } : null;
    renderFormStatus();
  }

  function setSubmitLabel(key, fallback) {
    if (submitLabel) submitLabel.textContent = t(key) || fallback || submitLabel.textContent;
  }

  contactForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      setFormStatus('contact.form.required', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus('contact.form.invalidEmail', 'error');
      return;
    }

    // Default mode: no third-party endpoint is configured, so prepare a real
    // email in the visitor's mail app. Never pretend the message was sent.
    if (!endpointReady) {
      const subject = encodeURIComponent(`Portfolio inquiry — ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      setFormStatus('contact.form.mailto', 'info');
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    if (submitButton) submitButton.disabled = true;
    setSubmitLabel('contact.form.sending', 'Sending…');
    setFormStatus('contact.form.sendingStatus', 'info');

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      contactForm.reset();
    document.dispatchEvent(new CustomEvent('portfolio:contact-success'));
      setFormStatus('contact.form.success', 'success');
    } catch (error) {
      setFormStatus('contact.form.error', 'error');
    } finally {
      if (submitButton) submitButton.disabled = false;
      setSubmitLabel('contact.form.send', 'Send message');
      renderFormStatus();
    }
  });

  // ---------- i18n ----------
  function setMeta(attribute, name, content) {
    const node = $(`meta[${attribute}="${name}"]`);
    if (node) node.setAttribute('content', content);
  }

  function applyLang(lang, options = {}) {
    const { persist = true, rewrite = true } = options;
    currentLang = lang === 'ru' ? 'ru' : 'en';
    $$('[data-cv-link]').forEach((link) => { link.href = 'assets/cv/neon-ghost-' + currentLang + '.pdf'; });
    htmlEl.lang = currentLang;
    htmlEl.setAttribute('data-lang', currentLang);
    if (persist) {
      try { localStorage.setItem(LANG_KEY, currentLang); } catch (error) { /* storage unavailable */ }
    }

    const dict = translations[currentLang] || {};

    // On first load the markup is already English, so rewriting every
    // translated node would be wasted DOM work (and would restart animations).
    if (rewrite) {
      $$('[data-i18n]').forEach((el) => {
        const value = dict[el.getAttribute('data-i18n')];
        if (value !== undefined) el.innerHTML = value;
      });

      $$('[data-i18n-placeholder]').forEach((el) => {
        const value = dict[el.getAttribute('data-i18n-placeholder')];
        if (value !== undefined) el.setAttribute('placeholder', value);
      });

      $$('[data-i18n-aria]').forEach((el) => {
        const value = dict[el.getAttribute('data-i18n-aria')];
        if (value !== undefined) el.setAttribute('aria-label', value);
      });

      $$('[data-i18n-alt]').forEach((el) => {
        const value = dict[el.getAttribute('data-i18n-alt')];
        if (value !== undefined) el.setAttribute('alt', value);
      });
    }

    const single=document.body.dataset.single;
    if(single){dict['case.meta.title']=document.querySelector('h1').textContent+' · Neon Ghost';dict['case.meta.desc']=dict['case.'+single+'.result']}
    document.querySelectorAll('.try-case,.demo-link').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',currentLang);a.href=u.href});
    const titleKey = PAGE === 'projects' ? 'case.meta.title' : PAGE === '404' ? 'notfound.meta.title' : 'meta.title';
    const descKey = PAGE === 'projects' ? 'case.meta.desc' : PAGE === '404' ? 'notfound.meta.desc' : 'meta.desc';
    if (dict[titleKey]) {
      document.title = dict[titleKey];
      setMeta('property', 'og:title', dict[titleKey]);
      setMeta('name', 'twitter:title', dict[titleKey]);
    }
    if (dict[descKey]) {
      setMeta('name', 'description', dict[descKey]);
      setMeta('property', 'og:description', dict[descKey]);
      setMeta('name', 'twitter:description', dict[descKey]);
    }
    setMeta('property', 'og:locale', currentLang === 'ru' ? 'ru_RU' : 'en_US');

    $$('#year').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
    updateThemeUI();
    updateMenuLabel();
    renderFormStatus();
  }

  const langSwitch = $('.lang-switch');
  langSwitch?.addEventListener('click', () => {
    applyLang(currentLang === 'en' ? 'ru' : 'en');
  });

  // ---------- Reveal animations ----------
  const revealTargets = $$('[data-reveal-group], [data-reveal-item]');
  if (revealTargets.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // ---------- Active section in navigation ----------
  const navLinks = $$('.desktop-nav a');
  const observedSections = $$('#top, #work, #about, #expertise, #process, #contact');
  if ('IntersectionObserver' in window && observedSections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const href = link.getAttribute('href') || '';
          if (href.startsWith('#') && link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
          else if (href.startsWith('#')) link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-18% 0px -55% 0px' });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  // ---------- Active case in the case-studies nav ----------
  const caseNavLinks = $$('.case-nav a');
  const caseCards = $$('.case-card[id]');
  if ('IntersectionObserver' in window && caseNavLinks.length && caseCards.length) {
    const setActiveCase = (id) => {
      caseNavLinks.forEach((link) => {
        if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const caseObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveCase(entry.target.id);
      });
    }, { rootMargin: '-22% 0px -68% 0px' });
    caseCards.forEach((card) => caseObserver.observe(card));
  }

  // ---------- Subtle hero parallax (fine pointers only) ----------
  const heroArt = $('.hero-art');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (heroArt && finePointer.matches && !reducedMotion.matches) {
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    document.addEventListener('pointermove', (event) => {
      if (window.innerWidth <= 1100) return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 6;
      targetY = (event.clientY / window.innerHeight - 0.5) * 6;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        heroArt.style.setProperty('--px', `${targetX.toFixed(2)}px`);
        heroArt.style.setProperty('--py', `${targetY.toFixed(2)}px`);
      });
    }, { passive: true });
  }

  // ---------- Header scroll state ----------
  const header = $('.site-header');
  if (header) {
    let ticking = false;
    const updateHeader = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    // Deferred so the first scroll-position read never forces a layout
    // while the document is still being parsed and styled.
    window.requestAnimationFrame(updateHeader);
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateHeader();
        ticking = false;
      });
    }, { passive: true });
  }

  // ---------- Cross-tab sync ----------
  window.addEventListener('storage', (event) => {
    if (event.key === THEME_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      setTheme(event.newValue, false);
    }
    if (event.key === LANG_KEY && (event.newValue === 'en' || event.newValue === 'ru') && event.newValue !== currentLang) {
      applyLang(event.newValue, { persist: false });
    }
  });

  // ---------- Screenshot viewer ----------
  const lightbox = $('#screenshot-lightbox');
  if (lightbox && typeof lightbox.showModal === "function") {
    const image = $('.lightbox-image', lightbox);
    const caption = $('.lightbox-caption', lightbox);
    const viewport = $('.lightbox-viewport', lightbox);
    const zoom = $('.lightbox-zoom', lightbox);
    const close = $('.lightbox-close', lightbox);
    let trigger = null;
    const setZoom = (enabled) => {
      lightbox.classList.toggle('is-zoomed', enabled);
      zoom.setAttribute('aria-pressed', String(enabled));
      zoom.setAttribute('data-i18n', enabled ? 'gallery.zoomOut' : 'gallery.zoomIn');
      zoom.textContent = t(enabled ? 'gallery.zoomOut' : 'gallery.zoomIn');
      viewport.scrollTo(0, 0);
    };
    $$('.screenshot-trigger').forEach((link) => link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const original = $('img', link);
      if (!original) return;
      event.preventDefault();
      trigger = link;
      image.src = link.href;
      image.alt = original.alt;
      caption.textContent = original.alt;
      setZoom(false);
      lightbox.showModal();
      close.focus();
    }));
    zoom.addEventListener('click', () => setZoom(zoom.getAttribute('aria-pressed') !== 'true'));
    close.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('close', () => {
      image.removeAttribute('src');
      trigger?.focus();
      trigger = null;
    });
  }
  // ---------- Init ----------
  updateThemeUI();
  applyLang(currentLang, { persist: false, rewrite: currentLang !== 'en' });
})();
