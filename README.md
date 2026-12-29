# B A M X portfolio (kismatbam.com.np)
Static HTML, CSS and JS. No build step.

## Before launch
1. Add posts, form endpoint and CV in `config.js` (email and Instagram are set).
2. Photos are sample Unsplash images. Put your own in this folder and change the `src` in the HTML.
3. Check the wording, sample projects and products on each page.

## Publish on GitHub Pages
1. Create a repository and upload the contents of this folder (include `.nojekyll` and `CNAME`).
2. Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
3. At your DNS provider add A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME for `www` to `<username>.github.io`.
4. In Settings > Pages confirm the custom domain, then turn on Enforce HTTPS.

The header and footer are repeated in each HTML file, so edit them in all files.
