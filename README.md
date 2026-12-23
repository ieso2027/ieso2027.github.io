# IESO 2027 Official Website (Static Site)

A lightweight, responsive, English-language static website built for **IESO 2027 — The 20th International Earth Science Olympiad** (Matsue, Shimane Prefecture, Japan, August 22–28, 2027).

No build step or framework is required — edit the HTML/CSS/JS directly and deploy to any static host.

## Project Structure

```text
ieso2027/
├── index.html                  # Main website page (all sections & semantic markup)
├── assets/
│   ├── css/
│   │   └── styles.css          # Editorial design system, responsive layout, animations
│   ├── js/
│   │   └── main.js             # Countdown, schedule tabs, news modal, FAQ, form validation
│   └── images/                 # Local photography & official logo (no external hotlinks)
│       ├── ieso2027-logo.png
│       ├── hero-lake-shinji.jpg
│       ├── fieldwork-coast.jpg
│       ├── oki-geopark.jpg
│       ├── shinji-wetlands.jpg
│       └── izumo-heritage.jpg
└── README.md
```

## Included Features

- **Hero & Live Countdown** to August 22, 2027 09:00 JST (`+09:00`)
- **Event Overview & Key Stats** (20th edition, 2nd time in Japan after 2016, ~30 countries, 4+2 team composition)
- **News & Announcements** with category filters and interactive reader modal
- **Competition Programs** (Written Test, Practical Test, ITFI, ESP)
- **Tentative 7-Day Schedule** with accessible day-by-day tabs & **Primary Venues** (Kunibiki Messe & Sunlake)
- **Shimane, Matsue & Izumo Showcase** (Oki Islands UNESCO Global Geopark, Lake Shinji & Nakaumi, Izumo Taisha, travel links)
- **Participation Guide & Milestones** roadmap
- **Sponsors & Partners** tiers, logo placeholder board, and prospectus inquiry shortcut
- **Categorized FAQ Accordion** and **Contact Form** with client-side validation

## Pre-Launch Checklist (Placeholders to Replace)

Before publishing officially, update the following items:

1. **Secretariat Email**: Replace `info@ieso2027.example.org` in `index.html`.
2. **Contact Form Backend**: Currently runs in client-side preview mode in `assets/js/main.js`. Wire `<form id="contact-form">` to Formspree, Netlify Forms, Cloudflare Workers, or your secretariat mail API.
3. **Official Logos**: Replace the 4 placeholder slots inside `.logo-slots` in `index.html` with confirmed organizer, IGEO, and sponsor logo images.
4. **Confirmed Dates & Fees**: Replace `TBD` labels inside the Key Milestones card and link the First Circular / Syllabus PDFs once finalized.
5. **Images**: Optionally swap the AI-generated preview photographs in `assets/images/` with licensed photography of Lake Shinji, Kunibiki Messe, Sunlake, Oki Islands, and Izumo Taisha.
6. **Footer Copyright & Social Links**: Update the footer attribution line and add official X/Instagram/YouTube links if applicable.

## Local Preview & Deployment

- **Quick preview**: Open `index.html` in your browser, or run a local server:
  ```bash
  python3 -m http.server 8000
  ```
  Then visit `http://localhost:8000`.
- **Deployment (GitHub Pages)**:
  1. Create a public repository on GitHub (e.g., `ieso2027.github.io` for `https://ieso2027.github.io/`, or `website` for `https://<username>.github.io/website/`).
  2. Push this local Git repository to GitHub:
     ```bash
     git remote add origin https://github.com/<USERNAME>/<REPO>.git
     git push -u origin main
     ```
  3. On GitHub, open **Settings → Pages → Build and deployment**.
  4. Set **Source** to **Deploy from a branch**, **Branch** to `main`, and **Folder** to `/ (root)`, then click **Save**.
  5. (Included) `.nojekyll` ensures GitHub Pages serves all static files directly without Jekyll processing.
  6. For a custom domain (e.g., `ieso2027.org`), enter it under **Settings → Pages → Custom domain** and configure your DNS records.
- **Alternative hosts**: Also works out of the box on **Cloudflare Pages** and **Netlify**.
