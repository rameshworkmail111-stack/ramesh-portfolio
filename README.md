# Valle Ramesh — Interactive AI/ML Engineer Portfolio

A responsive, dark, interactive portfolio built with React, Vite, Tailwind CSS v4 and Lucide icons.

## Highlights
- Prominent VALLE RAMESH hero identity with your supplied professional portrait
- Cinematic navy/blue portrait framing, subtle ambient glow and responsive image crop
- Responsive navigation and smooth section navigation
- Scroll-triggered reveal animations with reduced-motion support
- Filterable project gallery with interactive case-study dialogs
- Click-to-explore skill categories
- Engineering approach section
- Education, certifications, experience and contact sections
- Responsive layouts for desktop, tablet and mobile

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Personalization checklist
1. `public/images/profile.jpg` contains the supplied professional portrait. Replace it only if you want to use a newer photograph.
2. Add a final resume PDF to `public/resume.pdf` and add a download CTA if desired.
3. Review project descriptions and repository links in `src/App.jsx` and `src/data/portfolio.js`. Only known public repository links are prefilled.
4. Update experience, education and certification details if anything changes.
5. Confirm all public-facing claims, project outcomes and availability statements before deployment.

## Project structure
```text
src/
  components/       Navbar and reusable section heading
  data/             Profile, projects, skills and journey content
  App.jsx           Interactive portfolio sections and project dialog
  index.css         Theme, responsive layout and animations
  main.jsx          React entry point
public/images/      Profile image
```

## Notes
- The contact CTA opens the visitor's email application using `mailto:`; no backend is required.
- No fabricated project metrics or unverified repository URLs are included.
- Motion respects `prefers-reduced-motion`.
