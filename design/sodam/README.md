# Sodam portfolio artwork

The portfolio follows the existing Hype, Kindletters, RazorCode and InterviewShield structure: one landscape hero and eight gallery canvases, arranged in rows of 2 / 1 / 2 / 1 / 2. Paired canvases are 1360 × 1560; wide canvases are 2752 × 1560; the hero is 2752 × 1080. A separate portrait cover is used on project cards. Layout, typography, navigation and entrance motion come from the site's shared portfolio components.

## Current visual direction

The third revision removes the Arial marketing headlines, numbered labels, generated sculpture, and metallic device borders from the displayed gallery. The page title is SODAM in the shared Urbanist typeface; Korean lettering remains in the original brand logo and app UI. Gallery compositions follow Kindletters: a brand-led hero, photography and original illustration, equally sized flat app screens, and large component details. The new assets use `v3` filenames to avoid stale browser images. The generated sculpture below is retained as source history but is not displayed.

## Regenerate

Run `node scripts/generate-sodam-portfolio.mjs` from the repository root after installing dependencies. The script uses Sharp (provided by Next.js) to render editable SVG compositions directly to optimized WebP files in `public/images/works/sodam/`. Source PNGs are retained here for reproducibility; SVG intermediates are not saved.

## Source artwork

Sources were copied from the local Sodam repository or exported from the user's Figma file. App screenshots use demonstration/test content.

| File | Source |
| --- | --- |
| home-current.png | Sodam `.maestro/out/sodam/03-01-home-multi-profile.png`, demonstration account |
| home.png | Sodam `mobile/assets/icon/홈 · 다음 단계.png`, original design export |
| record.png | Sodam `.maestro/out/sodam/07-07-visit-recorder.png` |
| summary.png | Sodam `.maestro/out/sodam/09-13-summary-no-family.png` |
| next-steps.png | Sodam `.tmp/next-step-captures/02_summary_all_five.png` |
| chat.png | Sodam `.maestro/out/sodam/11-01-chat-empty.png` |
| share.png | Sodam `.maestro/out/sodam/09-12-first-summary-sharing-sheet.png` |
| family.png | Sodam `mobile/assets/img/family_sharing/empty_hero.png` |
| logo.png | Sodam `mobile/assets/icon/sodam_orange.png` |
| lifestyle.png | User's Figma file `06Tbyq8mLv22xTbDRLYKb9`, Screenshot & Poster page, Group 838, node `12359-4322`, exported as 1× PNG through Figma Desktop |
| brand-sculpture.png | New abstract brand illustration generated with the built-in image generation tool; no generated app UI |

[Figma source](https://www.figma.com/design/06Tbyq8mLv22xTbDRLYKb9/?node-id=12359-4322)

## Brand illustration prompt

Create one premium abstract 3D brand illustration for Sodam, a warm Korean healthcare conversation and family-sharing app. Wide landscape 3:2 composition. On a completely seamless warm ivory background (#F8F4ED), create an elegant sculptural arrangement: a large soft rounded orange speech bubble shape, a smaller warm cream speech bubble nestled beside it, and a short sequence of 7 rounded vertical waveform rods curving gently into the arrangement. Rounded, matte ceramic / soft-touch clay materials. Primary bright tangerine #FC6418, pale peach #F5C5A8 and warm white. Beautiful directional studio light from upper left, delicate contact shadows, tactile subtle grain. Art-directed contemporary digital product branding, refined and minimal, not children's toys. The objects occupy the central 65% with balanced generous negative space. No lettering, no numbers, no typography, no device screens, no medical crosses, no logos, no gradients in background, no watermark. This is a standalone gallery brand image, not an app UI mockup.
