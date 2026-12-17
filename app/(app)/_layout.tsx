import { colors, fonts, fontSize } from "@/design/theme";
import { useLocalDay, LocalDayContext } from "@/features/streaks/lib/useLocalDay";
import { Stack } from "expo-router";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function AppLayout() {
  const localDay = useLocalDay();

  return (
    <LocalDayContext.Provider value={localDay}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />

        <Stack.Screen
          name="(streaks)/streaks"
          options={{
            presentation: "modal",
            headerShown: true,
            headerTitleAlign: "center",
            headerTitle: "Streaks",
            headerStyle: {
              backgroundColor: colors.surfaceElevated,
            },
            headerShadowVisible: false,
            headerTintColor: colors.text,
            headerTitleStyle: {
              fontFamily: fonts.regular,
              fontSize: fontSize.xxl,
            },
          }}
        />
      </Stack>
    </LocalDayContext.Provider>
  );
}
