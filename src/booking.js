import {
  appointmentDateLabel,
  appointmentTimes,
  doctors,
  services,
} from "./data.js";
import { icon } from "./icons.js";
import { escapeHtml } from "./templates.js";

const days = ["Ср, 2", "Чт, 3", "Пт, 4", "Сб, 5", "Пн, 7"];

export function createBookingController(dialog, onCreate) {
  const booking = {
    step: 1,
    service: "",
    doctor: "",
    time: "",
    day: days[0],
    patient: "",
    phone: "",
  };

  function render() {
    if (booking.step === 4) {
      dialog.innerHTML = `<div class="success-state"><button class="modal-close" type="button" data-action="close-booking" aria-label="Закрити">${icon("plus", 18)}</button>
        <span class="success-icon">${icon("check", 30)}</span><div class="eyebrow">ЗАПИТ НАДІСЛАНО</div>
        <h2 id="booking-title">Дякуємо, ${escapeHtml(booking.patient.split(" ")[0])}!</h2>
        <p>Адміністратор зв’яжеться з вами, щоб підтвердити час прийому.</p>
        <div class="booking-summary">${icon("calendar", 18)} ${escapeHtml(booking.service)} · ${escapeHtml(booking.doctor)} · ${escapeHtml(booking.day)}, ${escapeHtml(booking.time)}</div>
        <button class="btn primary full" type="button" data-action="close-booking">Готово</button></div>`;
      return;
    }

    const title = ["Оберіть послугу", "Оберіть лікаря й час", "Ваші контакти"][
      booking.step - 1
    ];
    const description = [
      "Підберемо спеціаліста й тривалість прийому.",
      "Оберіть зручні дату та час.",
      "Адміністратор підтвердить ваш запис.",
    ][booking.step - 1];
    const content =
      booking.step === 1
        ? renderServiceOptions()
        : booking.step === 2
          ? renderTimeOptions()
          : renderContactForm();
    dialog.innerHTML = `<div class="booking-modal"><button class="modal-close" type="button" data-action="close-booking" aria-label="Закрити">${icon("plus", 18)}</button>
      <div class="modal-eyebrow">ЗАПИС НА ПРИЙОМ · КРОК ${booking.step} З 3</div>
      <div class="progress" role="progressbar" aria-valuenow="${booking.step}" aria-valuemin="1" aria-valuemax="3"><i style="width:${booking.step * 33.33}%"></i></div>
      <h2 id="booking-title">${title}</h2><p class="muted">${description}</p>${content}
      <div class="modal-footer">${booking.step > 1 ? '<button class="back-button" type="button" data-action="previous-step">' + icon("arrowLeft", 15) + "Назад</button>" : ""}
      ${booking.step < 3 ? `<button class="btn primary full" type="button" data-action="next-step" ${canContinue() ? "" : "disabled"}>Продовжити ${icon("arrowRight", 17)}</button>` : ""}
      <small>${icon("shield", 14)} Дані форми зберігаються для обробки запиту на запис</small></div></div>`;
  }

  function renderServiceOptions() {
    return `<div class="booking-options">${services
      .map(
        (
          service,
        ) => `<button class="booking-option ${booking.service === service.name ? "selected" : ""}" type="button" data-service="${escapeHtml(service.name)}">
      <span class="mini-service">${icon(service.icon, 18)}</span><span><b>${escapeHtml(service.name)}</b><small>${service.duration} · ${service.price}</small></span>${booking.service === service.name ? icon("check", 18) : ""}
    </button>`,
      )
      .join("")}</div>`;
  }

  function renderTimeOptions() {
    return `<div class="doctor-select">${doctors
      .map(
        (
          doctor,
        ) => `<button class="doctor-chip ${booking.doctor === doctor.name ? "selected" : ""}" type="button" data-doctor="${escapeHtml(doctor.name)}">
      <span class="chip-avatar ${doctor.color}">${doctor.initials}</span><span><b>${escapeHtml(doctor.name)}</b><small>${escapeHtml(doctor.role)}</small></span>${booking.doctor === doctor.name ? icon("check", 17) : ""}</button>`,
      )
      .join("")}</div>
      <div class="date-picker"><button type="button" aria-label="Попередній місяць">${icon("chevronLeft", 16)}</button><b>Грудень 2026</b><button type="button" aria-label="Наступний місяць">${icon("chevronRight", 16)}</button></div>
      <div class="day-list">${days.map((day) => `<button class="${booking.day === day ? "active" : ""}" type="button" data-day="${day}">${day}</button>`).join("")}</div>
      <div class="time-grid">${appointmentTimes.map((time) => `<button class="${booking.time === time ? "active" : ""}" type="button" data-time="${time}">${time}</button>`).join("")}</div>`;
  }

  function renderContactForm() {
    return `<form class="contact-form" id="booking-form">
      <label>Ім’я та прізвище<input name="patient" autocomplete="name" required minlength="2" value="${escapeHtml(booking.patient)}" placeholder="Наприклад, Олена Коваль"></label>
      <label>Номер телефону<input name="phone" type="tel" autocomplete="tel" required value="${escapeHtml(booking.phone)}" placeholder="+380 __ ___ __ __"></label>
      <div class="booking-summary">${icon("calendar", 17)}<span>${escapeHtml(booking.service)} · ${escapeHtml(booking.doctor)} · ${escapeHtml(booking.day)}, ${escapeHtml(booking.time)}</span></div>
      <button class="btn primary full" type="submit">Надіслати запит ${icon("arrowRight", 17)}</button>
    </form>`;
  }

  function canContinue() {
    return booking.step === 1
      ? Boolean(booking.service)
      : Boolean(booking.doctor && booking.time);
  }

  function open() {
    Object.assign(booking, {
      step: 1,
      service: "",
      doctor: "",
      time: "",
      day: days[0],
      patient: "",
      phone: "",
    });
    render();
    dialog.showModal();
  }

  function handleClick(event) {
    const control = event.target.closest("button");
    if (!control) return;
    if (control.dataset.action === "close-booking") {
      dialog.close();
      return;
    }
    if (control.dataset.action === "previous-step") {
      booking.step -= 1;
      render();
      return;
    }
    if (control.dataset.action === "next-step" && canContinue()) {
      booking.step += 1;
      render();
      return;
    }
    if (
      !control.dataset.service &&
      !control.dataset.doctor &&
      !control.dataset.day &&
      !control.dataset.time
    )
      return;
    if (control.dataset.service) booking.service = control.dataset.service;
    if (control.dataset.doctor) booking.doctor = control.dataset.doctor;
    if (control.dataset.day) booking.day = control.dataset.day;
    if (control.dataset.time) booking.time = control.dataset.time;
    render();
  }

  function handleInput(event) {
    if (event.target.name === "patient") booking.patient = event.target.value;
    if (event.target.name === "phone") booking.phone = event.target.value;
  }

  function handleSubmit(event) {
    if (event.target.id !== "booking-form") return;
    event.preventDefault();
    const form = new FormData(event.target);
    booking.patient = String(form.get("patient") ?? "").trim();
    booking.phone = String(form.get("phone") ?? "").trim();
    if (!event.target.reportValidity()) return;
    onCreate({
      id: crypto.randomUUID(),
      patient: booking.patient,
      phone: booking.phone,
      service: booking.service,
      doctor: booking.doctor,
      time: booking.time,
      status: "Очікує",
      day: booking.day,
      date: appointmentDateLabel,
    });
    booking.step = 4;
    render();
  }

  dialog.addEventListener("click", handleClick);
  dialog.addEventListener("input", handleInput);
  dialog.addEventListener("submit", handleSubmit);
  return {
    open,
    destroy() {
      dialog.removeEventListener("click", handleClick);
      dialog.removeEventListener("input", handleInput);
      dialog.removeEventListener("submit", handleSubmit);
    },
  };
}
