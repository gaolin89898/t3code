import { ManagedRelay } from "@t3tools/client-runtime/relay";
import * as Effect from "effect/Effect";
import { Platform } from "react-native";

import * as MobileStorage from "../../persistence/mobile-storage";
import { publishAgentActivityWidget } from "../../widgets/publishAgentActivityWidget";
import { resolveCloudPublicConfig } from "../cloud/publicConfig";
import { clearAndroidAgentNotifications } from "./androidNotifications";
import { dismissEndedAgentLiveActivities, getAgentLiveActivities } from "./agentLiveActivity";

export function clearLocalAgentActivity(): void {
  clearAndroidAgentNotifications();
  if (Platform.OS !== "ios") return;
  void publishAgentActivityWidget({ kind: "signed-out" }).catch(() => {});
  try {
    dismissEndedAgentLiveActivities();
    for (const activity of getAgentLiveActivities()) {
      void activity.end("immediate").catch(() => {});
    }
  } catch {
    // Older native builds may not support enumerating or dismissing activities.
  }
}

// Allow sign-out to revoke a registration made by an older client.
export const unregisterAgentAwarenessDeviceForCurrentUser = Effect.fn(
  "remoteRegistration.unregisterAgentAwarenessDeviceForCurrentUser",
)(
  function* (tokenProvider: () => Promise<string | null>) {
    if (!resolveCloudPublicConfig().relay.url) return;
    const storage = yield* MobileStorage.MobileStorage;
    const id = yield* storage.loadAgentAwarenessDeviceId;
    if (!id || !(yield* storage.loadAgentAwarenessRegistrationRecord)) return;
    const token = yield* Effect.promise(() => tokenProvider().catch(() => null));
    if (!token) return;
    const client = yield* ManagedRelay.ManagedRelayClient;
    yield* client.unregisterDevice({ clerkToken: token, deviceId: id });
    yield* storage.clearAgentAwarenessRegistrationRecord;
  },
  (effect) => Effect.ignore(effect),
);
