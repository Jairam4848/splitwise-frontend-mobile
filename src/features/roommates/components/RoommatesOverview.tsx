import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { SignupField } from "@/components/auth/SignupField";
import { monthLabel, shiftMonth } from "@/features/dashboard/calculations";
import type { RoommateFilter } from "@/types/roommate";

export function RoommatesOverview({
  roomName,
  count,
  covered,
  pending,
  period,
  query,
  filter,
  onPeriod,
  onQuery,
  onFilter,
  onAdd,
}: {
  roomName: string;
  count: number;
  covered: number;
  pending: number;
  period: string;
  query: string;
  filter: RoommateFilter;
  onPeriod: (value: string) => void;
  onQuery: (value: string) => void;
  onFilter: (value: RoommateFilter) => void;
  onAdd: () => void;
}) {
  return (
    <View style={styles.header}>
      <View style={styles.heading}>
        <View style={styles.copy}>
          <BrandText weight="semibold" style={styles.eyebrow}>
            THE PEOPLE YOU SHARE WITH
          </BrandText>
          <BrandText
            accessibilityRole="header"
            weight="displaySemibold"
            style={styles.title}
          >
            Roommates
          </BrandText>
          <BrandText style={styles.room}>{roomName}</BrandText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add roommate"
          onPress={onAdd}
          style={styles.add}
        >
          <BrandIcon name="plus" size={22} color="#FFFFFF" />
        </Pressable>
      </View>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.symbol}>
            <BrandIcon name="users" size={25} color="#76648D" />
          </View>
          <View style={styles.copy}>
            <BrandText weight="displaySemibold" style={styles.heroTitle}>
              {count} {count === 1 ? "roommate" : "roommates"}, one home.
            </BrandText>
            <BrandText style={styles.heroCopy}>
              A little less math. More living together.
            </BrandText>
          </View>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <BrandText weight="displaySemibold" style={styles.number}>
              {covered}
            </BrandText>
            <BrandText style={styles.statLabel}>Share covered</BrandText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <BrandText weight="displaySemibold" style={styles.number}>
              {pending}
            </BrandText>
            <BrandText style={styles.statLabel}>Still contributing</BrandText>
          </View>
        </View>
      </View>
      <View style={styles.period}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          onPress={() => onPeriod(shiftMonth(period, -1))}
          style={styles.arrow}
        >
          <View style={styles.reverse}>
            <BrandIcon name="chevron" size={14} color="#76648D" />
          </View>
        </Pressable>
        <View style={styles.periodCopy}>
          <BrandText weight="semibold" style={styles.month}>
            {monthLabel(period)}
          </BrandText>
          <BrandText style={styles.small}>Room contributions</BrandText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Next month"
          onPress={() => onPeriod(shiftMonth(period, 1))}
          style={styles.arrow}
        >
          <BrandIcon name="chevron" size={14} color="#76648D" />
        </Pressable>
      </View>
      <SignupField
        label="FIND YOUR ROOMMATE"
        icon="users"
        placeholder="Search by name"
        value={query}
        onChangeText={onQuery}
        autoCorrect={false}
        returnKeyType="search"
      />
      <View style={styles.filters}>
        {(
          [
            { value: "all", label: "Everyone" },
            { value: "covered", label: "Covered" },
            { value: "pending", label: "Pending" },
          ] as const
        ).map((item) => (
          <Pressable
            key={item.value}
            accessibilityRole="button"
            accessibilityState={{ selected: filter === item.value }}
            onPress={() => onFilter(item.value)}
            style={[styles.filter, filter === item.value && styles.active]}
          >
            <BrandText
              weight="medium"
              style={[
                styles.filterText,
                filter === item.value && styles.activeText,
              ]}
            >
              {item.label}
            </BrandText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: 18, marginBottom: 14 },
  heading: { flexDirection: "row", alignItems: "center", gap: 12 },
  copy: { flex: 1, gap: 6 },
  eyebrow: { fontSize: 8, letterSpacing: 1.2, color: "#9B7EAD" },
  title: { fontSize: 30, letterSpacing: -0.8 },
  room: { fontSize: 12, color: "#8B8092" },
  add: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#76648D",
  },
  hero: {
    backgroundColor: "#EDE6F3",
    borderWidth: 1,
    borderColor: "#E1D5EA",
    padding: 19,
    borderRadius: 24,
    gap: 19,
  },
  heroTop: { flexDirection: "row", gap: 12, alignItems: "center" },
  symbol: {
    width: 49,
    height: 51,
    borderRadius: 17,
    backgroundColor: "#FFFDFAAA",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: { fontSize: 19, letterSpacing: -0.4, color: "#584667" },
  heroCopy: { fontSize: 11, lineHeight: 18, color: "#8B7598" },
  stats: {
    borderTopWidth: 1,
    borderTopColor: "#DCD0E5",
    paddingTop: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  stat: { flex: 1, gap: 4 },
  number: { fontSize: 25, color: "#665074" },
  statLabel: { fontSize: 10, color: "#8B7598" },
  statDivider: { width: 1, height: 35, backgroundColor: "#DCD0E5" },
  period: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  arrow: {
    width: 44,
    height: 44,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  reverse: { transform: [{ rotate: "180deg" }] },
  periodCopy: { alignItems: "center", gap: 3 },
  month: { fontSize: 13 },
  small: { color: "#9A8BA3", fontSize: 10 },
  filters: { flexDirection: "row", gap: 8 },
  filter: {
    flex: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E7DEEC",
    backgroundColor: "#FFFDFA",
    borderRadius: 13,
  },
  active: { backgroundColor: "#76648D", borderColor: "#76648D" },
  filterText: { fontSize: 11, color: "#8B7B96" },
  activeText: { color: "#FFFFFF" },
});
