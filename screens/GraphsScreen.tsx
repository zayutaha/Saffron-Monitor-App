import { useState } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { generateHistoricalData } from "@/utils/mockData";

const screenWidth = Dimensions.get("window").width;

export default function GraphsScreen() {
  const { theme } = useTheme();
  const [historicalData] = useState(() => generateHistoricalData(7));

  const chartConfig = {
    backgroundColor: theme.cardBackground,
    backgroundGradientFrom: theme.cardBackground,
    backgroundGradientTo: theme.cardBackground,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(74, 222, 128, ${opacity})`,
    labelColor: (opacity = 1) => {
      const color = theme.textSecondary;
      const hex = color.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    },
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: "4",
      strokeWidth: "2",
    },
  };

  const npkData = {
    labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
    datasets: [
      {
        data: historicalData
          .filter((_, i) => i % 8 === 0)
          .map((d) => d.nitrogen),
        color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
        strokeWidth: 2,
      },
      {
        data: historicalData
          .filter((_, i) => i % 8 === 0)
          .map((d) => d.phosphorus),
        color: (opacity = 1) => `rgba(249, 115, 22, ${opacity})`,
        strokeWidth: 2,
      },
      {
        data: historicalData
          .filter((_, i) => i % 8 === 0)
          .map((d) => d.potassium),
        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
        strokeWidth: 2,
      },
    ],
    legend: ["Nitrogen", "Phosphorus", "Potassium"],
  };

  const moistureData = {
    labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
    datasets: [
      {
        data: historicalData
          .filter((_, i) => i % 8 === 0)
          .map((d) => d.soilMoisture),
        color: (opacity = 1) => `rgba(74, 222, 128, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const temperatureData = {
    labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
    datasets: [
      {
        data: historicalData
          .filter((_, i) => i % 8 === 0)
          .map((d) => d.temperature),
        color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const humidityData = {
    labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
    datasets: [
      {
        data: historicalData
          .filter((_, i) => i % 8 === 0)
          .map((d) => d.humidity),
        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <Text style={[styles.screenTitle, { color: theme.text }]}>
          Sensor Trends
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Historical data visualization
        </Text>

        <View
          style={[styles.chartCard, { backgroundColor: theme.cardBackground }]}
        >
          <Text style={[styles.chartTitle, { color: theme.text }]}>
            NPK Levels Over Time
          </Text>
          <LineChart
            data={npkData}
            width={screenWidth - Spacing.lg * 4}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
            withVerticalLines={false}
            withHorizontalLines={true}
            withDots={true}
            withShadow={false}
          />
        </View>

        <View
          style={[styles.chartCard, { backgroundColor: theme.cardBackground }]}
        >
          <Text style={[styles.chartTitle, { color: theme.text }]}>
            Soil Moisture
          </Text>
          <LineChart
            data={moistureData}
            width={screenWidth - Spacing.lg * 4}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
            withVerticalLines={false}
            withHorizontalLines={true}
            withDots={true}
            withShadow={false}
          />
        </View>

        <View
          style={[styles.chartCard, { backgroundColor: theme.cardBackground }]}
        >
          <Text style={[styles.chartTitle, { color: theme.text }]}>
            Temperature
          </Text>
          <LineChart
            data={temperatureData}
            width={screenWidth - Spacing.lg * 4}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
            withVerticalLines={false}
            withHorizontalLines={true}
            withDots={true}
            withShadow={false}
          />
        </View>

        <View
          style={[styles.chartCard, { backgroundColor: theme.cardBackground }]}
        >
          <Text style={[styles.chartTitle, { color: theme.text }]}>
            Humidity
          </Text>
          <LineChart
            data={humidityData}
            width={screenWidth - Spacing.lg * 4}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
            withVerticalLines={false}
            withHorizontalLines={true}
            withDots={true}
            withShadow={false}
          />
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  screenTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: Spacing.xl,
  },
  chartCard: {
    borderRadius: 16,
    marginBottom: Spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  chartTitle: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  chart: {
    marginVertical: Spacing.sm,
    borderRadius: 16,
  },
});
