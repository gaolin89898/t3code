# Product analytics

This build excludes the product analytics transport and install identity. Existing callers can
check the return from `AnalyticsService.record`, which declines every event, including feedback.
The shared relay tracing layer does not install an external exporter. The environment advertises
agent activity publishing and feedback as unavailable regardless of stored preferences.
