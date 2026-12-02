# Dental Clinic

Responsive Ukrainian dental clinic website and appointment workflow prototype, built with semantic HTML, CSS, and native JavaScript modules.

## Run locally

```sh
npm install
npm run dev
```

## Current features

- Public clinic landing page with services, team, contacts, and white/blue visual theme.
- Multi-step appointment request flow with service, clinician, time, and patient contact selection.
- Admin, clinician, and patient dashboard views, with a calendar, appointment table, filters, and summary cards.
- Appointment requests persist in this browser's `localStorage` for demonstration.
- Use the role selector in the header to preview each dashboard.

## Frontend structure

- `index.html` defines the page landmarks and booking dialog.
- `src/data.js` contains demo service, clinician, and appointment data.
- `src/icons.js` renders the inline SVG icon set.
- `src/templates.js` contains markup templates for the public site and dashboards.
- `src/booking.js` owns the multi-step booking dialog and form validation.
- `src/main.js` coordinates state, rendering, event delegation, and browser persistence.
- `src/styles.css` contains responsive layout and component styles.

Run `npm run format` to format HTML, CSS, and JavaScript with Prettier.

## Production requirements

This repository currently contains a front-end MVP. It does not yet provide real authentication, a shared database, server-side booking validation, email/SMS reminders, or secure patient records. The role selector is a demo preview, not access control. Before using real patient data, connect a backend such as Supabase/Postgres, implement and verify role-based access policies, and configure backups, notifications, and applicable privacy safeguards.

## Deploy

The site is a static Vite build and can be deployed to Vercel with the default settings:

- Build command: `npm run build`
- Output directory: `dist`
