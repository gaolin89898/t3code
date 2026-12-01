# Usage data and diagnostics

This build has no product analytics sender, T3 Connect diagnostic exporter, mobile crash reporter,
or feedback uploads to T3 or model providers. The web and desktop clients do not automatically send browser diagnostic traces to the connected environment. Existing preferences and telemetry environment variables cannot enable
these services. Connected clients omit analytics identifiers and device dimensions from their
WebSocket URLs. Agent activity, including project and thread titles, stays off the notification relay. The mobile app no longer registers device names or push tokens for agent notifications.

Connecting a provider or enabling remote access still communicates with the service you choose.

## Export diagnostics to your own OpenTelemetry receiver

Open **Settings → Maintenance → Diagnostics** (per environment) and enter OTLP HTTP endpoints (e.g. `http://localhost:4318/v1/traces`), save, and restart the server. Use **Test** to verify connectivity.

`T3CODE_OTLP_*_URL` and standard `OTEL_EXPORTER_OTLP_*` env vars override saved settings (use `T3CODE_OTLP_HEADERS` / `T3CODE_OTLP_PROTOCOL=http/protobuf` or the standard `OTEL_EXPORTER_OTLP_*` equivalents for auth and protobuf).
