# K Code Website

A responsive product and download website for **K Code**, the native Android playlist player and M3U editor.

## Design

- Forest green, clean white, warm cream and orange visual identity
- Responsive desktop navigation and accessible mobile hamburger menu
- App overview, features, technical compatibility and developer profile
- No emoji, arrow glyphs or icon-font dependency
- Reduced-motion support and keyboard-accessible navigation

## Stack

Plain HTML, CSS and vanilla JavaScript. No framework, build step, backend or database required.

## Download behavior

The site checks the latest public GitHub release at:

https://api.github.com/repos/Kafi-1/kcode/releases/latest

When the release includes an APK asset, the download button links directly to it. Otherwise, the button safely falls back to the official releases page.

## Developer

Md Abdullah Al Kafi  
GitHub: https://github.com/Kafi-1  
Website: https://kafi.dev.bd  
Email: me@kafi.dev.bd

## Deploy

Publish the repository root using GitHub Pages, Cloudflare Pages, Netlify or another static host. No build command is needed.

The app and editor interface graphics on the page are illustrative UI artwork, not screenshots of the running application.