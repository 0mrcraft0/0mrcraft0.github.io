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
      'meta.desc': 'Independent digital designer and frontend developer. Expressive web experiences where a clear idea meets an interface you want to explore.',
      'brand.caption': 'Independent digital creator',
      'nav.work': 'Work',
      'nav.about': 'About',
      'nav.expertise': 'Expertise',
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
      'hero.explore': 'Explore my work',
      'hero.contact': 'Have something in mind?',
      'hero.note': 'From the first sketch<br>to the last interaction.',
      'hero.chip': 'Designed to feel<br><strong>a little different.</strong>',
      'hero.caption': 'Clarity, with character.',
      'hero.bottom.left': 'Design-minded. Detail-driven.',
      'hero.bottom.right': 'Scroll to discover',
      'work.kicker': 'A few things I’ve built',
      'work.title': 'Selected work',
      'work.subtitle': 'Five different worlds.<br>The same attention to detail.',
      'work.footnote': 'Independent concept projects. Visual covers are custom illustrations; open a project to explore the live frontend demo.',
      'projects.code': 'Code ↗',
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
      'case.meta.title': 'Case studies — Neon Ghost',
      'case.meta.desc': 'Detailed case studies of Neon Ghost projects: NEXUS, VELOCITY, TRAVELVERSE, CYBERBANK and FOODORA — challenge, role, stack, live demos and source code.',
      'case.kicker': 'Selected case studies',
      'case.title': 'Behind the work',
      'case.listTitle': 'Case studies',
      'case.desc': 'Each project below is a frontend concept with an interactive prototype. Every card covers the challenge, my role, the stack, and links to the live demo and source code.',
      'case.meta.role': 'Role',
      'case.meta.stack': 'Stack',
      'case.meta.type': 'Type',
      'case.live': 'Open live demo',
      'case.nexus.role': 'Product design · Frontend',
      'case.nexus.stack': 'HTML · CSS · JavaScript',
      'case.nexus.type': 'Interactive prototype',
      'case.nexus.challenge': 'The challenge: build an AI workspace that feels like one orbit instead of disconnected tools — chat, image generation, code assistant, documents, billing, and command palette in a single interface.',
      'case.nexus.solution': 'The solution: a landing page plus a dashboard with sidebar navigation, local chat history, command palette (⌘K), usage metrics, and paper billing. All interactions are frontend-only; real AI and payments require a backend.',
      'case.velocity.role': 'Web design · Marketplace',
      'case.velocity.stack': 'HTML · CSS · JavaScript',
      'case.velocity.type': 'Interactive prototype',
      'case.velocity.challenge': 'The challenge: a curated car marketplace where filtering by make, price, year, body type, and fuel works instantly, with favourites saved in the browser.',
      'case.velocity.solution': 'The solution: advanced search with collapsible filters, favourite cars stored in localStorage, responsive navigation with mobile menu, and toast notifications for every action.',
      'case.travel.role': 'Travel · Interactive prototype',
      'case.travel.stack': 'HTML · CSS · JavaScript',
      'case.travel.type': 'Interactive prototype',
      'case.travel.challenge': 'The challenge: a travel discovery experience where users can browse destinations by category, save places to a personal planner, and see an estimated trip value.',
      'case.travel.solution': 'The solution: destination grid with category filters (Beach, Mountain, City, Adventure), save/unsave places, trip planner with total value calculation, and shuffle trips.',
      'case.cyber.role': 'Dashboard · Interactive prototype',
      'case.cyber.stack': 'HTML · CSS · JavaScript',
      'case.cyber.type': 'Interactive prototype',
      'case.cyber.challenge': 'The challenge: a fintech dashboard where portfolio, markets, transactions, and paper trading fit in one sidebar-navigated interface without overwhelming the user.',
      'case.cyber.solution': 'The solution: view switching between Dashboard, Markets, Portfolio, Transactions, and Security; paper trading with asset selection and order placement; security toggles with toast feedback.',
      'case.food.role': 'E-commerce · Interactive prototype',
      'case.food.stack': 'HTML · CSS · JavaScript',
      'case.food.type': 'Interactive prototype',
      'case.food.challenge': 'The challenge: a food delivery marketplace with restaurant categories, dish customisation (size, extras), cart with subtotal/delivery/total, and search.',
      'case.food.solution': 'The solution: restaurant cards with tags and ratings, dish modal with size/extra selection and live price recalculation, cart drawer with quantity controls, and keyboard shortcuts ( / to search, Escape to close).'
    },
    ru: {
      'skip': 'Перейти к содержанию',
      'meta.title': 'Neon Ghost — цифровой дизайн и frontend-разработка',
      'meta.desc': 'Независимый цифровой дизайнер и frontend-разработчик. Выразительные веб-опыты, где чёткая идея встречается с интерфейсом, который хочется исследовать.',
      'brand.caption': 'Независимый цифровой дизайнер',
      'nav.work': 'Работа',
      'nav.about': 'Обо мне',
      'nav.expertise': 'Экспертиза',
      'nav.cases': 'Кейсы',
      'menu.open': 'Открыть навигацию',
      'menu.close': 'Закрыть навигацию',
      'lang.switch': 'Сменить язык: RU',
      'lang.current': 'RU',
      'theme.light': 'Светлая тема',
      'theme.dark': 'Тёмная тема',
      'contact.short': 'Связаться',
      'hero.availability': 'Открыт к новым проектам',
      'hero.title': 'Цифровое ремесло.<br>Человеческий подход.',
      'hero.description': 'Я — Neon Ghost. Я проектирую и разрабатываю выразительные веб-опыты, где чёткая идея встречается с интерфейсом, который хочется исследовать.',
      'hero.explore': 'Посмотреть работы',
      'hero.contact': 'Есть идея?',
      'hero.note': 'От первого эскиза<br>до последнего взаимодействия.',
      'hero.chip': 'Спроектировано так, чтобы<br><strong>ощущалось иначе.</strong>',
      'hero.caption': 'Ясность с характером.',
      'hero.bottom.left': 'Мыслим дизайном. Держим фокус на деталях.',
      'hero.bottom.right': 'Прокрутить к работам',
      'work.kicker': 'Несколько реализованных проектов',
      'work.title': 'Отобранные работы',
      'work.subtitle': 'Пять разных миров.<br>То же внимание к деталям.',
      'work.footnote': 'Концептуальные независимые проекты. Обложки — авторские иллюстрации; откройте проект, чтобы посмотреть живую демо-версию интерфейса.',
      'projects.code': 'Код ↗',
      'projects.nexus.tag': 'Рабочее пространство с ИИ',
      'projects.nexus.title': 'NEXUS',
      'projects.nexus.desc': 'Сосредоточенное пространство для мыслей, творчества и организации.',
      'projects.nexus.tags.0': 'Дизайн продукта',
      'projects.nexus.tags.1': 'Frontend',
      'projects.nexus.tags.2': 'Интерактивный прототип',
      'projects.nexus.case': 'Открыть кейс NEXUS',
      'projects.nexus.source': 'Исходный код NEXUS на GitHub',
      'projects.velocity.tag': 'Автомобильный маркетплейс',
      'projects.velocity.title': 'VELOCITY',
      'projects.velocity.desc': 'Открытие автомобилей с более тихой роскошью.',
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
      'projects.cyber.desc': 'Сложная информация, сделанная понятной.',
      'projects.cyber.tags.0': 'Дашборд',
      'projects.cyber.tags.1': 'Интерактивный прототип',
      'projects.cyber.label': 'Общий баланс',
      'projects.cyber.overview': 'Обзор портфеля',
      'projects.cyber.case': 'Открыть кейс CYBERBANK',
      'projects.cyber.source': 'Исходный код CYBERBANK на GitHub',
      'projects.food.tag': 'Доставка еды',
      'projects.food.title': 'FOODORA',
      'projects.food.desc': 'От желания до персонализированной корзины.',
      'projects.food.tags.0': 'Электронная коммерция',
      'projects.food.tags.1': 'Интерактивный прототип',
      'projects.food.word': 'Хорошая еда.<br>Хорошее настроение.',
      'projects.food.case': 'Открыть кейс FOODORA',
      'projects.food.source': 'Исходный код FOODORA на GitHub',
      'about.kicker': 'Человек за пикселями',
      'about.title': 'Хороший дизайн — это<br>не просто внешний вид.',
      'about.desc1': 'Это то, как течёт страница. Как реагирует кнопка. Как быстро человек находит то, зачем пришёл.',
      'about.desc2': 'Я объединяю дизайн и frontend-разработку, превращая идеи в обдуманные интерфейсы с чёткой точкой зрения. Меня волнуют детали, которые делают опыт естественным — не просто эффектным.',
      'about.github': 'Найдите меня на GitHub',
      'about.art.top': 'Любопытный ум.<br>Обдуманный подход.',
      'expertise.kicker': 'От идеи до взаимодействия',
      'expertise.title': 'Что я приношу',
      'expertise.subtitle': 'Маленький набор инструментов.<br>Много возможностей.',
      'expertise.items.0.title': 'Дизайн интерфейса',
      'expertise.items.0.desc': 'Сильное визуальное направление, продуманная иерархия и макеты, которые дают контенту место.',
      'expertise.items.0.detail': 'Визуальная идентичность · Макеты · UI-системы',
      'expertise.items.1.title': 'Frontend-разработка',
      'expertise.items.1.desc': 'Адаптивные веб-сайты, собранные с заботой, от самого маленького экрана до полноценного рабочего стола.',
      'expertise.items.1.detail': 'HTML · CSS · JavaScript',
      'expertise.items.2.title': 'Интерактивные опыты',
      'expertise.items.2.desc': 'Полезные взаимодействия, понятная обратная связь и детали, которые делают интерфейс законченным продуктом.',
      'expertise.items.2.detail': 'Прототипирование · Движение · Пользовательские потоки',
      'contact.availability': 'Давайте создадим то, что захочется исследовать',
      'contact.title': 'Ваша следующая идея.<br>Наш следующий разговор.',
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
      'case.meta.title': 'Кейсы проектов — Neon Ghost',
      'case.meta.desc': 'Подробные кейсы проектов Neon Ghost: NEXUS, VELOCITY, TRAVELVERSE, CYBERBANK и FOODORA — задача, роль, стек, живые демо и исходный код.',
      'case.kicker': 'Избранные кейсы',
      'case.title': 'За кулисами работ',
      'case.listTitle': 'Кейсы',
      'case.desc': 'Каждый проект ниже — фронтенд-концепт с интерактивным прототипом. В карточке — задача, моя роль, стек и ссылки на живую демо и исходный код.',
      'case.meta.role': 'Роль',
      'case.meta.stack': 'Стек',
      'case.meta.type': 'Тип',
      'case.live': 'Открыть демо',
      'case.nexus.role': 'Дизайн продукта · Frontend',
      'case.nexus.stack': 'HTML · CSS · JavaScript',
      'case.nexus.type': 'Интерактивный прототип',
      'case.nexus.challenge': 'Задача: создать рабочее пространство с ИИ, которое ощущается как одна орбита, а не разрозненные инструменты — чат, генерация изображений, помощник по коду, документы, биллинг и командная палитра в одном интерфейсе.',
      'case.nexus.solution': 'Решение: лендинг и кабинет с боковой навигацией, локальной историей чата, командной палитрой (⌘K), метриками использования и бумажным биллингом. Все взаимодействия только на фронтенде; настоящий ИИ и платежи требуют бэкенда.',
      'case.velocity.role': 'Веб-дизайн · Маркетплейс',
      'case.velocity.stack': 'HTML · CSS · JavaScript',
      'case.velocity.type': 'Интерактивный прототип',
      'case.velocity.challenge': 'Задача: курируемый маркетплейс автомобилей, где фильтрация по марке, цене, году, типу кузова и топливу работает мгновенно, а избранное сохраняется в браузере.',
      'case.velocity.solution': 'Решение: расширенный поиск с разворачиваемыми фильтрами, избранные автомобили в localStorage, адаптивная навигация с мобильным меню и тост-уведомления при каждом действии.',
      'case.travel.role': 'Путешествия · Интерактивный прототип',
      'case.travel.stack': 'HTML · CSS · JavaScript',
      'case.travel.type': 'Интерактивный прототип',
      'case.travel.challenge': 'Задача: сервис поиска путешествий, где пользователи могут просматривать направления по категориям, сохранять места в личный планировщик и видеть оценочную стоимость поездки.',
      'case.travel.solution': 'Решение: сетка направлений с фильтрами по категориям (Пляж, Горы, Город, Приключения), сохранение и удаление мест, планировщик поездок с расчётом общей стоимости и перемешивание поездок.',
      'case.cyber.role': 'Дашборд · Интерактивный прототип',
      'case.cyber.stack': 'HTML · CSS · JavaScript',
      'case.cyber.type': 'Интерактивный прототип',
      'case.cyber.challenge': 'Задача: финтех-дашборд, где портфель, рынки, транзакции и бумажная торговля помещаются в одном интерфейсе с боковой навигацией без перегрузки пользователя.',
      'case.cyber.solution': 'Решение: переключение представлений между Dashboard, Markets, Portfolio, Transactions и Security; бумажная торговля с выбором актива и оформлением заказа; переключатели безопасности с тост-обратной связью.',
      'case.food.role': 'Электронная коммерция · Интерактивный прототип',
      'case.food.stack': 'HTML · CSS · JavaScript',
      'case.food.type': 'Интерактивный прототип',
      'case.food.challenge': 'Задача: маркетплейс доставки еды с категориями ресторанов, кастомизацией блюд (размер, дополнения), корзиной с промежуточной суммой, доставкой и итогом, а также поиском.',
      'case.food.solution': 'Решение: карточки ресторанов с тегами и рейтингами, модальное окно блюда с выбором размера и дополнений и пересчётом цены в реальном времени, выдвижная корзина с управлением количеством и клавиатурные сокращения (/ для поиска, Escape для закрытия).'
    }
  };

  const LANG_KEY = 'ng-lang';
  const THEME_KEY = 'ng-theme';
  const PAGE = document.body.getAttribute('data-page') === 'projects' ? 'projects' : 'home';

  let currentLang = 'en';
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
    const icon = $('.theme-icon', themeToggle);
    const label = $('.theme-toggle-label', themeToggle);
    if (icon) icon.textContent = isLight ? '☀' : '☾';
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

  const desktopMedia = window.matchMedia('(min-width: 761px)');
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
    }

    const titleKey = PAGE === 'projects' ? 'case.meta.title' : 'meta.title';
    const descKey = PAGE === 'projects' ? 'case.meta.desc' : 'meta.desc';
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
  const observedSections = $$('#top, #work, #about, #expertise, #contact');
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

  // ---------- Init ----------
  updateThemeUI();
  applyLang(currentLang, { persist: false, rewrite: currentLang !== 'en' });
})();
