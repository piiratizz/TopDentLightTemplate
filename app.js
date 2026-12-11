/* TopDent — Modern Clinic Showcase ("Сайт-вітрина / Візитка")
   Features: Full team showcase + bio modals, interior gallery lightbox, clinic video, services & prices,
   plus discreet online booking & AI clinic assistant add-ons. */
(() => {
  'use strict';

  const IMG_BASE = 'https://topdent.ua/wp-content/uploads/sites/69/';

  /* ---------- SVG ICONS ---------- */
  const ICONS = {
    tooth: 'M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7 .5 3 1 6.5 2.8 6.5 1.7 0 1.6-4.5 3.2-4.5s1.5 4.5 3.2 4.5c1.8 0 2.3-3.5 2.8-6.5.5-2.5 2-4 2-7C19 5 17.5 3 15 3c-1.5 0-2.3.8-3 .8S8.5 3 7 3z',
    implant: 'M7 3h10l-1.2 5H8.2zM12 8v13M9 11h6M9.5 14h5M10 17h4',
    braces: 'M3 12h18M5.5 9.5h3v5h-3zM10.5 9.5h3v5h-3zM15.5 9.5h3v5h-3z',
    chat: 'M4 5h16v11H9l-5 4z',
    sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
    child: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 10h.01M15 10h.01M8.5 14.5c2 2 5 2 7 0',
    moon: 'M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z',
    micro: 'M6 21h12M8 21v-3h8M10 4l4 2-3 6-4-2zM12 10a5 5 0 0 1 4 8',
    clean: 'M4 20l7-7M9 11l4 4M14 4l6 6-5 5-6-6zM16 6l2 2',
    crown: 'M4 8l4 3 4-6 4 6 4-3-1.5 10h-13zM6 21h12',
    scalpel: 'M14 4l6 6-9 9H5v-6zM11 7l6 6',
    gum: 'M3 9c3-3 15-3 18 0v2c-3 2-15 2-18 0zM7 12v5a2 2 0 0 0 4 0v-4M13 13v4a2 2 0 0 0 4 0v-5',
    file: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9L7 22l5-3 5 3-1.2-8.1',
    heart: 'M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
    check: 'M5 12l5 5L20 7',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    send: 'M4 12l16-8-6 16-2.5-6.5z',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    chevL: 'M15 6l-6 6 6 6',
    chevR: 'M9 6l6 6-6 6',
    play: 'M8 5v14l11-7z',
    zoom: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3M11 8v6M8 11h6',
    x: 'M6 6l12 12M18 6L6 18',
    menu: 'M4 7h16M4 12h16M4 17h16',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7',
    cal: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
    sliders: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4'
  };

  const I = (name, cls = '') =>
    `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name] || ''}"/></svg>`;

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-i]').forEach(el => {
      el.insertAdjacentHTML('afterbegin', I(el.dataset.i, el.dataset.ic || ''));
      el.removeAttribute('data-i');
    });
  }

  /* ---------- MULTILINGUAL UI ---------- */
  let LANG = 'uk';

  const UI = {
    uk: {
      page_title: 'TopDent: стоматологічний центр у Вінниці',
      logo_sub: 'стоматологічний центр',
      addr_short: 'м. Вінниця, вул. С. Бандери, 9',
      hours_short: 'Пн–Пт 9:00–20:30 · Сб 9:00–18:00',
      nav_about: 'Про клініку',
      nav_team: 'Команда',
      nav_gallery: 'Атмосфера',
      nav_services: 'Послуги',
      nav_prices: 'Ціни',
      nav_contacts: 'Контакти',
      admin_btn: 'Адмін',
      book_short: 'Записатися',
      hero_h1: 'Стоматологія TopDent у Вінниці',
      hero_sub: 'Імплантація MIS і Straumann, лікування під мікроскопом, ортодонтія, дитяча стоматологія та лікування уві сні на вул. С. Бандери, 9',
      hero_book: 'Записатися на прийом',
      hero_explore: 'Про клініку',
      st_1: 'профільних лікарів',
      st_2: 'стерилізація та обладнання',
      st_3: 'імплант-системи',
      st_4: 'оцінка пацієнтів у Google',
      about_eyebrow: 'Про клініку',
      about_h2: 'Стоматологічний центр, у якому спокійно',
      about_p1: '«TopDent» створений для пацієнтів, які цінують точну клінічну роботу, повагу до часу та прозорі рішення на кожному етапі лікування.',
      about_p2: 'Ми ведемо пацієнта комплексно: від діагностики та гігієни GBT до імплантації, мікроскопічної ендодонтії, ортодонтії та лікування уві сні. План лікування і вартість узгоджуються до початку процедур.',
      about_p3: 'Для дітей облаштована окрема ігрова кімната з іграшками та мультфільмами, щоб перший візит проходив спокійно і без страху.',
      about_quote: '«TopDent» для людей та про людей. Клініка, куди без вагань приводять власні родини.',
      vid_title: 'Огляд клініки TopDent',
      vid_sub: 'Дивитися відео',
      adv_eyebrow: 'Стандарти роботи',
      adv_h2: 'Чому пацієнти обирають TopDent',
      adv_lead: 'Вузька спеціалізація лікарів, контроль стерильності та заздалегідь узгоджений план лікування',
      team_eyebrow: 'Команда',
      team_h2: 'Лікарі «TopDent»',
      team_lead: '9 спеціалістів: імплантолог, ортодонт, ендодонтист, терапевти, дитячий стоматолог, гігієніст і анестезіолог',
      gal_eyebrow: 'Простір клініки',
      gal_h2: 'Атмосфера та кабінети',
      gal_lead: 'Світлі кабінети, тиха зона очікування, окрема дитяча кімната та обладнання європейського стандарту',
      svc_eyebrow: 'Напрями лікування',
      svc_h2: 'Повний спектр стоматології',
      svc_lead: 'Від профілактичної гігієни до складної імплантації та естетичної реабілітації',
      svc_to_prices: 'Перейти до прайсу',
      pr_eyebrow: 'Прайс-лист',
      pr_h2: 'Вартість основних послуг',
      pr_lead: 'Базові ціни клініки; остаточний кошторис лікар фіксує після огляду',
      pr_hint: 'Потрібна підказка щодо лікаря чи орієнтовної вартості',
      pr_ask_ai: 'Запитати помічника',
      pr_book: 'Записатися на консультацію',
      cta_h2: 'Первинна консультація: 700 грн',
      cta_p: 'Огляд, діагностика та зрозумілий план лікування у зручний для вас час',
      c_eyebrow: 'Локація та графік',
      c_h2: 'Контакти',
      c_addr_l: 'Адреса',
      c_hours_l: 'Графік роботи',
      c_hours_v: 'Пн–Пт 09:00–20:30, Сб 09:00–18:00, Нд вихідний',
      c_phone_l: 'Телефони',
      c_mail_l: 'Пошта',
      book_online: 'Записатися онлайн',
      route_btn: 'Прокласти маршрут',
      f_pay: 'Оплата: готівка · картка · розстрочка',
      fab_lbl: 'Помічник клініки',
      ai_title: 'Помічник TopDent',
      ai_status: 'Онлайн-консультант',
      ai_ph: 'Запитати клініку',
      bio_eyebrow: 'Профіль лікаря',
      bio_why: 'Чому пацієнти довіряють',
      bio_book: 'Записатися до цього лікаря',
      more_btn: 'Профіль',
      bk_title: 'Онлайн-запис у TopDent',
      bk_sub: 'Оберіть послугу, лікаря та зручний час візиту',
      bk_back: 'Назад',
      bk_next: 'Далі',
      bk_confirm: 'Підтвердити запис',
      bk_steps: ['Послуга', 'Лікар', 'Дата і час', 'Контакти'],
      bk_step1_hint: 'Крок 1 з 4',
      bk_any_doc: 'Будь-який лікар',
      bk_any_doc_sub: 'Найближчий вільний час',
      bk_nearest: 'Найближче',
      bk_pick_day: 'Оберіть день — зелена крапка позначає вільні вікна',
      bk_name_l: 'Імʼя та прізвище',
      bk_name_ph: 'Олена Коваленко',
      bk_phone_l: 'Телефон',
      bk_note_l: 'Коментар для лікаря',
      bk_note_ph: 'Коротко про візит',
      bk_remind_l: 'Куди надіслати підтвердження',
      bk_agree: 'Погоджуюсь на обробку персональних даних',
      bk_err_svc: 'Оберіть послугу',
      bk_err_doc: 'Оберіть лікаря',
      bk_err_dt: 'Оберіть дату і час',
      bk_err_form: 'Вкажіть імʼя та коректний телефон',
      bk_err_agree: 'Потрібна згода на обробку даних',
      bk_ok_h: 'Запис підтверджено',
      bk_ok_p: 'Чекаємо вас у TopDent. Нагадаємо у {remind} за добу та за 2 години до прийому.',
      bk_ok_cal: 'Додати в календар (.ics)',
      bk_ok_done: 'Повернутися на сайт',
      bk_cal_toast: 'Файл календаря .ics збережено',
      from: 'від',
      uah: 'грн',
      exp_yrs: 'років досвіду',
      today: 'сьогодні',
      tomorrow: 'завтра',
      at: 'о',
      book_slot: 'Запис',
      welcome_bot: 'Добрий день. Підкажу, до якого з наших лікарів звернутися, зорієнтую за цінами або допоможу обрати час візиту.',
      dw: ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      dwl: ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота'],
      mon: ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'],
      chips: ['Болить зуб', 'Вартість імплантації', 'Дитячий лікар']
    },
    ru: {
      page_title: 'TopDent — стоматологический центр в Виннице',
      logo_sub: 'стоматологический центр',
      addr_short: 'г. Винница, ул. С. Бандеры, 9',
      hours_short: 'Пн–Пт 9:00–20:30 · Сб 9:00–18:00',
      nav_about: 'О клинике',
      nav_team: 'Команда',
      nav_gallery: 'Атмосфера',
      nav_services: 'Услуги',
      nav_prices: 'Цены',
      nav_contacts: 'Контакты',
      admin_btn: 'Админ',
      book_short: 'Записаться',
      hero_h1: 'Стоматология TopDent в Виннице',
      hero_sub: 'Имплантация MIS и Straumann, лечение под микроскопом, ортодонтия, детская стоматология и лечение во сне на ул. С. Бандеры, 9',
      hero_book: 'Записаться на приём',
      hero_explore: 'О клинике',
      st_1: 'профильных врачей',
      st_2: 'стерилизация и оборудование',
      st_3: 'имплант-системы',
      st_4: 'оценка пациентов в Google',
      about_eyebrow: 'О клинике',
      about_h2: 'Стоматологический центр, в котором спокойно',
      about_p1: '«TopDent» создан для пациентов, которые ценят точную клиническую работу, уважение ко времени и прозрачные решения на каждом этапе лечения.',
      about_p2: 'Мы ведём пациента комплексно: от диагностики и гигиены GBT до имплантации, микроскопической эндодонтии, ортодонтии и лечения во сне. План лечения и стоимость согласовываются до начала процедур.',
      about_p3: 'Для детей оборудована отдельная игровая комната с игрушками и мультфильмами, чтобы первый визит проходил спокойно и без страха.',
      about_quote: '«TopDent» — для людей и о людях. Клиника, куда без сомнений приводят собственные семьи.',
      vid_title: 'Обзор клиники TopDent',
      vid_sub: 'Смотреть видео',
      adv_eyebrow: 'Стандарты работы',
      adv_h2: 'Почему пациенты выбирают TopDent',
      adv_lead: 'Узкая специализация врачей, контроль стерильности и заранее согласованный план лечения',
      team_eyebrow: 'Команда',
      team_h2: 'Врачи «TopDent»',
      team_lead: '9 специалистов: имплантолог, ортодонт, эндодонтист, терапевты, детский стоматолог, гигиенист и анестезиолог',
      gal_eyebrow: 'Пространство клиники',
      gal_h2: 'Атмосфера и кабинеты',
      gal_lead: 'Светлые кабинеты, тихая зона ожидания, отдельная детская комната и оборудование европейского стандарта',
      svc_eyebrow: 'Направления лечения',
      svc_h2: 'Полный спектр стоматологии',
      svc_lead: 'От профилактической гигиены до сложной имплантации и эстетической реабилитации',
      svc_to_prices: 'Перейти к прайсу',
      pr_eyebrow: 'Прайс-лист',
      pr_h2: 'Стоимость основных услуг',
      pr_lead: 'Базовые цены клиники; итоговую смету врач фиксирует после осмотра',
      pr_hint: 'Нужна подсказка по врачу или ориентировочной стоимости',
      pr_ask_ai: 'Спросить помощника',
      pr_book: 'Записаться на консультацию',
      cta_h2: 'Первичная консультация — 700 грн',
      cta_p: 'Осмотр, диагностика и понятный план лечения в удобное для вас время',
      c_eyebrow: 'Локация и график',
      c_h2: 'Контакты',
      c_addr_l: 'Адрес',
      c_hours_l: 'График работы',
      c_hours_v: 'Пн–Пт 09:00–20:30 · Сб 09:00–18:00 · Вс — выходной',
      c_phone_l: 'Телефоны',
      c_mail_l: 'Почта',
      book_online: 'Записаться онлайн',
      route_btn: 'Проложить маршрут',
      f_pay: 'Оплата: наличные · карта · рассрочка',
      fab_lbl: 'Помощник клиники',
      ai_title: 'Помощник TopDent',
      ai_status: 'Онлайн-консультант',
      ai_ph: 'Спросить клинику',
      bio_eyebrow: 'Профиль врача',
      bio_why: 'Почему пациенты доверяют',
      bio_book: 'Записаться к этому врачу',
      more_btn: 'Профиль',
      bk_title: 'Онлайн-запись в TopDent',
      bk_sub: 'Выберите услугу, врача и удобное время визита',
      bk_back: 'Назад',
      bk_next: 'Далее',
      bk_confirm: 'Подтвердить запись',
      bk_steps: ['Услуга', 'Врач', 'Дата и время', 'Контакты'],
      bk_step1_hint: 'Шаг 1 из 4',
      bk_any_doc: 'Любой врач',
      bk_any_doc_sub: 'Ближайшее свободное время',
      bk_nearest: 'Ближайшее',
      bk_pick_day: 'Выберите день — зелёная точка обозначает свободные окна',
      bk_name_l: 'Имя и фамилия',
      bk_name_ph: 'Елена Коваленко',
      bk_phone_l: 'Телефон',
      bk_note_l: 'Комментарий для врача',
      bk_note_ph: 'Коротко о визите',
      bk_remind_l: 'Куда прислать подтверждение',
      bk_agree: 'Соглашаюсь на обработку персональных данных',
      bk_err_svc: 'Выберите услугу',
      bk_err_doc: 'Выберите врача',
      bk_err_dt: 'Выберите дату и время',
      bk_err_form: 'Укажите имя и корректный телефон',
      bk_err_agree: 'Нужно согласие на обработку данных',
      bk_ok_h: 'Запись подтверждена',
      bk_ok_p: 'Ждём вас в TopDent. Напомним в {remind} за сутки и за 2 часа до приёма.',
      bk_ok_cal: 'Добавить в календарь (.ics)',
      bk_ok_done: 'Вернуться на сайт',
      bk_cal_toast: 'Файл календаря .ics сохранён',
      from: 'от',
      uah: 'грн',
      exp_yrs: 'лет опыта',
      today: 'сегодня',
      tomorrow: 'завтра',
      at: 'в',
      book_slot: 'Запись',
      welcome_bot: 'Добрый день. Подскажу, к какому из наших врачей обратиться, сориентирую по ценам или помогу выбрать время визита.',
      dw: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      dwl: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
      mon: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
      chips: ['Болит зуб', 'Стоимость имплантации', 'Детский врач']
    },
    en: {
      page_title: 'TopDent — Dental Clinic in Vinnytsia',
      logo_sub: 'dental clinic',
      addr_short: '9 S. Bandery St, Vinnytsia',
      hours_short: 'Mon–Fri 9:00–20:30 · Sat 9:00–18:00',
      nav_about: 'About',
      nav_team: 'Doctors',
      nav_gallery: 'Clinic',
      nav_services: 'Services',
      nav_prices: 'Prices',
      nav_contacts: 'Contacts',
      admin_btn: 'Admin',
      book_short: 'Book visit',
      hero_h1: 'TopDent Dental Clinic in Vinnytsia',
      hero_sub: 'MIS and Straumann implants, microscope endodontics, orthodontics, pediatric care and sleep sedation at 9 S. Bandery St',
      hero_book: 'Book an appointment',
      hero_explore: 'About clinic',
      st_1: 'dedicated specialists',
      st_2: 'sterilization & units',
      st_3: 'implant systems',
      st_4: 'patient rating on Google',
      about_eyebrow: 'About the clinic',
      about_h2: 'A dental center built for calm visits',
      about_p1: 'TopDent serves patients who value clinical precision, respect for their schedule and clear decisions at every step.',
      about_p2: 'We cover diagnostics, Swiss GBT hygiene, MIS and Straumann implants, microscope endodontics, orthodontics and sleep sedation. Every plan and fee is confirmed before treatment starts.',
      about_p3: 'Children have a dedicated playroom with toys and cartoons so their first visits stay calm and fear-free.',
      about_quote: '«TopDent» — for people and about people. A clinic where our doctors bring their own families.',
      vid_title: 'Inside TopDent Clinic',
      vid_sub: 'Watch video',
      adv_eyebrow: 'Clinical Standards',
      adv_h2: 'Why patients choose TopDent',
      adv_lead: 'Narrow specialization, verified sterilization and transparent treatment plans',
      team_eyebrow: 'Medical Team',
      team_h2: 'TopDent Doctors',
      team_lead: '9 specialists: implant surgeon, orthodontist, endodontist, general dentists, pediatric dentist, hygienist and anesthesiologist',
      gal_eyebrow: 'Clinic Space',
      gal_h2: 'Atmosphere and suites',
      gal_lead: 'Bright treatment rooms, quiet waiting lounge, kids’ room and European dental units',
      svc_eyebrow: 'Treatments',
      svc_h2: 'Full-spectrum dentistry',
      svc_lead: 'From gentle hygiene to complex implants and smile rehabilitation',
      svc_to_prices: 'View price list',
      pr_eyebrow: 'Price List',
      pr_h2: 'Baseline pricing',
      pr_lead: 'Clear baseline prices; your doctor confirms the exact estimate after examination',
      pr_hint: 'Need help choosing a doctor or checking an estimate',
      pr_ask_ai: 'Ask clinic assistant',
      pr_book: 'Book a consultation',
      cta_h2: 'Initial consultation — 700 UAH',
      cta_p: 'Examination, diagnostics and a clear treatment plan at a convenient time',
      c_eyebrow: 'Location & Hours',
      c_h2: 'Contacts',
      c_addr_l: 'Address',
      c_hours_l: 'Working hours',
      c_hours_v: 'Mon–Fri 09:00–20:30 · Sat 09:00–18:00 · Sun — closed',
      c_phone_l: 'Phones',
      c_mail_l: 'Email',
      book_online: 'Book online',
      route_btn: 'Get directions',
      f_pay: 'Payment: cash · card · instalments',
      fab_lbl: 'Clinic Assistant',
      ai_title: 'TopDent Assistant',
      ai_status: 'Online consultant',
      ai_ph: 'Ask the clinic',
      bio_eyebrow: 'Doctor Profile',
      bio_why: 'Why patients trust this doctor',
      bio_book: 'Book with this doctor',
      more_btn: 'Profile',
      bk_title: 'Online Booking — TopDent',
      bk_sub: 'Choose a service, specialist and convenient time',
      bk_back: 'Back',
      bk_next: 'Next',
      bk_confirm: 'Confirm visit',
      bk_steps: ['Service', 'Doctor', 'Date & Time', 'Details'],
      bk_step1_hint: 'Step 1 of 4',
      bk_any_doc: 'Any available doctor',
      bk_any_doc_sub: 'Earliest open slot',
      bk_nearest: 'Next',
      bk_pick_day: 'Select a day — green dots mark days with open slots',
      bk_name_l: 'Full name',
      bk_name_ph: 'Olena Kovalenko',
      bk_phone_l: 'Phone number',
      bk_note_l: 'Note for the doctor',
      bk_note_ph: 'Brief note about the visit',
      bk_remind_l: 'Where to send confirmation',
      bk_agree: 'I agree to personal data processing',
      bk_err_svc: 'Please choose a service',
      bk_err_doc: 'Please choose a doctor',
      bk_err_dt: 'Please choose a date and time',
      bk_err_form: 'Please enter your name and phone number',
      bk_err_agree: 'Consent is required',
      bk_ok_h: 'Booking confirmed',
      bk_ok_p: 'We look forward to seeing you at TopDent. We will remind you via {remind} 24h and 2h before.',
      bk_ok_cal: 'Add to calendar (.ics)',
      bk_ok_done: 'Back to website',
      bk_cal_toast: 'Calendar file .ics saved',
      from: 'from',
      uah: 'UAH',
      exp_yrs: 'yrs experience',
      today: 'today',
      tomorrow: 'tomorrow',
      at: 'at',
      book_slot: 'Book',
      welcome_bot: 'Hello. I can recommend the right specialist, share baseline prices or help book a visit.',
      dw: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      dwl: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      mon: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      chips: ['Toothache', 'Implant pricing', 'Pediatric dentist']
    }
  };

  const T = key => UI[LANG][key];

  /* ---------- ADVANTAGES (8 real clinic standards) ---------- */
  const ADVANTAGES = [
    { ic: 'users', t: { uk: 'Кваліфікована команда', ru: 'Квалифицированная команда', en: 'Qualified Specialists' }, d: { uk: '9 вузькопрофільних лікарів, які працюють у спільних клінічних протоколах.', ru: '9 узкопрофильных врачей, работающих в единых клинических протоколах.', en: '9 dedicated specialists collaborating on unified treatment plans.' } },
    { ic: 'shield', t: { uk: 'Стерилізація MELAG · SIRONA', ru: 'Стерилизация MELAG · SIRONA', en: 'MELAG & SIRONA Sterilization' }, d: { uk: 'Автоклави преміум-класу та суворий багаторівневий контроль стерильності.', ru: 'Автоклавы премиум-класса и строгий многоуровневый контроль стерильности.', en: 'Hospital-grade German autoclaves with strict multi-step safety.' } },
    { ic: 'micro', t: { uk: 'Європейське обладнання', ru: 'Европейское оборудование', en: 'European Equipment' }, d: { uk: 'Стоматологічний мікроскоп, цифровий фотопротокол та сучасні установки.', ru: 'Стоматологический микроскоп, цифровой фотопротокол и современные установки.', en: 'Dental microscope, digital photo protocol and modern units.' } },
    { ic: 'implant', t: { uk: 'Імпланти MIS і Straumann', ru: 'Импланты MIS и Straumann', en: 'MIS & Straumann Implants' }, d: { uk: 'Оригінальні ізраїльські та швейцарські системи з довічною гарантією виробника.', ru: 'Оригинальные израильские и швейцарские системы с гарантией производителя.', en: 'Certified Israeli & Swiss implant systems with lifetime warranty.' } },
    { ic: 'award', t: { uk: 'Гарантія на послуги', ru: 'Гарантия на услуги', en: 'Treatment Warranty' }, d: { uk: 'Відповідаємо за результат і супроводжуємо пацієнта після завершення лікування.', ru: 'Отвечаем за результат и сопровождаем пациента после завершения лечения.', en: 'Clear warranties and ongoing care after treatment completion.' } },
    { ic: 'tooth', t: { uk: 'Складні клінічні випадки', ru: 'Сложные клинические случаи', en: 'Complex Cases' }, d: { uk: 'Беремося за комплексну реабілітацію, переліковування каналів та кісткову пластику.', ru: 'Берёмся за комплексную реабилитацию, перелечивание каналов и костную пластику.', en: 'Full-mouth rehabilitation, retreatment and bone grafting.' } },
    { ic: 'clock', t: { uk: 'Прийом без черг', ru: 'Приём без очередей', en: 'Zero Waiting Lines' }, d: { uk: 'Поважаємо ваш графік — кожен візит починається вчасно у спокійній обстановці.', ru: 'Уважаем ваш график — каждый визит начинается вовремя в спокойной обстановке.', en: 'Scheduled visits start on time in a quiet, unhurried setting.' } },
    { ic: 'heart', t: { uk: 'Баланс якості та ціни', ru: 'Баланс качества и цены', en: 'Fair Value & Clarity' }, d: { uk: 'Чесний прайс і заздалегідь узгоджений план лікування без прихованих доплат.', ru: 'Честный прайс и заранее согласованный план лечения без скрытых доплат.', en: 'Honest pricing and pre-approved treatment plans with zero surprises.' } }
  ];

  /* ---------- ALL 9 REAL DOCTORS FROM TOPDENT.UA ---------- */
  const DOCTORS = [
    {
      id: 'chernysh', img: 'doc__img-1-1.webp', exp: 15, c: '#E81902',
      sv: ['implant', 'surgery', 'prosth', 'consult'],
      n: { uk: 'Черниш Андрій Володимирович', ru: 'Черныш Андрей Владимирович', en: 'Dr. Andrii Chernysh' },
      role: { uk: 'К.м.н., хірург-імплантолог', ru: 'К.м.н., хирург-имплантолог', en: 'PhD, Implant Surgeon' },
      bio: {
        uk: 'Кандидат медичних наук, провідний спеціаліст клініки з дентальної імплантації, кісткової аугментації та складної хірургії. Поєднує науковий підхід із максимально делікатною роботою.',
        ru: 'Кандидат медицинских наук, ведущий специалист клиники по дентальной имплантации, костной аугментации и сложной хирургии. Сочетает научный подход с максимально деликатной работой.',
        en: 'PhD in Medicine, lead specialist in dental implants, bone augmentation and gentle oral surgery.'
      },
      pts: {
        uk: ['Понад 15 років хірургічної практики та 200+ сертифікатів', 'Працює з преміальними системами MIS та Straumann', 'Складає чіткий поетапний план реабілітації'],
        ru: ['Более 15 лет хирургической практики и 200+ сертификатов', 'Работает с премиальными системами MIS и Straumann', 'Составляет понятный поэтапный план реабилитации'],
        en: ['15+ years of surgical practice and 200+ certifications', 'Certified specialist in MIS & Straumann implants', 'Clear step-by-step rehabilitation planning']
      }
    },
    {
      id: 'holub', img: 'doc__img-6.webp', exp: 10, c: '#3B3750',
      sv: ['ortho', 'prosth', 'veneers', 'consult'],
      n: { uk: 'Голуб Ліана Валеріївна', ru: 'Голуб Лиана Валерьевна', en: 'Dr. Liana Holub' },
      role: { uk: 'Лікар-ортопед, ортодонт', ru: 'Врач-ортопед, ортодонт', en: 'Orthodontist & Prosthodontist' },
      bio: {
        uk: 'Спеціалізується на естетичній ортопедії, керамічних вінірах та вирівнюванні прикусу брекетами й елайнерами. Допомагає досягти природної гармонійної усмішки.',
        ru: 'Специализируется на эстетической ортопедии, керамических винирах и исправлении прикуса брекетами и элайнерами. Помогает достичь естественной гармоничной улыбки.',
        en: 'Specializes in aesthetic prosthodontics, ceramic veneers, braces and clear aligners for natural smiles.'
      },
      pts: {
        uk: ['Естетичне протезування та no-prep вініри', 'Усі види брекет-систем та прозорі елайнери', 'Уважне моделювання майбутньої усмішки до старту'],
        ru: ['Эстетическое протезирование и no-prep виниры', 'Все виды брекет-систем и прозрачные элайнеры', 'Моделирование будущей улыбки до начала лечения'],
        en: ['Ceramic & no-prep veneers with precision fit', 'Full range of braces and clear aligners', 'Digital smile preview before starting treatment']
      }
    },
    {
      id: 'plaksienko', img: 'doc__img-2-1.webp', exp: 13, c: '#D9643A',
      sv: ['kids', 'consult'],
      n: { uk: 'Плаксієнко Марина Георгіївна', ru: 'Плаксиенко Марина Георгиевна', en: 'Dr. Maryna Plaksiienko' },
      role: { uk: 'Дитячий лікар-стоматолог', ru: 'Детский врач-стоматолог', en: 'Pediatric Dentist' },
      bio: {
        uk: 'Створює теплу довірливу атмосферу, у якій діти перестають боятися стоматологів. Знаходить підхід навіть до найтривожніших малюків через гру та мʼяку адаптацію.',
        ru: 'Создаёт тёплую доверительную атмосферу, в которой дети перестают бояться стоматологов. Находит подход даже к самым тревожным малышам через игру и мягкую адаптацию.',
        en: 'Creates a warm, playful atmosphere where children feel safe and excited to visit the dentist.'
      },
      pts: {
        uk: ['13 років досвіду саме в дитячій стоматології', 'Дбайливе знайомство та лікування без сліз', 'За потреби — безпечна седація закисом азоту'],
        ru: ['13 лет опыта именно в детской стоматологии', 'Бережное знакомство и лечение без слёз', 'При необходимости — безопасная седация закисью азота'],
        en: ['13 years dedicated to pediatric dentistry', 'Gentle tear-free adaptation visits', 'Safe nitrous oxide sedation when needed']
      }
    },
    {
      id: 'skvortsova', img: 'doc__img-8.webp', exp: 5, c: '#7A5BA6',
      sv: ['therapy', 'endo', 'consult'],
      n: { uk: 'Скворцова Ганна Сергіївна', ru: 'Скворцова Анна Сергеевна', en: 'Dr. Hanna Skvortsova' },
      role: { uk: 'Терапевт, ендодонтія під мікроскопом', ru: 'Терапевт, эндодонтия под микроскопом', en: 'Endodontist (Microscope)' },
      bio: {
        uk: 'Проводить високоточне лікування кореневих каналів під стоматологічним мікроскопом та естетичні реставрації, рятуючи зуби у найскладніших випадках.',
        ru: 'Проводит высокоточное лечение корневых каналов под стоматологическим микроскопом и эстетические реставрации, спасая зубы в сложных случаях.',
        en: 'Performs high-precision root canal treatment under a microscope and aesthetic tooth restorations.'
      },
      pts: {
        uk: ['Лікування та переліковування каналів під мікроскопом', 'Спокійно пояснює кожен етап процедури', 'Абсолютно безболісна сучасна анестезія'],
        ru: ['Лечение и перелечивание каналов под микроскопом', 'Спокойно объясняет каждый этап процедуры', 'Абсолютно безболезненная современная анестезия'],
        en: ['Microscope root canal treatment & retreatment', 'Calm step-by-step explanations during visits', 'Completely painless modern anesthesia']
      }
    },
    {
      id: 'hnatovskyi', img: 'doc__img-7.webp', exp: 7, c: '#5B4E8C',
      sv: ['therapy', 'endo', 'consult'],
      n: { uk: 'Гнатовський Тарас Анатолійович', ru: 'Гнатовский Тарас Анатольевич', en: 'Dr. Taras Hnatovskyi' },
      role: { uk: 'Лікар-стоматолог, терапевт', ru: 'Врач-стоматолог, терапевт', en: 'General & Restorative Dentist' },
      bio: {
        uk: 'Спеціаліст із терапевтичної стоматології та художньої реставрації зубів. Відновлює анатомію та природний колір зуба так, що пломба залишається непомітною.',
        ru: 'Специалист по терапевтической стоматологии и художественной реставрации зубов. Восстанавливает анатомию и естественный цвет так, что пломба остаётся незаметной.',
        en: 'Specialist in restorative dentistry and lifelike aesthetic tooth fillings.'
      },
      pts: {
        uk: ['Художня реставрація сучасними композитами', 'Дбайливе мікроінвазивне лікування карієсу', 'Ретельна діагностика на первинному огляді'],
        ru: ['Художественная реставрация современными композитами', 'Бережное микроинвазивное лечение кариеса', 'Тщательная диагностика на первичном осмотре'],
        en: ['Natural-looking composite restorations', 'Minimally invasive decay treatment', 'Thorough first-visit diagnostics']
      }
    },
    {
      id: 'datsenko', img: 'doc__img-4-1.webp', exp: 6, c: '#2E8C7A',
      sv: ['hygiene', 'veneers', 'consult'],
      n: { uk: 'Даценко Ольга Олегівна', ru: 'Даценко Ольга Олеговна', en: 'Dr. Olha Datsenko' },
      role: { uk: 'Лікар-гігієніст, протокол GBT', ru: 'Врач-гигиенист, протокол GBT', en: 'Dental Hygienist (GBT)' },
      bio: {
        uk: 'Проводить професійну гігієну порожнини рота за швейцарським протоколом GBT (EMS AirFlow) та офісне відбілювання. Навчає індивідуальному домашньому догляду.',
        ru: 'Проводит профессиональную гигиену полости рта по швейцарскому протоколу GBT (EMS AirFlow) и офисное отбеливание. Подбирает индивидуальный домашний уход.',
        en: 'Performs Swiss GBT (EMS AirFlow) hygiene and gentle in-office whitening with personalized home care advice.'
      },
      pts: {
        uk: ['Делікатна чистка теплою водою без дискомфорту', 'Офісне відбілювання системою Beyond', 'Індивідуальний підбір засобів догляду'],
        ru: ['Деликатная чистка тёплой водой без дискомфорта', 'Офисное отбеливание системой Beyond', 'Индивидуальный подбор средств ухода'],
        en: ['Warm-water GBT cleaning with zero discomfort', 'Gentle Beyond in-office whitening', 'Personalized home hygiene routine']
      }
    },
    {
      id: 'danylenko', img: 'doc__img-5-1.webp', exp: 8, c: '#3A3650',
      sv: ['therapy', 'prosth', 'consult'],
      n: { uk: 'Даниленко Вадим Вікторович', ru: 'Даниленко Вадим Викторович', en: 'Dr. Vadym Danylenko' },
      role: { uk: 'Лікар-стоматолог, ортопед', ru: 'Врач-стоматолог, ортопед', en: 'Restorative & Prosthetic Dentist' },
      bio: {
        uk: 'Поєднує терапевтичну підготовку та ортопедичне відновлення зубів коронками з цирконію та суцільної кераміки. Уважний до функціонального прикусу та комфорту пацієнта.',
        ru: 'Объединяет терапевтическую подготовку и ортопедическое восстановление зубов коронками из циркония и керамики. Внимателен к прикусу и комфорту пациента.',
        en: 'Combines restorative dentistry with durable zirconia and all-ceramic crowns.'
      },
      pts: {
        uk: ['Точне протезування цирконієм і керамікою', 'Комплексний підхід від лікування до коронки', 'Спокійна та зрозуміла комунікація'],
        ru: ['Точное протезирование цирконием и керамикой', 'Комплексный подход от лечения до коронки', 'Спокойная и понятная коммуникация'],
        en: ['Precision zirconia & ceramic crowns', 'Seamless care from preparation to crown', 'Calm and clear communication']
      }
    },
    {
      id: 'krasokha', img: 'doc__img-9.webp', exp: 6, c: '#B8402A',
      sv: ['therapy', 'perio', 'consult'],
      n: { uk: 'Красьоха Назарій Вікторович', ru: 'Красёха Назарий Викторович', en: 'Dr. Nazarii Krasokha' },
      role: { uk: 'Лікар-стоматолог, пародонтолог', ru: 'Врач-стоматолог, пародонтолог', en: 'Dentist & Periodontist' },
      bio: {
        uk: 'Займається лікуванням захворювань ясен, усуненням кровоточивості та терапевтичним лікуванням зубів. Допомагає зберегти здоровʼя тканин пародонту на довгі роки.',
        ru: 'Занимается лечением заболеваний дёсен, устранением кровоточивости и терапевтическим лечением зубов. Помогает сохранить здоровье тканей пародонта на долгие годы.',
        en: 'Focuses on gum health, periodontal therapy and conservative general dentistry.'
      },
      pts: {
        uk: ['Сучасна пародонтологія без хірургічного стресу', 'Усунення кровоточивості та запалення ясен', 'Системна профілактика рецидивів'],
        ru: ['Современная пародонтология без стресса', 'Устранение кровоточивости и воспаления дёсен', 'Системная профилактика рецидивов'],
        en: ['Modern stress-free gum therapy', 'Effective treatment for bleeding gums', 'Long-term preventive maintenance']
      }
    },
    {
      id: 'bertsun', img: 'doc__img-10.webp', exp: 30, c: '#242230',
      sv: ['sleep'],
      n: { uk: 'Берцун Костянтин Тихонович', ru: 'Берцун Константин Тихонович', en: 'Dr. Kostiantyn Bertsun' },
      role: { uk: 'К.м.н., лікар-анестезіолог', ru: 'К.м.н., врач-анестезиолог', en: 'PhD, Anesthesiologist' },
      bio: {
        uk: 'Кандидат медичних наук із 30-річним досвідом. Забезпечує безпечний медикаментозний сон для дорослих і дітей, дозволяючи пройти лікування без страху та втоми.',
        ru: 'Кандидат медицинских наук с 30-летним опытом. Обеспечивает безопасный медикаментозный сон для взрослых и детей, позволяя пройти лечение без страха и усталости.',
        en: 'PhD with 30 years of clinical experience ensuring safe, gentle sleep sedation for adults and children.'
      },
      pts: {
        uk: ['30 років клінічного досвіду в анестезіології', 'Безперервний моніторинг життєвих показників', 'Мʼяке комфортне пробудження після процедури'],
        ru: ['30 лет клинического опыта в анестезиологии', 'Непрерывный мониторинг жизненных показателей', 'Мягкое комфортное пробуждение после процедуры'],
        en: ['30 years of clinical anesthesiology experience', 'Continuous vital-signs monitoring', 'Smooth, comfortable wake-up after treatment']
      }
    }
  ];

  /* ---------- CLINIC INTERIOR GALLERY (8 real photos from topdent.ua) ---------- */
  const GALLERY = [
    { img: 'gallery1.jpg', wide: true, cap: { uk: 'Затишна зона очікування', ru: 'Уютная зона ожидания', en: 'Welcoming patient lounge' } },
    { img: 'gallery6-1.jpg', cap: { uk: 'Дитяча ігрова кімната', ru: 'Детская игровая комната', en: 'Bright kids’ playroom' } },
    { img: 'gallery7-1.jpg', cap: { uk: 'Рецепція TopDent', ru: 'Рецепция TopDent', en: 'TopDent reception desk' } },
    { img: 'gallery8.jpg', cap: { uk: 'Сучасні лікувальні кабінети', ru: 'Современные лечебные кабинеты', en: 'Modern treatment suites' } },
    { img: 'gallery20.jpg', cap: { uk: 'Лікування з турботою', ru: 'Лечение с заботой', en: 'Attentive clinical care' } },
    { img: 'gallery16.jpg', wide: true, cap: { uk: 'Преміальні установки та стерильність', ru: 'Премиальные установки и стерильность', en: 'Premium dental units & sterility' } }
  ];

  /* ---------- SERVICES (9 real clinic directions with real photos) ---------- */
  const SERVICES = [
    { id: 'consult', from: 700, ic: 'file', showGrid: false, t: { uk: 'Консультація та діагностика', ru: 'Консультация и диагностика', en: 'Consultation & Diagnostics' }, d: { uk: 'Огляд, діагностика та зрозумілий план лікування', ru: 'Осмотр, диагностика и понятный план лечения', en: 'Exam, diagnostics & clear treatment plan' } },
    { id: 'implant', from: 16900, ic: 'implant', img: 'implant.jpg', showGrid: true, t: { uk: 'Імплантація', ru: 'Имплантация', en: 'Dental Implants' }, d: { uk: 'Системи MIS та Straumann, кісткова пластика', ru: 'Системы MIS и Straumann, костная пластика', en: 'MIS & Straumann implants, bone grafting' } },
    { id: 'prosth', from: 4600, ic: 'crown', img: 'protezirovanie.jpg', showGrid: true, t: { uk: 'Протезування', ru: 'Протезирование', en: 'Prosthodontics' }, d: { uk: 'Коронки з цирконію, суцільна кераміка, протези', ru: 'Коронки из циркония, керамика, протезы', en: 'Zirconia & all-ceramic crowns, restorations' } },
    { id: 'veneers', from: 3600, ic: 'sparkle', img: 'vinir.jpg', showGrid: true, t: { uk: 'Вініри та відбілювання', ru: 'Виниры и отбеливание', en: 'Veneers & Whitening' }, d: { uk: 'Керамічні вініри, no-prep, система Beyond', ru: 'Керамические виниры, no-prep, система Beyond', en: 'Ceramic & no-prep veneers, Beyond whitening' } },
    { id: 'endo', from: 2300, ic: 'micro', img: 'endo.jpg', showGrid: true, t: { uk: 'Ендодонтія під мікроскопом', ru: 'Эндодонтия под микроскопом', en: 'Microscope Endodontics' }, d: { uk: 'Точне лікування та переліковування кореневих каналів', ru: 'Точное лечение и перелечивание корневых каналов', en: 'Precision root canal therapy under microscope' } },
    { id: 'ortho', from: 14000, ic: 'braces', img: 'dsc01464-kopiya.jpg', showGrid: true, t: { uk: 'Ортодонтія', ru: 'Ортодонтия', en: 'Orthodontics' }, d: { uk: 'Металеві, керамічні, сапфірові брекети та елайнери', ru: 'Металлические, керамические, сапфировые брекеты и элайнеры', en: 'Metal, ceramic, sapphire braces & aligners' } },
    { id: 'kids', from: 700, ic: 'child', img: 'dsc08576.jpg', showGrid: true, t: { uk: 'Дитяча стоматологія', ru: 'Детская стоматология', en: 'Pediatric Dentistry' }, d: { uk: 'Дбайлива адаптація, ігрова зона та закис азоту', ru: 'Бережная адаптация, игровая зона и закись азота', en: 'Gentle fear-free care & kids’ playroom' } },
    { id: 'surgery', from: 1400, ic: 'scalpel', img: 'ambulator2.jpg', showGrid: true, t: { uk: 'Амбулаторна хірургія', ru: 'Амбулаторная хирургия', en: 'Oral Surgery' }, d: { uk: 'Атравматичне видалення, зокрема зубів мудрості', ru: 'Атравматичное удаление, включая зубы мудрости', en: 'Gentle extractions including wisdom teeth' } },
    { id: 'perio', from: 700, ic: 'gum', img: 'dsc03888-kopiya-2.jpg', showGrid: true, t: { uk: 'Пародонтологія та гігієна', ru: 'Пародонтология и гигиена', en: 'Periodontics & Hygiene' }, d: { uk: 'Лікування ясен, професійна гігієна GBT та AirFlow', ru: 'Лечение дёсен, профгигиена GBT и AirFlow', en: 'Gum health, Swiss GBT & AirFlow cleaning' } },
    { id: 'sleep', from: 7000, ic: 'moon', img: 'dsc01471-kopiya-2.jpg', showGrid: true, t: { uk: 'Лікування уві сні', ru: 'Лечение во сне', en: 'Sleep Sedation' }, d: { uk: 'Безпечна седація під наглядом анестезіолога', ru: 'Безопасная седация под контролем анестезиолога', en: 'Safe sedation supervised by anesthesiologist' } },
    { id: 'therapy', from: 1500, ic: 'tooth', showGrid: false, t: { uk: 'Лікування карієсу', ru: 'Лечение кариеса', en: 'Caries Treatment' }, d: { uk: 'Естетичні пломби та реставрація зубів', ru: 'Эстетические пломбы и реставрация зубов', en: 'Aesthetic fillings and restorations' } },
    { id: 'hygiene', from: 2000, ic: 'clean', showGrid: false, t: { uk: 'Професійна гігієна GBT', ru: 'Профессиональная гигиена GBT', en: 'GBT Dental Hygiene' }, d: { uk: 'Комплексна чистка та AirFlow', ru: 'Комплексная чистка и AirFlow', en: 'Comprehensive cleaning & AirFlow' } }
  ];

  /* ---------- PRICES (Real baseline prices from topdent.ua) ---------- */
  const PRICES = [
    {
      id: 'therapy',
      tab: { uk: 'Діагностика і терапія', ru: 'Диагностика и терапия', en: 'Diagnostics & Therapy' },
      rows: [
        [{ uk: 'Консультація спеціаліста', ru: 'Консультация специалиста', en: 'Specialist consultation' }, 700, false],
        [{ uk: 'Розширена консультація з планом лікування', ru: 'Расширенная консультация с планом лечения', en: 'Extended consultation & treatment plan' }, 1500, false],
        [{ uk: 'Лікування карієсу та реставрація', ru: 'Лечение кариеса и реставрация', en: 'Caries treatment & filling' }, 1500, true],
        [{ uk: 'Лікування пульпіту, періодонтиту (ендодонтія)', ru: 'Лечение пульпита, периодонтита (эндодонтия)', en: 'Root canal therapy (endodontics)' }, 2300, true],
        [{ uk: 'Лікування уві сні (седація, за 2 години)', ru: 'Лечение во сне (седация, за 2 часа)', en: 'Sleep sedation (per 2 hours)' }, 7000, true]
      ]
    },
    {
      id: 'ortho_aesth',
      tab: { uk: 'Ортопедія та естетика', ru: 'Ортопедия и эстетика', en: 'Prosthodontics & Aesthetics' },
      rows: [
        [{ uk: 'Коронка металокерамічна', ru: 'Коронка металлокерамическая', en: 'Porcelain-fused-to-metal crown' }, 4600, true],
        [{ uk: 'Коронка з діоксиду цирконію', ru: 'Коронка из диоксида циркония', en: 'Zirconia crown' }, 8400, false],
        [{ uk: 'Коронка суцільнокерамічна', ru: 'Коронка цельнокерамическая', en: 'All-ceramic crown' }, 10500, false],
        [{ uk: 'Керамічний вінір', ru: 'Керамический винир', en: 'Ceramic veneer' }, 10500, false],
        [{ uk: 'Відбілювання системою Beyond', ru: 'Отбеливание системой Beyond', en: 'Beyond office whitening' }, 4600, false]
      ]
    },
    {
      id: 'surgery',
      tab: { uk: 'Хірургія та імплантація', ru: 'Хирургия и имплантация', en: 'Surgery & Implants' },
      rows: [
        [{ uk: 'Атравматичне видалення зуба', ru: 'Атравматичное удаление зуба', en: 'Gentle tooth extraction' }, 1400, true],
        [{ uk: 'Видалення ретинованого зуба мудрості', ru: 'Удаление ретинированного зуба мудрости', en: 'Impacted wisdom tooth extraction' }, 5600, false],
        [{ uk: 'Імплантація (MIS, Ізраїль)', ru: 'Имплантация (MIS, Израиль)', en: 'Dental implant (MIS, Israel)' }, 16900, true],
        [{ uk: 'Синус-ліфтинг', ru: 'Синус-лифтинг', en: 'Sinus lift procedure' }, 19000, true],
        [{ uk: 'Кісткова аугментація', ru: 'Костная аугментация', en: 'Bone augmentation' }, 31000, true]
      ]
    },
    {
      id: 'braces_hyg',
      tab: { uk: 'Ортодонтія та гігієна', ru: 'Ортодонтия и гигиена', en: 'Orthodontics & Hygiene' },
      rows: [
        [{ uk: 'Комплексна професійна гігієна GBT', ru: 'Комплексная профгигиена GBT', en: 'Full Swiss GBT dental hygiene' }, 2500, false],
        [{ uk: 'AirFlow (EMS, Швейцарія)', ru: 'AirFlow (EMS, Швейцария)', en: 'EMS AirFlow cleaning' }, 2000, false],
        [{ uk: 'Металева брекет-система (1 щелепа)', ru: 'Металлическая брекет-система (1 челюсть)', en: 'Metal braces (per jaw)' }, 14500, false],
        [{ uk: 'Керамічна брекет-система (1 щелепа)', ru: 'Керамическая брекет-система (1 челюсть)', en: 'Ceramic braces (per jaw)' }, 18000, false],
        [{ uk: 'Прозорі елайнери', ru: 'Прозрачные элайнеры', en: 'Clear aligners' }, 30000, true]
      ]
    }
  ];

  /* ---------- HELPERS ---------- */
  const svcById = id => SERVICES.find(s => s.id === id) || SERVICES[0];
  const docById = id => DOCTORS.find(d => d.id === id);
  const initials = (d, lang = LANG) => d.n[lang].replace(/^Dr\.\s*/i, '').split(' ').map(w => w[0]).join('').slice(0, 2);
  const money = n => n.toLocaleString('uk-UA').replace(/\u00a0/g, ' ') + ' ' + T('uah');
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const fmtDate = (d, lang = LANG) => `${d.getDate()} ${UI[lang].mon[d.getMonth()]}`;
  const fmtDay = (d, lang = LANG) => `${UI[lang].dwl[d.getDay()]}, ${fmtDate(d, lang)}`;

  function rnd(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  const bookedSlots = new Set();
  const slotKey = (docId, date, time) => `${docId}|${date.getFullYear()}-${date.getMonth()}-${date.getDate()}|${time}`;

  function slotsFor(docIdx, date) {
    const wd = date.getDay();
    if (wd === 0) return [];
    const works = (docIdx + date.getDate()) % 5 !== 0;
    if (!works) return [];
    const end = wd === 6 ? 17.5 : 19.5;
    const r = rnd(date.getFullYear() * 1000 + date.getMonth() * 50 + date.getDate() * 7 + docIdx * 131);
    const out = [];
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const docId = DOCTORS[docIdx].id;
    for (let h = 9; h <= end; h += 0.5) {
      const t = `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
      if (isToday && h <= now.getHours() + now.getMinutes() / 60 + 0.5) continue;
      const isBooked = bookedSlots.has(slotKey(docId, date, t));
      out.push({ t, free: !isBooked && r() > 0.62 });
    }
    return out;
  }

  function mergeSlots(dt) {
    const all = {};
    DOCTORS.forEach((_, i) => slotsFor(i, dt).forEach(s => { all[s.t] = all[s.t] || s.free; }));
    return Object.keys(all).sort().map(t => ({ t, free: all[t] }));
  }

  function nextFree(docIdx) {
    for (let i = 0; i < 14; i++) {
      const d = addDays(today(), i);
      const f = slotsFor(docIdx, d).find(s => s.free);
      if (f) return { d, t: f.t };
    }
    return null;
  }

  function nextLabel(docIdx) {
    const n = nextFree(docIdx);
    if (!n) return '—';
    const diff = Math.round((n.d - today()) / 864e5);
    const dayStr = diff === 0 ? T('today') : diff === 1 ? T('tomorrow') : fmtDate(n.d);
    return `${dayStr} ${T('at')} ${n.t}`;
  }

  function toast(msg) {
    let t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.innerHTML = I('check') + '<span></span>';
    t.querySelector('span').textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- RENDER CLINIC SHOWCASE SECTIONS ---------- */
  let activePriceTab = PRICES[0].id;

  function renderAdvantages() {
    document.getElementById('adv-grid').innerHTML = ADVANTAGES.map((a, idx) => `
      <article class="adv-card">
        <div class="adv-top">
          <span class="adv-num">${String(idx + 1).padStart(2, '0')}</span>
          ${I(a.ic)}
        </div>
        <h3>${esc(a.t[LANG])}</h3>
        <p>${esc(a.d[LANG].replace(/\.$/, ''))}</p>
      </article>`).join('');
  }

  function renderTeam() {
    document.getElementById('team-grid').innerHTML = DOCTORS.map(d => `
      <article class="doc-card" data-bio="${d.id}" tabindex="0" role="button" aria-label="${esc(d.n[LANG])}">
        <div class="doc-photo">
          <span class="doc-fallback" aria-hidden="true">${initials(d)}</span>
          <img src="${IMG_BASE}${d.img}" alt="${esc(d.n[LANG])}" loading="lazy" onload="this.previousElementSibling.hidden=true" onerror="this.style.display='none'">
        </div>
        <div class="doc-body">
          <div class="doc-meta">${d.exp} ${T('exp_yrs')}</div>
          <h3>${esc(d.n[LANG])}</h3>
          <div class="role">${esc(d.role[LANG])}</div>
          <div class="doc-foot">
            <span class="doc-more"><span>${T('more_btn')}</span><span class="m-arrow">${I('arrow')}</span></span>
            <button type="button" class="doc-book-mini" data-book data-doc="${d.id}" data-svc="${d.sv[0]}">${T('book_short')}</button>
          </div>
        </div>
      </article>`).join('');
  }

  function renderGallery() {
    document.getElementById('gal-grid').innerHTML = GALLERY.map((g, idx) => `
      <button type="button" class="gal-item ${g.wide ? 'wide' : ''}" data-lb="${idx}" aria-label="${esc(g.cap[LANG])}">
        <img src="${IMG_BASE}${g.img}" alt="${esc(g.cap[LANG])}" loading="lazy">
      </button>`).join('');
  }

  function renderServices() {
    document.getElementById('svc-grid').innerHTML = SERVICES.filter(s => s.showGrid).map(s => `
      <button type="button" class="svc-tile" data-book data-svc="${s.id}">
        <img src="${IMG_BASE}${s.img}" alt="${esc(s.t[LANG])}" loading="lazy" onerror="this.style.display='none'">
        <span class="svc-pr">${T('from')} ${money(s.from)}</span>
        <h3>${esc(s.t[LANG])}</h3>
        <p>${esc(s.d[LANG])}</p>
        <span class="svc-cue"><span>${T('book_short')}</span><span class="m-arrow">${I('arrow')}</span></span>
      </button>`).join('');
  }

  function renderPrices() {
    document.getElementById('price-tabs').innerHTML = PRICES.map(p => `
      <button type="button" class="chip ${p.id === activePriceTab ? 'on' : ''}" data-ptab="${p.id}">${esc(p.tab[LANG])}</button>
    `).join('');
    const group = PRICES.find(p => p.id === activePriceTab) || PRICES[0];
    document.getElementById('price-table').innerHTML = group.rows.map(([name, val, isFrom]) => `
      <tr>
        <td>${esc(name[LANG])}</td>
        <td>${isFrom ? T('from') + ' ' : ''}${money(val)}</td>
      </tr>`).join('');
  }

  function renderAIChips() {
    document.getElementById('drawer-chips').innerHTML = UI[LANG].chips
      .map(q => `<button type="button" class="chip" data-ask="${esc(q)}">${esc(q)}</button>`).join('');
  }

  function applyLang(lang) {
    LANG = lang;
    document.documentElement.lang = lang;
    document.title = UI[lang].page_title;
    document.querySelectorAll('.langs button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
    document.querySelectorAll('[data-t]').forEach(el => {
      const val = UI[lang][el.dataset.t];
      if (val != null) el.textContent = val;
    });
    document.querySelectorAll('[data-t-ph]').forEach(el => {
      const val = UI[lang][el.dataset.tPh];
      if (val != null) el.placeholder = val;
    });
    setupWordMoment();
    renderAdvantages();
    renderTeam();
    renderGallery();
    renderServices();
    renderPrices();
    renderAIChips();
    if (chatHistory.length === 1 && chatHistory[0].isWelcome) {
      chatHistory[0].html = esc(T('welcome_bot'));
      renderChat();
    }
  }

  /* ---------- DOCTOR BIO MODAL ---------- */
  const bioModal = document.getElementById('bio-modal');

  function openBio(docId) {
    const d = docById(docId);
    if (!d) return;
    document.getElementById('bio-content').innerHTML = `
      <div class="bio-photo" style="background:${d.c}">
        <img src="${IMG_BASE}${d.img}" alt="${esc(d.n[LANG])}" onerror="this.style.display='none'">
      </div>
      <div class="bio-info">
        <h3 id="bio-name">${esc(d.n[LANG])}</h3>
        <div class="role">${esc(d.role[LANG])}</div>
        <div class="exp">${d.exp} ${T('exp_yrs')}</div>
        <p>${esc(d.bio[LANG])}</p>
        <div style="font-size:13.5px;font-weight:700;margin-top:16px">${T('bio_why')}</div>
        <ul class="bio-list">
          ${d.pts[LANG].map(pt => `<li>${I('check')}<span>${esc(pt)}</span></li>`).join('')}
        </ul>
        <button type="button" class="btn btn-red btn-sm" data-book-from-bio="${d.id}">
          <span>${T('bio_book')}</span>${I('arrow')}
        </button>
      </div>`;
    bioModal.classList.add('open');
  }

  function closeBio() {
    bioModal.classList.remove('open');
  }

  /* ---------- GALLERY LIGHTBOX ---------- */
  const lbModal = document.getElementById('lb-modal');
  let lbIndex = 0;

  function openLightbox(idx) {
    lbIndex = (idx + GALLERY.length) % GALLERY.length;
    const item = GALLERY[lbIndex];
    document.getElementById('lb-img').src = IMG_BASE + item.img;
    document.getElementById('lb-img').alt = item.cap[LANG];
    document.getElementById('lb-caption').textContent = `${item.cap[LANG]}  (${lbIndex + 1} / ${GALLERY.length})`;
    lbModal.classList.add('open');
  }

  function closeLightbox() {
    lbModal.classList.remove('open');
  }

  /* ---------- VIDEO MODAL ---------- */
  const vidModal = document.getElementById('vid-modal');

  function openVideo() {
    document.getElementById('vid-frame').innerHTML =
      `<iframe src="https://www.youtube.com/embed/AN0ibQZZ_6I?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="TopDent"></iframe>`;
    vidModal.classList.add('open');
  }

  function closeVideo() {
    vidModal.classList.remove('open');
    document.getElementById('vid-frame').innerHTML = '';
  }

  /* ---------- DISCREET AI CLINIC ASSISTANT ---------- */
  const KB = [
    {
      re: /болить|біль|болит|боль|ниє|ноет|холодн|карієс|кариес|пульпіт|пульпит|pain|hurt|ache/i,
      doc: 'skvortsova', svc: 'endo',
      price: { uk: 'Консультація 700 грн · лікування від 1 500 грн', ru: 'Консультация 700 грн · лечение от 1 500 грн', en: 'Consultation 700 UAH · treatment from 1,500 UAH' },
      uk: 'Якщо турбує біль або чутливість, радимо не відкладати огляд. Терапевт-ендодонтист Ганна Скворцова проведе діагностику та безболісно пролікує зуб під мікроскопом.',
      ru: 'Если беспокоит боль или чувствительность, лучше не откладывать осмотр. Терапевт-эндодонтист Анна Скворцова проведёт диагностику и безболезненно пролечит зуб под микроскопом.',
      en: 'For toothache or sensitivity, Dr. Hanna Skvortsova will perform diagnostics and painless microscope treatment.'
    },
    {
      re: /імплант|имплант|implant|нема зуба|нет зуба|відсутн/i,
      doc: 'chernysh', svc: 'implant',
      price: { uk: 'Імплантація MIS від 16 900 грн · Straumann', ru: 'Имплантация MIS от 16 900 грн · Straumann', en: 'MIS implants from 16,900 UAH · Straumann' },
      uk: 'Імплантацію проводить к.м.н., хірург-імплантолог Андрій Черниш (15 років досвіду). Працюємо з системами MIS та Straumann. Перший крок — консультація і план лікування.',
      ru: 'Имплантацию проводит к.м.н., хирург-имплантолог Андрей Черныш (15 лет опыта). Работаем с системами MIS и Straumann. Первый шаг — консультация и план лечения.',
      en: 'Dr. Andrii Chernysh, PhD (15 yrs experience) performs MIS and Straumann implantology. Start with a consultation.'
    },
    {
      re: /брекет|елайнер|элайнер|прикус|вінір|винир|ортодонт|braces|veneer/i,
      doc: 'holub', svc: 'ortho',
      price: { uk: 'Брекети від 14 500 грн · Вінір 10 500 грн', ru: 'Брекеты от 14 500 грн · Винир 10 500 грн', en: 'Braces from 14,500 UAH · Veneer 10,500 UAH' },
      uk: 'Ортодонтією та вінірами займається Ліана Голуб (10 років досвіду). На консультації вона підбере оптимальну систему та покаже прогноз результату.',
      ru: 'Ортодонтией и винирами занимается Лиана Голуб (10 лет опыта). На консультации она подберёт оптимальную систему и покажет прогноз результата.',
      en: 'Dr. Liana Holub (10 yrs experience) specializes in braces, aligners and ceramic veneers.'
    },
    {
      re: /дит|ребен|ребён|син|дочк|child|kid|pediatric/i,
      doc: 'plaksienko', svc: 'kids',
      price: { uk: 'Дитяча консультація та адаптація — 700 грн', ru: 'Детская консультация и адаптация — 700 грн', en: 'Pediatric consultation — 700 UAH' },
      uk: 'У нас працює дитячий стоматолог Марина Плаксієнко (13 років досвіду) та є окрема яскрава дитяча кімната. Перший візит проходить мʼяко і без сліз.',
      ru: 'У нас работает детский стоматолог Марина Плаксиенко (13 лет опыта) и есть отдельная яркая детская комната. Первый визит проходит мягко и без слёз.',
      en: 'Dr. Maryna Plaksiienko (13 yrs experience) cares for children gently, with a dedicated kids’ playroom.'
    },
    {
      re: /чистк|гігієн|гигиен|airflow|gbt|відбіл|отбел|clean/i,
      doc: 'datsenko', svc: 'hygiene',
      price: { uk: 'Комплексна гігієна GBT — 2 500 грн · AirFlow — 2 000 грн', ru: 'Комплексная гигиена GBT — 2 500 грн · AirFlow — 2 000 грн', en: 'GBT hygiene — 2,500 UAH · AirFlow — 2,000 UAH' },
      uk: 'Професійну гігієну GBT та відбілювання Beyond проводить лікар-гігієніст Ольга Даценко — делікатно, теплою водою і без дискомфорту.',
      ru: 'Профессиональную гигиену GBT и отбеливание Beyond проводит врач-гигиенист Ольга Даценко — деликатно, тёплой водой и без дискомфорта.',
      en: 'Dr. Olha Datsenko performs gentle warm-water Swiss GBT hygiene and Beyond whitening.'
    },
    {
      re: /боюс|страх|уві сні|во сне|седац|наркоз|sleep|sedation/i,
      doc: 'bertsun', svc: 'sleep',
      price: { uk: 'Седація уві сні — від 7 000 грн / 2 год', ru: 'Седация во сне — от 7 000 грн / 2 ч', en: 'Sleep sedation — from 7,000 UAH / 2 hrs' },
      uk: 'Лікування уві сні супроводжує к.м.н., анестезіолог Костянтин Берцун (30 років досвіду). Усі процедури проходять абсолютно спокійно й безпечно.',
      ru: 'Лечение во сне сопровождает к.м.н., анестезиолог Константин Берцун (30 лет опыта). Все процедуры проходят абсолютно спокойно и безопасно.',
      en: 'Sleep sedation is led by Dr. Kostiantyn Bertsun, PhD (30 yrs experience) for calm, stress-free care.'
    },
    {
      re: /адрес|графік|график|де ви|где вы|телефон|hours|where/i,
      uk: 'Ми знаходимося за адресою: м. Вінниця, вул. С. Бандери, 9. Працюємо Пн–Пт 09:00–20:30, Сб 09:00–18:00 (Нд — вихідний). Тел.: (067) 567-06-22.',
      ru: 'Мы находимся по адресу: г. Винница, ул. С. Бандеры, 9. Работаем Пн–Пт 09:00–20:30, Сб 09:00–18:00 (Вс — выходной). Тел.: (067) 567-06-22.',
      en: 'We are at 9 S. Bandery St, Vinnytsia. Open Mon–Fri 09:00–20:30, Sat 09:00–18:00. Phone: (067) 567-06-22.'
    },
    {
      re: /цін|скільки|вартіст|прайс|сколько|цен|стоимост|price|cost/i,
      uk: 'Базові ціни: консультація — 700 грн, карієс — від 1 500 грн, гігієна GBT — 2 500 грн, коронка з цирконію — 8 400 грн, імплант MIS — від 16 900 грн. Підкажіть, що саме цікавить?',
      ru: 'Базовые цены: консультация — 700 грн, кариес — от 1 500 грн, гигиена GBT — 2 500 грн, коронка из циркония — 8 400 грн, имплант MIS — от 16 900 грн. Подскажите, что именно интересует?',
      en: 'Key prices: consultation 700 UAH, caries from 1,500 UAH, GBT hygiene 2,500 UAH, zirconia crown 8,400 UAH, MIS implant from 16,900 UAH. What are you interested in?'
    }
  ];

  const FALLBACK = {
    uk: 'Напишіть, що саме вас цікавить — конкретний лікар, симптом або ціна послуги — або оберіть зручний час для первинної консультації (700 грн).',
    ru: 'Напишите, что именно вас интересует — конкретный врач, симптом или цена услуги — или выберите удобное время для первичной консультации (700 грн).',
    en: 'Ask about a specific doctor, symptom or price — or book an initial consultation (700 UAH).'
  };

  function detectLang(text) {
    if (/[a-z]/i.test(text) && !/[а-яіїєґёыэъ]/i.test(text)) return 'en';
    if (/[іїєґʼ]/i.test(text)) return 'uk';
    if (/[ыэъё]|(^|[^а-я])(что|болит|сколько|нужно|хочу|стоит|цена|детск|во сне)([^а-я]|$)/i.test(text)) return 'ru';
    return LANG;
  }

  const chatHistory = [{ who: 'bot', html: '', isWelcome: true }];

  function renderChat(showTyping = false) {
    const log = document.getElementById('drawer-log');
    log.innerHTML = chatHistory.map(m =>
      `<div class="m ${m.who}">${m.who === 'user' ? esc(m.text) : m.html}</div>`
    ).join('') + (showTyping ? '<div class="m bot typing"><i></i><i></i><i></i></div>' : '');
    log.scrollTop = log.scrollHeight;
  }

  function askAI(text) {
    const clean = text.trim();
    if (!clean) return;
    chatHistory.push({ who: 'user', text: clean });
    renderChat(true);

    setTimeout(() => {
      const lang = detectLang(clean);
      const hit = KB.find(k => k.re.test(clean));
      let html = `<div>${esc(hit ? (hit[lang] || hit.uk) : FALLBACK[lang])}</div>`;

      if (hit && hit.price) {
        html += `<div class="m-price">${esc(hit.price[lang] || hit.price.uk)}</div>`;
      }

      if (hit && hit.doc) {
        const di = DOCTORS.findIndex(d => d.id === hit.doc);
        const d = DOCTORS[di];
        html += `<div class="dc">
          <img src="${IMG_BASE}${d.img}" alt="${esc(d.n[lang])}" onerror="this.style.display='none'">
          <div><b>${esc(d.n[lang])}</b><span>${esc(d.role[lang])} · ${d.exp} ${UI[lang].exp_yrs}</span></div>
        </div>`;

        const slots = [];
        for (let i = 0; i < 10 && slots.length < 2; i++) {
          const dt = addDays(today(), i);
          slotsFor(di, dt).filter(s => s.free).slice(0, 2 - slots.length).forEach(s => slots.push({ dt, t: s.t }));
        }
        if (slots.length) {
          html += `<div class="acts">${slots.map(a =>
            `<button type="button" data-bslot="${d.id}|${a.dt.getTime()}|${a.t}" data-svc="${hit.svc}">
              <span>${UI[lang].book_slot}: ${fmtDate(a.dt, lang)}, ${a.t}</span>${I('arrow')}
            </button>`
          ).join('')}</div>`;
        }
      } else {
        html += `<div class="acts"><button type="button" data-book data-svc="consult"><span>${UI[lang].pr_book} — 700 ${UI[lang].uah}</span>${I('arrow')}</button></div>`;
      }

      chatHistory.push({ who: 'bot', html });
      renderChat(false);
    }, 600);
  }

  /* ---------- ONLINE BOOKING MODAL ---------- */
  const B = { step: 0, svc: null, doc: null, date: null, time: null, remind: 'Viber', name: '', phone: '', note: '' };
  const bkModal = document.getElementById('bk-modal');

  function openBooking(pre = {}) {
    closeBio();
    document.getElementById('chat-drawer').classList.remove('open');
    Object.assign(B, { step: 0, svc: null, doc: null, date: null, time: null, remind: 'Viber' }, pre);
    if (B.svc && B.step === 0) B.step = 1;
    if (B.doc && B.step < 2) {
      B.step = 2;
      if (!B.svc) B.svc = docById(B.doc).sv[0];
    }
    if (B.date && B.time) B.step = 3;
    drawBooking();
    bkModal.classList.add('open');
  }

  function closeBooking() {
    bkModal.classList.remove('open');
  }

  function downloadICS() {
    if (!B.date || !B.time) return;
    const [hh, mm] = B.time.split(':').map(Number);
    const start = new Date(B.date);
    start.setHours(hh, mm, 0, 0);
    const end = new Date(start.getTime() + 45 * 60000);
    const fmt = dt => dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const docName = B.doc && B.doc !== 'any' ? docById(B.doc).n[LANG] : DOCTORS[0].n[LANG];
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TopDent//Booking//UA',
      'BEGIN:VEVENT', `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
      `SUMMARY:TopDent — ${svcById(B.svc).t[LANG]} (${docName})`,
      'LOCATION:Вінниця, вул. С. Бандери, 9',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
    a.download = 'topdent-visit.ics';
    a.click();
    toast(T('bk_cal_toast'));
  }

  function nextBookingStep() {
    if (B.step === 0 && !B.svc) return toast(T('bk_err_svc'));
    if (B.step === 1 && !B.doc) return toast(T('bk_err_doc'));
    if (B.step === 2 && (!B.date || !B.time)) return toast(T('bk_err_dt'));
    if (B.step === 3) {
      const nm = document.getElementById('bk-name');
      const ph = document.getElementById('bk-phone');
      const ag = document.getElementById('bk-agree');
      const nt = document.getElementById('bk-note');
      if (!nm.value.trim() || ph.value.replace(/\D/g, '').length < 10) return toast(T('bk_err_form'));
      if (!ag.checked) return toast(T('bk_err_agree'));
      B.name = nm.value.trim();
      B.phone = ph.value.trim();
      B.note = nt ? nt.value.trim() : '';
      const bookedDocId = B.doc && B.doc !== 'any' ? B.doc : DOCTORS[0].id;
      bookedSlots.add(slotKey(bookedDocId, B.date, B.time));
    }
    B.step++;
    drawBooking();
  }

  function drawBooking() {
    const body = document.getElementById('bk-body');
    const prog = document.getElementById('bk-prog');
    const progl = document.getElementById('bk-progl');
    const foot = document.getElementById('bk-foot');

    prog.querySelectorAll('i').forEach((bar, i) => bar.classList.toggle('on', i <= B.step));
    progl.innerHTML = UI[LANG].bk_steps.map(s => `<span>${s}</span>`).join('');
    prog.style.display = progl.style.display = B.step > 3 ? 'none' : '';
    foot.style.display = B.step > 3 ? 'none' : '';

    document.getElementById('bk-back').style.visibility = B.step > 0 ? 'visible' : 'hidden';
    document.getElementById('bk-next').textContent = B.step === 3 ? T('bk_confirm') : T('bk_next');

    const dObj = B.doc && B.doc !== 'any' ? docById(B.doc) : null;
    const summaryParts = [
      B.svc && `<b>${esc(svcById(B.svc).t[LANG])}</b>`,
      dObj && esc(dObj.n[LANG].split(' ').slice(0, 2).join(' ')),
      B.doc === 'any' && esc(T('bk_any_doc')),
      B.date && fmtDate(B.date),
      B.time
    ].filter(Boolean);
    document.getElementById('bk-sum').innerHTML = summaryParts.join(' · ') || T('bk_step1_hint');

    if (B.step === 0) {
      const pickList = ['consult', 'therapy', 'endo', 'implant', 'prosth', 'veneers', 'ortho', 'hygiene', 'kids', 'sleep'];
      body.innerHTML = `<div class="pick">${pickList.map(id => {
        const s = svcById(id);
        return `<button type="button" class="opt ${B.svc === s.id ? 'on' : ''}" data-k="svc" data-v="${s.id}">
          <span class="ava">${I(s.ic)}</span>
          <span><b>${esc(s.t[LANG])}</b><span>${T('from')} ${money(s.from)}</span></span>
        </button>`;
      }).join('')}</div>`;
    } else if (B.step === 1) {
      const list = DOCTORS.filter(x => x.sv.includes(B.svc));
      body.innerHTML = `<div class="pick">
        ${list.map(x => `
          <button type="button" class="opt ${B.doc === x.id ? 'on' : ''}" data-k="doc" data-v="${x.id}">
            <span class="ava" style="background:${x.c}"><img src="${IMG_BASE}${x.img}" alt="" onerror="this.remove()"></span>
            <span>
              <b>${esc(x.n[LANG].split(' ').slice(0, 2).join(' '))}</b>
              <span>${esc(x.role[LANG])}</span>
              <span style="display:block;color:var(--green);font-weight:600;margin-top:2px">${T('bk_nearest')}: ${nextLabel(DOCTORS.indexOf(x))}</span>
            </span>
          </button>`).join('')}
        <button type="button" class="opt ${B.doc === 'any' ? 'on' : ''}" data-k="doc" data-v="any">
          <span class="ava" style="background:var(--soft);color:var(--ink)">${I('users')}</span>
          <span><b>${T('bk_any_doc')}</b><span>${T('bk_any_doc_sub')}</span></span>
        </button>
      </div>`;
    } else if (B.step === 2) {
      const di = B.doc === 'any' ? -1 : DOCTORS.findIndex(x => x.id === B.doc);
      const getSlots = dt => di < 0 ? mergeSlots(dt) : slotsFor(di, dt);
      const t0 = today();
      const start = addDays(t0, -((t0.getDay() + 6) % 7));
      const dwMon = [...UI[LANG].dw.slice(1), UI[LANG].dw[0]];
      let cells = dwMon.map(x => `<div class="dw">${x}</div>`).join('');
      for (let i = 0; i < 21; i++) {
        const dt = addDays(start, i);
        const past = dt < t0;
        const free = !past && getSlots(dt).some(s => s.free);
        const sel = B.date && dt.getTime() === B.date.getTime();
        cells += `<button type="button" ${past || !free ? 'disabled' : ''} class="${sel ? 'on' : ''}" data-k="date" data-v="${dt.getTime()}">${dt.getDate()}${free ? '<i class="dt"></i>' : ''}</button>`;
      }
      const slots = B.date ? getSlots(B.date) : [];
      body.innerHTML = `<div class="cal">${cells}</div>
        ${B.date
          ? `<h4 style="margin-top:18px;font-size:16.5px">${fmtDay(B.date)}</h4>
             <div class="slot-grid">${slots.map(s => `<button type="button" class="slot ${s.free ? '' : 'taken'} ${B.time === s.t ? 'on' : ''}" data-k="time" data-v="${s.t}">${s.t}</button>`).join('')}</div>`
          : `<p class="muted small" style="margin-top:16px">${T('bk_pick_day')}</p>`}`;
    } else if (B.step === 3) {
      body.innerHTML = `<div class="form">
        <label class="inp">${T('bk_name_l')}<input id="bk-name" autocomplete="name" value="${esc(B.name)}" placeholder="${esc(T('bk_name_ph'))}"></label>
        <label class="inp">${T('bk_phone_l')}<input id="bk-phone" type="tel" autocomplete="tel" value="${esc(B.phone)}" placeholder="+380 67 000 00 00"></label>
        <label class="inp full">${T('bk_note_l')}<textarea id="bk-note" rows="2" placeholder="${esc(T('bk_note_ph'))}">${esc(B.note)}</textarea></label>
        <div class="inp full">${T('bk_remind_l')}
          <div class="seg">${['Viber', 'Telegram', 'SMS'].map(x => `<button type="button" class="chip ${B.remind === x ? 'on' : ''}" data-k="remind" data-v="${x}">${x}</button>`).join('')}</div>
        </div>
        <label class="ck full"><input type="checkbox" id="bk-agree" checked> ${T('bk_agree')}</label>
      </div>`;
    } else {
      const docName = dObj ? dObj.n[LANG] : DOCTORS[0].n[LANG];
      body.innerHTML = `<div class="ok-screen">
        <div class="ok-ic">${I('check')}</div>
        <h3 style="font-size:24px">${T('bk_ok_h')}</h3>
        <p class="muted" style="max-width:44ch">${T('bk_ok_p').replace('{remind}', B.remind)}</p>
        <div class="ok-card">
          <div><span>${UI[LANG].bk_steps[0]}</span><br><b>${esc(svcById(B.svc).t[LANG])}</b></div>
          <div><span>${UI[LANG].bk_steps[1]}</span><br><b>${esc(docName)}</b></div>
          <div><span>${UI[LANG].bk_steps[2]}</span><br><b>${fmtDay(B.date)} · ${B.time}</b></div>
          <div><span>${T('c_addr_l')}</span><br><b>${T('addr_short')}</b></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:4px">
          <button type="button" class="btn btn-line btn-sm" id="bk-ics">${I('cal')}<span>${T('bk_ok_cal')}</span></button>
          <button type="button" class="btn btn-red btn-sm" data-close>${T('bk_ok_done')}</button>
        </div>
      </div>`;
    }
  }

  /* ---------- TASTESKILL MOMENTS (Hero Entrance + Picture Develops + Word Highlight) ---------- */
  function setupWordMoment() {
    const el = document.getElementById('word-moment');
    if (!el) return;
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="wh-w" style="transition-delay:${Math.min(i * 40, 560)}ms">${esc(w)}</span>`).join(' ');
  }

  function initMoments() {
    // 1. Hero entrance once on load
    requestAnimationFrame(() => {
      requestAnimationFrame(() => document.documentElement.classList.add('m-enter-done'));
    });

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dev = document.querySelector('[data-develop]');
    const wm = document.getElementById('word-moment');
    if (reduce || !('IntersectionObserver' in window)) {
      if (dev) dev.classList.add('is-developed');
      if (wm) wm.classList.add('wh-on');
      return;
    }

    // 2. Picture-develops (film) + Word-highlight once on scroll into view
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        if (en.target.hasAttribute('data-develop')) en.target.classList.add('is-developed');
        if (en.target.id === 'word-moment') en.target.classList.add('wh-on');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.25 });

    if (dev) obs.observe(dev);
    if (wm) obs.observe(wm);
  }

  /* ---------- INIT & EVENTS ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateIcons();
    chatHistory[0].html = esc(T('welcome_bot'));
    applyLang('uk');
    initMoments();
    renderChat();

    // Language switch
    document.querySelectorAll('.langs button').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.l));
    });

    // Mobile drawer
    const burger = document.getElementById('burger');
    const mobDrawer = document.getElementById('mob-drawer');
    burger.addEventListener('click', () => {
      const open = mobDrawer.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    mobDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobDrawer.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }));

    // Price category tabs
    document.getElementById('price-tabs').addEventListener('click', e => {
      const tab = e.target.closest('[data-ptab]');
      if (!tab) return;
      activePriceTab = tab.dataset.ptab;
      renderPrices();
    });

    // Clinic video modal
    document.getElementById('open-video').addEventListener('click', openVideo);
    document.getElementById('vid-close').addEventListener('click', closeVideo);
    vidModal.addEventListener('click', e => { if (e.target === vidModal) closeVideo(); });

    // Lightbox controls
    document.getElementById('lb-prev').addEventListener('click', () => openLightbox(lbIndex - 1));
    document.getElementById('lb-next').addEventListener('click', () => openLightbox(lbIndex + 1));
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    lbModal.addEventListener('click', e => { if (e.target === lbModal) closeLightbox(); });

    // Bio modal controls
    bioModal.addEventListener('click', e => {
      if (e.target === bioModal || e.target.closest('[data-close-bio]')) return closeBio();
      const b = e.target.closest('[data-book-from-bio]');
      if (b) {
        const d = docById(b.dataset.bookFromBio);
        openBooking({ doc: d.id, svc: d.sv[0] });
      }
    });

    // Floating AI helper drawer
    const chatDrawer = document.getElementById('chat-drawer');
    const openChat = () => {
      chatDrawer.classList.add('open');
      document.getElementById('drawer-input').focus();
    };
    document.getElementById('fab-chat').addEventListener('click', openChat);
    document.getElementById('open-ai-from-prices').addEventListener('click', openChat);
    document.getElementById('chat-close').addEventListener('click', () => chatDrawer.classList.remove('open'));
    document.getElementById('drawer-form').addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('drawer-input');
      if (inp.value.trim()) {
        askAI(inp.value);
        inp.value = '';
      }
    });

    // Global delegated clicks
    document.addEventListener('click', e => {
      const bookBtn = e.target.closest('[data-book]');
      if (bookBtn) {
        e.stopPropagation();
        openBooking({ svc: bookBtn.dataset.svc || null, doc: bookBtn.dataset.doc || null });
        return;
      }
      const bslot = e.target.closest('[data-bslot]');
      if (bslot) {
        const [docId, ts, time] = bslot.dataset.bslot.split('|');
        openBooking({ doc: docId, svc: bslot.dataset.svc, date: new Date(+ts), time });
        return;
      }
      const askBtn = e.target.closest('[data-ask]');
      if (askBtn) {
        askAI(askBtn.dataset.ask);
        return;
      }
      const bioCard = e.target.closest('[data-bio]');
      if (bioCard) {
        openBio(bioCard.dataset.bio);
        return;
      }
      const lbItem = e.target.closest('[data-lb]');
      if (lbItem) {
        openLightbox(+lbItem.dataset.lb);
      }
    });

    // Keyboard activation for doctor cards + modals
    document.addEventListener('keydown', e => {
      if (e.key === 'Enter' && document.activeElement && document.activeElement.dataset.bio) {
        openBio(document.activeElement.dataset.bio);
      }
      if (e.key === 'Escape') {
        closeBooking();
        closeBio();
        closeLightbox();
        closeVideo();
        chatDrawer.classList.remove('open');
      }
      if (lbModal.classList.contains('open')) {
        if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
      }
    });

    // Active section highlight in sticky navigation (scroll-spy)
    const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
    const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window && sections.length) {
      const io = new IntersectionObserver(entries => {
        const hit = entries.find(en => en.isIntersecting);
        if (!hit) return;
        const id = '#' + hit.target.id;
        navLinks.forEach(a => {
          const on = a.getAttribute('href') === id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 });
      sections.forEach(sec => io.observe(sec));
    }

    // Booking modal clicks
    bkModal.addEventListener('click', e => {
      if (e.target === bkModal || e.target.closest('[data-close]')) return closeBooking();
      if (e.target.closest('#bk-ics')) return downloadICS();
      if (e.target.closest('#bk-next')) return nextBookingStep();
      if (e.target.closest('#bk-back')) {
        B.step = Math.max(0, B.step - 1);
        drawBooking();
        return;
      }
      const opt = e.target.closest('[data-k]');
      if (opt) {
        const { k, v } = opt.dataset;
        B[k] = k === 'date' ? new Date(+v) : v;
        if (k === 'date') B.time = null;
        if (k === 'svc') B.doc = null;
        drawBooking();
      }
    });
  });
})();
