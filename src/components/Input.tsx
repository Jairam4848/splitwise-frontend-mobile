import { useId } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

type Props = TextInputProps & { label: string; error?: string };

export function Input({ label, error, style, ...props }: Props) {
  const id = useId();
  return (
    <View style={styles.container}>
      <Text nativeID={id} style={styles.label}>
        {label}
      </Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityLabelledBy={id}
        placeholderTextColor="#65756f"
        {...props}
        style={[styles.input, error ? styles.invalid : undefined, style]}
      />
      {error ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { color: "#253f38", fontSize: 14, fontWeight: "600" },
  input: {
    minHeight: 48,
    outlineStyle: "solid",
    outlineColor: "transparent",
    outlineWidth: 0,
    borderWidth: 1,
    borderColor: "#b9cbc5",
    borderRadius: 10,
    padding: 12,
    color: "#173b32",
    backgroundColor: "#fff",
    fontSize: 16,
  },
  invalid: { borderColor: "#b42318" },
  error: { color: "#b42318" },
});
