# Valle Ramesh — AI/ML Engineer Portfolio

A responsive, dark-themed portfolio built with React, Vite and Tailwind CSS v4 (Vite plugin), with custom CSS for the visual design.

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

## Personalize before publishing
1. Add your professional portrait as `public/images/profile.jpg` (JPG or update the image path in `src/App.jsx`).
2. Add a resume as `public/resume.pdf` and add a resume CTA if/when you have a final version ready.
3. Review every project description in `src/data/portfolio.js`; add the exact GitHub repository/demo URLs only when they are public and ready.
4. Update skills and milestones to match your current proficiency and experience.
5. Update the page title and description in `index.html` if your positioning changes.

## Main structure
```text
src/
  components/       Navbar and reusable section heading
  data/             Profile, projects, skills and journey content
  App.jsx           Page sections and layout
  index.css         Theme, responsive styles and motion
  main.jsx          React entry point
public/images/      Add profile.jpg here
```

## Notes
- The contact CTA uses a `mailto:` link; no backend is required.
- Project cards intentionally do not invent repository or live-demo links. Add them after confirming each public URL.
- The timeline currently describes training and project-based learning rather than implying employment history.
