# MediCore HMS — Backend API

Node.js + Express + MongoDB backend built specifically to match the
`medicore-hms` React frontend (Vite + Tailwind + React Router + Axios).

## Tech Stack
Express · MongoDB/Mongoose · JWT · bcryptjs · Helmet · CORS · Morgan ·
express-validator · express-mongo-sanitize · express-rate-limit · Multer

## Setup
```bash
cd backend
npm install
cp .env.example .env      # edit MONGO_URI / JWT_SECRET if needed
npm run seed               # populates demo data (1 admin, 5 doctors, 20 patients, 36 appointments)
npm run dev                 # starts on http://localhost:5000
```

## Demo Credentials
All seeded accounts use the password `password123`.

| Role    | Email                        |
|---------|-------------------------------|
| Admin   | admin@medicore.com            |
| Doctor  | rohan.mehta@medicore.com      |
| Patient | patient@medicore.com          |

(4 more doctors are seeded too: aisha.khan / leon.park / meera.iyer / carlos.ruiz @medicore.com)

## API Overview

### Auth — `/api/auth`
| Method | Route | Access |
|---|---|---|
| POST | /register | Public |
| POST | /login | Public |
| POST | /logout | Private |
| GET | /me | Private |
| PUT | /profile | Private |
| PUT | /change-password | Private |

### Doctors — `/api/doctors`
`GET /` (public, search+pagination) · `GET /:id` (public) · `GET /:id/appointments` (doctor/admin)
`GET /:id/patients` (doctor/admin) · `POST /` (admin) · `PUT /:id` (admin/doctor) · `DELETE /:id` (admin)

### Patients — `/api/patients`
`GET /` (admin/doctor/receptionist) · `GET /:id` (self/staff) · `PUT /:id` (self/staff) · `DELETE /:id` (admin)

### Departments — `/api/departments`
`GET /` public · `GET /:id` public · `POST /` `PUT /:id` `DELETE /:id` (admin)

### Appointments — `/api/appointments`
`GET /` `GET /:id` `POST /` `PUT /:id` `PUT /:id/status` `PUT /:id/reschedule` `DELETE /:id` (cancel)
Prevents double-booking the same doctor/date/time; validates dates aren't in the past.

### Medical Records — `/api/medical-records`
Full CRUD, scoped so patients only see their own records; doctors/admin can write.

### Prescriptions — `/api/prescriptions`
Full CRUD, doctors create, patients read their own.

### Notifications — `/api/notifications`
`GET /` `PUT /:id/read` `PUT /read-all` `DELETE /:id`

### Dashboard analytics — `/api/dashboard`
`GET /admin` `GET /doctor` `GET /patient` — chart-ready JSON for Recharts (revenue trend, department load, patient trend, stats cards).

### Contact — `/api/contact`
`POST /` public · `GET /` admin

## Response Shape
```json
// success
{ "success": true, "message": "...", "data": {}, "pagination": { "page": 1, "limit": 10, "total": 100, "totalPages": 10 } }
// error
{ "success": false, "message": "..." }
```

## Security
Helmet, CORS locked to `CLIENT_URL`, rate limiting (general + stricter on auth),
`express-mongo-sanitize` against NoSQL injection, bcrypt password hashing,
JWT auth (`{ userId, role }` payload), role-based route guards, centralized
error handler for Mongoose cast/validation/duplicate-key errors.
