import { Text } from "react-native";
import { Card } from "@/components/Card";
import type { Member } from "@/types/room";

export function MemberCard({ member }: { member: Member }) {
  return (
    <Card>
      <Text style={{ color: "#173b32", fontWeight: "600" }}>{member.name}</Text>
    </Card>
  );
}
