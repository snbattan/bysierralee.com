# Instagram on Links

The Links page embeds public `@bysierralee` posts using Instagram post URLs.
The committed fallback contains eight public permalinks verified through Metricool
on 2026-12-14. It is a snapshot, not a live feed.

To fetch the latest posts at build time, configure these **private build-time**
variables in the deployment environment (never use `PUBLIC_` or commit tokens):

- `INSTAGRAM_ACCESS_TOKEN`: an Instagram API with Instagram Login user token for
  Sierra’s professional account with `instagram_business_basic` permission.
- `INSTAGRAM_GRAPH_VERSION`: the supported Graph API version configured for
  that app, e.g. `v27.0` when available to the app.

The build requests only permalink and publication time, sorts newest first, and
embeds up to 12 distinct items. If configuration is missing or retrieval fails,
the page uses the verified snapshot. Instagram decides which public posts are
embeddable; each slot also links to the original post. Native Instagram frames
can contact Instagram when they load.

The current site is statically built. New posts appear after a successful
rebuild using a valid token. To refresh automatically after launch, configure a
recurring rebuild in the hosting workflow and maintain the Meta token. This PR
does not add or enable a deployment or a recurring job.
