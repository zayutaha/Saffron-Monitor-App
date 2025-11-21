import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/constants/theme';
import { generateMockReading, generateAlerts, type Alert } from '@/utils/mockData';

export default function MoreScreen() {
  const { theme } = useTheme();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  
  useEffect(() => {
    const reading = generateMockReading();
    const newAlerts = generateAlerts(reading);
    setAlerts(newAlerts);
  }, []);
  
  const criticalCount = alerts.filter(a => a.type === 'critical' && !a.resolved).length;
  const warningCount = alerts.filter(a => a.type === 'warning' && !a.resolved).length;
  const resolvedCount = alerts.filter(a => a.resolved).length;
  
  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <Text style={[styles.screenTitle, { color: theme.text }]}>Alerts & More</Text>
        
        {alerts.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: theme.cardBackground }]}>
            <View style={[styles.iconCircle, { backgroundColor: theme.backgroundSecondary }]}>
              <Feather name="bell-off" size={40} color={theme.textSecondary} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No Active Alerts</Text>
            <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
              Everything looks good for now!
            </Text>
          </View>
        ) : (
          <View style={[styles.alertCard, { backgroundColor: theme.cardBackground }]}>
            <View style={styles.alertHeader}>
              <Feather name="bell" size={24} color={theme.text} />
              <Text style={[styles.alertHeaderText, { color: theme.text }]}>
                Active Alerts ({alerts.length})
              </Text>
            </View>
            
            {alerts.map((alert) => (
              <View
                key={alert.id}
                style={[
                  styles.alertItem,
                  {
                    backgroundColor:
                      alert.type === 'critical'
                        ? theme.critical + '0D'
                        : theme.warning + '0D',
                    borderLeftColor: alert.type === 'critical' ? theme.critical : theme.warning,
                  },
                ]}
              >
                <View style={styles.alertContent}>
                  <Text style={[styles.alertParameter, { color: theme.text }]}>
                    {alert.parameter}
                  </Text>
                  <Text style={[styles.alertMessage, { color: theme.textSecondary }]}>
                    {alert.message}
                  </Text>
                  <Text style={[styles.alertTime, { color: theme.textSecondary }]}>
                    {alert.timestamp.toLocaleTimeString()}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
        
        <View style={styles.summaryContainer}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Alert Summary</Text>
          
          <View style={[styles.summaryCard, { backgroundColor: theme.critical + '0D' }]}>
            <Text style={[styles.summaryNumber, { color: theme.critical }]}>
              {criticalCount}
            </Text>
            <Text style={[styles.summaryLabel, { color: theme.critical }]}>
              Critical Alerts
            </Text>
          </View>
          
          <View style={[styles.summaryCard, { backgroundColor: theme.warning + '0D' }]}>
            <Text style={[styles.summaryNumber, { color: theme.warning }]}>
              {warningCount}
            </Text>
            <Text style={[styles.summaryLabel, { color: theme.warning }]}>Warnings</Text>
          </View>
          
          <View style={[styles.summaryCard, { backgroundColor: theme.optimal + '0D' }]}>
            <Text style={[styles.summaryNumber, { color: theme.optimal }]}>
              {resolvedCount}
            </Text>
            <Text style={[styles.summaryLabel, { color: theme.optimal }]}>Resolved</Text>
          </View>
        </View>
        
        <View style={[styles.infoCard, { backgroundColor: theme.cardBackground }]}>
          <Feather name="info" size={20} color={theme.primary} />
          <View style={styles.infoContent}>
            <Text style={[styles.infoTitle, { color: theme.text }]}>About Field Monitor</Text>
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              This app monitors 9 critical parameters for saffron cultivation. Alerts are
              generated when readings fall outside optimal ranges for Crocus sativus.
            </Text>
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              For AI recommendations, provide your OpenAI API key to receive personalized
              fertilization advice.
            </Text>
          </View>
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
    marginBottom: Spacing.xl,
  },
  emptyCard: {
    borderRadius: 16,
    padding: Spacing['4xl'],
    alignItems: 'center',
    marginBottom: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: 16,
  },
  alertCard: {
    borderRadius: 16,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  alertHeaderText: {
    fontSize: 18,
    fontWeight: '600',
  },
  alertItem: {
    borderRadius: 12,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderLeftWidth: 4,
  },
  alertContent: {
    gap: Spacing.xs,
  },
  alertParameter: {
    fontSize: 16,
    fontWeight: '600',
  },
  alertMessage: {
    fontSize: 14,
    lineHeight: 20,
  },
  alertTime: {
    fontSize: 12,
  },
  summaryContainer: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: Spacing.lg,
  },
  summaryCard: {
    borderRadius: 16,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  summaryNumber: {
    fontSize: 48,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: '600',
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
  infoContent: {
    flex: 1,
    gap: Spacing.sm,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
