# Links social previews

The Instagram disclosure uses six local cover images, each linking to its original post. This is a fixed set, not a live Instagram feed. Instagram's native embeds were not reliably available during testing. To refresh the set, replace the images under `public/images/social/` and update the corresponding post URLs and alt text together.

The Pinterest disclosure requests the official board widget on first open, for [The Best Me](https://www.pinterest.com/bysierralee/the-best-me/). The direct board link is always available, including when the widget or its assets cannot load. No social credentials are needed. Before deploying, verify the widget renders from the hosted origin, and verify the six Instagram destinations against the current account.

The collage has no heading. The Pinterest add-on controls its own design. The background belongs to the entire Links page, not to a card.
