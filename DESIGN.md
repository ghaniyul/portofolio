# DESIGN.md · Ghaniyul Amri Caulava portfolio

Direction source: the owner's reference screenshots (dark "Richard" portfolio, light "Rin Layheang"
portfolio, brutalist "Built Projects" grid) plus his own CV and PDF portfolio. The owner asked for a
white background, so every dark reference is translated to ink on paper.

## Design Read

Reading this as: a personal portfolio for recruiters, competition juries and collaborators, in an
editorial ink-on-paper language with one red accent taken from his snake portrait,
dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

## Identity

- **Who:** Informatics Engineering student at ITB. Builds full-stack web apps, PWAs and a hobby x86 OS.
  Competes in hackathons and business plan competitions. Tutors olympiad students.
- **Personality:** disciplined, curious, a bit bold (the snake portrait is his own choice).
- **Identity motif:** the giant outlined name that moves with the scroll, plus thin square corner
  brackets that frame media and cards. Both are repeated from hero to contact.

## Palette (2 core + 1 state colour, neutrals excluded)

| Token | Value | Reason |
|---|---|---|
| `--paper` | `#ffffff` | The owner asked for a white site. |
| `--paper-2` | `#f3f2ee` | Warm off-white for panels so white cards still read as cards. |
| `--ink` | `#0e0e0e` | Text and outlines. Contrast 19.6:1 on white. |
| `--ink-2` | `#45443f` | Body copy. Contrast 9.8:1. |
| `--ink-3` | `#66655f` | Meta text. Contrast 5.8:1. |
| `--red` | `#d4121e` | The accent. Same red as the snake in his portrait and the red rules in his PDF portfolio. 5.4:1 on white. |
| `--blue` | `#1846c8` | Only on the UI/UX tag, so it stays distinct from the red Web tag on Rentani. The owner asked for the "Projects" heading word, the Web tag and the active filter to be red. 7.6:1. |
| `--yellow` | `#ffd426` | Not used anymore: the owner asked for the active project filter and the achievement scope badge to be red (white text, 5.38:1). |

The red is the one deliberate accent: links, active marks, filters and tags. The only glow on the site is the ember rim of the portrait swap, and it is clipped to the figure: an earlier red rim on the hover reveal was removed at the owner's request because it tinted the white page.

## Typography

- **Archivo Variable** (width axis 62 to 125). One family covers all three voices the references use:
  condensed heavy for "ACHIEVEMENTS" and "SKILLS" (reference 6/8), expanded heavy for the name and the
  big contact headline (matches the expanded grotesk of his PDF portfolio), normal width for reading.
- **IBM Plex Mono**, small uppercase labels only ("ABOUT ME", "CURRENTLY", tags). The references use
  spaced mono labels; a mono voice also fits an informatics student. Never used for headings.

## Shape, depth, texture

- Radius varies on purpose: navbar 18px (floating object), pill CTA buttons (the contact reference),
  0px project cards (brutalist reference), 6px skill cards.
- Shadow: hard 6px offset shadow only on project cards and filters (brutalist reference), one soft
  shadow on the floating navbar because it sits above content. Nothing else casts a shadow.
- Dot texture appears only behind the Projects section, carried over from that reference.

## Motion (each has a job)

| Motion | Job |
|---|---|
| Intro curtain | Hides the first paint until fonts and the portrait are ready, then hands focus to the name. Runs once. |
| Outlined name marquee (react-bits ScrollVelocity) | Identity motif. Speed and direction follow the visitor's scroll. Pausable. |
| Portrait reveal under the cursor | The signature moment. A small brush (about 55px from the cursor) heats a mask along an eased pointer path; the mask burns through a fine noise field, so the peek is a ragged hole with an ember rim, the same language as the swap, and it smoulders shut over two and a half seconds, timed in milliseconds so it feels the same at 30, 60 or 120 Hz (canvas, `heroReveal.js`). Both portraits are drawn on the canvas, so inside the hole the photo underneath is replaced, never layered. Before the swap it shows the snake; after the swap it shows the real photo through the snake. Press or drag on touch. The canvas hands back to the <img> pair only after `decode()`, so the photo never flashes blank. |
| Portrait swap (burn) | The owner asked for the swap to burn away rather than grow from one point. A noise field, flattened so the burnt area grows evenly, opens holes all over the figure at once; the new portrait shows through them and each hole has a red ember rim with a pale hot core, clipped to the figure. New seed every swap. On first load the snake shows and burns into the photo about a second after the intro. Reduced motion: the swap is instant and the page opens on the photo. |
| Hero scroll-out (GSAP scrub) | Hands the hero over to About instead of cutting. |
| Navbar hide/show + sliding active marker | Keeps position visible without blocking content. |
| Heading reveals (react-bits SplitText) | Marks the start of each chapter. Headings only, body text stays still. |
| Typing headline (react-bits TextType) | Shows several honest one-line descriptions in the space of one. |
| Trait cards (react-bits Stack) | Lets visitors flip through traits by dragging, keyboard works too. |
| Background lines (react-bits Waves) | Quiet texture behind About that reacts to the pointer. Pausable. |
| Pinned achievements (GSAP ScrollTrigger) | One award per screen on desktop, scrolling moves to the next. Plain list on phones. |
| Project filter (GSAP Flip) | Cards travel to their new places so the visitor sees what changed. |
| Case study dialog | Opens from the card, closes with Esc, smooth scroll paused while open. |
| Button label roll + Magnet | Hover feedback on primary actions only. |
| Lenis smooth scroll | One scroll feel for the whole page, synced to ScrollTrigger. |

`prefers-reduced-motion: reduce` turns off Lenis, the marquee, pinning and reveals. The navbar has a
pause button for all ambient motion (marquee and background lines).

## Layout rhythm

Hero (full bleed, centred portrait) → About (asymmetric 7/5 split with Education) → Achievements
(pinned split) → Skills (four uneven cards) → What I can do (numbered rows, no cards) → Projects
(filtered grid) → Contact (headline left, link cards right). No two adjacent sections share a composition.
