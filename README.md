# ITSEA CSEA Cohort 001 Landing Page

Minimal light-editorial landing page for the **Certified Sales Engineer Associate (CSEA) Cohort 001** programme by **ITSEA** in partnership with **PTUT Lahore** and **P@SHA**.

- **Launch date:** 11 January 2027 (30 seats, 4 weeks)
- **Fees:** PKR 7,500 admission fee + PKR 130,000 remaining tuition (PKR 137,500 total)
- **Stack:** Semantic HTML5, CSS custom properties (OKLCH), vanilla ES6, ScrollCraft motion engine (`vendor/`), zero frameworks or build step

## Key Features

- Exact pure-vector inverted `ITSEA` serif wordmark (`assets/brand/itsea-wordmark-dark-ink.svg` and `itsea-wordmark-light-ink.svg`) plus matching `IT` monogram favicons.
- 4-plane parallax hero displaying complete headline, CTA, launch date, and fee breakdown at `1280x800` and `390x844`.
- Interactive **20-Second Pitch Desk** (`#pitch-desk`): scroll-synced and manually steppable workbench across real Cohort 001 teaching scripts (`Cinema booking app`, `11 pm Lahore boutique`) with a live 4-pillar ledger.
- Featured horizontal mentor rail (`#mentors`) + complete pre-rendered directory of **37 real photographed mentors** (`#directory`) with country filters, live search, Portraits/Index toggle, native `<dialog>` profile modal, and corrected LinkedIn URLs.
- Four graded real campus/session photographs (`assets/photos/`) with posters, flyers, and infographic images removed.
- Three Doors switcher, keyboard-navigable 8-module accordion, tabular fee ledger, live launch countdown, 5 scholarship eligibility tabs, single-open FAQ, and public HTTP-200 application/WhatsApp/copy-email desks.

## Local Preview

Serve the directory with any static HTTP server:

```bash
npx serve .
# or
python -m http.server 4520
```

Then open `http://localhost:4520`.

## Deployment Note

This repository is static and deploys directly from the root (`index.html`) on GitHub Pages, Vercel, Netlify, or Hostinger.
