import { useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { Feather } from ""@expo/vector-icons"";
import { useTheme } from ""@/hooks/useTheme";
import { Spacing } from ""@/constants/theme"";

type AIModalProps = {
  visible: boolean;
  parameter: string;
  currentValue: string;
  idealRange: string;
  onClose: () => void;
  apiKey?: string;
};

export default function AIModal({
  visible,
  parameter,
  currentValue,
  idealRange,
  onClose,
  apiKey,
}: AIModalProps) {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState('"");
  const getRecommendation = async () => {
    if (!apiKey) {
      setRecommendation(
        `To get AI-powered recommendations, please provide your OpenAI API key in the app settings.\n\nFor ${parameter}:\n• Current: ${currentValue}\n• Ideal: ${idealRange}\n\nGeneral advice: Monitor levels regularly and adjust fertilization based on growth stage.`
      );
      return;
    }
    setLoading(true);
    try {
      const OpenAI = (await import("openai")).default;
      const openai = new OpenAI({
        apiKey: apiKey,
      });
      
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content:
              "You are an expert agronomist specializing in saffron (Crocus sativus) cultivation. Provide concise, actionable fertilization and soil management advice.",
          },
          {
            role: "user",
            content: `For saffron cultivation, the ${parameter} level is currently ${currentValue}. The ideal range is ${idealRange}. What specific actions should I take to optimize this parameter?`,
          },
        ],
        max_tokens: 300,
      }); 
      setRecommendation(
        completion.choices[0]?.message?.content ||
          "Unable to generate recommendation."
      );
    } catch (error) {
      setRecommendation(
        "Error connecting to AI service. Please check your API key and try again."
      );
    } finally {
      setLoading(false);
    }
  };
  useState(() => {
    if (visible && !recommendation) {
      getRecommendation();
    }
  });
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <View style={[styles.header, { borderBottomColor: theme.backgroundTertiary }]}>
          <View>
            <Text style={[styles.title, { color: theme.text }]}>
              {parameter} Recommendations
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              AI-powered advice
            </Text>
          </View>
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Feather name="x" size={24} color={theme.text} />
          </Pressable>
        </View>
        
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.primary} />
              <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
                Analyzing field data...
              </Text>
            </View>
          ) : (
            <View style={[styles.recommendationCard, { backgroundColor: theme.cardBackground }]}>
              <Text style={[styles.recommendationText, { color: theme.text }]}>
                {recommendation || "Generating recommendation..."}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  closeButton: {
    padding: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: Spacing.lg,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['5xl'],
  },
  loadingText: {
    marginTop: Spacing.lg,
    fontSize: 16,
  },
  recommendationCard: {
    borderRadius: 16,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  recommendationText: {
    fontSize: 16,
    lineHeight: 24,
  },
});
