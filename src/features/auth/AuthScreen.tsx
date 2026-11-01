import { useState } from "react";
import { Link } from "expo-router";
import { Text } from "react-native";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Screen } from "@/components/Screen";
import {
  forgotPasswordSchema,
  loginSchema,
  signupSchema,
} from "@/lib/validation";

type Mode = "login" | "signup" | "forgot-password";
const titles = {
  login: "Log in",
  signup: "Sign up",
  "forgot-password": "Reset password",
};

export function AuthScreen({ mode }: { mode: Mode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  function submit() {
    const schema =
      mode === "signup"
        ? signupSchema
        : mode === "login"
          ? loginSchema
          : forgotPasswordSchema;
    const result = schema.safeParse({ name, email, password });
    setMessage("");
    if (!result.success) {
      setErrors(
        Object.fromEntries(
          result.error.issues.map((issue) => [
            String(issue.path[0]),
            issue.message,
          ]),
        ),
      );
      return;
    }
    setErrors({});
    setPassword("");
    setMessage(
      "Input validated. Connect an authentication service to complete this action.",
    );
  }

  return (
    <Screen title={titles[mode]} includeTopInset>
      <Text>
        Authentication is not connected yet. You can explore rooms locally
        without an account.
      </Text>
      {mode === "signup" ? (
        <Input
          label="Name"
          value={name}
          onChangeText={setName}
          autoComplete="name"
          error={errors.name}
        />
      ) : null}
      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        error={errors.email}
      />
      {mode !== "forgot-password" ? (
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          error={errors.password}
        />
      ) : null}
      <Button title={titles[mode]} onPress={submit} />
      {message ? <Text accessibilityLiveRegion="polite">{message}</Text> : null}
      <Link href="/auth/login">Log in</Link>
      <Link href="/auth/signup">Create an account</Link>
      <Link href="/auth/forgot-password">Forgot password?</Link>
      <Link href="/rooms">Explore rooms locally</Link>
    </Screen>
  );
}
