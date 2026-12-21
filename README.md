# Cardio website

Plain HTML and CSS: no build step, no external fonts, no trackers.

- `index.html`: home page
- `privacy.html`: privacy policy (also usable as the store privacy URL)
- `support.html`: help and contact
- `assets/`: styles, script, screenshots, trailer, icon

## Put it on GitHub Pages

1. Create a new public repository on GitHub, for example `cardio-anki-addon`.
2. Upload everything in this folder (including the hidden `.nojekyll` file) to
   the repository's root.
3. In the repository, go to **Settings → Pages**. Under "Build and
   deployment", choose **Deploy from a branch**, branch **main**, folder
   **/ (root)**, and save.
4. After a minute the site is live at `https://elliotjdavies.github.io/cardio-anki-addon/`.

## When the listings go live

Open `assets/site.js` and fill in the three links at the top:

```js
const LINKS = {
  chrome: "https://chromewebstore.google.com/detail/cardio/...",
  ankiweb: "https://ankiweb.net/shared/info/...",
  issues: "https://github.com/ElliotJDavies/cardio-anki-addon/issues",
};
```

Until a link is filled in, its buttons show "Coming soon".
