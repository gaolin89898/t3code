import { it } from "@effect/vitest";
import { ThreadId } from "@t3tools/contracts";
import * as Effect from "effect/Effect";
import * as Relay from "./AgentAwarenessRelay.ts";

it.effect("handles stale activity subscriptions without a relay, credentials or HTTP client", () =>
  Effect.gen(function* () {
    const relay = yield* Relay.AgentAwarenessRelay;
    yield* relay.start();
    yield* relay.requestCatchUp();
    yield* relay.publishThread(ThreadId.make("private-thread"));
    yield* relay.drain;
  }).pipe(Effect.provide(Relay.layer)),
);
