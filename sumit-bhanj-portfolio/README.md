# Sumit Bhanj Portfolio (HTML, CSS, JavaScript)

A static website. No build step, no npm, no frameworks.

    index.html        page content
    css/style.css     all styling
    js/main.js        scroll animation, menu, search, navigation
    README.md

## Run locally
Double-click `index.html`, or in VS Code right-click it and choose "Open with Live Server".

## Upload to GitHub
    git init
    git add .
    git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/SumitBhanj/<repo-name>.git
    git push -u origin main

## Host it free
- **GitHub Pages:** repo Settings > Pages > Source: "Deploy from a branch" > main > / (root) > Save.
- **Vercel:** import the repo at vercel.com/new. Framework Preset: Other. Leave build settings empty.

## Edit content
Change text directly in `index.html`. Colours are CSS variables at the top of `css/style.css`.
