# Friends Universe Private Limited - Corporate Website

Official single-page corporate website for **Friends Universe Private Limited**, an independent software and mobile application company based in Bengaluru, Karnataka, India.

The website focuses on three core pillars on one streamlined page: **Business**, **About**, and **Contact**.

---

## Corporate & Statutory Identity

- **Legal Entity Name:** Friends Universe Private Limited (Private Limited Company)
- **Corporate Identification Number (CIN):** `U62090KA2026PTC215046`
- **Dun & Bradstreet (D-U-N-S®) Number:** `77-201-0629`
- **Direct Helpline:** `+91 80877 63470`
- **Emails:** `support@friendsuniverse.in` | `contact@friendsuniverse.in`
- **Registered Office & Principal Place of Business:**
  46/4, Novel Tech Park, Begur, GB Palya Kudlu Gate, Bengaluru Urban, Karnataka - 560068, India

---

## Single-Page Sections

1. **Hero (`#home`, `src/components/sectionHero.jsx`):** Brand headline, engineering overview, flanking visuals, and direct CTA.
2. **Business (`#business`, `src/components/section2.jsx`, `inbbl.jsx`, `supporting.jsx`):**
   - Core software capabilities (Mobile App Development, Web Application Development, UI/UX Product Design, Growth & Digital Marketing) with the interactive `"FU"` particle canvas (`src/components/particalText.jsx`).
   - Flagship product showcase for **inbbl** (Connect, Make Friends, Host Events, Join Events; Google Play Store & Apple App Store).
   - Supporting diverse communities across Bharat with an infinite CSS marquee (`src/components/languages.jsx`).
3. **About (`#about`, `src/components/visionMission.jsx`):**
   - *Local roots, Global reach* - **Vision** and **Mission** cards.
4. **Contact (`#contact-us`, `src/components/footer.jsx`):**
   - Sleek black corporate footer featuring the green `FU` logo, `CIN` and `D-U-N-S®` badges, Google Maps office link, phone (`+91 80877 63470`), emails (`support@friendsuniverse.in`, `contact@friendsuniverse.in`), and section navigation.

---

## Tech Stack

- **UI Library:** React `^19.2.4` + React DOM `^19.2.4`
- **Build Tooling:** Create React App (`react-scripts` `5.0.1`)
- **Styling & Grid:** Bootstrap `^5.3.8`, React-Bootstrap `^2.10.10`, and custom modular CSS (`src/styles/color.css`)
- **Animations:** AOS (`aos` `^2.3.4`), CSS keyframes, and HTML5 Canvas particles
- **Typography:** Apple iOS System Font (*SF Pro* via `ui-sans-serif` / `-apple-system`) with *Inter* web fallback

---

## Project Structure

```text
friend-universe/
├── public/
│   ├── apple-touch-icon.png    # Apple touch icon (180x180)
│   ├── favicon-16x16.png       # PNG favicon (16x16)
│   ├── favicon-32x32.png       # PNG favicon (32x32)
│   ├── favicon.ico             # Multi-resolution browser favicon
│   ├── index.html              # HTML entry, Google verification & OG/Twitter meta tags
│   ├── logo192.png             # Manifest app icon (192x192)
│   ├── logo512.png             # Manifest app icon (512x512)
│   ├── manifest.json           # Web app manifest
│   └── og-image.png            # Social sharing preview image (1200x630)
├── src/
│   ├── assets/imgs/            # Hero photography (hero-left/right), icons, supporting_img & inbbl-logo.png
│   ├── components/
│   │   ├── Footer.jsx / .css   # Black corporate footer with CIN, D-U-N-S®, contacts & links
│   │   ├── inbbl.jsx / .css    # Flagship inbbl showcase, Play Store / App Store & website link
│   │   ├── languages.jsx / .css# Infinite scrolling languages marquee
│   │   ├── Navbar.jsx / .css   # Auto-hide glassmorphic navbar (Business, About, Contact)
│   │   ├── particalText.jsx    # Interactive HTML5 canvas "FU" particle animation
│   │   ├── particleText.css
│   │   ├── section2.jsx / .css # Software & engineering capabilities card
│   │   ├── sectionHero.jsx/.css# Hero headline, tilted side photos & CTA
│   │   ├── supporting.jsx/.css # "Supporting diverse communities across Bharat." section
│   │   └── visionMission.jsx/.css # About section: Vision & Mission
│   ├── styles/
│   │   └── color.css           # CSS brand color variables
│   ├── App.js                  # Single-page layout & AOS initialization
│   ├── index.js
│   └── index.css               # Global typography, alignment & overflow rules
├── package.json
├── README.md
└── vercel.json                 # Vercel rewrite configuration
```

---

## Local Development

```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser.

```bash
npm run build
```

Generates the production bundle inside `build/`.

---

© 2026 Friends Universe Private Limited. All rights reserved. Registered in Bengaluru, Karnataka, India.
