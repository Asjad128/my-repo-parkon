import React, { useState, useEffect } from "react";
import { View, StyleSheet, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { 
  FadeIn, 
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp } from "@/context/AppContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type ProviderVerificationScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "ProviderVerification">;
};

export default function ProviderVerificationScreen({ navigation }: ProviderVerificationScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const { setProviderVerified } = useApp();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"verifying" | "approved" | "rejected">("verifying");

  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 2000 }),
      -1,
      false
    );
  }, []);

  useEffect(() => {
    if (status !== "verifying") return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus("approved");
          setProviderVerified(true);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [status]);

  const spinStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const handleContinue = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.reset({
      index: 0,
      routes: [{ name: "ProviderMain" }],
    });
  };

  const confidenceLevel = Math.min(Math.round(progress), 100);
  const confidenceColor = confidenceLevel >= 80 
    ? theme.success 
    : confidenceLevel >= 60 
      ? theme.warning 
      : theme.textSecondary;

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + Spacing["3xl"] }]}>
      <Animated.View entering={FadeIn.duration(500)} style={styles.header}>
        <Image
          source={require("../../../assets/images/verification-pending.png")}
          style={styles.illustration}
          resizeMode="contain"
        />
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(200).duration(500)} style={styles.content}>
        {status === "verifying" ? (
          <>
            <View style={styles.loaderContainer}>
              <Animated.View style={[styles.loader, spinStyle]}>
                <Feather name="loader" size={32} color={theme.primary} />
              </Animated.View>
            </View>
            <ThemedText type="h1" style={styles.title}>
              Verifying Your Details
            </ThemedText>
            <ThemedText type="body" style={[styles.description, { color: theme.textSecondary }]}>
              Our AI is reviewing your parking information. This usually takes a few seconds.
            </ThemedText>
          </>
        ) : status === "approved" ? (
          <>
            <View style={[styles.successIcon, { backgroundColor: theme.success + "20" }]}>
              <Feather name="check-circle" size={48} color={theme.success} />
            </View>
            <ThemedText type="h1" style={styles.title}>
              Verification Complete
            </ThemedText>
            <ThemedText type="body" style={[styles.description, { color: theme.textSecondary }]}>
              Congratulations! Your parking space has been verified and is now live.
            </ThemedText>
          </>
        ) : (
          <>
            <View style={[styles.successIcon, { backgroundColor: theme.error + "20" }]}>
              <Feather name="x-circle" size={48} color={theme.error} />
            </View>
            <ThemedText type="h1" style={styles.title}>
              Verification Failed
            </ThemedText>
            <ThemedText type="body" style={[styles.description, { color: theme.textSecondary }]}>
              We couldn't verify your parking details. Please review and resubmit.
            </ThemedText>
          </>
        )}
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.delay(400).duration(500)}
        style={[
          styles.confidenceCard,
          { backgroundColor: theme.cardBackground },
          !isDark && Shadows.medium,
        ]}
      >
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Approval Confidence
        </ThemedText>
        <View style={styles.confidenceRow}>
          <ThemedText type="hero" style={{ color: confidenceColor }}>
            {confidenceLevel}%
          </ThemedText>
          <View style={styles.confidenceMeter}>
            <View
              style={[
                styles.confidenceFill,
                {
                  backgroundColor: confidenceColor,
                  width: `${confidenceLevel}%`,
                },
              ]}
            />
          </View>
        </View>
        <View style={styles.checklistContainer}>
          {[
            { label: "Location verified", done: progress > 20 },
            { label: "Business details validated", done: progress > 40 },
            { label: "Safety compliance checked", done: progress > 60 },
            { label: "Pricing review complete", done: progress > 80 },
          ].map((item, index) => (
            <View key={index} style={styles.checklistItem}>
              <Feather
                name={item.done ? "check-circle" : "circle"}
                size={16}
                color={item.done ? theme.success : theme.textSecondary}
              />
              <ThemedText
                type="small"
                style={{
                  marginLeft: Spacing.sm,
                  color: item.done ? theme.text : theme.textSecondary,
                }}
              >
                {item.label}
              </ThemedText>
            </View>
          ))}
        </View>
      </Animated.View>

      {status === "approved" && (
        <Animated.View 
          entering={FadeInUp.delay(600).duration(500)}
          style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}
        >
          <Button onPress={handleContinue} style={styles.continueButton}>
            Go to Dashboard
          </Button>
        </Animated.View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  illustration: {
    width: 180,
    height: 180,
  },
  content: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  loaderContainer: {
    marginBottom: Spacing.xl,
  },
  loader: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xl,
  },
  title: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  description: {
    textAlign: "center",
    lineHeight: 24,
  },
  confidenceCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
  },
  confidenceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  confidenceMeter: {
    flex: 1,
    height: 8,
    backgroundColor: "rgba(0,0,0,0.1)",
    borderRadius: 4,
    marginLeft: Spacing.lg,
    overflow: "hidden",
  },
  confidenceFill: {
    height: "100%",
    borderRadius: 4,
  },
  checklistContainer: {
    gap: Spacing.sm,
  },
  checklistItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  footer: {
    marginTop: "auto",
    paddingTop: Spacing.lg,
  },
  continueButton: {
    width: "100%",
  },
});
