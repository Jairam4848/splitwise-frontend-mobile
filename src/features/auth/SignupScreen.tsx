import { AuthHeader } from "@/components/auth/AuthHeader";
import { PasswordHint } from "@/components/auth/PasswordHint";
import { SharedLivingArt } from "@/components/auth/SharedLivingArt";
import { SignupField } from "@/components/auth/SignupField";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { signupSchema } from "@/lib/validation";
import { Link } from "expo-router";
import { useRef, useState, type ComponentRef } from "react";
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
import Animated, {
  FadeIn,
  FadeInDown,
  ReduceMotion,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

type Fields = "name" | "email" | "password";
const entrance = (delay: number) =>
  FadeInDown.duration(480).delay(delay).reduceMotion(ReduceMotion.System);

export function SignupScreen() {
  const { width } = useWindowDimensions();
  const compact = width < 370;
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [previewNotice, setPreviewNotice] = useState(false);
  const nameRef = useRef<ComponentRef<typeof TextInput>>(null);
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  function change(field: Fields, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setPreviewNotice(false);
  }

  function submit() {
    const result = signupSchema.safeParse(form);
    if (!result.success) {
      const nextErrors: Partial<Record<Fields, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as Fields;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      const refs = { name: nameRef, email: emailRef, password: passwordRef };
      const first = (["name", "email", "password"] as const).find(
        (field) => nextErrors[field],
      );
      if (first) refs[first].current?.focus();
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
            <AuthHeader note="A fresh start" />
          </Animated.View>

          <Animated.View entering={entrance(70)} style={styles.hero}>
            <BrandText weight="semibold" style={styles.eyebrow}>
              LESS MATH. MORE MEMORIES.
            </BrandText>
            <View style={styles.heroComposition}>
              <View style={styles.headlineWrap}>
                <BrandText
                  weight="display"
                  style={[styles.headline, compact && styles.compactHeadline]}
                >
                  Make room{`\n`}for{" "}
                  <BrandText weight="display" style={styles.orange}>
                    better.
                  </BrandText>
                </BrandText>
                <Svg
                  width={136}
                  height={12}
                  viewBox="0 0 136 12"
                  style={styles.underline}
                >
                  <Path
                    d="M3 7C34 2 93 1 132 6M14 10C53 5 93 5 118 8"
                    stroke={colors.orangeSoft}
                    strokeWidth={1.7}
                    fill="none"
                    strokeLinecap="round"
                  />
                </Svg>
              </View>
              <SharedLivingArt compact={compact} />
            </View>
            <BrandText style={styles.description}>
              Shared rent. Shared groceries.{`\n`}A little less figuring it all
              out.
            </BrandText>
          </Animated.View>

          <Animated.View entering={entrance(150)} style={styles.form}>
            <View style={styles.formTitle}>
              <BrandText weight="semibold" style={styles.formTitleText}>
                CREATE YOUR ACCOUNT
              </BrandText>
              <View style={styles.divider} />
              {/* <BrandText style={styles.step}>01 / YOU</BrandText> */}
            </View>
            <SignupField
              ref={nameRef}
              label="YOUR NAME"
              icon="user"
              placeholder="What should we call you?"
              value={form.name}
              onChangeText={(value) => change("name", value)}
              error={errors.name}
              autoComplete="name"
              textContentType="name"
              autoCapitalize="words"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => emailRef.current?.focus()}
            />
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
              textContentType="emailAddress"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <View style={styles.passwordGroup}>
              <SignupField
                ref={passwordRef}
                label="MAKE A PASSWORD"
                icon="lock"
                placeholder="Something only you know"
                password
                value={form.password}
                onChangeText={(value) => change("password", value)}
                error={errors.password}
                autoComplete="new-password"
                textContentType="newPassword"
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={128}
                returnKeyType="go"
                onSubmitEditing={submit}
              />
              <PasswordHint password={form.password} />
            </View>
            <BrandButton title="Create my account" onPress={submit} />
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
                  Sign-up is coming soon. Your account hasn’t been created yet,
                  but you can explore the app preview.
                </BrandText>
                <Link
                  href={{ pathname: "/dashboard", params: { preview: "1" } }}
                  accessibilityRole="link"
                  style={styles.previewLink}
                >
                  Explore the preview →
                </Link>
              </Animated.View>
            ) : null}
          </Animated.View>

          <Animated.View entering={entrance(240)} style={styles.footer}>
            <View style={styles.loginRow}>
              <BrandText style={styles.loginLabel}>
                Already feel at home?
              </BrandText>
              <Link href="/auth/login" replace asChild>
                <BrandText
                  accessibilityRole="link"
                  weight="semibold"
                  style={styles.loginLink}
                >
                  Log in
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
                GOOD THINGS ARE BETTER SHARED.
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
  hero: { marginTop: 30, marginBottom: 27 },
  eyebrow: { fontSize: 9, letterSpacing: 1.75, color: "#766B5D" },
  heroComposition: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 1,
  },
  headlineWrap: { flex: 1, position: "relative", zIndex: 1 },
  headline: { fontSize: 40, lineHeight: 43, letterSpacing: -1.5 },
  compactHeadline: { fontSize: 35, lineHeight: 39, letterSpacing: -1.2 },
  orange: { color: colors.orange },
  underline: { marginLeft: 50, marginTop: -1 },
  description: {
    fontSize: 13,
    lineHeight: 21,
    color: colors.muted,
    marginTop: -5,
  },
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
  passwordGroup: { gap: 9 },
  footer: { flex: 1, justifyContent: "flex-end", paddingTop: 24, gap: 29 },
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    alignItems: "center",
  },
  loginLabel: { fontSize: 12, color: colors.muted },
  loginLink: { fontSize: 12, color: colors.orangeInk, paddingVertical: 12 },
  footerNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  footerNoteText: { fontSize: 8, color: "#A1937E", letterSpacing: 1.4 },
  notice: {
    padding: 15,
    backgroundColor: colors.orangeLight,
    borderRadius: 14,
    gap: 10,
  },
  noticeText: { fontSize: 12, lineHeight: 19, color: "#794A34" },
  previewLink: { fontSize: 13, color: colors.orangeInk, paddingVertical: 6 },
});
