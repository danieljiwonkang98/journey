# Deco My Heart portfolio artwork

Same portfolio structure as Sodam: a landscape hero, eight gallery canvases in rows of 2 / 1 / 2 / 1 / 2, a portrait card, and a wide card. Paired canvases are 1360 × 1560, wide canvases are 2752 × 1560, and the hero is 2752 × 1080.

## Regenerate

Run `node scripts/generate-deco-my-heart-portfolio.mjs` from the repository root. The script renders SVG compositions with Sharp to WebP files in `public/images/works/deco-my-heart/`.

## Source artwork

Screens were exported at 3× from [Deco My Heart](https://www.figma.com/design/VaentABqV5LPV454PR1qHX/DecoMyHeart_0115?node-id=1-2).

| File | Figma node |
| --- | --- |
| welcome.png | `172:30` Welcome |
| welcome-bg.png | Plush heart illustration used on the welcome screen |
| welcome.png | `172:30` Welcome, with the plush heart |
| splash.png | `145:18` Welcome without the heart; kept as source, not used in the gallery |
| amy.png | `145:569` Amy's decorated heart |
| daniel.png | `145:328` Daniel's heart |
| share.png | `145:362` Share link |
| decors.png | `145:604` Ornament picker |
| decors-selected.png | `145:666` Ornament picker, cherry selected |
| letter.png | `145:498` Valentine's letter |
