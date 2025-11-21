import { useState, useEffect } from "react";
import { View, Text, StyleSheet, Pressable, Animated } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import SensorCard from "@/components/SensorCard";
import AIModal from "@/components/AIModal";
import {
  generateMockReading,
  calculateFieldHealthScore,
  getSensorStatus,
  getIdealRange,
  type SensorReading,
} from "@/utils/mockData";

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const [reading, setReading] = useState<SensorReading>(generateMockReading());
  const [healthScore, setHealthScore] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [rotateAnim] = useState(new Animated.Value(0));
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedParameter, setSelectedParameter] = useState({
    name: "",
    value: "",
    range: "",
  });

  useEffect(() => {
    const score = calculateFieldHealthScore(reading);
    setHealthScore(score);
  }, [reading]);

  const handleRefresh = () => {
    setRefreshing(true);

    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      rotateAnim.setValue(0);
      setReading(generateMockReading());
      setLastUpdated(new Date());
      setRefreshing(false);
    });
  };

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const getHealthLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs Attention";
  };

  const getHealthColor = (score: number) => {
    if (score >= 80) return theme.optimal;
    if (score >= 60) return theme.primary;
    if (score >= 40) return theme.warning;
    return theme.critical;
  };

  const handleAskAI = (name: string, value: string, range: string) => {
    setSelectedParameter({ name, value, range });
    setModalVisible(true);
  };

  return (
    <>
      <ScreenScrollView>
        <View style={styles.container}>
          <View
            style={[
              styles.healthCard,
              { backgroundColor: theme.cardBackground },
            ]}
          >
            <Text style={[styles.healthTitle, { color: theme.text }]}>
              Current Field Health Score
            </Text>
            <Text
              style={[
                styles.healthScore,
                { color: getHealthColor(healthScore) },
              ]}
            >
              {healthScore}
            </Text>
            <View
              style={[
                styles.healthBadge,
                { backgroundColor: getHealthColor(healthScore) + "1A" },
              ]}
            >
              <Text
                style={[
                  styles.healthLabel,
                  { color: getHealthColor(healthScore) },
                ]}
              >
                {getHealthLabel(healthScore)}
              </Text>
            </View>
            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBar,
                  {
                    width: `${healthScore}%`,
                    backgroundColor: getHealthColor(healthScore),
                  },
                ]}
              />
            </View>
            <View style={styles.progressLabels}>
              <Text
                style={[styles.progressLabel, { color: theme.textSecondary }]}
              >
                0
              </Text>
              <Text
                style={[styles.progressLabel, { color: theme.textSecondary }]}
              >
                25
              </Text>
              <Text
                style={[styles.progressLabel, { color: theme.textSecondary }]}
              >
                50
              </Text>
              <Text
                style={[styles.progressLabel, { color: theme.textSecondary }]}
              >
                75
              </Text>
              <Text
                style={[styles.progressLabel, { color: theme.textSecondary }]}
              >
                100
              </Text>
            </View>
            <Text style={[styles.lastUpdated, { color: theme.textSecondary }]}>
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Text>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Live Field Data
            </Text>
            <Pressable
              onPress={handleRefresh}
              style={({ pressed }) => [
                styles.headerButton,
                { opacity: pressed ? 0.6 : 1 },
              ]}
              disabled={refreshing}
            >
              <Animated.View style={{ transform: [{ rotate: rotation }] }}>
                <Feather name="refresh-cw" size={20} color={theme.primary} />
              </Animated.View>
            </Pressable>
          </View>

          <View style={styles.grid}>
            <SensorCard
              icon="droplet"
              name="Nitrogen (N)"
              value={`${Math.round(reading.nitrogen)} ppm`}
              idealRange={`${getIdealRange("nitrogen").min}-${getIdealRange("nitrogen").max} ppm`}
              status={getSensorStatus(reading.nitrogen, "nitrogen")}
              onAskAI={() =>
                handleAskAI(
                  "Nitrogen",
                  `${Math.round(reading.nitrogen)} ppm`,
                  `${getIdealRange("nitrogen").min}-${getIdealRange("nitrogen").max} ppm`,
                )
              }
            />

            <SensorCard
              icon="circle"
              name="Phosphorus (P)"
              value={`${Math.round(reading.phosphorus)} ppm`}
              idealRange={`${getIdealRange("phosphorus").min}-${getIdealRange("phosphorus").max} ppm`}
              status={getSensorStatus(reading.phosphorus, "phosphorus")}
              onAskAI={() =>
                handleAskAI(
                  "Phosphorus",
                  `${Math.round(reading.phosphorus)} ppm`,
                  `${getIdealRange("phosphorus").min}-${getIdealRange("phosphorus").max} ppm`,
                )
              }
            />

            <SensorCard
              icon="zap"
              name="Potassium (K)"
              value={`${Math.round(reading.potassium)} ppm`}
              idealRange={`${getIdealRange("potassium").min}-${getIdealRange("potassium").max} ppm`}
              status={getSensorStatus(reading.potassium, "potassium")}
              onAskAI={() =>
                handleAskAI(
                  "Potassium",
                  `${Math.round(reading.potassium)} ppm`,
                  `${getIdealRange("potassium").min}-${getIdealRange("potassium").max} ppm`,
                )
              }
            />

            <SensorCard
              icon="hexagon"
              name="Calcium (Ca)"
              value={`${Math.round(reading.calcium)} ppm`}
              idealRange={`${getIdealRange("calcium").min}-${getIdealRange("calcium").max} ppm`}
              status={getSensorStatus(reading.calcium, "calcium")}
            />

            <SensorCard
              icon="triangle"
              name="Magnesium (Mg)"
              value={`${Math.round(reading.magnesium)} ppm`}
              idealRange={`${getIdealRange("magnesium").min}-${getIdealRange("magnesium").max} ppm`}
              status={getSensorStatus(reading.magnesium, "magnesium")}
            />

            <SensorCard
              icon="thermometer"
              name="Temperature"
              value={`${reading.temperature.toFixed(1)}°C`}
              idealRange={`${getIdealRange("temperature").min}-${getIdealRange("temperature").max}°C`}
              status={getSensorStatus(reading.temperature, "temperature")}
            />

            <SensorCard
              icon="cloud"
              name="Humidity"
              value={`${Math.round(reading.humidity)}%`}
              idealRange={`${getIdealRange("humidity").min}-${getIdealRange("humidity").max}%`}
              status={getSensorStatus(reading.humidity, "humidity")}
            />

            <SensorCard
              icon="activity"
              name="EC (Salinity)"
              value={`${reading.ec.toFixed(2)} dS/m`}
              idealRange={`${getIdealRange("ec").min}-${getIdealRange("ec").max} dS/m`}
              status={getSensorStatus(reading.ec, "ec")}
            />

            <SensorCard
              icon="layers"
              name="Soil Moisture"
              value={`${Math.round(reading.soilMoisture)}%`}
              idealRange={`${getIdealRange("soilMoisture").min}-${getIdealRange("soilMoisture").max}%`}
              status={getSensorStatus(reading.soilMoisture, "soilMoisture")}
            />
          </View>
        </View>
      </ScreenScrollView>

      <AIModal
        visible={modalVisible}
        parameter={selectedParameter.name}
        currentValue={selectedParameter.value}
        idealRange={selectedParameter.range}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  headerButton: {
    padding: Spacing.sm,
    marginRight: Spacing.sm,
  },
  healthCard: {
    borderRadius: 16,
    padding: Spacing.xl,
    alignItems: "center",
    marginBottom: Spacing.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  healthTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  healthScore: {
    fontSize: 64,
    fontWeight: "700",
    marginVertical: Spacing.sm,
  },
  healthBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: Spacing.lg,
  },
  healthLabel: {
    fontSize: 16,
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
  lastUpdated: {
    fontSize: 14,
  },
  sectionHeader: {
    display: "flex",
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    maxWidth: 140,
    fontSize: 20,
    fontWeight: "600",
  },
  grid: {
    gap: Spacing.lg,
  },
});
