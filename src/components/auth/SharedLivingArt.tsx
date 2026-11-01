import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";

const rooms = [colors.orangeLight, colors.sage, colors.lilac, "#EEE4D3"];

export function SharedLivingArt({ compact = false }: { compact?: boolean }) {
  return (
    <View
      pointerEvents="none"
      style={[styles.art, compact && styles.compact]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={styles.backCard} />
      <View style={styles.houseCard}>
        <View style={styles.cardHeader}>
          <View style={styles.pin} />
          <BrandText weight="semibold" style={styles.cardTitle}>
            OUR LITTLE PLACE
          </BrandText>
        </View>
        <View style={styles.floorPlan}>
          {rooms.map((color, index) => (
            <View key={color} style={[styles.room, { backgroundColor: color }]}>
              <BrandIcon
                name={
                  index === 0
                    ? "home"
                    : index === 1
                      ? "basket"
                      : index === 2
                        ? "bolt"
                        : "spark"
                }
                size={15}
                color={
                  index === 0
                    ? colors.orange
                    : index === 1
                      ? colors.sageInk
                      : index === 2
                        ? colors.lilacInk
                        : "#958367"
                }
              />
            </View>
          ))}
        </View>
        <View style={styles.houseLine} />
      </View>
      <View style={styles.sorted}>
        <BrandIcon name="check" size={13} color={colors.card} />
        <BrandText weight="semibold" style={styles.sortedText}>
          Split. Sorted.
        </BrandText>
      </View>
      <Svg width={36} height={32} viewBox="0 0 36 32" style={styles.flourish}>
        <Path
          d="M12 25L6 17M22 17L23 6M29 25L35 20"
          stroke={colors.orangeSoft}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  art: { width: 128, height: 145, transform: [{ rotate: "8deg" }] },
  compact: {
    width: 104,
    height: 135,
    transform: [{ rotate: "8deg" }, { scale: 0.84 }],
    marginRight: -8,
  },
  backCard: {
    position: "absolute",
    top: 14,
    left: 14,
    width: 108,
    height: 116,
    borderRadius: 14,
    backgroundColor: "#EBE1D2",
    transform: [{ rotate: "-15deg" }],
  },
  houseCard: {
    width: 112,
    borderWidth: 1,
    borderColor: "#E1D6C5",
    borderRadius: 14,
    padding: 10,
    backgroundColor: colors.card,
    gap: 10,
  },
  cardHeader: { flexDirection: "row", gap: 4, alignItems: "center" },
  pin: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.orange },
  cardTitle: { fontSize: 5.5, letterSpacing: 1.05, color: colors.muted },
  floorPlan: { flexDirection: "row", gap: 4, flexWrap: "wrap" },
  room: {
    width: 42,
    height: 32,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  houseLine: {
    height: 2,
    width: 42,
    alignSelf: "center",
    backgroundColor: colors.line,
    borderRadius: 1,
  },
  sorted: {
    position: "absolute",
    bottom: 7,
    left: 5,
    paddingVertical: 7,
    paddingHorizontal: 9,
    gap: 4,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.sageInk,
    borderRadius: 8,
    transform: [{ rotate: "-13deg" }],
  },
  sortedText: { color: colors.card, fontSize: 9 },
  flourish: { position: "absolute", top: -24, right: 5 },
});
