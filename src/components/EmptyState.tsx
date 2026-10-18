import { Text } from "react-native";
import { Card } from "@/components/Card";

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <Card>
      <Text style={{ fontSize: 18, fontWeight: "600", color: "#173b32" }}>
        {title}
      </Text>
      {description ? (
        <Text style={{ color: "#52665f" }}>{description}</Text>
      ) : null}
    </Card>
  );
}
