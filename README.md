## Vivmana – E‑commerce Frontend (Next.js + Firebase)

This repository contains the frontend for **Vivmana**, a small e‑commerce experience built with **Next.js** and **Firebase Firestore**.  
It showcases routing, state management with Redux, Firebase integration, and a production‑oriented UI using SCSS and Bootstrap.

---

## Highlights for Recruiters

- **Modern stack**: Next.js, React, Redux, Firebase, SCSS, Bootstrap, Swiper.
- **Real features**:
  - Product listing, product detail views, cart and checkout flows.
  - Order persistence to **Firebase Firestore** from the checkout page.
  - Responsive layout and reusable layout components (`Header`, `Footer`, `Layout`, etc.).
- **Code organization**:
  - `src/pages` – Next.js pages (routing, checkout, cart, homepages, etc.).
  - `src/components` – Presentational and layout components.
  - `src/redux` – Store configuration, actions, and reducers.
  - `src/common` – Shared utilities and helpers.

---

## Tech Stack

- **Framework**: Next.js (`pages` directory)
- **Language**: JavaScript (React 16)
- **State Management**: Redux (+ redux-thunk, redux-persist)
- **Styling**: SCSS, Bootstrap
- **Backend as a service**: Firebase (Firestore)
- **Payments (WIP / demo)**: PayPal integration components present but not fully wired to live credentials

---

## Project Structure (High Level)

- `src/pages`
  - `index.js` – main landing page
  - `homepages/` – alternative home/landing layouts
  - `shop/` – cart, checkout, product listing, product details
  - `other/` – about, contact, services, etc.
- `src/components`
  - `Layout/` – layout wrappers and shared layout elements
  - `Header/`, `Footer/` – navigation and footer
  - `Sections/` – homepage sections (hero, sliders, etc.)
  - `Shop/`, `ProductDetail/`, `Post/`, `Blog/` – domain‑specific components
- `src/redux`
  - Store configuration, reducers, and actions (cart, products, etc.)
- `src/data`
  - JSON data sources for products, blog posts, UI sections
- `firebaseinit.js`
  - Initializes Firebase app and exports Firestore instance (`db`)

---

## Environment & Firebase Configuration

This project uses environment variables for Firebase and for building URLs.

- **Public URL**:
  - `PUBLIC_URL` – used to build links and asset paths throughout the app.
- **Firebase (client‑side)**:
  - `NEXT_PUBLIC_FIREBASE_API_KEY`
  - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
  - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
  - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
  - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
  - `NEXT_PUBLIC_FIREBASE_APP_ID`
  - `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`

Because this environment blocks committing real `.env` files, you can create your own:

```bash
cp env.example .env.local
```

Then fill in your own Firebase project credentials in `.env.local`.  
Next.js automatically exposes variables prefixed with `NEXT_PUBLIC_` to the browser.

---

## Running the Project Locally

From the `vivmana` directory:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

For a production build:

```bash
npm run build
npm run start
```

