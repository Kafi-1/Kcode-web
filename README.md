# K Code Download Landing Page

A static, responsive landing page for **K Code** (Kafi-1/kcode). Built with plain HTML, CSS and vanilla JavaScript. No build tools, frameworks, server, database or secrets are required.

## Included

- Responsive product landing page with app UI illustration
- Feature descriptions based on the K Code repository README
- Compatibility details: Android 7.0+ (API 24), Kotlin, Jetpack Compose, Media3
- Latest GitHub release lookup through the public GitHub Releases API
- Automatically links the button to the first `.apk` asset in the latest release
- Safe fallback to the official releases page when there is no release/APK, the API is rate-limited, or the request fails
- SEO description, Open Graph basics, favicon, keyboard skip link and reduced-motion support

## Deploy

Upload `index.html` and the `assets/` folder to the root of a static hosting site, such as GitHub Pages, Cloudflare Pages, Netlify or Vercel.

No build command is required.

## Configure

The repository is configured in `assets/app.js`:

```js
const OWNER = "Kafi-1";
const REPO = "kcode";
```

Change these only if the app repository is renamed or moved.

## Important release behavior

The download button checks:

`https://api.github.com/repos/Kafi-1/kcode/releases/latest`

If a published release contains an `.apk` asset, the button links directly to that asset. If no release or APK is available, it links to the official GitHub Releases page instead.

For the button to download an APK directly, publish a GitHub Release and attach the APK as a release asset.

## Content accuracy

The feature copy is based on the app repository README. The phone and editor visuals are illustrative UI artwork, not screenshots of the running app. Replace them with verified app screenshots when available.
