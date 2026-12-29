# Gaurav Patra - portfolio site

A static one-page portfolio. No framework, no build step: open `index.html` in a browser and it works.

## Files

```
index.html           the page
styles.css           all styling
script.js            mobile menu, active nav link, footer year
assets/gaurav.jpg    photo, 420 x 560
assets/gaurav-2x.jpg photo, 840 x 1120 (for high-density screens)
assets/og-image.png  preview image shown when the link is shared
assets/grain.png     the faint background texture, tiled
assets/fonts/        Inter and JetBrains Mono, self-hosted
```

## Put it online (GitHub Pages, about two minutes)

1. On GitHub, create a new repository, for example `portfolio`.
2. Upload every file in this folder, keeping `assets/` as a folder.
3. Open the repository's Settings -> Pages.
4. Under Build and deployment, choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
5. The site appears at https://<your-username>.github.io/portfolio/ within a minute or two.

Any other static host works the same way: drag the folder onto Netlify Drop, or upload it to Cloudflare Pages or Vercel. No server or database is involved.

## Changing things

- Text, links and project cards live in `index.html`, in plain HTML.
- Colours are the custom properties at the top of `styles.css` (`--violet`, `--bg`, `--text`).
- To swap the photo, replace `assets/gaurav.jpg` and `assets/gaurav-2x.jpg` with the same file names, keeping a 3:4 crop.

## Notes

- Every project and number on the page comes from github.com/gauravpatra03-sketch. Update them when the repositories change.
- Fonts are open source: Inter (SIL Open Font License) and JetBrains Mono (Apache 2.0).
