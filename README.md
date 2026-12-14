# PULLCART

Complete static website, ready to deploy. No build step, no dependencies,
no server code.

- `index.html` — the whole site (all pages, guides and product data)
- `assets/` — every image the site uses, including all product pictures

**Keep `index.html` and the `assets/` folder together, exactly as they are.**
The page loads its product pictures from `assets/` at runtime, so copying
`index.html` on its own (or cloning only the code) leaves blank product
pictures with just the names showing.

## Deploy: GitHub first, then Vercel

1. **GitHub** — create a new empty repository (for example `pullcart`),
   then upload the *contents* of this folder to the repository root, so the
   repo root contains `index.html`, `assets/` and this `README.md`.
   Do not nest them inside an extra folder.
2. **Vercel** — in Vercel choose **Add New → Project**, import that GitHub
   repository, and deploy with the defaults:
   - Framework Preset: **Other**
   - Root Directory: `./` (the repository root)
   - Build Command: leave empty
   - Output Directory: leave empty
3. **Domain** — once the Vercel deployment looks right, open the project's
   **Settings → Domains**, add the PULLCART domain, and set the DNS records
   Vercel shows at the domain registrar.

After that, every change pushed to the GitHub repository is deployed to
Vercel automatically.

## Preview locally

Serve the folder over HTTP rather than opening the file directly:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Notes

- Product prices are deliberately not typed onto the pages; "Check Price"
  opens the product at the partner store.
- Keep the affiliate disclosure in place.
- Do not replace missing images with placeholders — if a picture looks
  blank, the `assets/` folder is missing or in the wrong place.
