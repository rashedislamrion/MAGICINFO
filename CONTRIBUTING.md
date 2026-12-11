# Contributing & Editing Guidelines

This repository stores both the production static website (`site/`) and the design backup artifacts (`Frame 454.pdf`, `Phone.pdf`, `design-refs/`, `magicinfobd-cpanel-upload.zip`).

## Editing Rules

1. **Preserve Original Design References:**
   Do not delete or modify `Frame 454.pdf` or `Phone.pdf`.
2. **Edit Only `site/` for Website Changes:**
   - Structure & Copy: `site/index.html` (check `<!-- EDITABLE_COPY -->` markers for customizable sections).
   - Design Tokens & Responsive Rules: `site/css/styles.css`.
   - Interactive Behavior & `SITE_CONFIG`: `site/js/main.js`.
3. **Keep Zero Build-Step Simplicity:**
   Do not introduce Node.js build pipelines, bundlers, or external frameworks unless explicitly requested, as the site targets direct cPanel `public_html` hosting.
4. **Update the Deployment ZIP After Changes:**
   Whenever `site/` is modified, regenerate `magicinfobd-cpanel-upload.zip` from inside `site/` so the deployment archive stays synchronized:
   ```bash
   rm -f magicinfobd-cpanel-upload.zip
   (cd site && zip -r ../magicinfobd-cpanel-upload.zip . -x "*.DS_Store")
   ```
5. **Security:**
   Never commit API keys, passwords, database credentials, or private customer data.
