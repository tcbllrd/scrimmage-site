# Scrimmage! website

The site for Scrimmage!, a head-to-head improv comedy night in London.

## Editing the site

Go to app.pagescms.org, sign in with GitHub and open this repo. You'll see:

- Shows: add, change or remove dates. Past dates drop off the site by themselves.
- Page text: tagline, intro, how it works, about, contact details, wordmark and photos.
- Hosts, Teams who've played, Press quotes, Photos.

Each save goes straight to GitHub, and Netlify rebuilds the live site in about a minute.

## How it's built

- Eleventy (static site generator). The page is `src/index.njk`.
- Content lives in `src/_data/*.json`. Pages CMS edits these files.
- Images uploaded through Pages CMS go in `src/images`.
- Styles are in `src/assets/styles.css`. Colours are at the top of that file.
- Netlify settings are in `netlify.toml`.

To run it on your own computer: `npm install`, then `npm start`.
