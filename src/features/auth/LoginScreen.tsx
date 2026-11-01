import { useRef, useState, type ComponentRef } from "react";
import { Link } from "expo-router";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  FadeIn,
  FadeInDown,
  ReduceMotion,
} from "react-native-reanimated";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { SharedLivingArt } from "@/components/auth/SharedLivingArt";
import { SignupField } from "@/components/auth/SignupField";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { loginSchema } from "@/lib/validation";

type Field = "email" | "password";
const entrance = (delay: number) =>
  FadeInDown.duration(480).delay(delay).reduceMotion(ReduceMotion.System);

export function LoginScreen() {
  const { width } = useWindowDimensions();
  const compact = width < 370;
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [previewNotice, setPreviewNotice] = useState(false);
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  function change(field: Field, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setPreviewNotice(false);
  }

  function submit() {
    const result = loginSchema.safeParse(form);
    if (!result.success) {
      const nextErrors: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as Field;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      (nextErrors.email ? emailRef : passwordRef).current?.focus();
      return;
    }
    Keyboard.dismiss();
    setErrors({});
    setForm((current) => ({ ...current, password: "" }));
    setPreviewNotice(true);
  }

  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView
        style={styles.root}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : Platform.OS === "android"
              ? "height"
              : undefined
        }
      >
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            compact && styles.compactContent,
          ]}
        >
          <Animated.View
            entering={FadeIn.duration(400).reduceMotion(ReduceMotion.System)}
          >
            <AuthHeader note="Your place awaits" />
          </Animated.View>

          <Animated.View entering={entrance(70)} style={styles.hero}>
            <BrandText weight="semibold" style={styles.eyebrow}>
              SAME PEOPLE. FRESH START.
            </BrandText>
            <View style={styles.composition}>
              <View style={styles.headlineWrap}>
                <BrandText
                  weight="display"
                  style={[styles.headline, compact && styles.compactHeadline]}
                >
                  Welcome{`\n`}back{" "}
                  <BrandText weight="display" style={styles.orange}>
                    home.
                  </BrandText>
                </BrandText>
              </View>
              <SharedLivingArt compact={compact} />
            </View>
            <BrandText style={styles.description}>
              Your shared life, right where you left it.{`\n`}Let’s get you back
              to your people.
            </BrandText>
          </Animated.View>

          <Animated.View entering={entrance(140)} style={styles.homeNote}>
            <View style={styles.homeIcon}>
              <BrandIcon name="home" size={22} color={colors.sageInk} />
            </View>
            <View style={styles.homeCopy}>
              <BrandText weight="semibold" style={styles.homeTitle}>
                A little less “who owes what?”
              </BrandText>
              <BrandText style={styles.homeDescription}>
                A little more living, together.
              </BrandText>
            </View>
            <BrandIcon name="spark" size={17} color={colors.sageInk} />
          </Animated.View>

          <Animated.View entering={entrance(210)} style={styles.form}>
            <View style={styles.formTitle}>
              <BrandText weight="semibold" style={styles.formTitleText}>
                COME ON IN
              </BrandText>
              <View style={styles.divider} />
              <BrandText style={styles.step}>YOUR SPACE</BrandText>
            </View>
            <SignupField
              ref={emailRef}
              label="EMAIL ADDRESS"
              icon="mail"
              placeholder="you@somewhere.com"
              value={form.email}
              onChangeText={(value) => change("email", value)}
              error={errors.email}
              keyboardType="email-address"
              autoComplete="email"
              textContentType="username"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <View style={styles.passwordGroup}>
              <SignupField
                ref={passwordRef}
                label="YOUR PASSWORD"
                icon="lock"
                placeholder="Your little secret"
                password
                value={form.password}
                onChangeText={(value) => change("password", value)}
                error={errors.password}
                autoComplete="current-password"
                textContentType="password"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="go"
                onSubmitEditing={submit}
              />
              <Link href="/auth/forgot-password" asChild>
                <BrandText weight="medium" style={styles.forgot}>
                  Forgot your password?
                </BrandText>
              </Link>
            </View>
            <BrandButton title="Log in to my room" onPress={submit} />
            {previewNotice ? (
              <Animated.View
                entering={FadeIn.duration(200).reduceMotion(
                  ReduceMotion.System,
                )}
                style={styles.notice}
                onLayout={() =>
                  scrollRef.current?.scrollToEnd({ animated: false })
                }
              >
                <BrandText accessibilityRole="alert" style={styles.noticeText}>
                  Log-in is coming soon. You haven’t been signed in yet, but you
                  can explore the app preview.
                </BrandText>
                <Link
                  href={{ pathname: "/dashboard", params: { preview: "1" } }}
                  style={styles.previewLink}
                >
                  Explore the preview →
                </Link>
              </Animated.View>
            ) : null}
          </Animated.View>

          <Animated.View entering={entrance(290)} style={styles.footer}>
            <View style={styles.signupRow}>
              <BrandText style={styles.signupLabel}>New around here?</BrandText>
              <Link href="/auth/signup" replace asChild>
                <BrandText weight="semibold" style={styles.signupLink}>
                  Make yourself at home
                </BrandText>
              </Link>
            </View>
            <Link
              href={{ pathname: "/dashboard", params: { preview: "1" } }}
              asChild
            >
              <BrandText
                weight="medium"
                style={{
                  fontSize: 11,
                  color: colors.orangeInk,
                  textAlign: "center",
                  paddingVertical: 8,
                }}
              >
                Preview the room dashboard →
              </BrandText>
            </Link>
            <View style={styles.footerNote}>
              <BrandIcon name="spark" size={12} color="#AA9B82" />
              <BrandText style={styles.footerNoteText}>
                YOUR PEOPLE. YOUR PLACE. ALL SORTED.
              </BrandText>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 26,
    paddingTop: 20,
    paddingBottom: 21,
  },
  compactContent: { paddingHorizontal: 22, paddingTop: 14 },
  hero: { marginTop: 38, marginBottom: 24 },
  eyebrow: { fontSize: 9, letterSpacing: 1.75, color: "#766B5D" },
  composition: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
  },
  headlineWrap: { flex: 1, zIndex: 1 },
  headline: { fontSize: 40, lineHeight: 43, letterSpacing: -1.5 },
  compactHeadline: { fontSize: 33, lineHeight: 38, letterSpacing: -1.4 },
  orange: { color: colors.orange },
  description: {
    marginTop: -1,
    fontSize: 13,
    lineHeight: 21,
    color: colors.muted,
  },
  homeNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 13,
    borderRadius: 16,
    backgroundColor: "#EBEEE5",
    marginBottom: 27,
  },
  homeIcon: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: "#DCE4D1",
    alignItems: "center",
    justifyContent: "center",
  },
  homeCopy: { flex: 1, gap: 4 },
  homeTitle: { fontSize: 11, color: "#41553C" },
  homeDescription: { fontSize: 10, color: "#64745E" },
  form: { gap: 18 },
  formTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 3,
  },
  formTitleText: { fontSize: 9, letterSpacing: 1.6, color: "#625D54" },
  divider: { flex: 1, height: 1, backgroundColor: colors.line },
  step: { fontSize: 8, letterSpacing: 1, color: "#9B9182" },
  passwordGroup: { gap: 1 },
  forgot: {
    fontSize: 11,
    color: colors.orangeInk,
    alignSelf: "flex-end",
    paddingVertical: 12,
  },
  footer: { flex: 1, justifyContent: "flex-end", paddingTop: 24, gap: 29 },
  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: 6,
  },
  signupLabel: { fontSize: 12, color: colors.muted },
  signupLink: { fontSize: 12, color: colors.orangeInk, paddingVertical: 12 },
  footerNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  footerNoteText: { fontSize: 8, color: "#A1937E", letterSpacing: 1.2 },
  notice: {
    padding: 15,
    backgroundColor: colors.orangeLight,
    borderRadius: 14,
    gap: 10,
  },
  noticeText: { fontSize: 12, lineHeight: 19, color: "#794A34" },
  previewLink: { fontSize: 13, color: colors.orangeInk, paddingVertical: 6 },
});
