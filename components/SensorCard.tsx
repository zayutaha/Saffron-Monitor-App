import { View, Text, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import StatusBadge from "./StatusBadge";
import type { SensorStatus } from "@/utils/mockData";

type SensorCardProps = {
  icon: keyof typeof Feather.glyphMap;
  name: string;
  value: string;
  idealRange: string;
  status: SensorStatus;
  onAskAI?: () => void;
};

export default function SensorCard({
  icon,
  name,
  value,
  idealRange,
  status,
  onAskAI,
}: SensorCardProps) {
  const { theme } = useTheme();
  const getHealthColor = (score: number) => {
    if (score >= 80) return theme.optimal;
    if (score >= 60) return theme.primary;
    if (score >= 40) return theme.warning;
    return theme.critical;
  };
  return (
    <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Feather name={icon} size={20} color={theme.primary} />
        </View>
        <Text style={[styles.name, { color: theme.text }]}>{name}</Text>
      </View>

      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.idealRange, { color: theme.textSecondary }]}>
        Ideal: {idealRange}
      </Text>
      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            {
              width: `${(parseInt(value) / parseInt(idealRange.split("-")[1])) * 100}%`,
              backgroundColor: getHealthColor(
                (parseInt(value) / parseInt(idealRange.split("-")[1])) * 100,
              ),
            },
          ]}
        />
      </View>

      <View style={styles.footer}>
        <StatusBadge status={status} />
        {onAskAI ? (
          <Pressable
            style={({ pressed }) => [
              styles.askButton,
              { backgroundColor: theme.primary, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={onAskAI}
          >
            <Feather name="zap" size={16} color="#FFFFFF" />
            <Text style={styles.askButtonText}>Ask AI</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: Spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    marginRight: Spacing.sm,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  value: {
    fontSize: 32,
    fontWeight: "700",
    marginVertical: Spacing.xs,
  },
  idealRange: {
    fontSize: 14,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  askButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
  },
  askButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  progressBarContainer: {
    width: "100%",
    height: 12,
    backgroundColor: "#E5E7EB",
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: Spacing.sm,
  },
  progressBar: {
    height: "100%",
    borderRadius: 6,
  },
  progressLabels: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  progressLabel: {
    fontSize: 12,
  },
});
