# MediCore — Hospital Management System (Frontend)

A premium, production-styled Hospital Management System frontend built for a
college final-year project submission.

## Tech Stack
- React 18 + Vite
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- React Router DOM v6
- Framer Motion (page/section animations)
- React Icons (Feather set)
- Recharts (dashboard analytics)
- Axios (API-ready service layer)

## Getting Started
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to /dist
```

## Demo Accounts
Login uses a mock auth flow (`src/context/AuthContext.jsx`) — no real backend
required to explore the app. On the Sign In screen, pick a role tab
(Admin / Doctor / Patient), enter any email + password, and you'll land in
that role's dashboard:

| Role    | Route      |
|---------|------------|
| Admin   | `/admin`   |
| Doctor  | `/doctor`  |
| Patient | `/patient` |

## Project Structure
```
src/
 ├── components/
 │    ├── ui/          Button, Card, Modal, Table, Badge, Loader, SearchBar…
 │    ├── layout/       Navbar, Footer, Sidebar, DashboardNavbar
 │    ├── landing/       Hero, Services, Departments, Testimonials…
 │    └── charts/       Recharts wrappers (Revenue, Department, Patient trend)
 ├── pages/
 │    ├── landing/      Home.jsx
 │    ├── auth/         Login.jsx, Register.jsx
 │    ├── admin/        AdminDashboard + Doctors/Patients/Appointments/Reports/Settings
 │    ├── doctor/       DoctorDashboard + Patients/Schedule/Prescriptions/Records
 │    └── patient/      PatientDashboard + Appointments/History/Prescriptions/Health
 ├── layouts/           MainLayout (public site), DashboardLayout (sidebar+topbar shell)
 ├── context/           ThemeContext (dark mode), AuthContext (demo auth), ToastContext
 ├── hooks/             useLocalStorage, useDebounce
 ├── data/              mockData.js — swap for real API responses
 ├── services/          api.js — pre-wired Axios instance + endpoint groups
 └── utils/             helpers.js — formatters, class merging, status colors
```

## Connecting a Real Backend
Every page currently reads from `src/data/mockData.js`. To connect a real
API: point `VITE_API_BASE_URL` at your server (see `.env.example`), then
replace the mock imports in each page with calls from `src/services/api.js`
(`authApi`, `patientApi`, `doctorApi`, `appointmentApi`).

## Design Notes
- Color system: clinical blue primary + soft teal "vital sign" accent, with
  a coral `vital` color reserved for emergency/alert moments only.
- Glassmorphism (`.glass-panel`) is used consistently for navbars, sidebars,
  modals and cards so the whole app reads as one coherent surface language.
- The recurring ECG pulse-line motif (hero, loaders) ties the visual identity
  back to the healthcare subject matter instead of using a generic spinner.
- Dark mode is fully supported via Tailwind's `class` strategy — toggle from
  the navbar (public site) or dashboard topbar.
