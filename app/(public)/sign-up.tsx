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

const PASSWORD_MIN = 6;
const DISPLAY_NAME_PATTERN = /^\p{L}[\p{L}\p{M}]*(?:[ '’-]\p{L}[\p{L}\p{M}]*)*$/u;
const EMOJI_PATTERN = /[\p{Extended_Pictographic}\uFE0F\u20E3]/u;

export default function SignUp() {
  const { signUp } = useAuth();

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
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
    const name = displayName.trim().normalize("NFC");
    const e = email.trim().toLocaleLowerCase();

    if (!name || !e || !password) {
      setError("Fill in every field to continue.");
      return;
    }

    // Prevent invalid characters such as emoji from being used in displayName.
    if (!DISPLAY_NAME_PATTERN.test(name) || EMOJI_PATTERN.test(name)) {
      setError("Use only letters, spaces, apostrophes, or hyphens in your name.");
      return;
    }

    if (password.length < PASSWORD_MIN) {
      setError(`Use at least ${PASSWORD_MIN} characters for your password.`);
      return;
    }

    if (password !== confirm) {
      setError("Passwords don’t match.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const { error: signUpError } = await signUp(e, password, name);
      if (signUpError) {
        setError(signUpError.message);
      }
    } catch {
      setError("Unable to create your account. Please try again.");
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
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Start practicing today.</Text>

          <TextInput
            style={styles.field}
            placeholder="First name"
            placeholderTextColor={colors.textSubtle}
            selectionColor={colors.accent}
            keyboardAppearance="dark"
            autoCapitalize="words"
            autoCorrect={false}
            value={displayName}
            onChangeText={setDisplayName}
            editable={!submitting}
            returnKeyType="next"
          />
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
            placeholder={`Password (${PASSWORD_MIN}+ characters)`}
            placeholderTextColor={colors.textSubtle}
            selectionColor={colors.accent}
            keyboardAppearance="dark"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            editable={!submitting}
            returnKeyType="next"
          />
          <TextInput
            style={styles.field}
            placeholder="Confirm password"
            placeholderTextColor={colors.textSubtle}
            selectionColor={colors.accent}
            keyboardAppearance="dark"
            secureTextEntry
            value={confirm}
            onChangeText={setConfirm}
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
                  <Text style={styles.ctaText}>Create Account</Text>
                )}
              </LinearGradient>
            </Pressable>
          </Animated.View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Pressable
              onPress={() => router.replace("/sign-in")}
              hitSlop={8}
              accessibilityRole="button"
              style={({ pressed }) => pressed && styles.pressedDim}
            >
              <Text style={styles.link}>Sign in</Text>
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
