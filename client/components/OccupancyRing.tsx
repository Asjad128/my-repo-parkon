import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, { FadeInUp } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";

interface OccupancyRingProps {
  occupied: number;
  total: number;
  index?: number;
}

export function OccupancyRing({ occupied, total, index = 0 }: OccupancyRingProps) {
  const { theme, isDark } = useTheme();
  const percentage = Math.round((occupied / total) * 100);
  
  const size = 80;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 100).duration(400)}
      style={[
        styles.container,
        {
          backgroundColor: theme.cardBackground,
          borderColor: isDark ? theme.border : "transparent",
          borderWidth: isDark ? 1 : 0,
        },
        !isDark && Shadows.small,
      ]}
    >
      <ThemedText type="caption" style={{ color: theme.textSecondary, marginBottom: Spacing.sm }}>
        Live Occupancy
      </ThemedText>
      <View style={styles.ringContainer}>
        <Svg width={size} height={size} style={styles.svg}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={theme.border}
            strokeWidth={strokeWidth}
            fill="none"
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={theme.primary}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        <View style={styles.centerText}>
          <ThemedText type="h2" style={{ color: theme.text }}>
            {percentage}%
          </ThemedText>
        </View>
      </View>
      <View style={styles.legend}>
        <ThemedText type="small" style={{ color: theme.primary }}>
          {occupied}
        </ThemedText>
        <ThemedText type="caption" style={{ color: theme.textSecondary }}>
          {" / "}{total} slots
        </ThemedText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    minWidth: 140,
  },
  ringContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  svg: {
    transform: [{ rotate: "0deg" }],
  },
  centerText: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
});
