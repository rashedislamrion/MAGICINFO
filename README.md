# Magicinfo Masterclass — Official Landing Page

> Responsive static landing page for the **Magicinfo 2-Day Live Masterclass ("Find Your Real Self")** — built with pure HTML5, Modern CSS3, and Vanilla JavaScript for direct shared cPanel (`public_html`) deployment at [magicinfobd.com](https://magicinfobd.com/).

---

## Project Overview

**Magicinfo Masterclass** is a 2-day live mindset and personal transformation program led by **Mohammad Musaddik Billah**, focused on *Brain Rewiring* and the *Identity Transformation Framework*.

This website serves as the primary enrollment and conversion landing page for Bengali- and English-speaking students and professionals in Bangladesh. It is designed from exact desktop (`Frame 454.pdf`) and mobile (`Phone.pdf`) mockups with zero build-step overhead.

---

## Verified Features

- **Responsive Desktop, Tablet & Mobile Layouts:** Exact layout parity with Desktop (`>= 1024px`), Tablet (`768px–1023px`), and Mobile (`<= 767px`) using CSS Grid, Flexbox, and `overflow-x: clip`.
- **17 Structured Content Sections:**
  1. Top Announcement Bar (`#DC9C1C` urgency banner linking to `#pricing`)
  2. Sticky Header with brand logo and `ENROLL NOW` CTA
  3. Hero Section (rating pill, Bengali/English headline, live/seat meta, `TRY IT NOW` CTA, `400+ People` avatar stack, and `hero-brain.webp`)
  4. Problem vs. Solution Comparison (`Are You Feeling Like...` vs. `Magicinfo Identity Framework`)
  5. `Why Most People Fail ?` (4 numbered cards)
  6. 8-Card Value Grid (`Clarity` through `Purpose-Driven Life`)
  7. Curriculum Overview (`DAY-1` & `DAY-2` cards with `Value TK 4,000` and `OUTCOME` box)
  8. Detailed Timeline (horizontal track on Desktop with CTA under Day 1; vertical left track on Mobile with CTA after Day 2)
  9. Free Gifts & Bonuses (`Total Value 30,000 BDT`)
  10. Pricing / Offer (`#pricing` with `course-banner.webp`, `Only 499 BDT`, Double Money Back Guarantee, and 5% charity note)
  11. Opportunity Cost Comparison (`আজও শুরু না করলে` vs. `আজ শুরু করলে`)
  12. Quotes Section (Warren Buffett & Mark Zuckerberg)
  13. Meet Your Mentor (`Mohammad Musaddik Billah`)
  14. Interactive FAQ Accordion (5 items, single-open behavior, `aria-expanded` support)
  15. Student Testimonials (9 cards with `LOAD MORE` / `SHOW LESS` toggle and bottom fade overlay)
  16. Final CTA Banner (`UNLOCK NOW` + `cta-brain.webp`)
  17. Footer with 4 Policy/Info modal triggers
- **Enrollment Modal (`#enrollModal`):** Built-in lead capture modal (Name, WhatsApp Phone, Email) when no external checkout URL is configured.
- **Policy / Info Modal (`#policyModal`):** Reusable modal for `Privacy Policy`, `Terms of Service`, `Refund Policy`, and `Contact Us`.
- **Configurable CTA & WhatsApp Integration:** Controlled via `SITE_CONFIG` in `site/js/main.js`.
- **Optimized Media Assets:** Heavy photos and illustrations converted to `.webp` (`hero-brain.webp`, `cta-brain.webp`, `course-banner.webp`, `mentor-musaddik.webp`).
- **cPanel Production Support:** Includes `site/.htaccess` (HTTPS redirect, GZIP, browser caching) and a ready-to-extract `magicinfobd-cpanel-upload.zip`.

---

## Technology Stack

- **Markup:** Semantic HTML5 (`site/index.html`)
- **Styling:** Modern CSS3 with CSS Custom Properties, Grid, Flexbox, and responsive media queries (`site/css/styles.css`)
- **Interactivity:** Vanilla JavaScript ES6 (`site/js/main.js`) — zero external JS libraries
- **Fonts:** Google Fonts (`Hind Siliguri`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Hosting:** Apache / LiteSpeed shared cPanel (`site/.htaccess`) — no Node.js or build tool required

---

## Project Structure

```text
MAGICINFO/
├── Frame 454.pdf                    # Original Desktop design reference
├── Phone.pdf                        # Original Mobile design reference
├── design-refs/                     # Rendered PNG slices & raw extractions for QA
├── magicinfobd-cpanel-upload.zip    # Ready-to-upload cPanel public_html archive
├── README.md
├── LICENSE-NOTICE.md
├── CONTRIBUTING.md
├── ATTRIBUTION.md
├── CHANGELOG.md
├── .gitignore
└── site/                            # Production website root
    ├── .htaccess                    # Apache/LiteSpeed HTTPS, GZIP, & cache rules
    ├── index.html                   # Complete landing page
    ├── css/
    │   └── styles.css               # Design tokens & responsive styles
    ├── js/
    │   └── main.js                  # SITE_CONFIG, modals, FAQ, testimonials toggle
    └── assets/
        └── images/                  # 24 optimized PNG & WebP visual assets
```

---

## Design System

Defined in `:root` inside `site/css/styles.css`:

- **Brand & Accent Colors:**
  - `--color-gold`: `#DC9C1C` (primary CTA, top bar, stars, badges)
  - `--color-gold-hover`: `#C48812`
  - `--color-gold-tint`: `#FAF0DB`
  - `--color-gold-border`: `#D5C4AE`
- **Neutral & Surface Colors:**
  - `--color-white`: `#FFFFFF`
  - `--color-bg-warm`: `#FCF9F8`
  - `--color-bg-light`: `#F9F9F9`
  - `--color-bg-card`: `#FBFBFB`
  - `--color-dark`: `#1C1B1B`
  - `--color-text-warm`: `#504534`
  - `--color-text-muted`: `#7D7D7D`
- **Semantic Accents:**
  - `--color-danger`: `#BA1A1A`
  - `--color-success`: `#4AB016`
- **Typography:**
  - Bengali: `Hind Siliguri` (`--font-bn`)
  - English: `Plus Jakarta Sans` (`--font-en`)
  - Callouts/Labels: `JetBrains Mono` (`--font-mono`)
- **Responsive Breakpoints:**
  - Desktop: `>= 1024px` (`--container-max: 1140px`)
  - Tablet: `768px – 1023px`
  - Mobile: `<= 767px`

---

## JavaScript Configuration (`site/js/main.js`)

At the top of `site/js/main.js`:

```js
const SITE_CONFIG = {
  enrollUrl: '',
  whatsappNumber: ''
};
```

- **External Checkout (`enrollUrl`):** Paste a bKash payment link, checkout URL, or Google Form URL. When non-empty, all CTA buttons (`ENROLL NOW`, `TRY IT NOW`, `BOOK NOW`, `UNLOCK NOW`) open that URL in a new tab.
- **Built-in Modal + WhatsApp (`whatsappNumber`):** When `enrollUrl` is empty (`''`), clicking any CTA opens `#enrollModal`. If `whatsappNumber` is set (e.g., `'8801XXXXXXXXX'`), submitting the form opens a pre-filled WhatsApp message containing the user's Name, Phone, and Email.
- **Security:** Never place API secrets, private keys, or customer databases inside `main.js`, as all client-side JS is publicly visible.

---

## Local Preview (No Node.js Required)

Run Python's built-in HTTP server from the `site/` directory:

```bash
cd site
python3 -m http.server 8765
```

Then open `http://localhost:8765` in your browser. Use browser DevTools (`390×844` or `375px` width) to inspect the mobile layout.

---

## Production Deployment (cPanel `public_html`)

1. Log in to your **cPanel** dashboard.
2. Open **File Manager** and navigate to `public_html/`.
3. Upload `magicinfobd-cpanel-upload.zip`.
4. Right-click `magicinfobd-cpanel-upload.zip` and select **Extract** directly into `public_html/` (the archive places `index.html`, `.htaccess`, `css/`, `js/`, and `assets/` at the root—not inside an outer `site/` folder).
5. Verify `public_html/index.html` and `public_html/.htaccess` exist.
6. Visit `https://magicinfobd.com/` to test the live site, HTTPS redirect, images, FAQ accordion, and enrollment flow.

---

## Future Maintenance

- Copy blocks marked with `<!-- EDITABLE_COPY -->` in `site/index.html` and `/* EDITABLE_COPY */` in `site/js/main.js` can be safely updated with final client copy.
- After editing files inside `site/`, regenerate the deployment archive from inside `site/`:
  ```bash
  rm -f magicinfobd-cpanel-upload.zip
  (cd site && zip -r ../magicinfobd-cpanel-upload.zip . -x "*.DS_Store")
  ```

---

## Author

**Rashed Islam Rion**
- GitHub: [https://github.com/rashedislamrion](https://github.com/rashedislamrion)
- Website: [https://magicinfobd.com/](https://magicinfobd.com/)
