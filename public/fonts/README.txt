FONTS — placeholders

Drop the licensed webfont files here when they are in hand:
  - TAN-Nimbus.woff2   (display font, design.md §2)
  - Permanent Marker loads via the @fontsource/permanent-marker package (no file needed)

The @font-face declarations in src/styles/global.css already point at
these paths. League Spartan is NOT stored here — it loads from the
@fontsource/league-spartan npm package (self-hosted at build time).

Do not commit font files without a web license covering this site.
