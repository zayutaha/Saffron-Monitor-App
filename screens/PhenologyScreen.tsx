import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/constants/theme';
import { generateMockReading, getGrowthStage, type GrowthStage } from '@/utils/mockData';

export default function PhenologyScreen() {
  const { theme } = useTheme();
  const [reading] = useState(() => generateMockReading());
  const [currentStage, setCurrentStage] = useState<GrowthStage>('vegetative');
  
  useEffect(() => {
    setCurrentStage(getGrowthStage(reading.temperature));
  }, [reading.temperature]);
  
  const stages = [
    {
      id: 'vegetative',
      name: 'Vegetative Growth',
      icon: 'wind' as const,
      tempRange: '14-20°C',
      description: 'Leaf and root development period',
      color: '#10B981',
      npk: 'Moderate N (30-50 ppm), P (20-40 ppm), K (150-200 ppm)',
      duration: 'Sep - Oct',
    },
    {
      id: 'flowering',
      name: 'Flowering',
      icon: 'sunrise' as const,
      tempRange: '23-27°C',
      description: 'Saffron flower production',
      color: '#A855F7',
      npk: 'Lower N, Higher K for flower quality',
      duration: 'Oct - Nov',
    },
    {
      id: 'dormancy',
      name: 'Dormancy',
      icon: 'sun' as const,
      tempRange: '25-30°C',
      description: 'Summer rest period',
      color: '#F59E0B',
      npk: 'Minimal fertilization needed',
      duration: 'Jun - Aug',
    },
  ];
  
  const currentStageData = stages.find(s => s.id === currentStage);
  
  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <Text style={[styles.screenTitle, { color: theme.text }]}>Growth Stages</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Temperature-based stage detection
        </Text>
        
        <View style={[styles.currentStageCard, { backgroundColor: theme.cardBackground }]}>
          <View
            style={[
              styles.stageIconContainer,
              { backgroundColor: currentStageData?.color + '1A' },
            ]}
          >
            <Feather name={currentStageData?.icon || 'info'} size={40} color={currentStageData?.color} />
          </View>
          <Text style={[styles.currentStageTitle, { color: theme.text }]}>
            {currentStageData?.name}
          </Text>
          <View style={[styles.currentBadge, { backgroundColor: theme.primary + '1A' }]}>
            <Text style={[styles.currentBadgeText, { color: theme.primary }]}>CURRENT</Text>
          </View>
          <Text style={[styles.tempDetection, { color: theme.textSecondary }]}>
            Detected: {reading.temperature.toFixed(1)}°C
          </Text>
        </View>
        
        <View style={styles.timelineContainer}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Annual Timeline</Text>
          
          {stages.map((stage, index) => {
            const isActive = stage.id === currentStage;
            
            return (
              <View key={stage.id}>
                <View style={styles.timelineItem}>
                  <View style={styles.timelineLeft}>
                    <View
                      style={[
                        styles.timelineDot,
                        {
                          backgroundColor: isActive ? stage.color : theme.backgroundTertiary,
                          borderColor: stage.color,
                          borderWidth: isActive ? 3 : 2,
                        },
                      ]}
                    />
                    {index < stages.length - 1 ? (
                      <View
                        style={[
                          styles.timelineLine,
                          { backgroundColor: theme.backgroundTertiary },
                        ]}
                      />
                    ) : null}
                  </View>
                  
                  <View
                    style={[
                      styles.timelineCard,
                      {
                        backgroundColor: isActive ? stage.color + '0D' : theme.cardBackground,
                        borderColor: isActive ? stage.color : 'transparent',
                        borderWidth: isActive ? 2 : 0,
                      },
                    ]}
                  >
                    <View style={styles.stageHeader}>
                      <Feather name={stage.icon} size={24} color={stage.color} />
                      <Text style={[styles.stageName, { color: theme.text }]}>
                        {stage.name}
                      </Text>
                    </View>
                    <Text style={[styles.stageDuration, { color: theme.textSecondary }]}>
                      {stage.duration}
                    </Text>
                    <Text style={[styles.tempRange, { color: stage.color }]}>
                      Optimal: {stage.tempRange}
                    </Text>
                    <Text style={[styles.stageDescription, { color: theme.textSecondary }]}>
                      {stage.description}
                    </Text>
                    <View style={[styles.npkContainer, { backgroundColor: theme.backgroundSecondary }]}>
                      <Text style={[styles.npkLabel, { color: theme.text }]}>NPK Needs:</Text>
                      <Text style={[styles.npkText, { color: theme.textSecondary }]}>
                        {stage.npk}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
        
        <View style={[styles.infoCard, { backgroundColor: theme.cardBackground }]}>
          <Feather name="info" size={20} color={theme.primary} />
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            Growth stage is automatically detected based on current temperature readings. Adjust
            fertilization according to the active stage for optimal saffron yield.
          </Text>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: Spacing.xl,
  },
  currentStageCard: {
    borderRadius: 16,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  stageIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  currentStageTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  currentBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: Spacing.sm,
  },
  currentBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  tempDetection: {
    fontSize: 14,
  },
  timelineContainer: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: Spacing.lg,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: Spacing.lg,
    width: 24,
  },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginVertical: Spacing.xs,
  },
  timelineCard: {
    flex: 1,
    borderRadius: 16,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  stageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  stageName: {
    fontSize: 18,
    fontWeight: '600',
  },
  stageDuration: {
    fontSize: 14,
    marginBottom: Spacing.xs,
  },
  tempRange: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  stageDescription: {
    fontSize: 14,
    marginBottom: Spacing.md,
  },
  npkContainer: {
    padding: Spacing.md,
    borderRadius: 12,
  },
  npkLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  npkText: {
    fontSize: 13,
    lineHeight: 18,
  },
  infoCard: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: Spacing.lg,
    gap: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});
