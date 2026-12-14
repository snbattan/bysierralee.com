# Links social previews

Instagram opens six fixed post covers, each linking to its original post. Pinterest opens six fixed, staggered Pin cards from [The Best Me](https://www.pinterest.com/bysierralee/the-best-me/), using thumbnails hosted by Pinterest and linking to the original Pins. The direct board link remains available if a thumbnail cannot load. Neither set auto-updates.

Pinterest's native widget did not render reliably in preview, so these cards do not load the optional Pinterest widget script. The source for the selected public Pins was Pinterest’s public board widget data. To refresh the sets, update the post and Pin arrays in `src/pages/links.astro`, keeping URLs and alt text paired.

Keep the cobalt background full bleed and both previews inside their collapsible link rows.
