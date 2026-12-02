# Dental Clinic

Responsive Ukrainian dental clinic website and appointment workflow prototype.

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

## Production requirements

This repository currently contains a front-end MVP. It does not yet provide real authentication, a shared database, server-side booking validation, email/SMS reminders, or secure patient records. The role selector is a demo preview, not access control. Before using real patient data, connect a backend such as Supabase/Postgres, implement and verify role-based access policies, and configure backups, notifications, and applicable privacy safeguards.

## Deploy

The site is a static Vite build and can be deployed to Vercel with the default settings:

- Build command: `npm run build`
- Output directory: `dist`
