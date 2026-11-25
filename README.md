# Anusha T S — Personal Portfolio

A single-page personal portfolio built with pure HTML, CSS, and vanilla JavaScript—no frameworks or build tools required.

## Structure

```text
portfolio/
├── index.html          # Semantic single-page layout, SEO & Open Graph metadata
├── css/
│   └── style.css       # CSS variables, 8px spacing grid, light/dark themes, browser/phone mockups
├── js/
│   └── main.js         # Neural-network canvas, theme toggle, filters, carousels, modal & lightbox
└── assets/             # Resume PDF, ASI brochure PDF, and project screenshots
```

## Customization Placeholders

- **Profile photo:** Drop a photo at `assets/profile.jpg`. The site automatically detects it and replaces the `AT` monogram avatar.
- **ASI event photos:** Drop images at `assets/asi-event-1.jpg` and `assets/asi-event-2.jpg` to display the event gallery in the Leadership section.
- **HabitFlow repo link:** Update the HabitFlow GitHub URL in `index.html` and `js/main.js` (marked with a `PLACEHOLDER LINK` comment).

## Run Locally

Open `index.html` directly in any modern browser, or serve the folder over a local HTTP server:

```bash
npx serve .
```

## Deploy

### Vercel
1. Push this repository to GitHub (or run `npx vercel` from the project root).
2. Import the repository in Vercel with **Framework Preset: Other** and no build command.

### GitHub Pages
1. Push this repository to GitHub.
2. Open **Settings → Pages**, select the branch (e.g., `main`) and root folder (`/`), and save.

