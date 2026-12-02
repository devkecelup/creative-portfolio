# Design Direction — Creative Portfolio Muhammad Arif Murdiansyah

## Design Read & Dials
Reading this as: personal creative & software engineering portfolio for recruiters, collaborators, and developer communities, in a tactile school-locker & Polaroid scrapbook zine visual language, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## R-37 Owner Overrides
- **R-02 Title Em Dash Override**: `<title>Creative Portfolio — Muhammad Arif Murdiansyah</title>` retains the `—` separator per explicit owner decision. No other text in the UI uses an em dash.
- **Mobile Scroll Mode**: Smooth free scroll (without `snap-mandatory`) across mobile and desktop so scroll-in and scroll-out choreography flows cleanly without abrupt snapping.

## Purpose-Gate Reasons (R-31 & Group 2)
- **Color Palette (R-01, R-29)**: 3 core colors — Cobalt `#004AAD` (primary), Crimson `#B82124` (secondary), and Locker Slate `#5B7AA3` (locker surface) — grounded on crisp white `#FFFFFF` paper and deep navy `#191B22` ink, with 1 deliberate accent `#F5C518` (Yellow) used sparingly on hand-drawn loopy arrows, cursor click glint, paperclip, and keyboard focus rings.
- **Theme (R-21)**: Fixed light scrapbook-paper and painted school-locker theme because the identity relies on physical white die-cut sticker outlines, torn grid notebook paper, and metal locker doors rather than a generic dark-tech toggle.
- **Typography (R-06)**: `Poppins` (weights 400–900) chosen for its sturdy geometric letterforms that hold thick `-webkit-text-stroke` vinyl sticker outlines without collapsing; `Source Code Pro` is kept in the design token system for monospace completeness.
- **Torn Grid Paper & White-Section Scrapbook Accents (R-07, R-22)**: `.grid-paper-pattern` (`16px`/`14px` `#E8ECF2` lines on `#F8F9FC`) is confined to small torn backing sheets behind cards and corners on desktop; each white section carries one or two restrained physical zine accents (paperclip, masking tape strip, video timeline ticks in `#projects`, binder margin holes in `#growth`, stamped ribbon mark in `#certifications`, hand-drawn yellow arrow in `#future`) using strictly the existing 3+1 palette so full-viewport white stages feel tactile without becoming cluttered.
- **Die-Cut Stars & Placeholder Media Glyphs (R-04, R-22, R-23)**: 4-point cutout stars (`#star-4-red`, `#star-4-blue`, `#star-4-yellow`) and `#metal-clip` SVGs function as physical sticker ornaments pinned to Polaroids; dashed frames with media glyphs (`image`, `person`, `code`, `movie`, `palette`, `photo_camera`, `bug_report`, `workspace_premium`) are explicit honest placeholders from the owner's reference HTML (`R-23`, `R-38`).
- **Masking Tape Labels (R-09)**: Tilted rectangular `Fragile` (`bg-tape-blue`) and `PERSONAL` (`bg-tape-grey`) strips represent physical masking tape holding cards to the locker and page, with no glowing AI capsule pills.
- **Radii & Elevation Shadows (R-11, R-12)**: Sharp `0px` corners on physical Polaroid prints and notebook cards contrast intentionally with `rounded-md` brand/numeric badges and `rounded-full` contact pills; `shadow-xl` and `shadow-2xl` elevate physical paper frames off the locker door and background sheet.
- **Card Hierarchy (R-14)**: Cards vary purposefully by section — tilted clipped Polaroids in Hero/Skills, a featured Cobalt card in Skill Highlights, interactive clickable previews in Projects, framed certificates in Certifications, and numbered goal blocks in Future Projects.
- **Motion Choreography (R-19)**: Scroll-linked entrance and exit animations (`useScroll` + spring-damped `useTransform`) simulate stickers pressing onto paper, layered grid-paper depth parallax, Polaroid tilt settle/peel-off, and masking-tape slap-down, with zero infinite loops and full `prefers-reduced-motion` support.
