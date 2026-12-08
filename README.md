# Esthanova Creative website

## GitHub Pages upload

Upload the contents of this folder to the **root** of your GitHub repository. Keep the `images` folder beside `index.html`, `styles.css` and `script.js`.

The image paths are case-sensitive and are intentionally fixed to this structure:

```text
my--portfolio-main/
├── index.html
├── about.html
├── services.html
├── pricing.html
├── projects.html
├── contact.html
├── styles.css
├── script.js
└── images/
    ├── esthanova-logo-opening.jpg
    ├── esthanova-logo-transparent.png
    ├── esthanovacreative.jpg
    ├── esthanovacreative1.jpg
    ├── graphic1.jpg ... graphic6.png
    ├── insight1.jpg ... insight4.jpg
    ├── theo.jpg
    └── velorae.jpg
```

Do not upload only the HTML files. Upload the entire `images` folder and preserve every filename's spelling and capitalisation. Do not put the `images` folder inside another nested folder.

## Image loading improvements

All supplied portfolio images are included in `images/`. The site now requests each image from one exact path instead of trying many possible directories and extensions, avoiding the previous chain of failed image requests. Large photographic JPGs have been compressed where that reduced file size; the supplied logo artwork is retained.

## Voice-over

The entrance screen attempts to start the browser's built-in speech narration when the page loads. Some browsers block all audio until a visitor interacts with the page; the script retries after the first normal interaction. Selecting **Explore** stops the narration and opens the site.
