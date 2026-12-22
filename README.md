# 11AyushPatel — portfolio

Cyber-themed static portfolio site for **Ayush Patel (11AyushPatel)**: SOC detection
engineering, DFIR tooling, GRC automation and incident response projects.

Built as a static site with no build step, no external assets and no trackers:
`index.html`, `styles.css`, `app.js` and `assets/og.png`.

- GitHub Pages: https://11ayushpatel.github.io/portfolio/
- Vercel: see the Vercel project URL after deploy (see below)

## Local preview

Open `index.html` in a browser, or serve the directory with any static file
server, e.g.:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy on Vercel

The repository is Vercel-ready (`vercel.json` sets security headers and clean
URLs; it is a plain static site with no framework):

```bash
npx vercel          # preview deploy
npx vercel --prod   # production deploy
```

Or import the repository in the Vercel dashboard (free Hobby plan).

## Structure

- `index.html` — page content (hero terminal, projects, strengths, timeline, skills, contact)
- `styles.css` — dark cyber theme (neon green / cyan, monospace headings, grid backdrop)
- `app.js` — matrix-rain canvas, typing role line, project category filter, scroll reveal
  (all motion respects `prefers-reduced-motion`)
- `assets/og.png` — 1200×630 social preview image
- `vercel.json` — clean URLs and security headers (CSP, nosniff, frame-deny, HSTS)

## Related repositories

- [CDR](https://github.com/11AyushPateL/CDR) — privacy-first call-detail-record forensic analysis dashboard
- [soc-windows-logon-anomaly-detector](https://github.com/11AyushPateL/soc-windows-logon-anomaly-detector) — Windows logon anomaly detection for SOC triage
- [dfir-mft-timeline-builder](https://github.com/11AyushPateL/dfir-mft-timeline-builder) — $MFT filesystem timeline builder
- [dfir-schtask-triage](https://github.com/11AyushPateL/dfir-schtask-triage) — scheduled task XML triage
- [purple-sigma-to-wazuh](https://github.com/11AyushPateL/purple-sigma-to-wazuh) — Sigma to Wazuh rule converter
- [grc-control-evidence-tracker](https://github.com/11AyushPateL/grc-control-evidence-tracker) — ISO 27001:2022 control evidence tracker
- [ir-playbook-pack](https://github.com/11AyushPateL/ir-playbook-pack) — incident response playbooks + validator
- [dev-asset-inventory-api](https://github.com/11AyushPateL/dev-asset-inventory-api) — FastAPI asset inventory service
- [security-portfolio-index](https://github.com/11AyushPateL/security-portfolio-index) — GitHub portfolio index generator
