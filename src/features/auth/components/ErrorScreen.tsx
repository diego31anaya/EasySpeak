import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import React from "react";
import { Screen } from "@/components/Screen";
import { LinearGradient } from "expo-linear-gradient";
import {
  colors,
  fonts,
  fontSize,
  GRADIENT_ACTIVE,
  radius,
  spacing,
} from "@/design/theme";
import { router } from "expo-router";

type ErrorScreenProps = {
  loading: boolean;
  sessionError: string;
  restoreSession: () => Promise<void>;
  signOut: (scope?: "local" | "global" | undefined) => Promise<void>;
};

export default function ErrorScreen({
  loading,
  sessionError,
  restoreSession,
  signOut
}: ErrorScreenProps) {
  return (
    <Screen centered>
      <Text style={styles.error}>{sessionError}</Text>
      <Pressable
        onPress={restoreSession}
        disabled={loading}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.retryButton,
          pressed && !loading && styles.ctaPressed,
          loading && styles.ctaDisabled,
        ]}
      >
        <LinearGradient
          colors={GRADIENT_ACTIVE}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.cta}
        >
          {loading ? (
            <ActivityIndicator color={colors.background} />
          ) : (
            <Text style={styles.ctaText}>Retry</Text>
          )}
        </LinearGradient>
      </Pressable>
      <Pressable
        onPress={() => signOut("local")}
        disabled={loading}
        hitSlop={8}
        accessibilityRole="button"
        style={({ pressed }) => pressed && styles.pressedDim}
      >
        <Text style={styles.link}>Sign out</Text>
      </Pressable>
    </Screen>
  );
}
const styles = StyleSheet.create({
  retryButton: {
    width: "85%",
    maxWidth: 360,
  },
  cta: {
    paddingVertical: spacing.lg,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.sm,
  },
  ctaPressed: { opacity: 0.85 },
  ctaDisabled: { opacity: 0.45 },
  ctaText: {
    fontSize: fontSize.lg,
    fontFamily: fonts.semibold,
    color: colors.background,
    letterSpacing: 0.2,
  },
  error: {
    fontSize: fontSize.xxl,
    fontFamily: fonts.regular,
    color: colors.danger,
  },
  pressedDim: { opacity: 0.6 },
  link: {
    fontSize: fontSize.md,
    fontFamily: fonts.semibold,
    color: colors.accent,
    marginTop: spacing.lg,
  },
});
