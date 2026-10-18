import { Pressable, StyleSheet, Text, type PressableProps } from "react-native";

type Props = Omit<PressableProps, "children"> & { title: string };

export function Button({ title, disabled, style, ...props }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      {...props}
      style={(state) => [
        styles.button,
        (disabled || state.pressed) && styles.dimmed,
        typeof style === "function" ? style(state) : style,
      ]}
    >
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    padding: 14,
    backgroundColor: "#087f70",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  dimmed: { opacity: 0.5 },
  label: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
