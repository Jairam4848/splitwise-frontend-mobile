import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { CURRENCIES } from "@/constants/config";
import type { Currency } from "@/types/room";

const labels: Record<Currency, { symbol: string; name: string }> = {
  INR: { symbol: "₹", name: "Indian rupee" },
  USD: { symbol: "$", name: "US dollar" },
  EUR: { symbol: "€", name: "Euro" },
  GBP: { symbol: "£", name: "British pound" },
};

export function RoomCurrencyPicker({
  value,
  onChange,
  error,
}: {
  value: Currency;
  onChange: (value: Currency) => void;
  error?: string;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <BrandText weight="semibold" style={styles.title}>
          Room currency
        </BrandText>
        <BrandText style={styles.hint}>One currency for this room</BrandText>
      </View>
      <View style={styles.grid}>
        {CURRENCIES.map((currency) => {
          const selected = value === currency;
          return (
            <Pressable
              key={currency}
              accessibilityRole="radio"
              accessibilityLabel={`${currency}, ${labels[currency].name}`}
              accessibilityState={{ selected }}
              onPress={() => onChange(currency)}
              style={({ pressed }) => [
                styles.option,
                selected && styles.selected,
                pressed && { opacity: 0.7 },
              ]}
            >
              <View style={[styles.symbol, selected && styles.selectedSymbol]}>
                <BrandText
                  weight="displaySemibold"
                  style={[
                    styles.symbolText,
                    selected && styles.selectedSymbolText,
                  ]}
                >
                  {labels[currency].symbol}
                </BrandText>
              </View>
              <View style={styles.copy}>
                <BrandText weight="semibold" style={styles.code}>
                  {currency}
                </BrandText>
                <BrandText style={styles.name}>
                  {labels[currency].name}
                </BrandText>
              </View>
              {selected ? (
                <BrandIcon name="check" size={15} color="#76648D" />
              ) : null}
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <BrandText accessibilityRole="alert" style={styles.error}>
          {error}
        </BrandText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  heading: { gap: 4 },
  title: { fontSize: 14 },
  hint: { fontSize: 10, color: "#94869C" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  option: {
    flexGrow: 1,
    flexBasis: "45%",
    minWidth: 135,
    minHeight: 66,
    borderWidth: 1,
    borderColor: "#E9E0ED",
    borderRadius: 15,
    backgroundColor: "#FFFDFA",
    padding: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  selected: { backgroundColor: "#EEE6F5", borderColor: "#AE96C1" },
  symbol: {
    width: 31,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#F3EEF6",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedSymbol: { backgroundColor: "#76648D" },
  symbolText: { fontSize: 20, color: "#94809F" },
  selectedSymbolText: { color: "#FFFFFF" },
  copy: { flex: 1, gap: 4 },
  code: { fontSize: 12 },
  name: { fontSize: 9, color: "#94869C" },
  error: { color: "#B33828", fontSize: 11 },
});
