import type { PropsWithChildren } from "react";
import {
  Image,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "@/design/theme";

type ScreenProps = PropsWithChildren<{
  padding?: boolean;
  centered?: boolean;
}>;
export function Screen({
  padding = false,
  centered = false,
  children,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={[colors.surfaceElevated, colors.background]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={[
        styles.flex,
        centered && styles.center,
        padding && { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
});
