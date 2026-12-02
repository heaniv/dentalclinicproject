import { initialAppointments } from "./data.js";
import { createBookingController } from "./booking.js";
import {
  renderDashboard,
  renderFooter,
  renderHeader,
  renderPublicSite,
} from "./templates.js";
import "./styles.css";

const storageKey = "dental-appointments";
const header = document.querySelector("#site-header");
const main = document.querySelector("#app-main");
const footer = document.querySelector("#site-footer");
const dialog = document.querySelector("#booking-dialog");

const state = {
  role: "site",
  appointments: loadAppointments(),
};

function loadAppointments() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [...initialAppointments];
  } catch {
    return [...initialAppointments];
  }
}

function saveAppointments() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state.appointments));
  } catch (error) {
    console.error(
      "Could not save appointment requests in this browser.",
      error,
    );
  }
}

function render() {
  header.innerHTML = renderHeader(state.role);
  main.innerHTML =
    state.role === "site"
      ? renderPublicSite()
      : renderDashboard(state.role, state.appointments);
  footer.innerHTML = renderFooter();
  footer.hidden = state.role !== "site";
}

function createAppointment(appointment) {
  state.appointments = [...state.appointments, appointment].sort(
    (left, right) => left.time.localeCompare(right.time),
  );
  saveAppointments();
  render();
}

const booking = createBookingController(dialog, createAppointment);

header.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "book") booking.open();
  if (action === "home") {
    event.preventDefault();
    state.role = "site";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (action === "portal") {
    state.role = "patient";
    render();
  }
});

header.addEventListener("change", (event) => {
  if (event.target.id !== "role-select") return;
  state.role = event.target.value;
  render();
});

main.addEventListener("click", (event) => {
  if (event.target.closest('[data-action="book"]')) booking.open();
});

main.addEventListener("input", (event) => {
  if (event.target.name !== "search") return;
  const query = event.target.value.trim().toLocaleLowerCase("uk-UA");
  const rows = [...main.querySelectorAll("[data-appointment-rows] tr")];
  let visibleCount = 0;

  for (const row of rows) {
    const matches = row.textContent.toLocaleLowerCase("uk-UA").includes(query);
    row.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  const emptyState = main.querySelector(".empty-state");
  if (emptyState) emptyState.hidden = visibleCount > 0;
  const count = main.querySelector("[data-result-count]");
  if (count)
    count.textContent = `Показано ${visibleCount} із ${rows.length} записів`;
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

window.addEventListener("beforeunload", () => booking.destroy(), {
  once: true,
});

render();
