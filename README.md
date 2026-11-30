# Atlas Capture CRM - Front-End (V2)

A modern, high-fidelity CRM web application replicating the Figma design **"CRM-V2"** (Atlas Capture / CRM Tangerang Portal).

Built with **React 18 + Vite + TypeScript + Tailwind CSS + Lucide Icons**.

---

## 🎨 Design Alignment & Features

### 1. Floating Side Island Navigation
- **Atlas Capture Branding**: Features the custom colorful mascot logo and wordmark.
- **Navigation Destinations**:
  - `SDR Directory` (Active/inactive states with Lucide `UsersRound`)
  - `All Businesses` (Active pill indicator with `#2f173f` background and `Building2`)
  - `Profile Settings` (`Sliders` icon)
  - `Logout` (Accent purple `#904bbb` with `LogOut` icon)

### 2. All Businesses View
- **Header**: Live entry counters (`Showing X of Y businesses entries`).
- **Pill Tools**:
  - `+ Add Business` action button.
  - Live search bar filtering by business name, SDR, kit type, and city.
- **Data Table**:
  - Soft lavender header `#f7f1ff` with uppercase typography.
  - Columns: Business Name, SDR, Submission Date, Hours, Kit Type (MC, MONO, Basic, Growth, Enterprise, Premium), Rate, City, and Actions.
  - Actions: Edit modal, View Details drawer/modal, and Delete option.

### 3. SDR Directory
- **KPI Summary Cards**:
  - Total Active SDRs (`11`)
  - Running Businesses (`270` with purple `#904bbb` accent)
  - Total Portfolio Businesses (`499` with orange `#ff7a00` accent)
- **Roster Grid (3 Columns)**:
  - SDR Profile cards with avatars, full names, and representative roles.
  - Inner card showing managed portfolio and running business counters.

### 4. Add & Edit Business Form
- **Multi-Section Flow**:
  1. **Business Details**: Business Name, Title, SDR In-Charge dropdown, Submission Date picker.
  2. **Kit & Rate**: Segmented kit switcher (`MC`, `Mono`, `Mono + MC`), Target Hours, Quantity, Rate ($).
  3. **Location & Contact**: City, Postal Code, Full Address, Email, Phone number with `+62` prefix.
  4. **Bank Details**: Account Holder, Bank Name (BCA, Mandiri, BNI, BRI, etc.), Account Number, Account Type, and Proof of Bank Account drag-and-drop upload.
  5. **Identity Documents**: Dynamic document selector (`KTP`, `Driver License`, `Passport`), input validation for NIK/SIM/Passport, document upload, and optional NPWP.
- Save and Cancel action buttons with form validation.

### 5. Profile Settings
- **Identity Card**: User avatar, full name edit, and designated role.
- **Contact Info**: Work email and phone number.
- **Password Management**: Current password, new password with helper guidelines, confirm password, and eye visibility toggles.

### 6. Authentication (Sign In & Sign Up)
- **Split-Screen Layout**:
  - Left: Organic noise/grain gradient artwork in vibrant purple, orange, and amber tones.
  - Right: Warm card `#fffcf5` with the large Atlas mascot, clean typography ("CRM Tangerang Portal!"), role picker (SM, Coordinator, SDR, FO), and action buttons.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or pnpm

### Installation
```bash
npm install
```

### Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production
```bash
npm run build
```
Outputs static production assets to the `dist/` directory.
