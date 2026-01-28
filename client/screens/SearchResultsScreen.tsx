import React, { useState } from "react";
import { FlatList, View, StyleSheet, Pressable, RefreshControl } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInRight } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ParkingCard } from "@/components/ParkingCard";
import { EmptyState } from "@/components/EmptyState";
import { FilterChip } from "@/components/FilterChip";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { mockParkingSpots, ParkingSpot } from "@/constants/mockData";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type SearchResultsScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "SearchResults">;
};

const filters = ["All", "Nearby", "Low Price", "High Rating", "EV Charging"];

export default function SearchResultsScreen({ navigation }: SearchResultsScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [spots, setSpots] = useState(mockParkingSpots);

  const handleFilterPress = (filter: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveFilter(filter);
    
    let filtered = [...mockParkingSpots];
    switch (filter) {
      case "Nearby":
        filtered = filtered.sort((a, b) => a.distance - b.distance);
        break;
      case "Low Price":
        filtered = filtered.sort((a, b) => a.pricePerHour - b.pricePerHour);
        break;
      case "High Rating":
        filtered = filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "EV Charging":
        filtered = filtered.filter((s) => s.hasEV);
        break;
    }
    setSpots(filtered);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleSpotPress = (spot: ParkingSpot) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate("SpotDetail", { spotId: spot.id });
  };

  const handleBookPress = (spot: ParkingSpot) => {
    navigation.navigate("Booking", { spotId: spot.id });
  };

  const renderItem = ({ item, index }: { item: ParkingSpot; index: number }) => (
    <Animated.View entering={FadeInRight.delay(index * 100).duration(400)}>
      <ParkingCard
        spot={item}
        onPress={() => handleSpotPress(item)}
        onBook={() => handleBookPress(item)}
      />
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={spots}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.md,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        ListHeaderComponent={
          <View style={styles.header}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {spots.length} parking spots found
            </ThemedText>
            <View style={styles.filterRow}>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={filters}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <FilterChip
                    label={item}
                    selected={activeFilter === item}
                    onPress={() => handleFilterPress(item)}
                  />
                )}
                contentContainerStyle={styles.filterList}
              />
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            image={require("../../assets/images/empty-search.png")}
            title="No parking spots found"
            description="Try adjusting your filters or searching in a different area"
            actionLabel="Clear Filters"
            onAction={() => handleFilterPress("All")}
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
  header: {
    marginBottom: Spacing.md,
  },
  filterRow: {
    marginTop: Spacing.md,
    marginHorizontal: -Spacing.lg,
  },
  filterList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
});
