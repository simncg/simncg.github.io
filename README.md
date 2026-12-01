# Simón Caicedo Graciano — academic website

A simple, responsive academic website for GitHub Pages. No build step, external fonts, or dependencies. A small JavaScript module powers the interactive regulatory-ambiguity illustration.

## Publish on GitHub Pages

1. Create a **public** repository owned by `simncg` named `simncg.github.io`.
2. Upload the website files to the repository root, including the CV PDF and `research-explorer.js`.
3. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select **master** and **/ (root)**, and save.
4. GitHub will display the deployed URL after the Pages build finishes. The intended address is `https://simncg.github.io/`.

If that repository already exists, review its contents before replacing any files.

## Edit

- Biography, papers, and links: `index.html`
- Layout and colors: `styles.css`
- Interactive illustration: `research-explorer.js`. All firms and numerical parameters are hypothetical; the assumptions are stated in the page.
- Downloadable CV: `Simon_Caicedo_CV.pdf`

The CV is the PDF supplied on December 1, 2026. Research titles, authors, and abstracts come from that CV; the biography and publication overview also draw on the supplied statement of purpose. The statement of purpose itself is not included in the website.

## Preview

Run `python -m http.server 8765 --bind 127.0.0.1` from this directory, then visit `http://127.0.0.1:8765/`.
