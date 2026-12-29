# Mosco Explains

One-page site for @moscoexplains. Plain HTML, CSS and JavaScript. No build step.

Live URL: https://btag16.github.io/moscoexplains/

## Structure

- `index.html` — all text, links and page structure
- `css/style.css` — all styling. Colours, fonts and spacing are CSS variables at the top
- `js/main.js` — video play button only. The page works without JavaScript
- `assets/images/` — hero, avatar, video poster (WebP)
- `assets/video/explainer.mp4` — brand film
- `assets/social-preview.jpg` — 1200x630 share image
- `assets/favicon.png` — browser tab icon

## Edit the text

Open `index.html` and change the words between the tags. Headline, tagline,
button labels and section headings are all plain text there.

## Edit a link

In `index.html`, find the button or card and replace the address inside
`href="..."`. Keep the quotes.

- Main button: search for `Get the free guides`
- Follow button: search for `Follow @moscoexplains`

## Add a card

In `index.html`, copy one whole card block (from the `<!-- Card` comment
to its `</a>`), paste it inside `<div class="inside-grid">`, then change
the title, line and link. The three cards link to the main Drive folder.

## Replace the video

Put the new file at `assets/video/explainer.mp4` (H.264 MP4, under 1.5 MB)
and a bright poster frame at `assets/images/video-poster.webp`.

## Replace the hero or avatar

- Hero character: `assets/images/hero.webp` (transparent cut-out, waist up)
- Avatar: `assets/images/avatar.webp` (square)

## Colours and fonts

Top of `css/style.css`, in `:root`. Background `#0F0F0F`, cream `#F6E3CC`,
red `#E0313F`, deep red `#6E0F1A`. Headings Bebas Neue, body Figtree.

## Publish

Copy this whole folder's contents to the root of the GitHub repository
`BTAG16/moscoexplains` (main branch). GitHub Pages serves it at the live URL.
Use relative paths only, because the site runs in a subfolder.
