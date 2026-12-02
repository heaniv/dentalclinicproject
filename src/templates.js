import { appointmentDateLabel, doctors, services } from "./data.js";
import { icon } from "./icons.js";

export const escapeHtml = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

export function renderBrand() {
  return `<a class="brand" href="#top" data-action="home" aria-label="Дентал — на головну">
    <span class="brand-icon">${icon("activity", 19)}</span>
    <span>dent<span class="brand-blue">al</span><small>КЛІНІКА ЗДОРОВОЇ УСМІШКИ</small></span>
  </a>`;
}

export function renderHeader(role) {
  return `<div class="topbar">
    ${renderBrand()}
    ${
      role === "site"
        ? `<nav aria-label="Головна навігація">
          <a href="#services">Послуги</a><a href="#team">Наша команда</a>
          <a href="#about">Про клініку</a><a href="#contacts">Контакти</a>
        </nav>`
        : `<nav aria-label="Навігація кабінету"><button class="site-return" type="button" data-action="home">${icon("arrowLeft", 17)} Повернутися на сайт</button></nav>`
    }
    <div class="header-actions">
      <button class="portal-link" type="button" data-action="portal">${icon("user", 18)} Кабінет</button>
      <button class="btn primary small" type="button" data-action="book">Записатися ${icon("arrowRight", 17)}</button>
      <label class="visually-hidden" for="role-select">Демо-перегляд ролі</label>
      <select class="role-select" id="role-select" aria-label="Демо-перегляд ролі">
        ${[
          ["site", "Сайт"],
          ["admin", "Адмін"],
          ["doctor", "Лікар"],
          ["patient", "Пацієнт"],
        ]
          .map(
            ([value, label]) =>
              `<option value="${value}" ${role === value ? "selected" : ""}>${label}</option>`,
          )
          .join("")}
      </select>
    </div>
  </div>`;
}

function renderServiceCard(service, index) {
  return `<button class="service-card" type="button" data-action="book" aria-label="Записатися: ${escapeHtml(service.name)}">
    <span class="service-icon tint-${index}">${icon(service.icon, 22)}</span>
    <span class="service-title">${escapeHtml(service.name)}</span>
    <span class="service-desc">${escapeHtml(service.description)}</span>
    <span class="service-meta">${service.duration}<b>${service.price}</b></span>
    <span class="card-arrow">${icon("arrowRight", 18)}</span>
  </button>`;
}

export function renderPublicSite() {
  return `<div class="public-site" id="top">
    <section class="hero" id="about">
      <div class="hero-copy">
        <div class="eyebrow"><span class="live-dot"></span> Турботлива стоматологія поруч</div>
        <h1>Здорова усмішка<br>починається <em>з турботи.</em></h1>
        <p class="lead">Дбайливе лікування, уважні лікарі та зручний онлайн-запис для всієї родини.</p>
        <div class="hero-actions">
          <button class="btn primary" type="button" data-action="book">Обрати час прийому ${icon("arrowRight", 18)}</button>
          <a class="text-link" href="#services">Наші послуги ${icon("arrowDown", 17)}</a>
        </div>
        <div class="social-proof">
          <div class="avatar-stack"><span>ОК</span><span>АМ</span><span>МБ</span></div>
          <div><b>Турбота про кожну усмішку</b><small>Досвідчена команда клініки</small></div>
          <div class="rating"><span>★★★★★</span><small>5.0 · відгуки пацієнтів</small></div>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true"><div class="hero-shape">
        <div class="tooth-art">${icon("smile", 104)}</div>
        <span class="spark spark-one">${icon("sparkles", 31)}</span><span class="spark spark-two">${icon("sparkles", 44)}</span>
        <div class="floating-card"><span class="float-icon">${icon("calendar", 20)}</span><span><b>Запис онлайн</b><small>Зручний час у кілька кліків</small></span>${icon("check", 19, "float-check")}</div>
        <div class="hero-caption">Твоя усмішка — наша турбота</div>
      </div></div>
    </section>
    <div class="trust-strip" aria-label="Переваги клініки">
      <span>${icon("shield", 18)} Ліцензовані спеціалісти</span><span>${icon("heart", 18)} Дбайливе лікування</span>
      <span>${icon("clock", 18)} Зручний графік</span><span>${icon("users", 18)} Для всієї родини</span>
    </div>
    <section class="section services-section" id="services">
      <div class="section-head"><div><div class="eyebrow">НАШІ ПОСЛУГИ</div><h2>Допомога для <em>кожної усмішки</em></h2></div>
        <button class="text-link" type="button" data-action="book">Записатися на прийом ${icon("arrowRight", 17)}</button></div>
      <div class="service-grid">${services.map(renderServiceCard).join("")}</div>
    </section>
    <section class="team-section" id="team">
      <div class="team-copy"><div class="eyebrow">ЗНАЙОМТЕСЯ З КОМАНДОЮ</div><h2>Уважні лікарі.<br><em>Спокійний прийом.</em></h2>
        <p>Пояснюємо кожен крок, дбаємо про ваш комфорт і разом обираємо найкращий план лікування.</p>
        <button class="btn outline" type="button" data-action="book">Обрати свого лікаря ${icon("arrowRight", 17)}</button></div>
      <div class="doctor-cards">${doctors
        .map(
          (doctor) => `<article class="doctor-card">
        <div class="doctor-photo ${doctor.color}" aria-hidden="true"><span>${doctor.initials}</span><i>✦</i></div>
        <div class="doctor-info"><b>${escapeHtml(doctor.name)}</b><small>${escapeHtml(doctor.role)}</small><span>★★★★★ <small>Досвідчений фахівець</small></span></div>
      </article>`,
        )
        .join("")}</div>
    </section>
    <section class="cta-band"><div><div class="eyebrow">МИ ПОРУЧ</div><h2>Час подбати про свою усмішку?</h2><p>Запишіться онлайн — оберіть послугу, лікаря та зручний час.</p></div>
      <button class="btn white" type="button" data-action="book">Записатися онлайн ${icon("arrowRight", 18)}</button></section>
  </div>`;
}

const statSets = {
  admin: [
    ["Записи сьогодні", "5", "+12% до минулого тижня", "calendar"],
    ["Пацієнти", "248", "+18 нових цього місяця", "users"],
    ["Очікують підтвердження", "1", "потрібна ваша увага", "clock"],
    ["Виручка за місяць", "₴ 84 250", "+8% до минулого місяця", "creditCard"],
  ],
  doctor: [
    ["Прийоми сьогодні", "3", "за вашим графіком", "calendar"],
    ["Нові пацієнти", "3", "цього тижня", "users"],
    ["Середня оцінка", "4.9", "від пацієнтів", "heart"],
    ["Час прийому", "6 год", "у розкладі", "clock"],
  ],
  patient: [
    ["Майбутні візити", "2", "найближчий — 8 грудня", "calendar"],
    ["Відвідано", "8", "за весь час", "check"],
    ["План лікування", "1", "активний план", "heart"],
    ["Баланс бонусів", "240", "балів доступно", "creditCard"],
  ],
};

function renderStats(role) {
  return statSets[role]
    .map(
      ([label, value, note, iconName]) =>
        `<article class="stat-card"><div class="stat-top"><span>${label}</span>${icon(iconName, 18)}</div><strong>${value}</strong><small>${note}</small></article>`,
    )
    .join("");
}

function renderAppointmentRows(appointments) {
  return appointments
    .map((appointment) => {
      const statusClass =
        appointment.status === "Підтверджено"
          ? "confirmed"
          : appointment.status === "Очікує"
            ? "waiting"
            : "done";
      const initials = appointment.patient
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("");
      return `<tr><td><b class="time-cell">${escapeHtml(appointment.time)}</b><small>30–60 хв</small></td>
      <td><div class="patient-cell"><span class="patient-avatar">${escapeHtml(initials)}</span><span><b>${escapeHtml(appointment.patient)}</b><small>${escapeHtml(appointment.phone)}</small></span></div></td>
      <td>${escapeHtml(appointment.service)}</td><td>${escapeHtml(appointment.doctor)}</td>
      <td><span class="status ${statusClass}"><i></i>${escapeHtml(appointment.status)}</span></td>
      <td><button class="more-btn" type="button" aria-label="Дії із записом">${icon("more", 18)}</button></td></tr>`;
    })
    .join("");
}

function renderDashboardSidebar(role, count) {
  const profile =
    role === "patient"
      ? ["ІШ", "Ірина Шевченко", "Пацієнт"]
      : role === "doctor"
        ? ["ОК", "Олена Коваль", "Лікар"]
        : ["АД", "Адміністратор", "Керування клінікою"];
  return `<aside class="sidebar">${renderBrand()}<div class="workspace-label">РОБОЧИЙ ПРОСТІР</div>
    <button class="side-item active" type="button">${icon("layout", 17)}Огляд</button>
    <button class="side-item" type="button">${icon("calendar", 17)}Календар <span class="side-count">${count}</span></button>
    <button class="side-item" type="button">${icon("users", 17)}Пацієнти</button>
    <div class="sidebar-bottom"><button class="side-item" type="button">${icon("activity", 17)}Налаштування</button>
      <div class="user-mini"><div class="user-avatar">${profile[0]}</div><span><b>${profile[1]}</b><small>${profile[2]}</small></span>${icon("more", 18)}</div></div>
  </aside>`;
}

export function renderDashboard(role, appointments) {
  const patient = role === "patient";
  const clinician = role === "doctor";
  const visible = patient
    ? appointments.filter((item) => item.patient === "Ірина Шевченко")
    : clinician
      ? appointments.filter((item) => item.doctor === "Олена Коваль")
      : appointments;
  const greeting = patient
    ? "Вітаємо, Ірино 👋"
    : clinician
      ? "Доброго ранку, Олено 👋"
      : "Доброго ранку 👋";
  const heading = patient
    ? "Мої записи"
    : clinician
      ? "Мій розклад"
      : "Записи на сьогодні";
  return `<div class="dashboard">${renderDashboardSidebar(role, appointments.length)}
    <div class="dash-main"><div class="dash-top"><span class="crumb">Клініка ${icon("chevronRight", 14)} <b>${patient ? "Мій кабінет" : clinician ? "Кабінет лікаря" : "Панель адміністратора"}</b></span>
      <div class="dash-actions"><button class="icon-btn" type="button" aria-label="Пошук">${icon("search", 18)}</button><button class="icon-btn notification" type="button" aria-label="Сповіщення">${icon("bell", 18)}<i></i></button><div class="user-avatar small-avatar">${patient ? "ІШ" : clinician ? "ОК" : "АД"}</div></div></div>
      <div class="dash-heading"><div><div class="eyebrow">${appointmentDateLabel.toLocaleUpperCase("uk-UA")} · КИЇВ</div><h1>${greeting}</h1><p>${patient ? "Тут зібрані ваші візити та інформація про лікування." : clinician ? "Ваш розклад і пацієнти на сьогодні." : "Ось що відбувається у вашій клініці сьогодні."}</p></div>
        <button class="btn primary" type="button" data-action="book">${icon("plus", 18)}${patient ? "Новий запис" : "Створити запис"}</button></div>
      <div class="stats-grid">${renderStats(role)}</div>
      <div class="dash-content"><section class="appointments-panel" aria-labelledby="appointments-title">
        <div class="panel-head"><div><h2 id="appointments-title">${heading}</h2><p>${patient ? "Ваші заплановані візити" : appointmentDateLabel}</p></div>
          <div class="panel-controls"><label class="searchbox">${icon("search", 16)}<span class="visually-hidden">Пошук пацієнта</span><input name="search" placeholder="Пошук пацієнта..." autocomplete="off"></label><button class="filter-button" type="button">Сьогодні ${icon("chevronDown", 15)}</button></div></div>
        <div class="calendar-strip" aria-label="Дні тижня"><button type="button" aria-label="Попередній тиждень">${icon("chevronLeft", 16)}</button>${["ПН 30", "ВТ 01", "СР 02", "ЧТ 03", "ПТ 04", "СБ 05", "НД 06"].map((day, index) => `<button class="${index === 2 ? "today" : ""}" type="button"><span>${day.slice(0, 2)}</span><b>${day.slice(3)}</b></button>`).join("")}<button type="button" aria-label="Наступний тиждень">${icon("chevronRight", 16)}</button></div>
        <div class="table-wrap"><table><thead><tr><th>ЧАС</th><th>ПАЦІЄНТ</th><th>ПОСЛУГА</th><th>ЛІКАР</th><th>СТАТУС</th><th></th></tr></thead><tbody data-appointment-rows>${renderAppointmentRows(visible)}</tbody></table><p class="empty-state" hidden>Записів поки немає</p></div>
        <div class="panel-foot"><span data-result-count>Показано ${visible.length} із ${appointments.length} записів</span><button type="button">Переглянути всі ${icon("arrowRight", 14)}</button></div></section>
        <aside class="right-rail"><section class="quick-card"><div class="panel-head"><div><h3>Швидкий доступ</h3><p>Популярні дії</p></div></div>
          <button type="button" data-action="book"><span class="quick-icon blue-bg">${icon("plus", 17)}</span><span><b>Новий запис</b><small>Додати пацієнта до календаря</small></span>${icon("chevronRight", 16)}</button>
          <button type="button"><span class="quick-icon violet-bg">${icon("users", 17)}</span><span><b>Список пацієнтів</b><small>Картки та історія візитів</small></span>${icon("chevronRight", 16)}</button>
          <button type="button"><span class="quick-icon cyan-bg">${icon("activity", 17)}</span><span><b>Звіт за період</b><small>Статистика клініки</small></span>${icon("chevronRight", 16)}</button></section>
          <section class="next-card"><div class="next-top"><span>${icon("calendar", 16)} НАЙБЛИЖЧИЙ ПРИЙОМ</span>${icon("more", 17)}</div><div class="next-time">10:30 <small>сьогодні</small></div><b>Максим Петренко</b><p>Консультація стоматолога</p><div class="next-doctor"><span class="chip-avatar lavender">АМ</span><span>Лікар <b>Андрій Мельник</b></span></div><button class="next-detail" type="button">Деталі запису ${icon("arrowRight", 15)}</button></section>
          <div class="help-card"><span>${icon("help", 18)}</span><div><b>Потрібна допомога?</b><small>Ми завжди на зв’язку</small></div><button type="button">Написати</button></div></aside>
      </div></div></div>`;
}

export function renderFooter() {
  return `<div class="footer-inner"><div class="footer-main">${renderBrand()}<p>Стоматологія, де вам спокійно.<br>Піклуємося про усмішки всієї родини.</p></div>
    <div><b>Навігація</b><a href="#services">Послуги</a><a href="#team">Команда</a><a href="#about">Про клініку</a></div>
    <div><b>Контакти</b><a href="tel:+380441234567">+380 (44) 123 45 67</a><a href="mailto:hello@dental.clinic">hello@dental.clinic</a><span>м. Київ, вул. Затишна, 12</span></div>
    <div><b>Графік роботи</b><span>Пн–Пт · 09:00–19:00</span><span>Сб · 10:00–16:00</span><span>Неділя · вихідний</span></div></div>
    <div class="copyright">© 2026 Dental Clinic <span>Приватність · Умови користування</span></div>`;
}
