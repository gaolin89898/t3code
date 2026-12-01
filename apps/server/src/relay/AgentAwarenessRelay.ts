import type { ThreadId } from "@t3tools/contracts";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import { constant } from "effect/Function";
import * as Layer from "effect/Layer";
import type * as Scope from "effect/Scope";

export class AgentAwarenessRelay extends Context.Service<
  AgentAwarenessRelay,
  {
    readonly publishThread: (threadId: ThreadId) => Effect.Effect<void>;
    readonly drain: Effect.Effect<void>;
    readonly requestCatchUp: () => Effect.Effect<void>;
    readonly start: () => Effect.Effect<void, never, Scope.Scope>;
  }
>()("t3/relay/AgentAwarenessRelay") {}

const ignoreActivity = constant(Effect.void);

export const layer = Layer.succeed(AgentAwarenessRelay, {
  publishThread: ignoreActivity,
  drain: Effect.void,
  requestCatchUp: ignoreActivity,
  start: ignoreActivity,
});
