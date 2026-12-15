# Twin Lakes Barber Shop

Daron Fentress’s walk-in barber shop on the courthouse square in Leitchfield, Kentucky. The site runs directly from plain HTML, CSS and JavaScript. No dependencies or build step. Open `index.html` to preview it, with internet access for Google Fonts and Maps.

## GitHub Pages

1. Keep `index.html`, `404.html`, `.nojekyll`, `css/`, `js/` and `images/` at the root of `main`.
2. In [Settings → Pages](https://github.com/twinlakeswebco/twin-lakes-barbershop/settings/pages), choose **Deploy from a branch**. Select **main** and **/ (root)**, then **Save**.
3. Check [the published site](https://twinlakeswebco.github.io/twin-lakes-barbershop/) after the Pages build finishes. If you move it, update the canonical, social and structured-data URLs and the repository name in the 404 page. Local assets use relative paths.

## What to replace

- **Address and map** are complete. The embed, directions and structured data use 24 Public Square, Leitchfield, KY. Check the pin if the address changes.
- **Phone** is intentionally omitted. The second hero link shows hours. Add a `tel:` link only if Daron supplies a public number.
- **Photos** include the actual storefront, window and a crop of the shop chair. The two hero files are generated artwork based on the shop interior. For a real replacement, export a 2:1 WebP at 1774 and 960 pixels wide as `images/chair.webp` and `images/chair-small.webp`. Keep the chair on the right. For more pinned photos, copy the anchor inside `#photo-slot` into the gallery outside the template. Set both paths, dimensions, alt text and caption before publishing.
- **Reviews** show the supplied 4.8 rating and Google link. Search for `REAL REVIEWS` in the HTML to insert verified quotes with attribution. No sample reviews are displayed. Update the rating in both sections if it changes.

The status and day highlight use the visitor’s device clock. If hours change, update the table, JSON-LD and footer together. Keep the **Built by Twin Lakes Web Co** credit.

## Photo list

1. Take a wide shot of the green storefront from across the square and a straight-on shot of the painted window and pole.
2. Photograph the warning sign straight on, with all four corners in frame.
3. Get the memorabilia wall in one wide shot, then a close-up of a favorite collectible. Keep team and league marks out of the frame.
4. Shoot the empty chair at an angle with the striped cape on one arm. Leave the left half dark and clear for the lettering.
5. Take a close-up of the scissors, comb and clippers on the counter.
6. Photograph Daron at work and a finished cut with permission from everyone pictured. Check the mirrors, too.
