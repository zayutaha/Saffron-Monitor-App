import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import type { SensorStatus } from '@/utils/mockData';

type StatusBadgeProps = {
  status: SensorStatus;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { theme } = useTheme();
  
  const getStatusColor = () => {
    switch (status) {
      case 'optimal':
        return theme.optimal;
      case 'high':
        return theme.high;
      case 'low':
        return theme.low;
      default:
        return theme.textSecondary;
    }
  };
  
  const statusColor = getStatusColor();
  const label = status.toUpperCase();
  
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: statusColor + '1A',
        },
      ]}
    >
      <Text style={[styles.text, { color: statusColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
