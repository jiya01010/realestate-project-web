# HAVEN — Luxury Architectural Real Estate Platform

A modern, responsive luxury real-estate website inspired by architectural editorial publications, built with **HTML5, CSS3, JavaScript, React.js, and Google Firebase (Auth + Cloud Firestore + Hosting)**.

## Live Website
- **Live Site:** https://heven-luxury-real-estate-web.web.app

## Features
- **Editorial Luxury Design:** Playfair Display & Inter typography with deep forest green (`#162C27`), warm beige (`#E8E1D4`), soft ivory (`#FAF9F6`), and muted gold (`#B78B5C`) palette.
- **Interactive Property Search & Filtering:** Real-time filtering by Buy/Rent, City (Surat, Ahmedabad, Mumbai, Vadodara), Property Type, Price Range, Bedrooms, and keyword search.
- **Grid & Interactive Map View:** Switch seamlessly between responsive property cards and a Leaflet map with custom price-pin markers.
- **Property Details Modal:** Photo gallery thumbnails, architectural specs, amenities, live INR EMI calculator, and showing request form.
- **Saved Portfolio (Wishlist):** Persistent client-side wishlist drawer.
- **Estate Advisor Chatbot & WhatsApp Integration:** Built-in real estate advisor chatbot with property preview cards and one-click prefilled WhatsApp inquiry links.
- **Real-Time Firebase Backend:**
  - Cloud Firestore for live property listings and customer showing leads.
  - Firebase Authentication for secure, restricted Admin Portal access (`admin.html`, kept separate from the customer-facing UI).
  - Server-side Firestore Security Rules (`firestore.rules`) protecting all write operations and private leads.

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), React 18, Leaflet.js
- **Backend & Hosting:** Google Firebase (Authentication, Cloud Firestore, Firebase Hosting)

## Project Structure
```text
├── index.html                  # Public customer-facing web application
├── admin.html                  # Dedicated restricted admin portal
├── firestore.rules             # Cloud Firestore security rules
├── firebase.json               # Firebase Hosting & Firestore configuration
├── .firebaserc                 # Firebase project alias
└── assets/
    ├── css/styles.css          # Complete responsive design system
    ├── images/                 # Luxury architectural imagery
    └── js/
        ├── firebase-config.js  # Firebase SDK initialization & helpers
        ├── properties-data.js  # Curated sample dataset & seed data
        └── react-app.js        # Main React application
```

## Local Development
1. Clone this repository.
2. Open the folder with VS Code Live Server, or run:
   ```bash
   python -m http.server 3000
   ```
   (On Windows, you can also double-click `run.bat`.)
3. Visit `http://localhost:3000`.

## Deployment
Deploy updates to Firebase Hosting and Firestore Security Rules with:
```bash
npx firebase-tools deploy --only firestore:rules,hosting
```
(On Windows, you can also double-click `deploy.bat`.)
