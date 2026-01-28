import React, { useState, useEffect } from "react";
import { FlatList, View, StyleSheet, RefreshControl } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInRight } from "react-native-reanimated";

import { LiveBookingCard } from "@/components/LiveBookingCard";
import { EmptyState } from "@/components/EmptyState";
import { FilterChip } from "@/components/FilterChip";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, Shadows, BorderRadius } from "@/constants/theme";
import { mockLiveBookings, LiveBooking } from "@/constants/mockData";

const filters = ["All", "Active", "Completed"];

export default function ProviderLiveBookingsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const [activeFilter, setActiveFilter] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const filteredBookings = mockLiveBookings.filter((booking) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Active") return booking.status === "in_progress";
    if (activeFilter === "Completed") return booking.status === "completed";
    return true;
  });

  const handleFilterPress = (filter: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveFilter(filter);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLastRefresh(new Date());
    setRefreshing(false);
  };

  const activeCount = mockLiveBookings.filter((b) => b.status === "in_progress").length;
  const totalEarnings = mockLiveBookings.reduce((sum, b) => sum + b.amount, 0);

  const renderItem = ({ item, index }: { item: LiveBooking; index: number }) => (
    <Animated.View entering={FadeInRight.delay(index * 100).duration(400)}>
      <LiveBookingCard booking={item} index={index} />
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={filteredBookings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.md,
            paddingBottom: insets.bottom + Spacing.xl,
          },
          filteredBookings.length === 0 && styles.emptyList,
        ]}
        ListHeaderComponent={
          <View style={styles.header}>
            <View 
              style={[
                styles.summaryCard, 
                { backgroundColor: theme.cardBackground },
                !isDark && Shadows.small,
              ]}
            >
              <View style={styles.summaryItem}>
                <View style={[styles.summaryIcon, { backgroundColor: theme.primary + "20" }]}>
                  <Feather name="activity" size={16} color={theme.primary} />
                </View>
                <ThemedText type="h3">{activeCount}</ThemedText>
                <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                  Active Now
                </ThemedText>
              </View>
              <View style={[styles.summaryDivider, { backgroundColor: theme.border }]} />
              <View style={styles.summaryItem}>
                <View style={[styles.summaryIcon, { backgroundColor: theme.success + "20" }]}>
                  <Feather name="dollar-sign" size={16} color={theme.success} />
                </View>
                <ThemedText type="h3">₹{totalEarnings}</ThemedText>
                <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                  Current Session
                </ThemedText>
              </View>
            </View>

            <View style={styles.refreshInfo}>
              <Feather name="clock" size={12} color={theme.textSecondary} />
              <ThemedText type="caption" style={{ color: theme.textSecondary, marginLeft: 4 }}>
                Last updated: {lastRefresh.toLocaleTimeString("en-IN", { 
                  hour: "2-digit", 
                  minute: "2-digit" 
                })}
              </ThemedText>
            </View>

            <View style={styles.filterRow}>
              {filters.map((filter) => (
                <FilterChip
                  key={filter}
                  label={filter}
                  selected={activeFilter === filter}
                  onPress={() => handleFilterPress(filter)}
                />
              ))}
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            image={require("../../../assets/images/empty-live-bookings.png")}
            title="No active bookings"
            description="Your parking lot is currently empty. New bookings will appear here."
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.primary}
          />
        }
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  emptyList: {
    flex: 1,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  summaryCard: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  summaryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  summaryDivider: {
    width: 1,
  },
  refreshInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  filterRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
});
