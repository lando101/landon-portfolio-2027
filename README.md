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

### Password-protected projects

Some project pages (`sa-gov`, `opas-portal`) require a password. The password is read from `.env.local`:

```
PORTFOLIO_PASSWORD=letmein2027
PORTFOLIO_SESSION_TOKEN=<random hex string>
```

Create a `.env.local` with those two values before running the dev server. Changing `PORTFOLIO_PASSWORD` changes the password; generating a new `PORTFOLIO_SESSION_TOKEN` invalidates existing unlocks. To protect or unprotect a project, flip its `protected` flag in `src/content/projects.ts`.
