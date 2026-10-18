import { MAX_AMOUNT_MINOR } from "@/constants/config";
import type { Currency } from "@/types/room";

export function formatCurrency(
  amount: number,
  currency: Currency = "INR",
): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(
    amount / 100,
  );
}

export function parseCurrency(value: string): number {
  const input = value.trim();
  if (!/^\d+(\.\d{1,2})?$/.test(input))
    throw new Error("Enter an amount with up to 2 decimal places");
  const [whole, fraction = ""] = input.split(".");
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    amount > MAX_AMOUNT_MINOR
  ) {
    throw new Error("Enter a positive amount within the supported limit");
  }
  return amount;
}
