# Mohd Goushul Wara — Portfolio

A premium, recruiter-focused personal portfolio built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repo on https://vercel.com/new.
3. Vercel auto-detects Vite. Use the defaults:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click Deploy.

No environment variables or extra configuration are needed.

## Adding your resume

The "Download Resume" button links to `/resume.pdf`. Add your resume file at
`public/resume.pdf` (same name) and it will work automatically. Until then,
the button will simply 404 if clicked.

## Structure

- `index.html` — page shell + Google Fonts
- `src/main.jsx` — React entry point
- `src/App.jsx` — all page content and sections
- `src/index.css` — design system (blueprint/schematic theme)
- `public/profile.jpg` — your photo, used in the hero section
