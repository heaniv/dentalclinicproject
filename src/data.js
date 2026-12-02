export const services = [
  {
    name: "Консультація стоматолога",
    description: "Первинний огляд і план лікування",
    duration: "30 хв",
    price: "від 500 ₴",
    icon: "stethoscope",
  },
  {
    name: "Професійна гігієна",
    description: "Комплексне чищення зубів",
    duration: "60 хв",
    price: "від 1 200 ₴",
    icon: "sparkles",
  },
  {
    name: "Лікування карієсу",
    description: "Дбайливе відновлення зуба",
    duration: "60 хв",
    price: "від 1 500 ₴",
    icon: "plus",
  },
  {
    name: "Відбілювання",
    description: "Безпечне освітлення емалі",
    duration: "90 хв",
    price: "від 3 500 ₴",
    icon: "wand",
  },
  {
    name: "Дитяча стоматологія",
    description: "Спокійний прийом для дітей",
    duration: "40 хв",
    price: "від 700 ₴",
    icon: "baby",
  },
  {
    name: "Екстрений прийом",
    description: "Допомога при гострому болю",
    duration: "30 хв",
    price: "від 800 ₴",
    icon: "zap",
  },
];

export const doctors = [
  {
    name: "Олена Коваль",
    role: "Стоматолог-терапевт",
    initials: "ОК",
    color: "blue",
  },
  {
    name: "Андрій Мельник",
    role: "Хірург-імплантолог",
    initials: "АМ",
    color: "lavender",
  },
  {
    name: "Марія Бондар",
    role: "Дитячий стоматолог",
    initials: "МБ",
    color: "peach",
  },
];

export const appointmentTimes = [
  "09:00",
  "10:30",
  "12:00",
  "14:00",
  "15:30",
  "17:00",
];

export const initialAppointments = [
  {
    id: "a1",
    patient: "Ірина Шевченко",
    service: "Професійна гігієна",
    doctor: "Олена Коваль",
    time: "09:00",
    status: "Підтверджено",
    phone: "+380 67 234 56 78",
  },
  {
    id: "a2",
    patient: "Максим Петренко",
    service: "Консультація стоматолога",
    doctor: "Андрій Мельник",
    time: "10:30",
    status: "Очікує",
    phone: "+380 50 123 45 67",
  },
  {
    id: "a3",
    patient: "Софія Кравець",
    service: "Дитяча стоматологія",
    doctor: "Марія Бондар",
    time: "11:00",
    status: "Підтверджено",
    phone: "+380 93 765 43 21",
  },
  {
    id: "a4",
    patient: "Дмитро Лисенко",
    service: "Лікування карієсу",
    doctor: "Олена Коваль",
    time: "13:00",
    status: "Підтверджено",
    phone: "+380 67 111 22 33",
  },
  {
    id: "a5",
    patient: "Наталія Романюк",
    service: "Відбілювання",
    doctor: "Андрій Мельник",
    time: "14:30",
    status: "Завершено",
    phone: "+380 50 222 33 44",
  },
];

export const appointmentDateLabel = new Intl.DateTimeFormat("uk-UA", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date(2026, 11, 2));
