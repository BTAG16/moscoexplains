# Mosco Explains

One-page site for @moscoexplains. Plain HTML, CSS and JavaScript. No build step.

Live URL: https://btag16.github.io/moscoexplains/

## Structure

- `index.html` — all text, links and page structure
- `css/style.css` — all styling. Colours, fonts and spacing are CSS variables at the top
- `js/main.js` — video play button only. Without JavaScript the video uses the browser's own controls
- `assets/fonts/` — Bebas Neue and Figtree, stored here so nothing loads from Google
- `assets/images/` — hero, avatar, video poster (WebP)
- `assets/video/explainer.mp4` — brand film
- `assets/social-preview.jpg` — 1200x630 share image
- `assets/favicon.png` — browser tab icon

## Edit the text

Open `index.html` and change the words between the tags. Headline, tagline,
button labels and section headings are all plain text there.

## Edit a link

In `index.html`, find the button and replace the address inside
`href="..."`. Keep the quotes.

- Drive folder: used twice, search for `Get the free guides` and `Open the folder`
- Affiliate link: search for `See the engine`
- Follow button: search for `Follow @moscoexplains`

## Add an item to "What's inside"

In `index.html`, copy one whole `<li>...</li>` block inside
`<ul class="inside-list">`, paste it below, then change the title and line.

## Replace the video

Put the new file at `assets/video/explainer.mp4` (H.264 MP4, ideally under 3 MB)
and a bright poster frame at `assets/images/video-poster.webp`.

## Replace the hero or avatar

- Hero character: `assets/images/hero.webp` (transparent cut-out, waist up)
- Avatar: `assets/images/avatar.webp` (square)

## Colours and fonts

Top of `css/style.css`, in `:root`. Background `#0F0F0F`, cream `#F6E3CC`,
red `#E0313F`, deep red `#6E0F1A`. Headings Bebas Neue, body Figtree.

## Publish

Push or merge changes into the `main` branch. GitHub Pages updates the live
site within a few minutes. Use relative paths only, because the site runs in a
subfolder.
