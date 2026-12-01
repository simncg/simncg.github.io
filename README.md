# Simón Caicedo Graciano — academic website

A simple, responsive academic website for GitHub Pages. No build step, JavaScript, external fonts, or dependencies.

## Publish on GitHub Pages

1. Create a **public** repository owned by `simncg` named `simncg.github.io`.
2. Upload the contents of this folder to the repository root, preserving the `assets` folder.
3. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select **master** and **/ (root)**, and save.
4. GitHub will display the deployed URL after the Pages build finishes. The intended address is `https://simncg.github.io/`.

If that repository already exists, review its contents before replacing any files.

## Edit

- Biography, papers, and links: `index.html`
- Layout and colors: `styles.css`
- Downloadable CV: `Simon_Caicedo_CV.pdf`

The CV is the PDF supplied on December 1, 2026. Research titles, authors, and abstracts come from that CV; the biography and publication overview also draw on the supplied statement of purpose. The statement of purpose itself is not included in the website.

## Preview

Run `python -m http.server 8765 --bind 127.0.0.1` from this directory, then visit `http://127.0.0.1:8765/`.
