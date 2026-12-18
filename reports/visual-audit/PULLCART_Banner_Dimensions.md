# PULLCART — Banner Dimensions & Container Specifications

Derived from actual CSS containers and responsive breakpoints in `https://www.pullcart.store/`:
- Max container width (`.wrap`): `1280px` (`padding: 0 24px` desktop, `0 18px` at `<= 880px`)
- Breakpoints: `1080px` (tablet), `880px` (mobile/tablet switch), `430px` (small phone)

| Placement Type | Desktop (px) | Tablet <=1080px (px) | Mobile <=880px (px) | Aspect Ratio | Format & Max Size |
|---|---|---|---|---|---|
| Homepage Hero / Top Strip (`BAN-HOME-01`) | `1280 x 420` (est.) | `960 x 360` (est.) | `760 x 420` (est.) | `~3:1` desktop / `16:9` mobile | WebP, `<= 180 KB` |
| Homepage Section Banner (`BAN-HOME-02`, `03`) | `1232 x 320` (`.wrap` inner) | `960 x 280` | `720 x 300` | `~3.85:1` / `12:5` | WebP, `<= 140 KB` |
| Category Hero `.ch-full` | `1440 x 540` (`min-height: 540px`) | `1080 x 500` | `760 x 460` (`min-height: 460px`) | `8:3` desktop / `16:10` mobile | WebP, `<= 200 KB` |
| Category Hero `.ch-split-img` | `640 x 496` (`4 / 3.1`) | `500 x 388` | `720 x 558` | `4:3.1` | WebP, `<= 150 KB` |
| Category Hero `.ch-wide` | `1232 x 499` (`21 / 8.5`) | `960 x 389` | `720 x 450` (`16 / 10`) | `21:8.5` desktop / `16:10` mobile | WebP, `<= 180 KB` |
