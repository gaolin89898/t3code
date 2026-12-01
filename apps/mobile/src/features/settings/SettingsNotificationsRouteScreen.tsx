import { useGT } from "gt-react-native";
import { AppText } from "../../components/ui/AppText";
import { ScreenScrollView } from "../../components/ui/ScreenScrollView";
import { SettingsScreen } from "./components/SettingsScreen";

export function SettingsNotificationsRouteScreen() {
  const gt = useGT();
  return (
    <SettingsScreen title={gt("Notifications")}>
      <ScreenScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="px-5 pt-4"
      >
        <AppText className="text-base text-foreground-muted">
          {gt("Notifications disabled")}
        </AppText>
      </ScreenScrollView>
    </SettingsScreen>
  );
}
