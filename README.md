# Personal academic portfolio: Tran Thi Minh Anh

A static site in the style of an academic homepage (about, news, publications, projects, CV), with light and dark mode. It needs no build step.

## Structure

```
index.html            About: bio, research interests, news, selected publications
publications.html     All papers by year, with Abs / Bib / HTML / Code buttons (Bib only for published papers)
projects.html         Project cards
awards.html           Prizes, honors and scholarships, grouped by year
cv.html               Online CV ("Save as PDF" prints a clean version)
assets/js/data.js     ALL content lives here: edit this file to update the site
assets/js/main.js     Renders the pages from data.js
assets/css/style.css  Theme (colors and fonts are variables at the top)
assets/img/           Profile photo
```

## Updating content

Open `assets/js/data.js`:

- **News**: add an item to the top of `news`. The home page shows the first 6, and the rest sit behind "Show all news".
- **Publication**: add an object to `publications`. Set `selected: true` to show it on the home page, `role: "first"` for a first-author paper and `presenter: true` if you presented it. Once a paper is published, add its `bibtex` and `url` (the Bib and HTML buttons appear only when those fields are set).
- **Award**: add an object to `awards` with `kind: "prize"`, `"honor"` or `"scholarship"`.
- **Social links**: fill in `links.linkedin`, `links.scholar` and `links.orcid`. Their icons appear once they have a value.

## Preview locally

Open `index.html` in a browser, or run a local server:

```
python -m http.server 8000
```

then go to http://localhost:8000.

## Deploy on GitHub Pages

1. Create a repository named **`manh-25.github.io`** on GitHub.
2. Put the contents of this `site/` folder at the root of the repository, then commit and push.
3. Under **Settings → Pages**, choose *Deploy from a branch* with `main` / `(root)`.
4. After a minute or two the site is live at https://manh-25.github.io/.

The `.nojekyll` file tells GitHub Pages to serve the files as they are, without running Jekyll.
