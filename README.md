# Scrimmage! website

The site for Scrimmage!, a head-to-head improv comedy night in London.

## Editing the site

Go to app.pagescms.org, sign in with GitHub and open this repo. You'll see:

- Shows: add, change or remove dates. Past dates drop off the site by themselves.
- Home page: intro, top photo, pink banner, how it works, hosts photo.
- Hosts, Reviews, Info page (venues, FAQs, about), Teams and champions, Gallery.
- Site settings: logo, link preview image, Instagram and email.

In the Reviews and the pink banner, wrap words in ==double equals== to make them yellow.

Each save goes straight to GitHub, and GitHub Pages rebuilds the live site in a minute or two. You can watch builds under the Actions tab.

## How it's built

- Eleventy (static site generator). Pages are `src/*.njk`, the shared layout is `src/_includes/base.njk`.
- Content lives in `src/_data/*.json`. Pages CMS edits these files.
- Images uploaded through Pages CMS go in `src/images`.
- Styles are in `src/assets/styles.css`. Colours are at the top of that file.
- Hosting is GitHub Pages. The build and publish steps are in `.github/workflows/pages.yml`.

To run it on your own computer: `npm install`, then `npm start`.
