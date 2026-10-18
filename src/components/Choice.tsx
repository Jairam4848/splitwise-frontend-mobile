import { View, Text } from "react-native";
import { Button } from "@/components/Button";

export function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ fontWeight: "600", color: "#253f38" }}>{label}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {options.map((option) => (
          <Button
            key={option.value}
            title={option.label}
            accessibilityState={{ selected: value === option.value }}
            style={{
              backgroundColor: value === option.value ? "#087f70" : "#52665f",
            }}
            onPress={() => onChange(option.value)}
          />
        ))}
      </View>
    </View>
  );
}
