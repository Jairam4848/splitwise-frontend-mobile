import { useState } from "react";
import { Text } from "react-native";
import { Button } from "@/components/Button";
import { Choice } from "@/components/Choice";
import { EmptyState } from "@/components/EmptyState";
import { ExpenseCard } from "@/components/ExpenseCard";
import { Input } from "@/components/Input";
import { Screen } from "@/components/Screen";
import { CATEGORIES, type Category } from "@/constants/categories";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { parseCurrency } from "@/lib/currency";
import { validationMessage } from "@/lib/validation";
import { useExpenseStore } from "@/store/expenseStore";
import type { Room } from "@/types/room";

export function ExpensesScreen() {
  const room = useRoom();
  return room ? <ExpenseForm key={room.id} room={room} /> : <RoomNotFound />;
}

function ExpenseForm({ room }: { room: Room }) {
  const allExpenses = useExpenseStore((state) => state.expenses);
  const addExpense = useExpenseStore((state) => state.addExpense);
  const expenses = allExpenses.filter((expense) => expense.roomId === room.id);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(room.members[0].id);
  const [category, setCategory] = useState<Category>("other");
  const [error, setError] = useState("");

  function submit() {
    try {
      addExpense({
        roomId: room.id,
        description,
        amount: parseCurrency(amount),
        paidBy,
        category,
        splitBetween: room.members.map((member) => member.id),
      });
      setDescription("");
      setAmount("");
      setError("");
    } catch (cause) {
      setError(validationMessage(cause));
    }
  }

  return (
    <Screen title="Expenses">
      <Input
        label="Description"
        value={description}
        onChangeText={setDescription}
      />
      <Input
        label={`Amount (${room.currency})`}
        value={amount}
        onChangeText={setAmount}
        keyboardType="decimal-pad"
        placeholder="0.00"
      />
      <Choice
        label="Paid by"
        value={paidBy}
        options={room.members.map((member) => ({
          value: member.id,
          label: member.name,
        }))}
        onChange={setPaidBy}
      />
      <Choice
        label="Category"
        value={category}
        options={CATEGORIES.map((value) => ({ value, label: value }))}
        onChange={(value) => setCategory(value as Category)}
      />
      <Text>
        Split equally between all {room.members.length} current members.
      </Text>
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
      <Button title="Add expense" onPress={submit} />
      {expenses.length ? (
        expenses.map((expense) => (
          <ExpenseCard key={expense.id} expense={expense} room={room} />
        ))
      ) : (
        <EmptyState
          title="No expenses yet"
          description="Add a shared expense above."
        />
      )}
    </Screen>
  );
}
