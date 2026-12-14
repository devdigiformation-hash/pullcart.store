# PULLCART — Pakistan's Shopping Universe

Cloned and modularized web repository for **PULLCART** (`https://github.com/devdigiformation-hash/PULLCART.STORE`), configured for GitHub -> Vercel continuous deployment.

## Architecture
- **Static SPA (`index.html`)**: Zero-build static deployment with hash routing (`#/`, `#/categories`, `#/c/<slug>`, `#/c/<slug>/<sub>`, `#/p/<id>`, `#/wishlist`, `#/compare`, `#/search/<query>`, `#/page/<name>`).
- **Extracted Media (`assets/media/`)**: Brand favicon, logo, 8 orbiting hero tiles, and 9 category hero suites extracted from `PULLCART.html` with matching CSS framing filenames.
- **Product Cutouts (`assets/`)**: Product cards load `assets/v2-<visual>.webp`. If any `assets/v2-*.webp` cutout has not been added yet, a clean transparent-background fallback card renders automatically inside `--product-background`.
- **Standing Rules**: Documented in full in [RULES.md](./RULES.md) and [AGENTS.md](./AGENTS.md).

## Local Preview
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.
