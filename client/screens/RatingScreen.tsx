import React, { useState } from "react";
import { View, StyleSheet, Pressable, TextInput, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { FilterChip } from "@/components/FilterChip";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type RatingScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "Rating">;
  route: RouteProp<HomeStackParamList, "Rating">;
};

const quickFeedback = ["Clean", "Safe", "Easy Access", "Good Lighting", "Helpful Staff"];

export default function RatingScreen({ navigation, route }: RatingScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const [rating, setRating] = useState(0);
  const [selectedFeedback, setSelectedFeedback] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStarPress = (star: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setRating(star);
  };

  const toggleFeedback = (item: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedFeedback((prev) =>
      prev.includes(item)
        ? prev.filter((f) => f !== item)
        : [...prev, item]
    );
  };

  const handleSubmit = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    navigation.reset({
      index: 0,
      routes: [{ name: "Main" as any }],
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <Animated.View 
        entering={FadeIn.duration(500)} 
        style={[styles.header, { paddingTop: insets.top + Spacing["3xl"] }]}
      >
        <Image
          source={require("../../assets/images/booking-success.png")}
          style={styles.successImage}
          resizeMode="contain"
        />
        <ThemedText type="h1" style={styles.title}>
          How was your experience?
        </ThemedText>
        <ThemedText type="body" style={{ color: theme.textSecondary, textAlign: "center" }}>
          Your feedback helps us improve
        </ThemedText>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(200).duration(500)} style={styles.content}>
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Pressable
              key={star}
              onPress={() => handleStarPress(star)}
              style={styles.starButton}
            >
              <Feather
                name={star <= rating ? "star" : "star"}
                size={40}
                color={star <= rating ? theme.premium : theme.border}
                style={star <= rating ? { fill: theme.premium } : undefined}
              />
            </Pressable>
          ))}
        </View>

        <ThemedText type="h4" style={styles.sectionTitle}>
          What did you like?
        </ThemedText>
        <View style={styles.feedbackGrid}>
          {quickFeedback.map((item) => (
            <FilterChip
              key={item}
              label={item}
              selected={selectedFeedback.includes(item)}
              onPress={() => toggleFeedback(item)}
            />
          ))}
        </View>

        <ThemedText type="h4" style={styles.sectionTitle}>
          Additional Comments
        </ThemedText>
        <TextInput
          style={[
            styles.commentInput,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
              color: theme.text,
            },
          ]}
          placeholder="Share your experience (optional)"
          placeholderTextColor={theme.textSecondary}
          value={comment}
          onChangeText={setComment}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Button 
          onPress={handleSubmit} 
          disabled={rating === 0 || isSubmitting}
          style={styles.submitButton}
        >
          {isSubmitting ? "Submitting..." : "Submit Feedback"}
        </Button>
        <Pressable 
          onPress={() => navigation.reset({ index: 0, routes: [{ name: "Main" as any }] })}
          style={styles.skipButton}
        >
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            Skip
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  successImage: {
    width: 150,
    height: 150,
    marginBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing["3xl"],
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.md,
    marginBottom: Spacing["3xl"],
  },
  starButton: {
    padding: Spacing.xs,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  feedbackGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  commentInput: {
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    minHeight: 100,
    fontSize: 16,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  submitButton: {
    width: "100%",
    marginBottom: Spacing.md,
  },
  skipButton: {
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
});
