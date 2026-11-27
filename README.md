# Rama Krishna Prasad Kandukuri

Personal portfolio at [theroboticsoul.com](https://theroboticsoul.com/). The site uses plain HTML, CSS, and a small JavaScript file for the dark-mode toggle. There are no package installs or build steps.

## Preview locally

From the repository root, run the following if Python 3 is available.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open <http://localhost:8000/>. Any static file server can serve the `site/` directory.

## Edit content

- Edit the biography and contact links in `site/index.html`.
- Edit publications in `site/publications/index.html`. Update the selected list on the homepage and the CV section when relevant. Citation records are in `papers.bib`.
- Edit news in `site/news/index.html` and keep the homepage's latest five entries in sync. Keep existing entry IDs so shared links continue to work.
- Edit the web CV in `site/cv/index.html` and replace `site/assets/pdf/rama_cv.pdf` when a new PDF is ready.
- Shared styles and the theme toggle are under `site/assets/`.

GitHub Actions uploads `site/` directly to GitHub Pages. The publishing source and custom domain are managed in the repository's Pages settings.
