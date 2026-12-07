# Tharun Kumar M. — portfolio

A static portfolio built with HTML, CSS and vanilla JavaScript. There is no build step or package install.

## Preview locally

From this folder, run:

```powershell
python -m http.server 5173
```

Open http://localhost:5173.

## Deploy

For Vercel, push this folder to GitHub, import the repository, choose **Other** as the framework, and deploy. GitHub Pages also works from the repository root.

## Editing the site

- Page content and navigation are in `index.html`.
- Supplied NCET, NCMS, IIT Bombay and NISM logos are stored in `assets/` and load locally with the portfolio.
- Colours, spacing, typography and responsive layouts are in `styles.css`.
- Theme control, mobile navigation, current-section highlighting and copy-email behavior are in `script.js`.
- To add a project, copy an `<article class="pcard">` into `.pgrid` and keep its description specific to verified work.
- To add a skill, copy a row in `.skills tbody` and provide `data-label` values for the two cells so mobile layouts retain their labels.

The site respects reduced-motion settings and provides light and dark themes. Keep strategy descriptions clearly labelled as experiments; add performance results only when they can be supported with reproducible evidence.
