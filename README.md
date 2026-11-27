# MAYA — Cinematic Developer Portfolio

Cinematic developer portfolio for **Mayavathi E.** (Full-Stack Developer | Third-Year B.Tech Information Technology Undergraduate at National Engineering College, Kovilpatti).

## Tech Stack

- **Framework:** Next.js App Router, React, TypeScript
- **Styling:** Tailwind CSS
- **Motion & Timelines:** GSAP, Motion for React, CSS transitions
- **Icons:** Lucide React

## Routes

- `/` — Original M cinematic intro experience with sound controls and Skip Intro
- `/profiles` — Netflix-inspired developer profile selection
- `/home` — Featured introduction, hero billboard, and portfolio previews
- `/about` — Story, interests, and development journey
- `/skills` — Technical and professional skills universe
- `/projects` — Featured project collections
- `/projects/[slug]` — Individual project details
- `/experience` — Internship timeline
- `/education` — Academic background & verified Unstop certificates
- `/contact` — Contact information, social profiles, and resume download

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Docker

Build and run the standalone production container on port `3000`:

```bash
docker compose up -d --build
```

Or with Docker CLI directly:

```bash
docker build -t maya-portfolio .
docker run -d -p 3000:3000 --name maya-portfolio maya-portfolio
```
