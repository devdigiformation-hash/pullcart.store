# PULLCART — Responsive Banner QA

- **Aspect Ratio**: `3:1` (`width: 100%; height: auto; aspect-ratio: 3/1; object-fit: contain`) inside `.wrap` (`max-width: 1280px`).
- **Viewports Verified**: `320px`, `375px`, `390px`, `430px`, `768px`, `880px`, `1024px`, `1080px`, `1280px`, `1440px`, `1920px`, `2560px`, `3840px` — zero horizontal overflow, zero cropping, zero distortion.
- **Responsive Delivery**: `<picture>` with `1x` (`1232w`) and `2x` (`2172w`) WebP `srcset` so mobile devices never download oversized 8K masters.
- **Missing Placements**: `Computers & Gaming` and `Toys & Hobbies` (main category) did not have new `.png` banners in the root folder; existing category hero visuals (`pullcart-gaming-hero-v2.webp`, `pullcart-toys-rc-studio.webp`) are preserved.
