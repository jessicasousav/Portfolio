# Jéssica Vieira | Portfolio

Personal portfolio of **Jéssica Vieira**, software developer. Built with **[Next.js](https://nextjs.org/)**, React and plain CSS, and deployed with GitHub Pages.

🔗 **Live site:** `https://jessicasousav.github.io/Portfolio/`

> The previous version of this portfolio (HTML, CSS and JavaScript) is kept in the [`v1`](../../tree/v1) branch.

## Features

- Single-page layout with sections: hero, about, projects, experience, skills and contact
- Fixed header with navigation, language switch and theme toggle
- Fixed vertical line on the left with dots that follow the section currently on screen
- Portuguese and English versions (PT / EN)
- Light and dark themes, both saved in the browser
- Projects carousel
- Skills grouped in tabs: Tech, Tools and Soft Skills
- Hero with a looping-free background video that stops on its last frame
- Responsive layout and `prefers-reduced-motion` support

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, static export)
- [React](https://react.dev/)
- CSS (custom properties, no framework)
- [React Icons](https://react-icons.github.io/react-icons/)
- Google Fonts via `next/font` (Outfit and Space Mono)
- GitHub Actions + GitHub Pages for deployment

## Getting started

Requirements: **Node.js 18.18 or newer**.

```bash
# clone the repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
```

The static site is generated in the `out/` folder.

## Project structure

```
├── app/
│   ├── layout.js          # fonts and metadata
│   ├── page.js            # page sections
│   └── globals.css        # all styles and theme variables
├── components/
│   ├── Header.js          # fixed header (menu, language, theme)
│   ├── SideNav.js         # vertical line with section dots
│   ├── Projects.js        # projects carousel
│   └── Skills.js          # skills tabs and icons
├── lib/
│   ├── content.js         # texts (PT/EN), experience, projects, contact
│   └── useActiveSection.js  # detects the section on screen
├── public/
│   ├── hero.mp4           # hero video
│   ├── icons/             # custom skill icons
│   └── projects/          # project screenshots
└── .github/workflows/
    └── deploy.yml         # GitHub Pages deployment
```

## Customizing

- **Texts, links, experience, projects and contact info:** edit `lib/content.js`.
- **Colors and spacing:** edit the CSS variables at the top of `app/globals.css`.
- **Hero video:** replace `public/hero.mp4` (and `public/hero-poster.jpg`).
- **Skills:** edit the `tech` and `tools` lists in `components/Skills.js`.

## Deployment

The site is published automatically with GitHub Pages every time there is a push to `main`.

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` and follow the run in the **Actions** tab.

If the repository is named `<username>.github.io`, remove the `NEXT_PUBLIC_BASE_PATH` line from `.github/workflows/deploy.yml`.

## Contact

- Email: jessiesousavi@gmail.com
- Location: Brasília - DF, Brazil

---

© 2026 Jéssica Vieira. All rights reserved.
