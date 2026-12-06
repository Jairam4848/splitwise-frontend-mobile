import { SignupField } from "@/components/auth/SignupField";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { CATEGORIES } from "@/constants/categories";
import { categoryLabels } from "@/features/dashboard/calculations";
import type { Room } from "@/types/room";
import { useRef, type ComponentRef } from "react";
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { useExpenseForm } from "../useExpenseForm";
import { ExpenseMembers } from "./ExpenseMembers";
import { ExpenseReimbursementOption } from "./ExpenseReimbursementOption";

export function ExpenseForm({
  room,
  onSaved,
  showHeading = true,
}: {
  room: Room;
  onSaved?: () => void;
  showHeading?: boolean;
}) {
  const {
    form,
    errors,
    shares,
    change,
    toggleMember,
    save,
    alreadyReimbursed,
    setAlreadyReimbursed,
  } = useExpenseForm(room);
  const descriptionRef = useRef<ComponentRef<typeof TextInput>>(null);
  const amountRef = useRef<ComponentRef<typeof TextInput>>(null);
  function submit() {
    const nextErrors = save();
    if (!nextErrors) {
      Keyboard.dismiss();
      onSaved?.();
    } else if (nextErrors.description) descriptionRef.current?.focus();
    else if (nextErrors.amount) amountRef.current?.focus();
  }
  return (
    <View style={styles.form}>
      {showHeading ? (
        <View className="gap-3">
          <BrandText weight="displaySemibold" style={styles.title}>
            Add an expense
          </BrandText>
          <BrandText style={styles.subtitle}>
            A shared purchase. A fair split.
          </BrandText>
        </View>
      ) : null}
      <View style={styles.room}>
        <BrandIcon name="home" size={16} color="#49674A" />
        <BrandText weight="medium" style={styles.roomName}>
          {room.name}
        </BrandText>
        <BrandText style={styles.currency}>{room.currency}</BrandText>
      </View>
      <SignupField
        ref={descriptionRef}
        label="WHAT WAS IT FOR?"
        icon="receipt"
        placeholder="Groceries, rent, a dinner together…"
        value={form.description}
        onChangeText={(value) => change("description", value)}
        error={errors.description}
        maxLength={200}
        returnKeyType="next"
        onSubmitEditing={() => amountRef.current?.focus()}
      />
      <View style={styles.amountCard}>
        <SignupField
          ref={amountRef}
          label={`TOTAL AMOUNT · ${room.currency}`}
          icon="wallet"
          placeholder="0.00"
          value={form.amount}
          onChangeText={(value) => change("amount", value)}
          error={errors.amount}
          keyboardType="decimal-pad"
          maxLength={18}
        />
        <BrandText style={styles.hint}>
          Enter the full bill. We’ll calculate each share.
        </BrandText>
      </View>
      <View style={styles.section}>
        <BrandText weight="semibold" style={styles.sectionTitle}>
          Money used
        </BrandText>
        <View style={styles.categories}>
          {(
            [
              { value: "room-fund", label: "Collected room money" },
              { value: "member", label: "Paid personally" },
            ] as const
          ).map((source) => (
            <Pressable
              key={source.value}
              accessibilityRole="radio"
              accessibilityState={{
                selected: form.fundingSource === source.value,
              }}
              onPress={() => change("fundingSource", source.value)}
              style={[
                styles.category,
                form.fundingSource === source.value && styles.selected,
              ]}
            >
              <BrandText style={styles.categoryText}>{source.label}</BrandText>
            </Pressable>
          ))}
        </View>
        <BrandText style={styles.hint}>
          {form.fundingSource === "member"
            ? "The room owes this person the full bill until the maintainer records a reimbursement. Their monthly contribution stays separate."
            : "Use this when the bill was paid from collected room money. If someone used their own money, choose Paid personally."}
        </BrandText>
      </View>
      <View style={styles.section}>
        <BrandText weight="semibold" style={styles.sectionTitle}>
          {form.fundingSource === "member"
            ? "Paid personally by"
            : "Handled by"}
        </BrandText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.payers}
        >
          {room.members.map((member, index) => (
            <Pressable
              key={member.id}
              accessibilityRole="radio"
              accessibilityState={{ selected: form.paidBy === member.id }}
              onPress={() => change("paidBy", member.id)}
              style={[
                styles.payer,
                form.paidBy === member.id && styles.selected,
              ]}
            >
              <Avatar name={member.name} index={index} size={28} />
              <BrandText weight="medium" style={styles.payerName}>
                {member.name}
              </BrandText>
              {form.paidBy === member.id ? (
                <BrandIcon name="check" size={14} color="#49674A" />
              ) : null}
            </Pressable>
          ))}
        </ScrollView>
        {errors.paidBy ? (
          <BrandText accessibilityRole="alert" style={styles.error}>
            {errors.paidBy}
          </BrandText>
        ) : null}
      </View>
      {form.fundingSource === "member" ? (
        <ExpenseReimbursementOption
          room={room}
          memberId={form.paidBy}
          checked={alreadyReimbursed}
          onChange={setAlreadyReimbursed}
        />
      ) : null}
      <View style={styles.section}>
        <BrandText weight="semibold" style={styles.sectionTitle}>
          Category
        </BrandText>
        <View style={styles.categories}>
          {CATEGORIES.map((category) => (
            <Pressable
              key={category}
              accessibilityRole="radio"
              accessibilityState={{ selected: form.category === category }}
              onPress={() => change("category", category)}
              style={[
                styles.category,
                form.category === category && styles.selected,
              ]}
            >
              <BrandText
                style={[
                  styles.categoryText,
                  form.category === category && styles.selectedText,
                ]}
              >
                {categoryLabels[category]}
              </BrandText>
            </Pressable>
          ))}
        </View>
      </View>
      <ExpenseMembers
        room={room}
        selected={form.splitBetween}
        shares={shares}
        onToggle={toggleMember}
        onSelectAll={() =>
          change(
            "splitBetween",
            form.splitBetween.length === room.members.length
              ? []
              : room.members.map((member) => member.id),
          )
        }
        error={errors.splitBetween}
      />
      {errors.form ? (
        <BrandText accessibilityRole="alert" style={styles.error}>
          {errors.form}
        </BrandText>
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={submit}
        style={({ pressed }) => [styles.save, pressed && { opacity: 0.7 }]}
      >
        <BrandIcon name="check" size={20} color="#253B35" />
        <BrandText weight="semibold" style={styles.saveText}>
          Save expense
        </BrandText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 22 },
  title: { fontSize: 24, letterSpacing: -0.8 },
  subtitle: { fontSize: 12, color: "#72786D", lineHeight: 20 },
  room: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    backgroundColor: "#E8EDE1",
    borderRadius: 10,
  },
  roomName: { flex: 1, fontSize: 12 },
  currency: { fontSize: 10, color: "#49674A" },
  amountCard: { gap: 8 },
  hint: { fontSize: 10, lineHeight: 16, color: "#72786D" },
  section: { gap: 12 },
  sectionTitle: { fontSize: 16 },
  payers: { gap: 8 },
  payer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7DD",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  payerName: { fontSize: 12 },
  selected: { backgroundColor: "#E8EEDC", borderColor: "#7E9567" },
  categories: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  category: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E7DD",
    backgroundColor: "#FFFFFF",
  },
  categoryText: { fontSize: 11, color: "#72786D" },
  selectedText: { color: "#38532D" },
  error: { color: "#B33828", fontSize: 11, lineHeight: 18 },
  save: {
    minHeight: 52,
    borderRadius: 10,
    backgroundColor: "#D9F18B",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    borderWidth: 1,
    borderColor: "#BDDA74",
  },
  saveText: { fontSize: 15, color: "#253B35" },
});
