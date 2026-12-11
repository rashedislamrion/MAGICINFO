# Changelog

All notable milestones for the Magicinfo Masterclass static landing page project.

## [1.0.0] - 2026-12-11
### Added
- **Phase 1 — Asset Extraction & Audit:** Rendered `Frame 454.pdf` (Desktop) and `Phone.pdf` (Mobile) into `design-refs/` and extracted 24 RGBA visual assets into `site/assets/images/`.
- **Phase 2 — Full Responsive Build:** Built all 17 landing page sections in `site/index.html`, `site/css/styles.css`, and `site/js/main.js` with Desktop (`>= 1024px`), Tablet (`768px–1023px`), and Mobile (`<= 767px`) parity, FAQ accordion, Testimonials load-more toggle, and Enrollment Modal.
- **Phase 3 — Production Polish & cPanel Package:**
  - Converted `hero-brain` and `cta-brain` to transparent `.webp` (`site/` reduced to 2.59 MB).
  - Standardized Day 2 value text, refined Mentor bio punctuation/framing, added `#policyModal` for footer links, and added `whatsappNumber` support in `SITE_CONFIG`.
  - Added `site/.htaccess` (HTTPS redirect, GZIP, cache headers) and packaged `magicinfobd-cpanel-upload.zip` (2.50 MB).
- **Repository Setup:** Added `README.md`, `LICENSE-NOTICE.md`, `.gitignore`, `CONTRIBUTING.md`, `ATTRIBUTION.md`, and `CHANGELOG.md`.
