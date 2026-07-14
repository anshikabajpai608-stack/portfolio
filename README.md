# Portfolio

A React portfolio site built with Vite and React Router.

## Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx          # Entry point, wraps App in BrowserRouter
│   ├── App.jsx            # Route table + persistent Header/Footer
│   ├── index.css          # Design tokens + global/component styles
│   ├── data/
│   │   └── profile.js     # Content (name, skills, projects, education, certificates)
│   ├── components/
│   │   ├── Header.jsx     # Site nav (used on every page)
│   │   ├── Footer.jsx     # Site footer (used on every page)
│   │   ├── About.jsx      # Intro block, used on the Home page
│   │   └── SkillSet.jsx   # Skill bars, used on the Home page
│   └── pages/
│       ├── Home.jsx        # "/" — About + SkillSet
│       ├── Details.jsx     # "/details" — extended profile + skills table
│       ├── Education.jsx   # "/education" — education timeline
│       ├── Project.jsx     # "/project" — project cards
│       └── Certificate.jsx # "/certificate" — certificates table
```

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Notes on organization

- **components/** holds reusable, presentational pieces (`Header`, `Footer`,
  `About`, `SkillSet`). `Header` and `Footer` are rendered once in `App.jsx`
  so they persist across route changes; `About` and `SkillSet` are composed
  together on the `Home` page but are independent, reusable components.
- **pages/** holds one file per route, each mapped in `App.jsx` via
  `react-router-dom`'s `<Routes>`/`<Route>`.
- **data/profile.js** centralizes all content (name, skills, projects,
  education, certificates) so components stay presentational — edit content
  in one place instead of hunting through JSX.
- Routing uses `react-router-dom` v6 (`BrowserRouter`, `Routes`, `Route`,
  `NavLink`, `Link`), including a catch-all `*` route for unmatched paths.
