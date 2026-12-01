import { assert, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as Analytics from "./AnalyticsService.ts";

it.effect("accepts no outbound usage events or feedback", () =>
  Effect.gen(function* () {
    const analytics = yield* Analytics.AnalyticsService;
    assert.isFalse(yield* analytics.record("client.turn.requested"));
    assert.isFalse(
      yield* analytics.record("agent.feedback", { text: "private" }, { anonymous: true }),
    );
    yield* analytics.flush;
  }).pipe(Effect.provide(Analytics.layer)),
);
