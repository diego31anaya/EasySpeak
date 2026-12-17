import { router, Tabs } from "expo-router";
import { ActivityIndicator, Pressable, StyleSheet } from "react-native";
import { Screen } from "@/components/Screen";
import { colors, fonts, fontSize, spacing } from "@/design/theme";
import {
  BookOpenIcon,
  BookOpenIconFill,
  HouseIcon,
  HouseIconFill,
  MicrophoneIcon,
  MicrophoneIconFill,
  SettingsIcon,
  UserCircleIcon,
  UserCircleIconFill,
} from "@/components/Icons";
import { StreakBadge } from "@/features/streaks/components/StreakBadge";
import { useStreak } from "@/features/streaks/hooks/useStreaks";
import { useSharedLocalDay } from "@/features/streaks/lib/useLocalDay";
import { streakState } from "@/features/streaks/lib/streak";

export default function TabsLayout() {
  return <TabsNavigator />;
}

function TabsNavigator() {
  const { data: streak, isPending } = useStreak();
  const localDay = useSharedLocalDay();
  const state = streak && streakState(streak, localDay);
  const count = state?.kind === "atRisk" || state?.kind === "doneToday" ? state.current : 0;

  const openStreaks = () => {
    router.push({
      pathname: "/(app)/(streaks)/streaks",
      params: streak && {
        current: String(streak.current),
        longest: String(streak.longest),
        lastActiveDate: streak.lastActiveDate ?? undefined,
      },
    });
  };

  const openSettings = () => {};

  return (
    <Screen>
      <Tabs
        screenOptions={{
          headerShown: true,
          headerTitleAlign: "center",
          headerStyle: {
            backgroundColor: colors.surfaceElevated,
          },
          headerShadowVisible: false,
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontFamily: fonts.regular,
            fontSize: fontSize.xxl,
          },
          sceneStyle: {
            backgroundColor: "transparent",
          },
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            backgroundColor: colors.surfaceElevated,
            borderTopColor: colors.border,
          },
          headerLeft: () => isPending ? (
            <ActivityIndicator />
          ) : (
            <StreakBadge count={count} onPress={openStreaks} />
          ),
          headerRight: () => <SettingsButton onPress={openSettings} />,
          headerLeftContainerStyle: {
            paddingLeft: spacing.xl,
          },
          headerRightContainerStyle: {
            paddingRight: spacing.xl,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, focused }) =>
              focused ? (
                <HouseIconFill color={color} />
              ) : (
                <HouseIcon color={color} />
              ),
          }}
        />
        <Tabs.Screen
          name="practice"
          options={{
            title: "Practice",
            tabBarIcon: ({ color, focused }) =>
              focused ? (
                <MicrophoneIconFill color={color} />
              ) : (
                <MicrophoneIcon color={color} />
              ),
          }}
        />
        <Tabs.Screen
          name="vocab"
          options={{
            title: "Vocabulary",
            tabBarIcon: ({ color, focused }) =>
              focused ? (
                <BookOpenIconFill color={color} />
              ) : (
                <BookOpenIcon color={color} />
              ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color, focused }) =>
              focused ? (
                <UserCircleIconFill color={color} />
              ) : (
                <UserCircleIcon color={color} />
              ),
          }}
        />
      </Tabs>
    </Screen>
  );
}

function SettingsButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        styles.settingsContainer,
        pressed && styles.pressed,
      ]}
    >
      <SettingsIcon color={colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scene: { backgroundColor: "transparent" },
  settingsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  pressed: { opacity: 0.6 },
});
