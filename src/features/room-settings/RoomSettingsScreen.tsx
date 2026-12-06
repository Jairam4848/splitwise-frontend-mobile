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
import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import type { Room } from "@/types/room";
import { RoomIdentityCard } from "./components/RoomIdentityCard";
import { RoomSettingsLinks } from "./components/RoomSettingsLinks";
import { useRoomSettings } from "./useRoomSettings";
import { RoomManagement } from "./components/RoomManagement";

export function RoomSettingsScreen() {
  const room = useRoom();
  return room ? <SettingsForm key={room.id} room={room} /> : <RoomNotFound />;
}

function SettingsForm({ room }: { room: Room }) {
  const { name, error, changed, changeName, save } = useRoomSettings(room);
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  function submit() {
    if (!changed) return;
    if (save()) Keyboard.dismiss();
    else input.current?.focus();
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
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heading}>
            <BrandText weight="semibold" style={styles.eyebrow}>
              A SPACE THAT FEELS LIKE YOU
            </BrandText>
            <BrandText
              accessibilityRole="header"
              weight="displaySemibold"
              style={styles.title}
            >
              Room settings
            </BrandText>
            <BrandText style={styles.subtitle}>
              The little details that make this place yours.
            </BrandText>
          </View>
          <RoomIdentityCard room={room} />
          <View style={styles.form}>
            <View style={styles.sectionHeading}>
              <BrandText weight="semibold" style={styles.sectionTitle}>
                Room details
              </BrandText>
              {changed ? (
                <BrandText
                  accessibilityLiveRegion="polite"
                  style={styles.pending}
                >
                  Unsaved changes
                </BrandText>
              ) : null}
            </View>
            <SignupField
              ref={input}
              label="ROOM NAME"
              icon="home"
              value={name}
              onChangeText={changeName}
              error={error}
              placeholder="Give your space a name"
              maxLength={80}
              autoCapitalize="words"
              returnKeyType="done"
              onSubmitEditing={submit}
            />
            <BrandText style={styles.hint}>
              This name appears on your room and shared expenses.
            </BrandText>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: !changed }}
              disabled={!changed}
              onPress={submit}
              style={({ pressed }) => [
                styles.save,
                !changed && styles.disabled,
                pressed && { opacity: 0.7 },
              ]}
            >
              <BrandText weight="semibold" style={styles.saveText}>
                Save changes
              </BrandText>
              <BrandIcon
                name="check"
                size={19}
                color={changed ? "#FFFFFF" : "#9A8CA5"}
              />
            </Pressable>
          </View>
          <RoomManagement room={room} />
          <RoomSettingsLinks room={room} />
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              router.navigate({
                pathname: "/rooms/[roomId]",
                params: { roomId: room.id },
              })
            }
            style={styles.back}
          >
            <BrandText weight="medium" style={styles.backText}>
              Back to room
            </BrandText>
            <BrandIcon name="arrow" size={16} color="#76648D" />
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
    gap: 15,
  },
  heading: { gap: 6 },
  eyebrow: { fontSize: 8, letterSpacing: 1.1, color: "#9B7EAD" },
  title: { fontSize: 29, letterSpacing: -0.7 },
  subtitle: { fontSize: 12, lineHeight: 19, color: "#8B8092" },
  form: {
    padding: 14,
    gap: 13,
    backgroundColor: "#FFFDFA",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E9E0ED",
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    flexWrap: "wrap",
  },
  sectionTitle: { fontSize: 14 },
  pending: { fontSize: 9, color: "#A16D39" },
  hint: { fontSize: 10, lineHeight: 16, color: "#8B8092" },
  save: {
    minHeight: 48,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#76648D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  disabled: { backgroundColor: "#CFC5D7" },
  saveText: { fontSize: 13, color: "#FFFFFF" },
  back: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  backText: { fontSize: 12, color: "#76648D" },
});
