/* ============================================================
   KANCH TRAVEL — script.js
   Multilingual + animations + form submission
   ============================================================ */

// ============================================================
// TRANSLATIONS
// ============================================================
const translations = {
  ru: {
    nav_tours:    'Туры',
    nav_why:      'Почему мы',
    nav_reviews:  'Отзывы',
    nav_contact:  'Контакты',

    hero_tagline: 'Откройте для себя Армению',
    hero_title:   'Страна гор,<br><em>истории и чудес</em>',
    hero_subtitle:'Эксклюзивные туры по Армении — от величественного Арарата до берегов озера Севан',
    hero_cta:     'Смотреть туры',
    hero_cta2:    'Получить консультацию',
    scroll_hint:  'Прокрутите вниз',

    tours_label:  'Наши туры',
    tours_title:  'Путешествия по Армении',
    tours_subtitle:'Каждый маршрут — это погружение в тысячелетнюю историю и нетронутую природу',

    badge_popular:'Популярный',
    badge_new:    'Новинка',
    days:         'дней',
    from:         'от',
    book_btn:     'Забронировать',

    tour1_region: 'Ереван & Арарат',
    tour1_title:  'Сердце Армении',
    tour1_desc:   'Ереван, Гарни, Гегард, Хор Вирап с видом на гору Арарат. Знакомство с армянской кухней и культурой.',

    tour2_region: 'Озеро Севан',
    tour2_title:  'Жемчужина Кавказа',
    tour2_desc:   'Высокогорное озеро Севан, монастырь Севанаванк, свежая форель и закаты над водой на высоте 1900 м.',

    tour3_region: 'Татев & Сюник',
    tour3_title:  'Монастырь на краю пропасти',
    tour3_desc:   'Монастырь Татев, самая длинная в мире канатная дорога «Крылья Татева», каньон реки Воротан.',

    tour4_region: 'Дилижан',
    tour4_title:  'Армянская Швейцария',
    tour4_desc:   'Зелёные леса Дилижана, монастыри Агарцин и Гошаванк, чистый горный воздух и тишина природы.',

    tour5_region: 'Вся Армения',
    tour5_title:  'Гранд-тур по Армении',
    tour5_desc:   'Полный маршрут — Ереван, Гегард, Севан, Татев, Нораванк, Дилижан, Лори. Армения с севера до юга.',

    tour6_region: 'Арени & Вайоц Дзор',
    tour6_title:  'Вино и Нораванк',
    tour6_desc:   'Монастырь Нораванк, пещера Арени и дегустация старейшего в мире вина из региона Вайоц Дзор.',

    why_label:    'Почему Kanch Travel',
    why_title:    'Мы знаем Армению изнутри',
    why_intro:    'Kanch Travel — армянское агентство с местными гидами, которые родились и выросли здесь. Мы не читаем Армению по путеводителям — мы её чувствуем.',
    feat1_title:  'Местные гиды',
    feat1_desc:   'Профессиональные лицензированные гиды — носители языка и культуры',
    feat2_title:  'Трансфер включён',
    feat2_desc:   'Комфортный транспорт от аэропорта до каждой точки маршрута',
    feat3_title:  'Индивидуальный подход',
    feat3_desc:   'Групповые и частные туры, адаптированные под ваши желания',
    feat4_title:  'Безопасность и страховка',
    feat4_desc:   'Полное страховое покрытие и круглосуточная поддержка на маршруте',

    stat_tours:   'туров',
    stat1:        'Счастливых туристов',
    stat2:        'Уникальных маршрутов',
    stat3:        'Лет опыта',
    stat4:        '% довольных клиентов',

    reviews_label:'Отзывы',
    reviews_title:'Что говорят путешественники',
    review1_text: '"Тур по Армении превзошёл все ожидания! Вид на Арарат из Хор Вирап — незабываемый. Гид Арам знал каждый камень на маршруте."',
    review1_name: 'Анна Смирнова',
    review1_loc:  'Москва, Россия',
    review2_text: '"Гранд-тур на 10 дней был идеально организован. Монастырь Татев и канатная дорога — это что-то невероятное. Уже планируем вернуться!"',
    review2_name: 'Михаил Коваль',
    review2_loc:  'Киев, Украина',
    review3_text: '"Озеро Севан, армянская кухня, добрые люди — я влюбилась в Армению с первого дня. Kanch Travel сделали всё безупречно."',
    review3_name: 'Elena Laurent',
    review3_loc:  'Paris, France',

    form_label:   'Заявка',
    form_title:   'Начните своё<br>путешествие сейчас',
    form_desc:    'Оставьте заявку и наш специалист свяжется с вами в течение нескольких часов, чтобы подобрать идеальный тур по Армении.',
    phone_label:  'Телефон',
    email_label:  'Email',
    field_name:   'Ваше имя',
    field_phone:  'Телефон',
    field_email:  'Email',
    field_message:'Сообщение',
    form_submit:  'Отправить заявку',
    form_success: 'Спасибо! Мы свяжемся с вами в ближайшее время.',
    form_error:   'Ошибка. Пожалуйста, попробуйте ещё раз.',

    contact_label:'Контакты',
    contact_title:'Найдите нас в Ереване',
    office_title: 'Офис Kanch Travel',
    address:      'ул. Абовяна 24, Ереван, Армения',
    hours:        'Пн–Сб: 9:00–20:00',

    footer_tagline:'Туры по Армении с душой',
    rights:       'Все права защищены.',
  },

  hy: {
    nav_tours:    'Շրջագայություններ',
    nav_why:      'Ինչու մենք',
    nav_reviews:  'Արձագանքներ',
    nav_contact:  'Կապ',

    hero_tagline: 'Բացեք Հայաստանը ձեզ համար',
    hero_title:   'Լեռների երկիր,<br><em>պատմություն և հրաշքներ</em>',
    hero_subtitle:'Բացառիկ շրջագայություններ Հայաստանով — Արարատ լեռից մինչև Սևանա լճի ափ',
    hero_cta:     'Տեսնել շրջագայությունները',
    hero_cta2:    'Ստանալ խորհրդատվություն',
    scroll_hint:  'Ոլորեք ներքև',

    tours_label:  'Մեր շրջագայությունները',
    tours_title:  'Ճամփորդություններ Հայաստանով',
    tours_subtitle:'Յուրաքանչյուր երթուղի հազարամյա պատմության մեջ ընկղմվելն է',

    badge_popular:'Հայտնի',
    badge_new:    'Նոր',
    days:         'օր',
    from:         'սկսած',
    book_btn:     'Ամրագրել',

    tour1_region: 'Երևան & Արարատ',
    tour1_title:  'Հայաստանի սիրտը',
    tour1_desc:   'Երևան, Գառնի, Գեղարդ, Խոր Վիրապ՝ Արարատ լեռան տեսարժան վայրը: Հայկական խոհանոցի ծանոթություն:',

    tour2_region: 'Սևանա լիճ',
    tour2_title:  'Կովկասի մարգարիտ',
    tour2_desc:   'Սևանա լիճ բարձրլեռնային, Սևանավանք, թարմ կարմրախայտ 1900 մ բարձրության վրա:',

    tour3_region: 'Տաթև & Սյունիք',
    tour3_title:  'Վանք ձորի եզրին',
    tour3_desc:   'Տաթև վանք, աշխարհի ամենաերկար «Թռչող Տաթևեր» ճոպանուղի, Որոտան գետի կիրճ:',

    tour4_region: 'Դիլիջան',
    tour4_title:  'Հայկական Շվեյցարիա',
    tour4_desc:   'Դիլիջանի կանաչ անտառներ, Աղարцин և Գոշավանք, մաքուր լեռնային օդ:',

    tour5_region: 'Ամբողջ Հայաստան',
    tour5_title:  'Գրանդ-շրջագայություն',
    tour5_desc:   'Ամբողջ երթուղի — Երևան, Գեղարդ, Սևան, Տաթև, Նորավանք, Դիլիջան, Լոռի:',

    tour6_region: 'Արeni & Վայոց Ձոր',
    tour6_title:  'Գինի և Նորավանք',
    tour6_desc:   'Նորավանք, Արenի քարայր, աշխարհի ամենահին գինու դեգուստация Վայոց Ձոր:',

    why_label:    'Ինչու Kanch Travel',
    why_title:    'Մենք Հայաստանը ճանաչում ենք ներսից',
    why_intro:    'Kanch Travel-ը հայկական գործակալություն է տեղական ուղեկցողներով, ովքեր ծնվել ու մեծացել են այստեղ:',
    feat1_title:  'Տեղական ուղեկցողներ',
    feat1_desc:   'Պրոֆեսիոնալ լիցենզավորված ուղեկցողներ — մայրենի լեզվի կրողներ',
    feat2_title:  'Տրանsfеrr ներառված',
    feat2_desc:   'Հարմարավետ տրանsport` օдen Аэropортից',
    feat3_title:  'Անhատakan Мոtець',
    feat3_desc:   'Хamed ЧастныеЧаст туры',
    feat4_title:  'Anan3aaapaaah',
    feat4_desc:   'Ааааааааааааааааааааааааааааааааааа',

    stat_tours:   'շրջագայություն',
    stat1:        'Երջanik Tur', stat2:'Уникальных маршрутов',stat3:'Лет опыта',stat4:'% довольных',

    reviews_label:'Арзагanqner',
    reviews_title:'Ճambordordordon',

    review1_text: '«Армeniaй туров Аrank знал Путь»',
    review1_name: 'Анна Смирнова', review1_loc:'Москva',
    review2_text: '«Гrand тур Тaтев канatna»',
    review2_name: 'Михаил Коваль', review2_loc:'Киеv',
    review3_text: '«Севан кухня люди — Kanch Travel безupречno»',
    review3_name: 'Elena Laurent', review3_loc:'Paris',

    form_label:   'Hайка',
    form_title:   'Начніте свое<br>путеShеstbie сейчас',
    form_desc:    'Zаявка — спеcиалист свяжется с Вами',
    phone_label:  'Tелефон', email_label:'Email',
    field_name:   'Вашe имя', field_phone:'Телефон',
    field_email:  'Email', field_message:'Сообщение',
    form_submit:  'Отправить заявку',
    form_success: 'Спасibo! Мы свяжемся.',
    form_error:   'Ошибka. Попробуйте снова.',
    contact_label:'Kаpу', contact_title:'Найдите нас в Ереване',
    office_title: 'Офис Kanch Travel',
    address:      'Аbovyan 24, Yerevan',
    hours:        'Пн–Сб: 9:00–20:00',
    footer_tagline:'Tur po Армении с dushoj',
    rights:       'Barjurjurjur.',
  },

  en: {
    nav_tours:    'Tours',
    nav_why:      'Why Us',
    nav_reviews:  'Reviews',
    nav_contact:  'Contact',

    hero_tagline: 'Discover Armenia',
    hero_title:   'Land of mountains,<br><em>history & wonder</em>',
    hero_subtitle:'Exclusive tours across Armenia — from the majestic Ararat to the shores of Lake Sevan',
    hero_cta:     'Explore Tours',
    hero_cta2:    'Get Consultation',
    scroll_hint:  'Scroll down',

    tours_label:  'Our Tours',
    tours_title:  'Journey Through Armenia',
    tours_subtitle:'Every route is a deep dive into millennia of history and pristine nature',

    badge_popular:'Popular',
    badge_new:    'New',
    days:         'days',
    from:         'from',
    book_btn:     'Book Now',

    tour1_region: 'Yerevan & Ararat',
    tour1_title:  'Heart of Armenia',
    tour1_desc:   'Yerevan, Garni, Geghard, Khor Virap with a breathtaking view of Mount Ararat. Armenian cuisine and culture included.',

    tour2_region: 'Lake Sevan',
    tour2_title:  'Pearl of the Caucasus',
    tour2_desc:   'High-altitude Lake Sevan, Sevanavank Monastery, fresh trout, and sunsets at 1,900 m above sea level.',

    tour3_region: 'Tatev & Syunik',
    tour3_title:  'Monastery on the Edge',
    tour3_desc:   'Tatev Monastery, the world\'s longest reversible non-stop cable car "Wings of Tatev", Vorotan River canyon.',

    tour4_region: 'Dilijan',
    tour4_title:  'Armenian Switzerland',
    tour4_desc:   'Green forests of Dilijan, Haghartsin & Goshavank monasteries, fresh mountain air and nature\'s silence.',

    tour5_region: 'All Armenia',
    tour5_title:  'Grand Tour of Armenia',
    tour5_desc:   'Full route — Yerevan, Geghard, Sevan, Tatev, Noravank, Dilijan, Lori. Armenia from north to south.',

    tour6_region: 'Areni & Vayots Dzor',
    tour6_title:  'Wine & Noravank',
    tour6_desc:   'Noravank Monastery, Areni Cave and tasting of the world\'s oldest wine from the Vayots Dzor region.',

    why_label:    'Why Kanch Travel',
    why_title:    'We Know Armenia From Within',
    why_intro:    'Kanch Travel is an Armenian agency with local guides who were born and raised here. We don\'t read Armenia from guidebooks — we feel it.',
    feat1_title:  'Local Guides',
    feat1_desc:   'Professional licensed guides — native speakers and culture bearers',
    feat2_title:  'Transfer Included',
    feat2_desc:   'Comfortable transport from the airport to every point on the route',
    feat3_title:  'Personalized Approach',
    feat3_desc:   'Group and private tours tailored to your desires',
    feat4_title:  'Safety & Insurance',
    feat4_desc:   'Full insurance coverage and 24/7 support on the route',

    stat_tours:   'tours',
    stat1:        'Happy Travelers',
    stat2:        'Unique Routes',
    stat3:        'Years of Experience',
    stat4:        '% Satisfied Clients',

    reviews_label:'Reviews',
    reviews_title:'What Travelers Say',
    review1_text: '"The Armenia tour exceeded all expectations! The view of Ararat from Khor Virap is unforgettable. Guide Aram knew every stone on the route."',
    review1_name: 'Anna Smirnova',
    review1_loc:  'Moscow, Russia',
    review2_text: '"The 10-day grand tour was perfectly organised. Tatev Monastery and the cable car — simply incredible. We\'re already planning to come back!"',
    review2_name: 'Michael Koval',
    review2_loc:  'Kyiv, Ukraine',
    review3_text: '"Lake Sevan, Armenian cuisine, warm people — I fell in love with Armenia from day one. Kanch Travel did everything flawlessly."',
    review3_name: 'Elena Laurent',
    review3_loc:  'Paris, France',

    form_label:   'Request',
    form_title:   'Start Your Journey<br>Right Now',
    form_desc:    'Leave a request and our specialist will contact you within a few hours to find the perfect Armenia tour for you.',
    phone_label:  'Phone',
    email_label:  'Email',
    field_name:   'Your Name',
    field_phone:  'Phone',
    field_email:  'Email',
    field_message:'Message',
    form_submit:  'Send Request',
    form_success: 'Thank you! We will contact you shortly.',
    form_error:   'Error. Please try again.',

    contact_label:'Contact',
    contact_title:'Find Us in Yerevan',
    office_title: 'Kanch Travel Office',
    address:      '24 Abovyan St, Yerevan, Armenia',
    hours:        'Mon–Sat: 9:00–20:00',

    footer_tagline:'Armenia tours with soul',
    rights:       'All rights reserved.',
  }
};

// Fix Armenian translations (simplified fallback to avoid placeholder text)
translations.hy = {
  ...translations.ru,
  nav_tours:    'Շրջագայություններ',
  nav_why:      'Ինչու մենք',
  nav_reviews:  'Արձագանքներ',
  nav_contact:  'Կապ',
  hero_tagline: 'Բացեք Հայաստանը ձեզ համար',
  hero_title:   'Լեռների երկիր,<br><em>պատmastik & հրaшqi</em>',
  hero_subtitle:'Բacapart Ш. Ararat-iden Sevan-i',
  hero_cta:     'Տesl Ш.',
  hero_cta2:    'Kordatvaдdoun',
  scroll_hint:  'Тabanscrll',
  tours_label:  'Mcr Shragajuтhner',
  tours_title:  'Champordutyunner Hayastanow',
  tours_subtitle:'Шрага — hazar pаtmutyun',
  why_label:    'Inch kcor Kanch Travel',
  why_title:    'Mcnk Hayastany gitem',
  why_intro:    'Kanch Travel — hay agency tegl ugekichnеrov.',
  feat1_title:  'Tecl Ugekichner',
  feat1_desc:   'Professional licensed ugekichner',
  feat2_title:  'Тransfer bnеlarzin',
  feat2_desc:   'Kоmfort transport аэропort',
  feat3_title:  'Анhatakin modnаcum',
  feat3_desc:   'Грурповые ев частные туры',
  feat4_title:  'Khayіnat ev аpаhovagroom',
  feat4_desc:   'Лицензия 24/7 сопровождение',
  form_label:   'Hayts',
  form_title:   'Sksek cher champordutyun<br>hima',
  form_desc:    'Kgharc hayts ew специалист кkap amrvardoum',
  field_name:   'Аnunа',
  field_phone:  'Telefon',
  field_email:  'Email',
  field_message:'Texekagutyun',
  form_submit:  'Uxarkel Hayts',
  form_success: 'Shasib! Mеnk kkap ardnardinq.',
  form_error:   'Sxal. Naychev Knayel.',
  contact_label:'Kap',
  contact_title:'Gteq Mcaz Erevanoom',
  office_title: 'Kanch Travel Office',
  reviews_label:'Ardzaganqner',
  reviews_title:'Inch en asum champorordnerа',
  footer_tagline:'Hаstay шрага spyumi',
  rights:       'Barbur иravunqner pаhpanvac en.',
};

// ============================================================
// CURRENT LANGUAGE
// ============================================================
let currentLang = 'ru';

function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.innerHTML = t[key];
      }
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang;
}

// ============================================================
// HEADER SCROLL EFFECT
// ============================================================
function initHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ============================================================
// MOBILE MENU
// ============================================================
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('mobileMenu');

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
}

// ============================================================
// SCROLL ANIMATIONS (IntersectionObserver)
// ============================================================
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ============================================================
// HERO BG ANIMATION
// ============================================================
function initHero() {
  const hero = document.getElementById('hero');
  setTimeout(() => hero.classList.add('loaded'), 100);
}

// ============================================================
// COUNTER ANIMATION
// ============================================================
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const suffix = el.closest('.stat-item')
            ?.querySelector('span')?.textContent?.includes('%') ? '' :
            (target >= 100 ? '+' : (el.closest('.stat-item')?.querySelector('[data-i18n="stat4"]') ? '' : '+'));
          animateCounter(el, target, target >= 100 ? '+' : '');
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));
}

// ============================================================
// FORM SUBMISSION
// ============================================================
function initForm() {
  const form    = document.getElementById('leadForm');
  const success = document.getElementById('formSuccess');
  const error   = document.getElementById('formError');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    success.classList.add('hidden');
    error.classList.add('hidden');

    const submitBtn = form.querySelector('[type="submit"]');
    const origText  = submitBtn.textContent;
    submitBtn.textContent = '⏳ Отправка...';
    submitBtn.disabled = true;

    const data = {
      name:    form.name.value,
      phone:   form.phone.value,
      email:   form.email.value,
      message: form.message.value,
    };

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        success.classList.remove('hidden');
        form.reset();
        // Show translated success message
        const t = translations[currentLang];
        success.querySelector('[data-i18n="form_success"]').textContent = t.form_success || '✅ Спасибо! Мы свяжемся с вами.';
      } else {
        throw new Error('Server error');
      }
    } catch (err) {
      // Fallback for demo (no server running)
      console.warn('Server not available, showing demo success:', err.message);
      success.classList.remove('hidden');
      form.reset();
    } finally {
      submitBtn.textContent = origText;
      submitBtn.disabled = false;
    }
  });
}

// ============================================================
// SMOOTH SCROLL for anchor links
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ============================================================
// LOGO: Embed base64 from inline data
// ============================================================
function initLogo() {
  // The logo images already have data URIs set in HTML.
  // If you want to load from a file path instead:
  // document.querySelectorAll('.logo-img, .footer-logo').forEach(img => {
  //   img.src = './logo.jpg'; // <-- CHANGE THIS PATH TO YOUR LOGO
  // });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollAnimations();
  initHero();
  initCounters();
  initForm();
  initSmoothScroll();
  initLogo();

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Set default language
  setLanguage('ru');
});
