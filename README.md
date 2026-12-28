# Skrillaverse
Tabbed hub for SkrillaCards, SkrillaInvestments, SkrillaBBQ and SkrillaBeverages, with a link to SkrillaKards.
Plain HTML, CSS and JavaScript, no build step.

## Run
`python3 -m http.server`, then visit http://localhost:8000

## Saved data
Kept in the browser you use, per web address. Clearing site data erases it.
`js/local-claude.js` replaces claude.ai storage. Label scanning, AI bottle lookup and label photos need claude.ai and are hidden here.

## Add an app
Put it in `apps/<id>/index.html` and add an entry to `js/apps.js`.

## Publish on GitHub Pages
Push these files to a repository, then Settings > Pages > Deploy from a branch > main, / (root).
