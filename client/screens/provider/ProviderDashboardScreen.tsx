import React, { useState } from "react";
import { View, StyleSheet, ScrollView, RefreshControl, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInUp } from "react-native-reanimated";
import { DrawerNavigationProp } from "@react-navigation/drawer";

import { ThemedText } from "@/components/ThemedText";
import { StatCard } from "@/components/StatCard";
import { OccupancyRing } from "@/components/OccupancyRing";
import { LiveBookingCard } from "@/components/LiveBookingCard";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { mockProviderStats, mockLiveBookings } from "@/constants/mockData";
import { ProviderDrawerParamList } from "@/navigation/ProviderDrawerNavigator";

type ProviderDashboardScreenProps = {
  navigation: DrawerNavigationProp<ProviderDrawerParamList, "Dashboard">;
};

export default function ProviderDashboardScreen({ navigation }: ProviderDashboardScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const recentBookings = mockLiveBookings.slice(0, 3);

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
        <Animated.View entering={FadeInUp.delay(100).duration(400)}>
          <ThemedText type="h2" style={styles.greeting}>
            Good Morning
          </ThemedText>
          <ThemedText type="body" style={{ color: theme.textSecondary, marginBottom: Spacing.xl }}>
            Here's your parking overview for today
          </ThemedText>
        </Animated.View>

        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard
              title="Total Slots"
              value={mockProviderStats.totalSlots}
              icon="grid"
              iconColor={theme.secondary}
              index={0}
            />
            <OccupancyRing
              occupied={mockProviderStats.occupiedSlots}
              total={mockProviderStats.totalSlots}
              index={1}
            />
          </View>
          <View style={styles.statsRow}>
            <StatCard
              title="Today's Bookings"
              value={mockProviderStats.todayBookings}
              icon="calendar"
              iconColor={theme.primary}
              index={2}
            />
            <StatCard
              title="Today's Earnings"
              value={`₹${mockProviderStats.todayEarnings.toLocaleString()}`}
              icon="trending-up"
              iconColor={theme.success}
              index={3}
            />
          </View>
        </View>

        <Animated.View entering={FadeInUp.delay(500).duration(400)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText type="h3">Quick Actions</ThemedText>
          </View>
          <View style={styles.actionsGrid}>
            {[
              { icon: "plus-circle" as const, label: "Add Slot", color: theme.primary },
              { icon: "edit-3" as const, label: "Edit Pricing", color: theme.secondary },
              { icon: "download" as const, label: "Reports", color: theme.warning },
              { icon: "settings" as const, label: "Settings", color: theme.textSecondary },
            ].map((action, index) => (
              <Pressable
                key={action.label}
                style={[
                  styles.actionButton,
                  { backgroundColor: theme.cardBackground },
                  !isDark && Shadows.small,
                ]}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <View style={[styles.actionIcon, { backgroundColor: action.color + "20" }]}>
                  <Feather name={action.icon} size={20} color={action.color} />
                </View>
                <ThemedText type="small">{action.label}</ThemedText>
              </Pressable>
            ))}
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(600).duration(400)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText type="h3">Recent Activity</ThemedText>
            <Pressable onPress={() => navigation.navigate("LiveBookings")}>
              <ThemedText type="small" style={{ color: theme.primary }}>
                View All
              </ThemedText>
            </Pressable>
          </View>
          {recentBookings.map((booking, index) => (
            <LiveBookingCard key={booking.id} booking={booking} index={index} />
          ))}
        </Animated.View>

        <Animated.View 
          entering={FadeInUp.delay(700).duration(400)}
          style={[
            styles.earningsSummary,
            { backgroundColor: theme.primary + "15" },
          ]}
        >
          <View style={styles.earningsContent}>
            <Feather name="trending-up" size={24} color={theme.primary} />
            <View style={styles.earningsText}>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                This Week
              </ThemedText>
              <ThemedText type="h2" style={{ color: theme.primary }}>
                ₹{mockProviderStats.weeklyEarnings.toLocaleString()}
              </ThemedText>
            </View>
          </View>
          <Pressable
            style={[styles.earningsButton, { backgroundColor: theme.primary }]}
            onPress={() => navigation.navigate("Earnings")}
          >
            <ThemedText type="small" style={{ color: "#FFFFFF", fontWeight: "600" }}>
              Details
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
  greeting: {
    marginBottom: Spacing.xs,
  },
  statsGrid: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  actionButton: {
    width: "47%",
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  earningsSummary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  earningsContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  earningsText: {
    gap: 2,
  },
  earningsButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
});
