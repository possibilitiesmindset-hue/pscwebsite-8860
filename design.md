# Precious School Complex — Design System

Inspiration: editorial luxury layout (condensed uppercase display headings, italic serif gold sub-heads, dark overlay text panels on full-bleed photography, numbered list rows with hairline dividers, centered parallax banners with a thin rule + small serif eyebrow). Softened for a child-centered school: rounded image corners, soft shadows, warmer whites.

## Colors (logo)
- `--blue` #2E9AD0 — primary, links, highlights
- `--navy` #25256D — headings, dark panels, footer
- `--navy-deep` #17174A — overlay panels
- `--gold` #E0B12C — accents, buttons, rules, italic sub-heads (use `--gold-ink` #A9811A for text on white for contrast)
- `--green` #0E7D3A — success, laurel motif, small badges
- `--cream` #FBF8F1 — alternate section background
- white #FFFFFF

## Typography
- Display: **Oswald** 500–600, uppercase, tight tracking (-0.01em), line-height 1.0–1.05. Sizes: hero 64–112px, section 44–72px, row titles 20–24px.
- Serif: **Crimson Pro** — body 18–19px / 1.7; italic 400 for sub-heads (gold-ink, 24–30px) and pull quotes.
- Eyebrow: Crimson Pro italic 18px above a 56px gold hairline (centered banners) or Oswald 12px tracking 0.25em uppercase.

## Spacing & shape
- Container max 1240px, 20px gutters mobile / 32px desktop. Section padding 96–144px desktop, 64–80px mobile.
- Radius: images & cards 20px; buttons 6px; small chips full.
- Shadow: `0 20px 50px -20px rgba(37,37,109,.25)`.

## Components
- Gold button: gold background, navy text, Oswald uppercase 13px tracking .2em; hover darkens + lifts.
- Outline button: 1px gold border, white or navy text.
- Stat row: 48px gold hairline + Oswald number/title + small uppercase grey caption.
- Numbered row: italic serif gold numeral (01…) + Oswald title + serif description, hairline bottom border.
- Parallax banner: full-bleed photo, navy gradient overlay, centered rule + italic eyebrow + giant Oswald title.

## Motion
- Motion library: fade-up reveals (24px, 0.7s, easeOut, stagger 0.08). Hero image slow zoom-in. Banner backgrounds translate on scroll (parallax). Respect prefers-reduced-motion.

## Homepage photo update
- Use latest user-supplied courtyard photo `/images/homepage-courtyard.png` for the homepage hero. Keep headline and motto as accessible live text, not the attached text screenshot. Preserve the existing navy overlay, typography and motion.
- Welcome section: use supplied classroom photo `/images/welcome-classroom.png` in place of the teacher-reading illustration; preserve the existing portrait frame and parallax.

## News & Events calendar
- Use a navy month header, gold event markers and a cream agenda panel. On small screens, show date numbers in the grid and keep full event titles in the agenda below it.
