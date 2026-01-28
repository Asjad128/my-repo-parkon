import React, { useState } from "react";
import { FlatList, View, StyleSheet, RefreshControl } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import * as Haptics from "expo-haptics";
import Animated, { FadeInRight } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

import { BookingCard } from "@/components/BookingCard";
import { EmptyState } from "@/components/EmptyState";
import { FilterChip } from "@/components/FilterChip";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { mockBookings, Booking } from "@/constants/mockData";
import { BookingsStackParamList } from "@/navigation/BookingsStackNavigator";
import { MainTabParamList } from "@/navigation/MainTabNavigator";

type BookingsScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<BookingsStackParamList, "BookingsList">,
  BottomTabNavigationProp<MainTabParamList>
>;

interface BookingsScreenProps {
  navigation: BookingsScreenNavigationProp;
}

const filters = ["All", "Active", "Completed"];

export default function BookingsScreen({ navigation }: BookingsScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = useState("All");
  const [refreshing, setRefreshing] = useState(false);

  const filteredBookings = mockBookings.filter((booking) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Active") return booking.status === "active";
    if (activeFilter === "Completed") return booking.status === "completed";
    return true;
  });

  const handleFilterPress = (filter: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveFilter(filter);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleBookingPress = (booking: Booking) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (booking.status === "active") {
      navigation.navigate("QRAccess", { bookingId: booking.id });
    }
  };

  const renderItem = ({ item, index }: { item: Booking; index: number }) => (
    <Animated.View entering={FadeInRight.delay(index * 100).duration(400)}>
      <BookingCard booking={item} onPress={() => handleBookingPress(item)} />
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
            paddingBottom: tabBarHeight + Spacing.xl,
          },
          filteredBookings.length === 0 && styles.emptyList,
        ]}
        ListHeaderComponent={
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
        }
        ListEmptyComponent={
          <EmptyState
            image={require("../../assets/images/empty-bookings.png")}
            title="No bookings yet"
            description="Your parking history will appear here once you book a spot"
            actionLabel="Find Parking"
            onAction={() => navigation.navigate("HomeTab")}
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
  filterRow: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
});
