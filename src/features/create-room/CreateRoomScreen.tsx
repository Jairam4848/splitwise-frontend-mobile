import { useRef, type ComponentRef } from "react";
import { router } from "expo-router";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SignupField } from "@/components/auth/SignupField";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { useToastStore } from "@/store/toastStore";
import { RoomCurrencyPicker } from "./components/RoomCurrencyPicker";
import { RoomPreviewCard } from "./components/RoomPreviewCard";
import { useCreateRoomForm } from "./useCreateRoomForm";

export function CreateRoomScreen() {
  const { form, errors, change, create, pending } = useCreateRoomForm();
  const nameRef = useRef<ComponentRef<typeof TextInput>>(null);
  const ownerRef = useRef<ComponentRef<typeof TextInput>>(null);
  async function submit() {
    const result = await create();
    if (!result) return;
    if (result.errors) {
      if (result.errors.name) nameRef.current?.focus();
      else if (result.errors.ownerName) ownerRef.current?.focus();
      return;
    }
    Keyboard.dismiss();
    router.replace({
      pathname: "/rooms/[roomId]",
      params: { roomId: result.room.id },
    });
    useToastStore
      .getState()
      .show(`${result.room.name} is ready. Welcome home!`);
  }
  return (
    <SafeAreaView style={styles.root} edges={["left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : Platform.OS === "android"
              ? "height"
              : undefined
        }
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.heading}>
            <BrandText weight="semibold" style={styles.eyebrow}>
              MAKE ROOM FOR GOOD COMPANY
            </BrandText>
            <BrandText
              accessibilityRole="header"
              weight="displaySemibold"
              style={styles.title}
            >
              Create a room
            </BrandText>
            <BrandText style={styles.subtitle}>
              A home, a trip, or your everyday group. Start sharing a little
              more simply.
            </BrandText>
          </View>
          <RoomPreviewCard
            name={form.name}
            ownerName={form.ownerName}
            currency={form.currency}
          />
          <View style={styles.fields}>
            <SignupField
              ref={nameRef}
              label="ROOM NAME"
              icon="home"
              placeholder="e.g. Hyderabad Flat"
              value={form.name}
              onChangeText={(value) => change("name", value)}
              error={errors.name}
              maxLength={80}
              autoCapitalize="words"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => ownerRef.current?.focus()}
            />
            <SignupField
              ref={ownerRef}
              label="YOUR NAME"
              icon="user"
              placeholder="What should your roommates call you?"
              value={form.ownerName}
              onChangeText={(value) => change("ownerName", value)}
              error={errors.ownerName}
              maxLength={80}
              autoCapitalize="words"
              autoComplete="name"
              returnKeyType="done"
              onSubmitEditing={submit}
            />
          </View>
          <RoomCurrencyPicker
            value={form.currency}
            onChange={(value) => change("currency", value)}
            error={errors.currency}
          />
          <View style={styles.note}>
            <BrandIcon name="users" size={18} color="#76648D" />
            <BrandText style={styles.noteText}>
              You’ll be the first roommate. Add the others once your room is
              ready.
            </BrandText>
          </View>
          {errors.form ? (
            <BrandText accessibilityRole="alert" style={styles.error}>
              {errors.form}
            </BrandText>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={submit}
            disabled={pending}
            accessibilityState={{ disabled: pending, busy: pending }}
            style={({ pressed }) => [
              styles.create,
              pressed && { opacity: 0.7 },
            ]}
          >
            <BrandText weight="semibold" style={styles.createText}>
              {pending ? "Creating room..." : "Create my room"}
            </BrandText>
            <BrandIcon name="arrow" size={20} color="#FFFFFF" />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/rooms")}
            style={styles.cancel}
          >
            <BrandText weight="medium" style={styles.cancelText}>
              Back to your rooms
            </BrandText>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F9F6FA" },
  flex: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    paddingHorizontal: 15,
    paddingTop: 16,
    paddingBottom: 18,
    gap: 16,
  },
  heading: { gap: 6 },
  eyebrow: { fontSize: 8, letterSpacing: 1.1, color: "#9B7EAD" },
  title: { fontSize: 29, letterSpacing: -0.7 },
  subtitle: { fontSize: 12, lineHeight: 20, color: "#8B8092" },
  fields: { gap: 14 },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    padding: 12,
    borderRadius: 13,
    backgroundColor: "#F0EBF5",
  },
  noteText: { flex: 1, fontSize: 11, lineHeight: 18, color: "#8B7598" },
  error: { fontSize: 11, color: "#B33828" },
  create: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: "#76648D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  createText: { color: "#FFFFFF", fontSize: 14 },
  cancel: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  cancelText: { fontSize: 11, color: "#93879A" },
});
