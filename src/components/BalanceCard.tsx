import { Text } from "react-native";
import { Card } from "@/components/Card";
import { formatCurrency } from "@/lib/currency";
import type { Currency } from "@/types/room";

export function BalanceCard({
  name,
  amount,
  currency,
}: {
  name: string;
  amount: number;
  currency: Currency;
}) {
  return (
    <Card>
      <Text style={{ fontWeight: "600" }}>{name}</Text>
      <Text style={{ color: amount < 0 ? "#b42318" : "#087f70" }}>
        {amount === 0
          ? "Settled up"
          : `${amount > 0 ? "Gets back" : "Owes"} ${formatCurrency(Math.abs(amount), currency)}`}
      </Text>
    </Card>
  );
}
