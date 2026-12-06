import { Pressable, StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { useAuthStore } from "@/store/authStore";
import type { Room } from "@/types/room";

export function ExpenseReimbursementOption({
  room,
  memberId,
  checked,
  onChange,
}: {
  room: Room;
  memberId: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  const user = useAuthStore((state) => state.user);
  const maintainerId = room.maintainerId ?? room.members[0]?.id;
  const maintainer =
    room.members.find((member) => member.id === maintainerId)?.name ??
    "Maintainer";
  const member =
    room.members.find((item) => item.id === memberId)?.name ?? "this roommate";
  const canManage = !user || user.id === maintainerId;
  return (
    <View style={styles.card}>
      <BrandText weight="semibold" style={styles.title}>
        Has {member} been paid back?
      </BrandText>
      <BrandText style={styles.hint}>
        For example: a roommate buys a perfume bottle on Flipkart for the room.
        Record their bill here, then record money returned by the maintainer.
      </BrandText>
      {canManage ? (
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked }}
          onPress={() => onChange(!checked)}
          style={styles.option}
        >
          <View style={[styles.checkbox, checked && styles.checked]}>
            {checked ? (
              <BrandIcon name="check" size={15} color="#FFFFFF" />
            ) : null}
          </View>
          <View style={styles.copy}>
            <BrandText weight="medium" style={styles.label}>
              Already fully paid back from room money
            </BrandText>
            <BrandText style={styles.hint}>
              Recorded by {maintainer}. Select only after the full amount has
              been returned.
            </BrandText>
          </View>
        </Pressable>
      ) : null}
      <BrandText style={styles.hint}>
        {checked
          ? "Saving records one expense and its completed reimbursement together. Nothing remains owed for this bill."
          : "Leave this unpaid if money has not been returned. The maintainer can record full or partial repayments from the bill later."}
      </BrandText>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: 13, borderRadius: 14, backgroundColor: "#F0EBF5", gap: 10 },
  title: { fontSize: 13, color: "#655173" },
  hint: { fontSize: 11, lineHeight: 18, color: "#8B8092" },
  option: {
    minHeight: 44,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#9B7EAD",
    alignItems: "center",
    justifyContent: "center",
  },
  checked: { backgroundColor: "#76648D" },
  copy: { flex: 1, gap: 4 },
  label: { fontSize: 12, lineHeight: 18, color: "#655173" },
});
