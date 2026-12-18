# Landon Messmer — UX Portfolio 2027

UX portfolio of Landon Messmer — case studies and interactive projects showcasing user experience design work.

## About

I'm Landon Messmer, a UX designer. This portfolio showcases my design process, case studies, and interactive projects — from research and wireframing to polished, user-centered experiences.

## Contents

- Case studies
- Interactive projects
- Design process documentation

## Contact

_Open to opportunities and collaboration._

## Running locally

```bash
npm install
npm run dev
```

The site is built with Next.js (App Router) + Tailwind CSS. Content lives in `src/content/projects.ts` and each page under `src/app/`.

### Passcode-protected projects

Some project pages (`sa-gov`, `opas-portal`, `global-relight`) require a six-digit passcode. A successful unlock grants access to all protected projects during normal navigation, and the project cards reflect the session state. Refreshing the page clears the unlock session. The cookie also expires after 30 days. The passcode is read from `.env.local`:

```
PORTFOLIO_PASSWORD=<private six-digit passcode>
PORTFOLIO_SESSION_TOKEN=<random hex string>
```

Create a `.env.local` with those two values before running the dev server. Changing `PORTFOLIO_PASSWORD` changes the passcode; generating a new `PORTFOLIO_SESSION_TOKEN` invalidates existing unlocks. Project routes enforce access using `isUnlocked()` on the server.
