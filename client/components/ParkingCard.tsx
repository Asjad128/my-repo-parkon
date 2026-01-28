import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { ParkingSpot } from "@/constants/mockData";

interface ParkingCardProps {
  spot: ParkingSpot;
  onPress?: () => void;
  onBook?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ParkingCard({ spot, onPress, onBook }: ParkingCardProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handleBook = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onBook?.();
  };

  const availabilityColor = spot.available > 10 ? theme.primary : spot.available > 0 ? theme.warning : theme.error;

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        {
          backgroundColor: theme.cardBackground,
          borderColor: isDark ? theme.border : "transparent",
          borderWidth: isDark ? 1 : 0,
        },
        !isDark && Shadows.medium,
        animatedStyle,
      ]}
    >
      <View style={styles.content}>
        <View style={[styles.thumbnail, { backgroundColor: theme.backgroundSecondary }]}>
          <Feather name="map-pin" size={24} color={theme.primary} />
        </View>
        <View style={styles.info}>
          <ThemedText type="h4" numberOfLines={1}>{spot.name}</ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }} numberOfLines={1}>
            {spot.address}
          </ThemedText>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Feather name="navigation" size={12} color={theme.textSecondary} />
              <ThemedText type="caption" style={{ color: theme.textSecondary, marginLeft: 4 }}>
                {spot.distance} km
              </ThemedText>
            </View>
            <View style={styles.metaItem}>
              <Feather name="star" size={12} color={theme.premium} />
              <ThemedText type="caption" style={{ color: theme.textSecondary, marginLeft: 4 }}>
                {spot.rating}
              </ThemedText>
            </View>
            <View style={styles.metaItem}>
              <ThemedText type="h4" style={{ color: theme.primary }}>
                ₹{spot.pricePerHour}
              </ThemedText>
              <ThemedText type="caption" style={{ color: theme.textSecondary }}>/hr</ThemedText>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.safetyIcons}>
          {spot.hasCCTV && (
            <View style={[styles.safetyBadge, { backgroundColor: theme.secondary + "20" }]}>
              <Feather name="video" size={12} color={theme.secondary} />
            </View>
          )}
          {spot.hasGuard && (
            <View style={[styles.safetyBadge, { backgroundColor: theme.secondary + "20" }]}>
              <Feather name="shield" size={12} color={theme.secondary} />
            </View>
          )}
          {spot.hasLighting && (
            <View style={[styles.safetyBadge, { backgroundColor: theme.secondary + "20" }]}>
              <Feather name="sun" size={12} color={theme.secondary} />
            </View>
          )}
          {spot.hasEV && (
            <View style={[styles.safetyBadge, { backgroundColor: theme.primary + "20" }]}>
              <Feather name="zap" size={12} color={theme.primary} />
            </View>
          )}
        </View>
        <View style={styles.availabilityRow}>
          <View style={[styles.availabilityDot, { backgroundColor: availabilityColor }]} />
          <ThemedText type="caption" style={{ color: availabilityColor }}>
            {spot.available} spots
          </ThemedText>
        </View>
      </View>

      <Pressable
        onPress={handleBook}
        style={[styles.bookButton, { backgroundColor: theme.primary }]}
      >
        <ThemedText type="small" style={{ color: "#FFFFFF", fontWeight: "600" }}>
          Book
        </ThemedText>
      </Pressable>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  content: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  info: {
    flex: 1,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
    gap: Spacing.md,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  safetyIcons: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  safetyBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  availabilityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  bookButton: {
    position: "absolute",
    right: Spacing.lg,
    top: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
});
