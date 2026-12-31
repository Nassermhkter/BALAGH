# BALAGHII | بَلاغيي — Smart Maintenance & Issue Reporting Portal

**BALAGHII | بَلاغيي** is a bilingual (Arabic RTL / English LTR) institutional maintenance and facility issue reporting portal built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** — with **zero frontend framework dependencies** — backed by **Supabase** (PostgreSQL, Auth, Row Level Security, and private Storage).

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Features](#2-features)
3. [Technology Stack & Architecture](#3-technology-stack--architecture)
4. [Local Setup & Running](#4-local-setup--running)
5. [Environment Variables](#5-environment-variables)
6. [Supabase Setup](#6-supabase-setup)
7. [Database Migrations](#7-database-migrations)
8. [Storage Configuration](#8-storage-configuration)
9. [Administrator Account Setup](#9-administrator-account-setup)
10. [GitHub Workflow](#10-github-workflow)
11. [Vercel Deployment](#11-vercel-deployment)
12. [Security Configuration](#12-security-configuration)

---

## 1. Project Overview

BALAGHII streamlines facility maintenance operations from issue intake to resolution:
- **Public Users** submit maintenance reports without creating an account, attach optional photographs securely, and receive an immediate unique reference number (e.g., `BLG-20270101-1001A3F`).
- **Authorized Administrators** manage the full operational lifecycle inside `/admin/`: live KPIs, category and monthly charts, search/filter/sort, status updates, personnel assignment, internal administrative notes, complete audit history, CSV export, contact inquiries, and signed-URL image inspection.

---

## 2. Features

### Public Website
- **Bilingual Arabic (RTL) & English (LTR)** interface with Cairo and IBM Plex Sans Arabic typography and persistent language switcher.
- **Homepage (`index.html`)**: Institutional hero section, 4-stage workflow overview, 9 clickable maintenance categories, service standards, and footer.
- **Submit a Report (`report.html`)**:
  - Full Name, Phone Number, Optional Email, Issue Category (9 categories), Location / Building / Room, Detailed Description, Optional Photo Upload, and automatic submission date.
  - Validates required fields, allowed image formats (`JPG`, `JPEG`, `PNG`, `WEBP`), and 5 MB max file size.
  - Real byte-level XHR upload progress bar into private Supabase Storage.
  - Confirmation receipt screen with unique reference number, copy button, and print button.
- **Contact Page (`contact.html`)**: Facilities contact channels, urgent safety notice, and persisted inquiry form.

### Administration Area (`/admin/`)
- **Administrator Login (`admin/login.html`)**: Supabase Auth sign-in with database-backed `profiles.role = 'admin'` verification. Public registration is disabled.
- **Dashboard (`admin/dashboard.html`)**:
  - **Overview**: Total, New, In Progress, Completed, and Overdue (>72h open) KPIs; 6-month Monthly Reports Chart; Resolution Statistics; Category Breakdown; Recent Reports.
  - **Reports Management**: Search by reference number, name, phone, or location; filter by category, status, and date range; sort; export to CSV (UTF-8 BOM + spreadsheet formula-injection safety); delete with confirmation modal and Storage cleanup.
  - **Contact Inquiries**: View, mark as read, and archive inquiries submitted via `contact.html`.
- **Report Details (`admin/report-details.html`)**: Reporter details, issue summary, time-limited signed-URL attachment viewer, status updates (`new`, `under_review`, `in_progress`, `resolved`, `rejected`), personnel assignment, internal notes, and complete activity timeline.

---

## 3. Technology Stack & Architecture

- **Structure**: Semantic **HTML5** (`index.html`, `report.html`, `contact.html`, `admin/login.html`, `admin/dashboard.html`, `admin/report-details.html`)
- **Styling**: Pure **CSS3** (`css/style.css`, `css/responsive.css`) with CSS Custom Properties, Logical Properties for native RTL/LTR mirroring, Flexbox/Grid, and responsive breakpoints
- **Logic**: Modular **Vanilla JavaScript (ES6+)** (`js/i18n.js`, `js/app.js`, `js/supabase.js`, `js/report.js`, `js/auth.js`, `js/dashboard.js`, `js/admin.js`)
- **Backend / Database / Auth / Storage**: **Supabase** via official `@supabase/supabase-js@2` browser ESM module (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm`)
- **Hosting**: **Vercel** (`vercel.json` + `scripts/build-config.mjs`)

```text
BALAGHII/
├── index.html
├── report.html
├── contact.html
├── admin/
│   ├── login.html
│   ├── dashboard.html
│   └── report-details.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── i18n.js
│   ├── supabase.js
│   ├── report.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── admin.js
│   └── config.example.js
├── assets/
│   ├── icons/favicon.svg
│   └── images/balagh-emblem.svg
├── scripts/
│   └── build-config.mjs
├── supabase/
│   ├── migrations/
│   │   ├── 0001_initial_schema.sql
│   │   ├── 0002_rls_policies.sql
│   │   └── 0003_storage_and_rpc.sql
│   ├── seed_admin.sql
│   └── tests/verify_rls.sql
├── tests/
│   └── balagh.test.mjs
├── .env.example
├── .gitignore
└── vercel.json
```

---

## 4. Local Setup & Running

Because ES6 modules (`<script type="module">`) require an HTTP server rather than `file://`, serve the project root with any static HTTP server:

1. Copy the runtime config template and add your new Supabase project's public credentials:
   ```bash
   cp js/config.example.js js/config.js
   ```
   *(Or set `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` in your shell and run `node scripts/build-config.mjs`.)*
2. Start a local static server from the project root:
   ```bash
   python -m http.server 3000
   # or: npx serve .
   ```
3. Open `http://localhost:3000`.

### Run Automated Tests

Using Node.js built-in test runner (no dependencies required):

```bash
node --test tests/balagh.test.mjs
```

---

## 5. Environment Variables

`.env.example` documents the required credentials (never commit `.env`, `.env.local`, or `js/config.js`):

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Yes | Your Supabase project API URL (`https://<project-ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Yes | Your Supabase project public `anon` key (safe for browser with RLS enabled) |

> **Security Note:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code or `js/config.js`.

---

## 6. Supabase Setup

1. Create a **new, independent project** at [https://supabase.com/dashboard](https://supabase.com/dashboard).
2. Copy **Project URL** and **anon public key** from **Project Settings -> API**.
3. Under **Authentication -> Providers -> Email**, keep Email/Password enabled and disable public user signups so administrator accounts can only be provisioned by project owners.

---

## 7. Database Migrations

Run the SQL files in `supabase/migrations/` in exact order via the **Supabase Dashboard -> SQL Editor**:

1. `supabase/migrations/0001_initial_schema.sql` — Tables (`profiles`, `reports`, `report_notes`, `report_activity`, `contact_messages`), constraints, indexes, `updated_at` trigger, `BLG-YYYYMMDD-...` reference generator, and `report_created` activity trigger.
2. `supabase/migrations/0002_rls_policies.sql` — Enables RLS on all 5 tables, defines `public.is_admin()`, allows public insert-only intake, and restricts all reads/updates/deletes to authorized admins.
3. `supabase/migrations/0003_storage_and_rpc.sql` — Creates private Storage bucket `report-attachments` + Storage RLS policies + `public.submit_public_report(...)` RPC.

Verify RLS policies in SQL Editor using `supabase/tests/verify_rls.sql`.

---

## 8. Storage Configuration

`0003_storage_and_rpc.sql` configures the private bucket:
- **Bucket**: `report-attachments` (`public = false`)
- **Size limit**: `5242880` bytes (5 MB)
- **Allowed MIME types**: `image/jpeg`, `image/png`, `image/webp`
- **Access**: Public users can upload only to `reports/<uuid>/attachment.<ext>`; only `public.is_admin()` can create signed URLs or delete files.

---

## 9. Administrator Account Setup

1. In **Supabase Dashboard -> Authentication -> Users**, create an admin user with email and strong password (enable **Auto Confirm User**).
2. Edit `supabase/seed_admin.sql` with that admin's email and name, then execute it in the **SQL Editor**.
3. Sign in at `/admin/login.html`.

---

## 10. GitHub Workflow

Target repository: `https://github.com/Nassermhkter/balagh-maintenance-portal` (Private).

```bash
git init -b main
git add .
git status   # verify .env and js/config.js are NOT staged
git commit -m "feat: implement BALAGHII portal in pure HTML5, CSS3, and Vanilla JS"
gh repo create Nassermhkter/balagh-maintenance-portal --private --source=. --remote=origin --push
```

---

## 11. Vercel Deployment

1. Import `Nassermhkter/balagh-maintenance-portal` in **Vercel**.
2. Set Framework Preset to **Other** (`vercel.json` runs `node scripts/build-config.mjs` to generate `js/config.js` at build time and serves `.` statically with security headers).
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings -> Environment Variables.
4. Deploy and verify all public routes, report submission, photo upload, admin login, signed URLs, status updates, and RLS policies.

---

## 12. Security Configuration

- **Row Level Security (RLS)** enabled on all 5 tables (`profiles`, `reports`, `report_notes`, `report_activity`, `contact_messages`) and `storage.objects`.
- **Database-Backed RBAC**: `public.is_admin()` verifies `public.profiles.role = 'admin'` inside PostgreSQL.
- **No Client Profile Writes**: Public/authenticated clients cannot insert or modify `public.profiles`.
- **XSS & Export Protection**: All dynamic HTML renders pass through `escapeHtml()`, inputs are trimmed and sanitized, and CSV exports escape spreadsheet formula prefixes (`=`, `+`, `-`, `@`).
