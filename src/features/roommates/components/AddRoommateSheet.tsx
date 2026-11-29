import { useRef, useState } from "react";
import { Keyboard, Pressable, StyleSheet } from "react-native";
import { SignupField } from "@/components/auth/SignupField";
import { BrandText } from "@/components/brand/BrandText";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { createId } from "@/lib/id";
import { nameSchema, validationMessage } from "@/lib/validation";
import { useRoomStore } from "@/store/roomStore";
import { useToastStore } from "@/store/toastStore";
import type { Room } from "@/types/room";

export function AddRoommateSheet({
  room,
  onClose,
}: {
  room: Room;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const saved = useRef(false);
  function close() {
    Keyboard.dismiss();
    onClose();
  }
  function submit() {
    if (saved.current) return;
    const result = nameSchema.safeParse(name);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Enter a name");
      return;
    }
    try {
      saved.current = true;
      useRoomStore
        .getState()
        .addMember(room.id, { id: createId("member"), name: result.data });
      close();
      useToastStore.getState().show(`${result.data} added to your room.`);
    } catch (cause) {
      saved.current = false;
      setError(validationMessage(cause));
    }
  }
  return (
    <DashboardSheet title="Add a roommate" visible onClose={close}>
      <BrandText style={styles.description}>
        Add someone to {room.name}. They can be included in future shared
        expenses.
      </BrandText>
      <SignupField
        label="ROOMMATE’S NAME"
        icon="user"
        placeholder="Enter their name"
        value={name}
        autoCapitalize="words"
        autoComplete="name"
        maxLength={80}
        error={error}
        onChangeText={(value) => {
          setName(value);
          const parsed = nameSchema.safeParse(value);
          setError(
            parsed.success ? "" : (parsed.error.issues[0]?.message ?? ""),
          );
        }}
        returnKeyType="done"
        onSubmitEditing={submit}
      />
      <BrandText style={styles.note}>
        This adds a local room member. Existing expenses keep their original
        splits; no account invitation is sent.
      </BrandText>
      <Pressable
        accessibilityRole="button"
        onPress={submit}
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
      >
        <BrandText weight="semibold" style={styles.buttonText}>
          Add roommate
        </BrandText>
      </Pressable>
    </DashboardSheet>
  );
}

const styles = StyleSheet.create({
  description: { fontSize: 13, lineHeight: 21, color: "#756F65" },
  note: { fontSize: 11, lineHeight: 18, color: "#8C8192" },
  button: {
    minHeight: 50,
    backgroundColor: "#76648D",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: 14, color: "#FFFFFF" },
});
