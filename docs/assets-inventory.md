# Assets Inventory: steamsterilizer.in

Captured 2026-12-11. Source data: the WordPress media library (REST), the image usage on every page, and visual review of every 2018–2020 asset on contact sheets. Full machine-readable list: [data/media-inventory.json](data/media-inventory.json).

**Library totals:** 370 items reported, 319 publicly listed (208 JPEG, 111 PNG). The company video isn't among the listed items, but it's publicly reachable.

| Group | Items | Use on new site |
|---|---|---|
| A. Brand (logo, icon, favicon) | 5 | **Use exactly as supplied** |
| B. Real product photos and drawings (JB equipment) | ~50 | **Primary imagery** |
| C. Company video | 1 | Gallery and Semi Continuous product page |
| D. Industry icons | 5 | Industries section |
| E. Client logos | 15 current + 7 older | Our Clients |
| F. Stock or decorative photography | 32 banners + 11 others | **Not reused by default** (see §F) |
| G. Theme demo media (2016–2017) | 193 | **Not migrated** |

---

## A. Brand assets

| Media ID | File | Size | Description | Use |
|---|---|---|---|---|
| 2561 | `2018/01/logo.png` | 937×192 PNG (RGBA) | Full-colour logo: indigo frame and wordmark, cyan “JB” | Header on light backgrounds, footer, OG image |
| 2595 | `2018/01/logo_white-1.png` | 937×192 PNG | White variant: cyan “JB”, white frame and wordmark | Header over dark media |
| 2564 | `2018/01/icon.png` | 512×512 PNG (interlaced) | Monogram mark (frame + “JB”) | Favicon source, app icons |
| 2771 | `2018/01/icon_white.png` | 512×512 PNG | Monogram, white frame | Dark backgrounds |
| 2565 | `2018/01/cropped-icon.png` | 512×512 PNG | Site icon. WordPress serves 32, 180, 192 and 270 px derivatives. | Favicon and apple-touch-icon |

- ⚠ **No vector (SVG/AI/EPS) logo was found.** The PNGs are large enough for header use: about 4× density at a 220 px display width.
- The logo won't be redrawn, recoloured, vectorised or modified without client approval. A vector original should be requested from the client.

## B. Real product photographs and technical drawings

Visual review confirms these show JB Brothers equipment, drawings or plant. Most originals are only **500×500**. Higher-resolution originals are marked ★.

| Product | Shown on live product page (original → size, media ID) | Unused originals of the same subject |
|---|---|---|
| Semi Continues Steam Sterllizer | 769A5317-photo.jpg 500×500 (#2847) · semi-continuous-steam-sterilizer-1.png 981×1009 ★ (#2617, control panel) · sterilizer-flow-diagram-3.jpg 500×900 (#3096) | semi-continuous-steam-sterilizer.jpg 1194×1729 ★ (#2615, plant photo) · semi-continuous-steam-sterilizer(-1).jpg 500×500 (#2860, #2861) · flow-diagram variants 981×2102 ★ (#2621, #3086, #3091), 700×700 (#3093), Untitled-1.jpg 800×1075 (#3100) |
| Batch Steam Sterilizer | batch-steam-sterilizer.jpg (#2848) · -3.jpg (#2851) · -2.jpg (#2850): 500×500 · batch-steam-sterilizer-plan.png 2043×964 ★ (#3034, floor plan) | batch-steam-sterilizer.jpg 849×725 ★ (#2569, operator loading trays) · batch-steam-sterilizer-1.png 1171×914 ★ (#2599) · batch-steam-sterilizer-plan2.png 1196×676 ★ (#2603) · batch-steam-sterilizer1.jpg (#2849) · batch-steam-sterilizer-2.jpg 2018/01 (#2836) · plan duplicate (#2602) |
| Continuous Steam Sterilizer With Dryer | continuous-steam-sterilizer-333.jpg (#2855) · -3.jpg (#2853) · -4.jpg (#2854) · continuous-steam-sterilizer.jpg (#2900, schematic) · -2.jpg (#2901, rotary valve drawing): 500×500 | continuous-steam-sterilizer.jpg 2089×1401 ★ (#2605, process schematic) |
| Retort Steam Sterilizer | steam-sterilizer.jpg (#2862) · steam-sterilizer-1.jpg (#2863): 500×500 | steam-sterilizer.jpg 1373×989 ★ (#2619) · steam-sterilizer-1.jpg 773×831 ★ (#2620) |
| ETO Sterilizer | eto.jpg 500×500 (#2857) | eto.jpg 2221×924 ★ (#2609) |
| MBR Fumigation Machine | mbr.jpg 500×500 (#2878) | — |
| Mass Ribben Paddle Blender | ribbon-paddle-blender.jpg 500×500 (#2858) | — |
| Cone Mixuture | 2018/01 cone-mixture.jpg 500×500 (#2837) | 2018/02 cone-mixture.jpg (#2852, duplicate) |
| S. S. Liquid Mixing | s.s_liquid_mixing.jpg 500×500 (#2903) | — |
| S. S. Centrifugal Pump | s.s_configural_pump.jpg 500×500 (#2906) | — |
| Vacuum dryer | vaccum-dryer-1.jpg 500×500 (#2909) | vaccum-dryer.jpg (#2864, duplicate) |
| Continuous Conveyor Dryer | conveyor-dryer.jpg 500×500 (#2856) | — |
| **Tray dryer** | **none: missing** | — |
| Bottle Pouch filling machine | bottle_pouch.jpg 500×500 (#2914) | — |
| **Fruits & vegetable Cutting machine** | **none: missing** | — |
| Chatni Cooking Kettle | chatni-cooking.jpg 500×500 (#2918) | — |
| Pineapple Skin Remover | pineaple-skin-remover.jpg 500×500 (#2920) | — |
| Cont.Fruit & Veg.Washer | cont.fruit-vegetable-washer-1.jpg 500×500 (#2924) | cont.fruit-vegetable-washer.jpg (#2922, duplicate) |
| Materials & packing conveyers | material_converyours_packag.jpg 500×500 (#2927; small, dark photo of a packing line) | — |
| Walk in Cold room | cold_room.jpg 500×500 (#2929) | — |
| Continues Rotary Dryer | rotary-dryer.jpg 500×500 (#2859) | — |
| *(no product page)* | — | **vaccum-kettle-1.jpg (#2838) and vaccum-kettle.jpg (#2865), 500×500.** A jacketed vessel on a platform. Open question for the client. |

**Image quality note:** 500×500 originals can't be shown sharply above about 500 CSS px on standard screens (about 250 px on 2× screens). Layouts will cap product-photo display sizes accordingly, use the ★ originals where they fit, and **never upscale with AI or substitute stock**. New photography should be requested from the client.

### Homepage gallery set (intended 19 images)

These come from the `include=` list of the broken homepage media grid, in the order configured:

| # | ID | File | # | ID | File |
|---|---|---|---|---|---|
| 1 | 2847 | 769A5317-photo.jpg | 11 | 2857 | eto.jpg |
| 2 | 2848 | batch-steam-sterilizer.jpg | 12 | 2858 | ribbon-paddle-blender.jpg |
| 3 | 2853 | continuous-steam-sterilizer-3.jpg | 13 | 2859 | rotary-dryer.jpg |
| 4 | 2849 | batch-steam-sterilizer1.jpg | 14 | 2860 | semi-continuous-steam-sterilizer.jpg |
| 5 | 2850 | batch-steam-sterilizer-2.jpg | 15 | 2861 | semi-continuous-steam-sterilizer-1.jpg |
| 6 | 2851 | batch-steam-sterilizer-3.jpg | 16 | 2862 | steam-sterilizer.jpg |
| 7 | 2852 | cone-mixture.jpg | 17 | 2865 | vaccum-kettle.jpg |
| 8 | 2854 | continuous-steam-sterilizer-4.jpg | 18 | 2864 | vaccum-dryer.jpg |
| 9 | 2855 | continuous-steam-sterilizer-333.jpg | 19 | 2863 | steam-sterilizer-1.jpg |
| 10 | 2856 | conveyor-dryer.jpg | | | |

All 19 are in `2018/02/` and are 500×500.

## C. Company video

| File | Size | Duration | Used on | Notes |
|---|---|---|---|---|
| `2018/02/jb_brothers.mp4` | 13,625,034 bytes (13.6 MB), `video/mp4`, last modified 2020-06-11 | 1:41 | Homepage “The Gallery”; Semi Continues Steam Sterllizer page | No poster, captions or transcript. Plan: click-to-play, `preload="none"`, poster frame extracted from the video itself. Captions only if the client supplies a transcript. |

## D. Industry icons (homepage “What We Do”)

| ID | File | Size | Label on live site |
|---|---|---|---|
| 2950 | salad.png | 64×64 (white line icon) | Food Insustry |
| 2956 | textile.png | 64×64 | Textile Industry |
| 2957 | fabrication.png | 64×64 | Fabrication |
| 2958 | chemical.png | 64×64 | Chemical Vessal |
| 2953 | food_icon.png | 65×65 | (unused) |

These are white-on-transparent raster icons, so they only work on dark backgrounds. Plan: keep them, or use visually matching Lucide line icons if the client prefers. The meaning stays the same either way.

## E. Client logos

**Current, shown on the homepage carousel (2020/06), all 15:**

| ID | File | Size |
|---|---|---|
| 3114 | bhagwatilogo_loading-1_….png | 934×305 |
| 3116 | daniorganicsnewlogo.png | 750×162 |
| 3117 | geo-fresh-organic-gujarat-india.jpg | 333×250 |
| 3118 | itc-spices.png | 387×125 |
| 3120 | jayanti.png | 174×102 |
| 3121 | kitchen-xpress.png | 258×220 |
| 3122 | parasspices-logo.png | 150×125 |
| 3123 | plant-lipids.png | 200×200 |
| 3124 | Ramdev-Logo.png | 200×112 |
| 3125 | rc-enterprise.png | 242×125 |
| 3126 | Satnam-Industries-Logo-square.png | 126×150 |
| 3127 | satvam-gujarat-ahmedabad.jpg | 200×150 |
| 3128 | spiceboard.jpg | 500×150 |
| 3129 | suruchi-logo.png | 188×125 |
| 3130 | synthite.png | 154×125 |

All 15 have `alt="images"` on the live site. The new site will use the company names, taken from the logos and filenames and confirmed by the client.

**Older, unused (2018/02):**
- Hindoostan.jpg (#2968)
- arvindlogo.png (#2970) and arvindlogo-1.png (#2978, reads “The Arvind Store”)
- Ashima.jpg (#2971)
- ashoka.jpg (#2972) and ashok.png (#2979), both reading “Ashoka Buildcon”
- bombay_dying.jpg (#2973)

⚠ Some of these don't obviously match the client list. “Ashoka Buildcon” vs “M/s Asoka Mills Ltd.”, and “The Arvind Store” vs “M/s Arvind Mills Ltd.”, are examples. **They won't be used unless the client confirms them.**

Client names and logos are used only as the live site already uses them. No new client claims will be added.

## F. Stock and decorative photography (not JB equipment)

| Asset | Where used on live | Notes |
|---|---|---|
| 32 page-header banners, 1920×600: `1.jpg`–`20.jpg`, about_us, contact_us, export, feedback(-1), Infrastructure, managment, mission, network(-1), our_clients, cookies-factory-PXE45ME-1 | One per interior page | Generic stock: CNC parts, gears, servers, keyboard keys, maps, telephone, rating dials, a cookie factory. **Not reused.** The new interior headers use typography plus real product imagery. |
| new_banner-1.jpg 3057×2848 (862 KB) | Homepage hero background | Whole-spice photograph. It shows the application (spices), not machinery. |
| iStock_000065823839_Large.png 800×581 | MD’s Desk parallax background | Filename indicates an iStock licence. **Not reused**: licence status is unknown. |
| Know-Your-Asian-Ingredients(-1).jpg, photo.jpg (2508×1672), ground-spices1.jpg (2800×1764), second_banner.jpg (3488×2616), home_banner.png (1840×800) | Know-Your-Asian-Ingredients-1 is referenced as a background in homepage CSS; the others are unused | Spice photography, likely stock |
| food_industry.jpg 4000×2667, food_industry_hover.jpg | Unused | Stock (food-processor blade) |
| Theme images: `themes/nah/images/page-title.jpg`, `background.jpg`, `f1.jpg` (footer) | Theme defaults | Not JB content |
| External hotlinks: `testwebxyz.000webhostapp.com/…/bgiconbox1-1.jpg` (dead), `corpthemes.com/…/cropped-1.3-2.jpg` | Homepage CSS; Gallery, post and portfolio banners | Third-party demo domains. **Removed.** |

**Decision needed:** whether any spice photograph may be kept as a secondary “application” visual. By default, the redesign uses real JB equipment imagery for the hero and doesn't carry over the stock images.

## G. Theme demo media

There are 193 items in `2016/07` through `2017/06`. They are Lorem-ipsum post thumbnails, portfolio demo photos and demo sliders (for example `gallery1–7.jpg` and `1–6.jpg` in 2016/08 and 2017/01). Sixteen of them are referenced by demo pages but no longer exist in the library. **None will be migrated.**

## H. Missing assets (to request from the client)

1. Photos for **Tray dryer** and **Fruits & vegetable Cutting machine**.
2. **Higher-resolution photos** of all products (most originals are 500×500).
3. **Vector logo** (SVG/AI/EPS).
4. A **video transcript** for captions. A poster frame can be taken from the video.
5. Imagery or content for **Infrastructure** and **Network** (pages are “Coming Soon”).
6. Confirmation of the older client logos (§E) and of the vacuum-kettle images (§B).
7. Licence status of the spice photographs, if they should be kept.
