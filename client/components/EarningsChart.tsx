import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";

interface EarningsChartProps {
  data: { date: string; amount: number }[];
}

export function EarningsChart({ data }: EarningsChartProps) {
  const { theme, isDark } = useTheme();
  const maxAmount = Math.max(...data.map((d) => d.amount));
  const chartHeight = 120;

  return (
    <Animated.View
      entering={FadeInUp.duration(400)}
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
      <ThemedText type="h4" style={styles.title}>
        Weekly Earnings
      </ThemedText>
      <View style={styles.chart}>
        {data.map((item, index) => {
          const barHeight = (item.amount / maxAmount) * chartHeight;
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                      backgroundColor: theme.primary,
                    },
                  ]}
                />
              </View>
              <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                {item.date}
              </ThemedText>
            </View>
          );
        })}
      </View>
      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <ThemedText type="caption" style={{ color: theme.textSecondary }}>
            Total
          </ThemedText>
          <ThemedText type="h3" style={{ color: theme.primary }}>
            ₹{data.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}
          </ThemedText>
        </View>
        <View style={styles.summaryItem}>
          <ThemedText type="caption" style={{ color: theme.textSecondary }}>
            Average
          </ThemedText>
          <ThemedText type="h3" style={{ color: theme.text }}>
            ₹{Math.round(data.reduce((sum, d) => sum + d.amount, 0) / data.length).toLocaleString()}
          </ThemedText>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.lg,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 140,
    marginBottom: Spacing.lg,
  },
  barContainer: {
    alignItems: "center",
    flex: 1,
  },
  barWrapper: {
    height: 120,
    justifyContent: "flex-end",
    marginBottom: Spacing.xs,
  },
  bar: {
    width: 24,
    borderRadius: BorderRadius.xs,
    minHeight: 4,
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.1)",
  },
  summaryItem: {
    alignItems: "center",
  },
});
