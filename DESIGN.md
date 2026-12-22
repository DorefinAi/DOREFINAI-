# Dorefin AI design guide

Written down from the live site on 22 Dec 2026. It records decisions already made; change it here first, then in the code. Tokens live in `public/site/operator.css` (`:root`).

## Character
An engineering studio in Jaipur. Direct, precise, a little playful. Show how the thing works; never decorate.

## Colour
- Black `#000`, white `#fff`, greys between them. One accent: orange `#fc5102` (`--accent`).
- Small orange text on white uses `--accent-deep` `#c23d00` so it stays readable (4.5:1).
- Orange marks one thing per view: the active tab, the key word, the approved step. No other hues, no gradients as decoration, no glow.
- Pages open black and turn white for reading. Diagrams may use black, light grey or solid orange.

## Type
- Geist for everything. Page titles 600 weight, tight tracking. The site's section headlines are uppercase; blog post titles are sentence case because they are long.
- Geist Mono only where the content is code, a system message or a window title. Not for ordinary labels.
- Labels are sentence case. No label above a headline that repeats it.

## Shape
- Pill: buttons, search and the filter. 18px: cards and diagrams. 12-16px: images. 8-10px: small boxes inside diagrams.
- Shadows only when something lifts: a hovered card, an open menu.

## Blog
- The newest post leads at full width; the rest sit in a three-column grid.
- Cover: one real 3D object that stands for the idea, one short line, site colours (`tools/make-blog-covers.py`).
- Diagrams (`components/blog/Visual.tsx`): only facts that are in the post. Pick the style that fits the content: nodes for connections, windows for system checks, chat for questions, glossary for one term, layers for a stack.
- Every guide has its own section headings. No shared template headings.
- Descriptions are full sentences, 110-158 characters.

## Motion
Moderate. Things move once, to show how something works, then rest. No endless loops. Everything must be complete with motion turned off.

## Words
Plain and specific. Buttons say what happens next. No client names, people or cities. No numbers without a source. No em dashes.
