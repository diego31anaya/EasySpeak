import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { colors, fontSize, fonts, spacing } from "@/design/theme";
import { useSharedLocalDay } from "@/features/streaks/lib/useLocalDay";
import { streakState } from "@/features/streaks/lib/streak";
import type { StreakState } from "@/types/streaks.type";
import { OUTER_FLAME } from "@/features/streaks/components/StreakBadge";
import { AnimatedFlame } from "@/features/streaks/components/AnimatedFlame";
import { Screen } from "@/components/Screen";

export default function Streaks() {
  const localDay = useSharedLocalDay();
  const { lastActiveDate, current, longest } = useLocalSearchParams<{
    lastActiveDate?: string;
    current?: string;
    longest?: string;
  }>();
  const count = Number(current);
  const best = Number(longest);
  const validCounts = Number.isSafeInteger(count) && count >= 0 && Number.isSafeInteger(best) && best >= count;
  const state = validCounts
    ? streakState({ current: count, longest: best, lastActiveDate: lastActiveDate ?? null }, localDay)
    : undefined;

  return (
    <Screen padding>
      <View style={styles.body}>
        {state ? (
          <StreakBody state={state} />
        ) : (
          <Text style={styles.errorText}>Couldn&apos;t load your streak.</Text>
        )}
      </View>
    </Screen>
  );
}

function StreakBody({ state }: { state: StreakState }) {
  switch (state.kind) {
    case "new":
    case "lapsedTrivial":
      return <NoStreak />;
    case "lapsed":
      return <Lapsed longest={state.longest} />;
    case "atRisk":
    case "doneToday":
      return <AliveStreak state={state} />;
  }
}

// No streak yet (never started, or a lapsed 1-day "streak"): a big greyed flame +
// a nudge to start. COPY IS PLACEHOLDER.
function NoStreak() {
  return (
    <View style={styles.hero}>
      <Flame size={140} color={colors.textMuted} />
      <Text style={styles.heroTitle}>No streak yet</Text>
      <Text style={styles.heroBody}>Practice today to start one.</Text>
    </View>
  );
}

function Lapsed({ longest }: { longest: number }) {
  return (
    <View style={styles.hero}>
      <Flame size={140} color={colors.textMuted} />
      <Text style={styles.heroTitle}>Streak reset</Text>
      <Text style={styles.heroBody}>
        Your best was {longest} days. Practice today to start a new one and beat
        it.
      </Text>
    </View>
  );
}

function AliveStreak({
  state,
}: {
  state: Extract<StreakState, { kind: "atRisk" | "doneToday" }>;
}) {
  const { title, body } = aliveCopy(state);
  return (
    <View style={styles.hero}>
      <AnimatedFlame size={140} />
      <Text style={styles.heroTitle}>{title}</Text>
      <Text style={styles.heroBody}>{body}</Text>
    </View>
  );
}

function aliveCopy(
  state: Extract<StreakState, { kind: "atRisk" | "doneToday" }>,
): { title: string; body: string } {
  const streakTitle = `${state.current} day streak`;

  if (state.kind === "atRisk") {
    return {
      title: streakTitle,
      body: "Practice today to keep your streak going.",
    };
  }
  if (state.isDayOne) {
    return {
      title: "Day 1",
      body: "Practice again tomorrow to keep your new streak alive.",
    };
  }
  if (state.isRecord) {
    return {
      title: streakTitle,
      body: "Keep practicing to keep your best streak alive.",
    };
  }
  return {
    title: streakTitle,
    body: `Keep it up to beat your best of ${state.longest} days.`,
  };
}

function Flame({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={OUTER_FLAME} fill={color} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  safe: { flex: 1 },

  // Body: centered hero (flame + text), fills the space below the header.
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  hero: { alignItems: "center", gap: spacing.sm },
  heroTitle: {
    marginTop: spacing.md,
    fontSize: fontSize.xl,
    fontFamily: fonts.semibold,
    color: colors.text,
  },
  heroBody: {
    fontSize: fontSize.md,
    fontFamily: fonts.regular,
    color: colors.textMuted,
    textAlign: "center",
  },
  errorText: {
    fontSize: fontSize.md,
    fontFamily: fonts.regular,
    color: colors.danger,
  },
});
