import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { formatCurrency } from "@/lib/currency";
import type { Room } from "@/types/room";

export function ExpenseMembers({
  room,
  selected,
  shares,
  onToggle,
  onSelectAll,
  error,
}: {
  room: Room;
  selected: string[];
  shares: Record<string, number>;
  onToggle: (id: string) => void;
  onSelectAll: () => void;
  error?: string;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <View style={styles.copy}>
          <BrandText weight="semibold" style={styles.title}>
            Split equally
          </BrandText>
          <BrandText style={styles.subtitle}>
            Choose who shares this expense
          </BrandText>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={onSelectAll}
          style={styles.all}
        >
          <BrandText weight="semibold" style={styles.allText}>
            {selected.length === room.members.length ? "Clear" : "Select all"}
          </BrandText>
        </Pressable>
      </View>
      <View style={styles.card}>
        {room.members.map((member, index) => {
          const checked = selected.includes(member.id);
          return (
            <Pressable
              key={member.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked }}
              accessibilityLabel={`Split with ${member.name}`}
              onPress={() => onToggle(member.id)}
              style={[styles.row, index > 0 && styles.divider]}
            >
              <Avatar name={member.name} index={index} size={34} />
              <BrandText weight="medium" style={styles.name}>
                {member.name}
              </BrandText>
              <BrandText style={styles.share}>
                {checked && shares[member.id] !== undefined
                  ? formatCurrency(shares[member.id], room.currency)
                  : "—"}
              </BrandText>
              <View style={[styles.checkbox, checked && styles.checked]}>
                {checked ? (
                  <BrandIcon name="check" size={13} color="#FFFFFF" />
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <BrandText accessibilityRole="alert" style={styles.error}>
          {error}
        </BrandText>
      ) : null}
      <BrandText style={styles.subtitle}>
        {selected.length} of {room.members.length} selected. Any rounding
        difference is included in the shares above.
      </BrandText>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  heading: { flexDirection: "row", alignItems: "center", gap: 8 },
  copy: { flex: 1, gap: 4 },
  title: { fontSize: 16 },
  subtitle: { color: "#72786D", fontSize: 11, lineHeight: 17 },
  all: { minHeight: 44, justifyContent: "center", paddingLeft: 8 },
  allText: { fontSize: 11, color: "#49674A" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E7DD",
    paddingHorizontal: 14,
  },
  row: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
  divider: { borderTopWidth: 1, borderTopColor: "#EDF0E8" },
  name: { flex: 1, fontSize: 12 },
  share: { fontSize: 12, color: "#596358", flexShrink: 1 },
  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#C7D0C0",
    alignItems: "center",
    justifyContent: "center",
  },
  checked: { backgroundColor: "#49674A", borderColor: "#49674A" },
  error: { color: "#B33828", fontSize: 11, lineHeight: 17 },
});
