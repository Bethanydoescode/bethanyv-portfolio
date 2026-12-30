# Bethany Mills: developer portfolio

One-page portfolio built with React, Vite, and Tailwind CSS.

Live site: https://bethanydoescode.github.io/bethanyv-portfolio/

## Run it locally

```bash
npm install
npm run dev
```

## Update the content

- Text, links, jobs, projects, and skills: `src/data/portfolio.js`
- Project screenshots: `public/work/`
- Resume download: replace `public/Bethany-Mills-Resume.pdf`

## Contact form

The form sends through EmailJS. To use it locally, create a `.env` file:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The deployed site reads the same names from GitHub Actions secrets.

## Deploy

Pushing to `main` lints, builds, and publishes to GitHub Pages.
