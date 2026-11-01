import { BrandText } from "@/components/brand/BrandText";
import { SectionHeading } from "@/components/dashboard/DashboardUI";
import { MemberContributions } from "@/components/dashboard/MemberContributions";
import { colors } from "@/constants/colors";
import type { Room } from "@/types/room";
import { StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";
import { dashboardEnter } from "../animations";
import type { DashboardSummary } from "../calculations";

type DashboardContributionsProps = {
  room: Room;
  summary: DashboardSummary;
  onMembers: () => void;
  onRecord: (memberId?: string) => void;
};

export function DashboardContributions({
  room, summary, onMembers, onRecord,
}: DashboardContributionsProps) {
  return (
    <Animated.View entering={dashboardEnter(200)}>
      <SectionHeading
        title="Everyone’s share"
        action={`All ${room.members.length}`}
        onPress={onMembers}
      />
      <View style={styles.contributionProgress}>
        <BrandText style={styles.progressLabel}>
          {summary.paidCount} of {room.members.length} have covered their
          contribution
        </BrandText>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${(summary.paidCount / room.members.length) * 100}%`,
              },
            ]}
          />
        </View>
      </View>
      <MemberContributions
        members={summary.members}
        currency={room.currency}
        limit={3}
        onSelect={onRecord}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  contributionProgress: { gap: 9, marginBottom: 13 },
  progressLabel: { fontSize: 10, color: colors.muted },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E6E2D8",
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#8DA17D", borderRadius: 2 },
});
