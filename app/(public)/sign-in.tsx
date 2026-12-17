import {
  View,
  Text,
  StyleSheet,
  Platform,
  Animated,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { Screen } from "@/components/Screen";
import { useAuth } from "@/providers/AuthProvider";
import * as Haptics from "expo-haptics";
import {
  colors,
  fonts,
  fontSize,
  GRADIENT_ACTIVE,
  radius,
  spacing,
} from "@/design/theme";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function SignIn() {
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [buttonScale] = useState(() => new Animated.Value(1));

  const pressIn = () =>
    Animated.spring(buttonScale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();

  const pressOut = () =>
    Animated.spring(buttonScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();

  const onSubmit = async () => {
    if (submitting) return;

    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    const e = email.trim().toLocaleLowerCase();

    if (!e || !password) {
      setError("Enter your email and password.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const { error: signInError } = await signIn(e, password);
      if (signInError) {
        setError(signInError.message);
      }
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen padding={true}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>
            Sign in to keep your streak going.
          </Text>

          <TextInput
            style={styles.field}
            placeholder="Email"
            placeholderTextColor={colors.textSubtle}
            selectionColor={colors.accent}
            keyboardAppearance="dark"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            editable={!submitting}
            returnKeyType="next"
          />
          <TextInput
            style={styles.field}
            placeholder="Password"
            placeholderTextColor={colors.textSubtle}
            selectionColor={colors.accent}
            keyboardAppearance="dark"
            secureTextEntry
            autoComplete="current-password"
            value={password}
            onChangeText={setPassword}
            editable={!submitting}
            returnKeyType="go"
            onSubmitEditing={onSubmit}
          />

          {error && <Text style={styles.error}>{error}</Text>}

          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <Pressable
              onPress={onSubmit}
              onPressIn={pressIn}
              onPressOut={pressOut}
              disabled={submitting}
              accessibilityRole="button"
              style={({ pressed }) => [
                pressed && !submitting && styles.ctaPressed,
                submitting && styles.ctaDisabled,
              ]}
            >
              <LinearGradient
                colors={GRADIENT_ACTIVE}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={styles.cta}
              >
                {submitting ? (
                  <ActivityIndicator color={colors.background} />
                ) : (
                  <Text style={styles.ctaText}>Sign In</Text>
                )}
              </LinearGradient>
            </Pressable>
          </Animated.View>

          <View style={styles.footer}>
           <Text style={styles.footerText}>Don&apos;t have an account? </Text>
            <Pressable
              onPress={() => router.replace("/sign-up")}
              hitSlop={8}
              accessibilityRole="button"
              style={({ pressed }) => pressed && styles.pressedDim}
            >
              <Text style={styles.link}>Sign up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pressedDim: { opacity: 0.6 },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontFamily: fonts.semibold,
    color: colors.text,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: fontSize.md,
    fontFamily: fonts.regular,
    color: colors.textMuted,
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
  field: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    fontSize: fontSize.md,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  error: {
    fontSize: fontSize.sm,
    fontFamily: fonts.regular,
    color: colors.danger,
    lineHeight: 20,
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
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.lg,
  },
  footerText: {
    fontSize: fontSize.md,
    fontFamily: fonts.regular,
    color: colors.textMuted,
  },
  link: {
    fontSize: fontSize.md,
    fontFamily: fonts.semibold,
    color: colors.accent,
  },
});
