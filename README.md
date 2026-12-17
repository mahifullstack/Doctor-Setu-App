# Doctor Setu — Full-Stack Healthcare Portal

A full-stack healthcare platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict)**, **CSS Modules**, and **MongoDB + Mongoose**.

## Features
- **Dynamic Home Page**: Live department online doctor counts, approved doctor/lab search with server-side debounce & pagination, real slot calculation (`Schedule` minus booked `Appointment`s), CMS banners/FAQs/testimonials, and EN/HI/GU translations (`src/i18n/translations.json`).
- **Authentication & Security**: `httpOnly` JWT cookies (`jose`), `bcryptjs` password hashing, `src/proxy.ts` role-based route protection (`/admin/*`, `/provider/*`, `/patient/*`), Zod input validation, rate limiting, and security headers.
- **Super Admin Panel (`/admin`)**: Dashboard metrics, provider approval workflow with private document preview & rejection reason modal, doctor/lab/patient management, department CRUD, CMS CRUD, reviews moderation, and site settings.
- **Combined Provider Panel (`/provider`)**: Single unified panel whose sidebar and APIs adapt by `provider.type` (`doctor` vs `lab`) with strict 403 enforcement.
- **Patient Panel (`/patient`)**: Profile, doctor search, slot-based appointment booking (with double-booking unique index), lab test booking, PDF report download, prescriptions, Razorpay test-mode payments, and reviews.

## Setup Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure `.env.local`**
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/doctor_setu
   JWT_SECRET=your-32-char-secret-key
   ADMIN_EMAIL=admin@doctorsetu.in
   ADMIN_PASSWORD=Admin@123456

   # Optional Razorpay Test Mode
   RAZORPAY_KEY_ID=rzp_test_placeholder
   RAZORPAY_KEY_SECRET=rzp_secret_placeholder

   # Optional SMTP (Nodemailer)
   SMTP_HOST=smtp.example.com
   SMTP_PORT=587
   SMTP_USER=your-user
   SMTP_PASS=your-pass
   SMTP_FROM=Doctor Setu <no-reply@doctorsetu.in>
   ```

3. **Seed the database**
   ```bash
   npm run seed
   ```
   *(Or start the dev server and call `POST /api/seed`.)*

4. **Run the application**
   ```bash
   npm run dev
   ```

## Default Seeded Accounts
- **Super Admin**: `admin@doctorsetu.in` / `Admin@123456` (`/admin`)
- **Sample Doctor**: `doctor1@doctorsetu.in` / `Doctor@123456` (`/provider`)
- **Sample Lab**: `lab1@doctorsetu.in` / `Lab@123456` (`/provider`)
- **Sample Patient**: `patient@doctorsetu.in` / `Patient@123456` (`/patient`)
