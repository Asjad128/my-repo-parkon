import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable, RefreshControl } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { EarningsChart } from "@/components/EarningsChart";
import { FilterChip } from "@/components/FilterChip";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { mockProviderStats, mockEarningsData } from "@/constants/mockData";

const periods = ["Daily", "Weekly", "Monthly"];

export default function ProviderEarningsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const [activePeriod, setActivePeriod] = useState("Weekly");
  const [refreshing, setRefreshing] = useState(false);

  const handlePeriodPress = (period: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActivePeriod(period);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const currentEarnings = activePeriod === "Daily" 
    ? mockProviderStats.todayEarnings 
    : activePeriod === "Weekly" 
      ? mockProviderStats.weeklyEarnings 
      : mockProviderStats.monthlyEarnings;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.md,
        paddingBottom: insets.bottom + Spacing.xl,
      }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={theme.primary}
        />
      }
    >
      <View style={styles.content}>
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <FilterChip
              key={period}
              label={period}
              selected={activePeriod === period}
              onPress={() => handlePeriodPress(period)}
            />
          ))}
        </View>

        <Animated.View 
          entering={FadeInUp.duration(400)}
          style={[
            styles.totalCard,
            { backgroundColor: theme.primary },
          ]}
        >
          <ThemedText type="small" style={{ color: "rgba(255,255,255,0.8)" }}>
            {activePeriod} Earnings
          </ThemedText>
          <ThemedText type="hero" style={{ color: "#FFFFFF", fontSize: 40 }}>
            ₹{currentEarnings.toLocaleString()}
          </ThemedText>
          <View style={styles.trendRow}>
            <Feather name="trending-up" size={16} color="rgba(255,255,255,0.8)" />
            <ThemedText type="small" style={{ color: "rgba(255,255,255,0.8)", marginLeft: 4 }}>
              +12% from last {activePeriod.toLowerCase().slice(0, -2)}
            </ThemedText>
          </View>
        </Animated.View>

        <EarningsChart data={mockEarningsData.daily} />

        <Animated.View entering={FadeInUp.delay(200).duration(400)}>
          <View style={styles.sectionHeader}>
            <ThemedText type="h3">Payout History</ThemedText>
            <Pressable>
              <ThemedText type="small" style={{ color: theme.primary }}>
                View All
              </ThemedText>
            </Pressable>
          </View>

          {mockEarningsData.payouts.map((payout, index) => (
            <Animated.View
              key={payout.id}
              entering={FadeInRight.delay(300 + index * 100).duration(400)}
              style={[
                styles.payoutCard,
                { backgroundColor: theme.cardBackground },
                !isDark && Shadows.small,
              ]}
            >
              <View style={[styles.payoutIcon, { backgroundColor: theme.success + "20" }]}>
                <Feather name="check-circle" size={18} color={theme.success} />
              </View>
              <View style={styles.payoutInfo}>
                <ThemedText type="body">Bank Transfer</ThemedText>
                <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                  {payout.date.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </ThemedText>
              </View>
              <View style={styles.payoutAmount}>
                <ThemedText type="h4" style={{ color: theme.success }}>
                  +₹{payout.amount.toLocaleString()}
                </ThemedText>
                <View style={[styles.statusBadge, { backgroundColor: theme.success + "20" }]}>
                  <ThemedText type="caption" style={{ color: theme.success }}>
                    Completed
                  </ThemedText>
                </View>
              </View>
            </Animated.View>
          ))}
        </Animated.View>

        <Animated.View 
          entering={FadeInUp.delay(600).duration(400)}
          style={[
            styles.withdrawCard,
            { backgroundColor: theme.cardBackground },
            !isDark && Shadows.small,
          ]}
        >
          <View style={styles.withdrawContent}>
            <View style={[styles.withdrawIcon, { backgroundColor: theme.secondary + "20" }]}>
              <Feather name="download" size={20} color={theme.secondary} />
            </View>
            <View>
              <ThemedText type="body">Available for Withdrawal</ThemedText>
              <ThemedText type="h3" style={{ color: theme.secondary }}>
                ₹{(currentEarnings * 0.3).toLocaleString()}
              </ThemedText>
            </View>
          </View>
          <Pressable
            style={[styles.withdrawButton, { backgroundColor: theme.secondary }]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
          >
            <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
              Withdraw
            </ThemedText>
          </Pressable>
        </Animated.View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  periodSelector: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  totalCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
    alignItems: "center",
  },
  trendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  payoutCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  payoutIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  payoutInfo: {
    flex: 1,
  },
  payoutAmount: {
    alignItems: "flex-end",
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    marginTop: 2,
  },
  withdrawCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.xl,
  },
  withdrawContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  withdrawIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  withdrawButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
});
