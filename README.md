# Tharun Kumar M, portfolio

A static portfolio built with HTML, CSS and vanilla JavaScript. There is no build step or package install. It has a light and a dark theme: it follows the visitor's system setting until they use the theme button, then remembers their choice.

## Preview locally

From this folder, run:

```powershell
python -m http.server 5173
```

Open http://localhost:5173.

## Deploy

For Vercel, push this folder to GitHub, import the repository, choose **Other** as the framework, and deploy. GitHub Pages also works from the repository root.

## Files

- `index.html`: the page content and navigation.
- `tokens.css`: every colour, font and size, for the light theme and the dark theme (`[data-mode="dark"]` and the `prefers-color-scheme` block).
- `base.css`: shared base rules (layout container, focus rings, reduced motion).
- `styles.css`: the page's own layout and components.
- `script.js`: the theme toggle, copy-email button and current-section highlight in the nav.
- `assets/profile.png`: the photo in the nav, also used as the favicon.
- `assets/logos/`: cleaned and cropped logos for IIT Bombay, NCET, NCMS and NISM. The FYERS and IIT Patna logos load from their own sites.
- `assets/screens/`: screenshots of the live FinSage and Haven apps.

## Editing the site

- Change a colour in `tokens.css` and set its dark value in both dark blocks, so the two themes stay in step.
- To add a build, copy an `<li>` in the "Three builds" list and add a section like FinSage or Haven.
- Keep descriptions to verified work, and label trading and finance projects as educational.
- The 3D motion uses `transform` and `opacity` only and switches off for visitors who ask for reduced motion.
