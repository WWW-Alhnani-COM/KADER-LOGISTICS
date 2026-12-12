# Service cards: scroll and color behavior

## Home page gallery

The compact `home` variant in `components/services-bento-gallery.tsx` keeps each service card at full opacity (`opacity: 1`) for the complete scroll lifecycle.

- Scroll progress may continue to drive the existing vertical offset and scale effects.
- Scroll progress must not reduce the opacity of home-page cards.
- The image, navy overlay, white text, and corporate-yellow accents therefore retain their authored contrast when the visitor reaches or passes the end of the section.
- The `prefers-reduced-motion` path continues to disable movement and scaling.

## All-services page

The `all` variant retains its existing scroll-linked opacity interpolation. This change is intentionally scoped to the home-page gallery.

## Regression check

When changing the gallery motion, verify the home variant at the beginning, middle, and end of the section on desktop and mobile. At every position, confirm that card opacity remains 1 and that the card colors do not fade. Also verify that the all-services layout and reduced-motion behavior remain intact.
