const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !open;
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenu(false);
});

const desktopMedia = window.matchMedia('(min-width: 761px)');
desktopMedia.addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

document.querySelector('#year').textContent = new Date().getFullYear();

// ---------- i18n ----------
const translations = {
  en: {
    'brand.caption': 'Independent digital creator',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.expertise': 'Expertise',
    'contact.short': "Let’s talk",
    'lang.current': 'EN',
    'hero.availability': 'Open to new collaborations',
    'hero.title': 'Digital craft.<br>Human feeling.',
    'hero.description': "I’m Neon Ghost. I design and build expressive web experiences where a clear idea meets an interface you want to explore.",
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
    'projects.velocity.tag': 'Automotive marketplace',
    'projects.velocity.title': 'VELOCITY',
    'projects.velocity.desc': 'Automotive discovery with a quieter kind of luxury.',
    'projects.velocity.tags.0': 'Web design',
    'projects.velocity.tags.1': 'Marketplace',
    'projects.velocity.tags.2': 'Interactive prototype',
    'projects.velocity.label': 'A considered collection.',
    'projects.velocity.cta': 'Find what moves you.',
    'projects.travel.tag': 'Travel discovery',
    'projects.travel.title': 'TRAVELVERSE',
    'projects.travel.desc': 'A little curiosity. A whole new horizon.',
    'projects.travel.tags.0': 'Travel',
    'projects.travel.tags.1': 'Interactive prototype',
    'projects.travel.strong': 'Take the<br>long way.',
    'projects.travel.span': 'Somewhere unforgettable.',
    'projects.cyber.tag': 'Fintech dashboard',
    'projects.cyber.title': 'CYBERBANK',
    'projects.cyber.desc': 'Complex information, made clear.',
    'projects.cyber.tags.0': 'Dashboard',
    'projects.cyber.tags.1': 'Interactive prototype',
    'projects.cyber.label': 'Total balance',
    'projects.cyber.overview': 'Portfolio overview',
    'projects.food.tag': 'Food delivery',
    'projects.food.title': 'FOODORA',
    'projects.food.desc': 'From a craving to a personalised cart.',
    'projects.food.tags.0': 'E-commerce',
    'projects.food.tags.1': 'Interactive prototype',
    'projects.food.word': 'Good food.<br>Good mood.',
    'about.kicker': 'The person behind the pixels',
    'about.title': 'Good design is<br>more than a look.',
    'about.desc1': "It’s how a page flows. How a button responds. How quickly someone finds what they came for.",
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
    'contact.availability': "Let’s make something worth exploring",
    'contact.title': 'Your next idea.<br>Our next conversation.',
    'contact.desc': 'A new website, a better interface, or something that doesn’t quite have a name yet. I’d love to hear it.',
    'contact.telegram': 'Talk on Telegram',
    'contact.email.label': 'Prefer email?',
    'contact.email.address': 'titanik11990@gmail.com',
    'contact.email.copy': 'Copy email',
    'contact.note': 'No forms. No lost messages.<br>Just a direct conversation.',
    'footer.copy': 'Made with intention. © <span id="year">2026</span> Neon Ghost.',
    'footer.top': 'Back to top',
    'theme.toggle': 'Toggle theme',
    'case.kicker': 'Selected case studies',
    'case.title': 'Behind the work',
    'case.desc': 'Each project below is a frontend concept with interactive prototype. Open a case to see the task, my role, the stack, and links to the live demo and source code.',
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
    'case.food.solution': 'The solution: restaurant cards with tags and ratings, dish modal with size/extra selection and live price recalculation, cart drawer with quantity controls, and keyboard shortcuts ( / to search, Escape to close).',
    'contact.form': 'Send a message',
    'contact.form.name': 'Your name',
    'contact.form.email': 'Your email',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send message',
    'contact.form.note': 'Sent via Formspree — no spam, no forms backend required.',
    'contact.email.direct': 'Or write directly:'
  },
  ru: {
    'brand.caption': 'Независимый цифровой дизайнер',
    'nav.work': 'Работа',
    'nav.about': 'Обо мне',
    'nav.expertise': 'Экспертиза',
    'contact.short': 'Связаться',
    'lang.current': 'RU',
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
    'projects.velocity.tag': 'Автомобильная маркетплейс-платформа',
    'projects.velocity.title': 'VELOCITY',
    'projects.velocity.desc': 'Открытие автомобилей с более тихой роскошью.',
    'projects.velocity.tags.0': 'Веб-дизайн',
    'projects.velocity.tags.1': 'Маркетплейс',
    'projects.velocity.tags.2': 'Интерактивный прототип',
    'projects.velocity.label': 'Подборная коллекция.',
    'projects.velocity.cta': 'Найдите то, что тронет вас.',
    'projects.travel.tag': 'Поиск путешествий',
    'projects.travel.title': 'TRAVELVERSE',
    'projects.travel.desc': 'Немного любопытства. Целый новый горизонт.',
    'projects.travel.tags.0': 'Путешествия',
    'projects.travel.tags.1': 'Интерактивный прототип',
    'projects.travel.strong': 'Проезжайте<br>длинным путём.',
    'projects.travel.span': 'Куда-то незабываемое.',
    'projects.cyber.tag': 'Финтеч-дашборд',
    'projects.cyber.title': 'CYBERBANK',
    'projects.cyber.desc': 'Сложная информация, сделанная понятной.',
    'projects.cyber.tags.0': 'Дашборд',
    'projects.cyber.tags.1': 'Интерактивный прототип',
    'projects.cyber.label': 'Общий баланс',
    'projects.cyber.overview': 'Обзор портфеля',
    'projects.food.tag': 'Доставка еды',
    'projects.food.title': 'FOODORA',
    'projects.food.desc': 'От желания до персонализированной корзины.',
    'projects.food.tags.0': 'Электронная коммерция',
    'projects.food.tags.1': 'Интерактивный прототип',
    'projects.food.word': 'Хорошая еда.<br>Хорошее настроение.',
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
    'contact.availability': 'Давайте создадим нечто, ради чего стоит исследовать',
    'contact.title': 'Ваша следующая идея.<br>Наш следующий разговор.',
    'contact.desc': 'Новый веб-сайт, более качественный интерфейс или нечто, что пока не имеет названия. Я с удовольствием вас выслушаю.',
    'contact.telegram': 'Написать в Telegram',
    'contact.email.label': 'Предпочитаете email?',
    'contact.email.address': 'titanik11990@gmail.com',
    'contact.email.copy': 'Скопировать email',
    'contact.note': 'Без форм. Без потерянных сообщений.<br>Просто прямой разговор.',
    'footer.copy': 'Сделано с заботой. © <span id="year">2026</span> Neon Ghost.',
    'footer.top': 'Наверх',
    'theme.toggle': 'Сменить тему',
    'case.kicker': 'Выбранные кейсы',
    'case.title': 'За кулисами работ',
    'case.desc': 'Каждый проект ниже — фронтенд-концепт с интерактивным прототипом. Откройте кейс, чтобы увидеть задачу, мою роль, стек и ссылки на живую демо и исходный код.',
    'case.meta.role': 'Роль',
    'case.meta.stack': 'Стек',
    'case.meta.type': 'Тип',
    'case.live': 'Открыть демо',
    'case.nexus.role': 'Дизайн продукта · Frontend',
    'case.nexus.stack': 'HTML · CSS · JavaScript',
    'case.nexus.type': 'Интерактивный прототип',
    'case.nexus.challenge': 'Задача: создать рабочее пространство с ИИ, которое чувствуется как одна орбита, а не разрозненные инструменты — чат, генерация изображений, помощник по коду, документы, биллинг и командная палитра в одном интерфейсе.',
    'case.nexus.solution': 'Решение: лендинг плюс кабинет с боковой навигацией, локальной историей чата, командной палитрой (⌘K), метриками использования и бумажным биллингом. Все взаимодействия только на фронтенде; настоящий ИИ и платежи требуют бэкенда.',
    'case.velocity.role': 'Веб-дизайн · Маркетплейс',
    'case.velocity.stack': 'HTML · CSS · JavaScript',
    'case.velocity.type': 'Интерактивный прототип',
    'case.velocity.challenge': 'Задача: курируемая маркетплейс-платформа автомобилей, где фильтрация по марке, цене, году, типу кузова и топливу работает мгновенно, а избранное сохраняется в браузере.',
    'case.velocity.solution': 'Решение: расширенный поиск с разворачиваемыми фильтрами, избранные автомобили в localStorage, адаптивная навигация с мобильным меню и тост-уведомлениями при каждом действии.',
    'case.travel.role': 'Путешествия · Интерактивный прототип',
    'case.travel.stack': 'HTML · CSS · JavaScript',
    'case.travel.type': 'Интерактивный прототип',
    'case.travel.challenge': 'Задача: сервис поиска путешествий, где пользователи могут просматривать направления по категориям, сохранять места в личный планировщик и видеть оценочную стоимость поездки.',
    'case.travel.solution': 'Решение: сетка направлений с фильтрами по категориям (Пляж, Горы, Город, Приключения), сохранение/удаление мест, планировщик поездок с расчётом общей стоимости и перемешивание поездок.',
    'case.cyber.role': 'Дашборд · Интерактивный прототип',
    'case.cyber.stack': 'HTML · CSS · JavaScript',
    'case.cyber.type': 'Интерактивный прототип',
    'case.cyber.challenge': 'Задача: финтех-дашборд, где портфель, рынки, транзакции и бумажная торговля помещаются в одном интерфейсе с боковой навигацией без перегрузки пользователя.',
    'case.cyber.solution': 'Решение: переключение представлений между Dashboard, Markets, Portfolio, Transactions и Security; бумажная торговля с выбором актива и оформлением заказа; переключатели безопасности с тост-обратной связью.',
    'case.food.role': 'Электронная коммерция · Интерактивный прототип',
    'case.food.stack': 'HTML · CSS · JavaScript',
    'case.food.type': 'Интерактивный прототип',
    'case.food.challenge': 'Задача: маркетплейс доставки еды с категориями ресторанов, кастомизацией блюд (размер, дополнения), корзиной с промежуточной суммой/доставкой/итогом и поиском.',
    'case.food.solution': 'Решение: карточки ресторанов с тегами и рейтингами, модальное окно блюда с выбором размера/дополнений и пересчётом цены в реальном времени, выдвижная корзина с управлением количеством, клавиатурные сокращения (/ для поиска, Escape для закрытия).',
    'contact.form': 'Отправить сообщение',
    'contact.form.name': 'Ваше имя',
    'contact.form.email': 'Ваш email',
    'contact.form.message': 'Сообщение',
    'contact.form.send': 'Отправить',
    'contact.form.note': 'Отправляется через Formspree — без спама и без бэкенда форм.',
    'contact.email.direct': 'Или напишите напрямую:'
  }
};

const LANG_KEY = 'ng-lang';
let currentLang = localStorage.getItem(LANG_KEY) || 'en';

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  localStorage.setItem(LANG_KEY, lang);

  const current = document.querySelector('.lang-current');
  if (current) current.textContent = lang === 'ru' ? 'RU' : 'EN';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = translations[lang] && translations[lang][key];
    if (value === undefined) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = value;
    } else {
      el.innerHTML = value;
    }
  });

  const yearSpan = document.querySelector('#year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
}

const langSwitch = document.querySelector('.lang-switch');
langSwitch.addEventListener('click', () => {
  applyLang(currentLang === 'en' ? 'ru' : 'en');
});

// Initialize language
applyLang(currentLang);

// ---------- Copy email ----------
const copyButton = document.querySelector('.copy-email');
const toast = document.querySelector('.toast');
let toastTimeout;

if (copyButton) {
  copyButton.addEventListener('click', async () => {
  let messageKey = currentLang === 'ru'
    ? 'Email скопирован. Давайте начнём разговор.'
    : 'Email copied. Let’s start a conversation.';
  let fallbackKey = currentLang === 'ru'
    ? 'Пожалуйста, выделите и скопируйте адрес электронной почты, или нажмите на него, чтобы открыть почтовое приложение.'
    : 'Please select and copy the email address, or click it to open your email app.';
  let message = messageKey;
  try {
    await navigator.clipboard.writeText('titanik11990@gmail.com');
  } catch {
    message = fallbackKey;
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 4500);
  });
}

// ---------- Reveal animations ----------
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '-12% 0px -45% 0px' });

  document.querySelectorAll('[data-reveal-group], [data-reveal-item]').forEach((el) => {
    observer.observe(el);
  });

  const navLinks = document.querySelectorAll('.desktop-nav a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-18% 0px -55% 0px' });

  document.querySelectorAll('#top, #work, #about, #expertise, #contact').forEach((section) => {
    sectionObserver.observe(section);
  });
}

// ---------- Subtle hero parallax on mousemove ----------
const heroArt = document.querySelector('.hero-art');
if (heroArt) {
  document.addEventListener('pointermove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 14;
    const y = (event.clientY / window.innerHeight - 0.5) * 14;
    heroArt.style.transform = `translate3d(${x * 0.4}px, ${y * 0.4}px, 0)`;
  });
}

// ---------- Header scroll shadow ----------
const header = document.querySelector('.site-header');
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      if (window.scrollY > 40) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
      ticking = false;
    });
    ticking = true;
  }
});

// ---------- Theme toggle ----------
const THEME_KEY = 'ng-theme';
const themeToggle = document.querySelector('.theme-toggle');
const htmlEl = document.documentElement;

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const pressed = theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(pressed));
  themeToggle.querySelector('.theme-icon').textContent = pressed ? '☀️' : '🌙';
}

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
  applyTheme('light');
} else {
  applyTheme('dark');
}

themeToggle.addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});
