# Photos to supply

Every image below is currently a labeled placeholder in `site/assets/img/placeholders/`.

**To replace one:** save the photo as `site/assets/img/photos/<id>.jpg`, then in the page's HTML find
`assets/img/placeholders/<id>.svg` and change it to `assets/img/photos/<id>.jpg`.
(Or search the whole `site` folder for `data-placeholder="<id>"`.) Photos marked B&W are converted
to black-and-white automatically by the stylesheet, so colour originals are fine.

| # | id (file name) | Page | What it should show | Minimum size |
|---|---|---|---|---|
| 1 | `about-kitchen` | About | Chef Moore at work in the kitchen (B&W) | 1800×900 |
| 2 | `career-early-years` | Career | Early career, New Jersey (B&W) | 1200×800 |
| 3 | `career-lespinasse` | Career | Lespinasse / St. Regis New York | 1200×800 |
| 4 | `career-jean-georges` | Career | The Jean-Georges years | 1200×800 |
| 5 | `career-prime-bellagio` | Career | Prime Steakhouse at Bellagio | 1200×800 |
| 6 | `career-jg-steakhouse-aria` | Career | Jean Georges Steakhouse at ARIA | 1200×800 |
| 7 | `career-rosa-ristorante` | Career | Rosa Ristorante dining room or dish | 1200×800 |
| 8 | `career-red-rock` | Career | Red Rock Casino Resort & Spa | 1200×800 |
| 9 | `portfolio-classical-1` | Portfolio | Classical & Contemporary Cuisine — dish 1 | 1200×1200 |
| 10 | `portfolio-classical-2` | Portfolio | Classical & Contemporary Cuisine — dish 2 | 1200×1200 |
| 11 | `portfolio-steakhouse-1` | Portfolio | The American Steakhouse — dish 1 | 1200×1200 |
| 12 | `portfolio-steakhouse-2` | Portfolio | The American Steakhouse — dish 2 | 1200×1200 |
| 13 | `portfolio-italian-1` | Portfolio | Italian Cuisine — dish 1 | 1200×1200 |
| 14 | `portfolio-italian-2` | Portfolio | Italian Cuisine — dish 2 | 1200×1200 |
| 15 | `portfolio-seasonal-1` | Portfolio | Seasonal Ingredients — dish 1 | 1200×1200 |
| 16 | `portfolio-seasonal-2` | Portfolio | Seasonal Ingredients — dish 2 | 1200×1200 |
| 17 | `portfolio-pastry-1` | Portfolio | Pastry & Desserts — dish 1 | 1200×1200 |
| 18 | `portfolio-pastry-2` | Portfolio | Pastry & Desserts — dish 2 | 1200×1200 |
| 19 | `portfolio-plating-1` | Portfolio | The Art of Plating — dish 1 | 1600×800 |
| 20 | `portfolio-plating-2` | Portfolio | The Art of Plating — dish 2 | 1200×1200 |
| 21 | `portfolio-behind-1` | Portfolio | Behind the Scenes — dish 1 | 1200×1200 |
| 22 | `portfolio-behind-2` | Portfolio | Behind the Scenes — dish 2 | 1200×1200 |
| 23 | `consulting-feature` | Consulting | Kitchen team / consulting in progress | 1200×1500 |

The Home page "From the Portfolio" strip reuses `portfolio-classical-1`, `portfolio-steakhouse-1` and `portfolio-italian-1`, so replacing those updates both pages.

Optional: the Home hero currently uses the existing studio portrait. The plan prefers a large photo of Chef Moore in a kitchen; if one exists, replace `assets/img/photos/chef-robert-moore-portrait-crop.jpg` in `site/index.html`.
