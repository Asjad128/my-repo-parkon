import React from "react";
import { View, StyleSheet, ScrollView, Pressable, Dimensions, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { mockParkingSpots } from "@/constants/mockData";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";

let MapView: any = null;
let Marker: any = null;
let PROVIDER_GOOGLE: any = null;

if (Platform.OS !== "web") {
  const maps = require("react-native-maps");
  MapView = maps.default;
  Marker = maps.Marker;
  PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
}

const { width } = Dimensions.get("window");

type SpotDetailScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "SpotDetail">;
  route: RouteProp<HomeStackParamList, "SpotDetail">;
};

export default function SpotDetailScreen({ navigation, route }: SpotDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  
  const spot = mockParkingSpots.find((s) => s.id === route.params.spotId);

  if (!spot) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Spot not found</ThemedText>
      </View>
    );
  }

  const handleBook = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("Booking", { spotId: spot.id });
  };

  const availabilityColor = spot.available > 10 ? theme.primary : spot.available > 0 ? theme.warning : theme.error;

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: headerHeight, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeIn.duration(400)} style={styles.mapContainer}>
          {Platform.OS === "web" ? (
            <View style={[styles.webMapFallback, { backgroundColor: theme.backgroundSecondary }]}>
              <Feather name="map-pin" size={32} color={theme.primary} />
              <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.sm }}>
                {spot.address}
              </ThemedText>
            </View>
          ) : MapView ? (
            <MapView
              style={styles.map}
              provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
              initialRegion={{
                latitude: spot.latitude,
                longitude: spot.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
              scrollEnabled={false}
              zoomEnabled={false}
            >
              <Marker coordinate={{ latitude: spot.latitude, longitude: spot.longitude }}>
                <View style={[styles.marker, { backgroundColor: theme.primary }]}>
                  <Feather name="map-pin" size={16} color="#FFFFFF" />
                </View>
              </Marker>
            </MapView>
          ) : null}
        </Animated.View>

        <View style={styles.content}>
          <Animated.View entering={FadeInUp.delay(100).duration(400)}>
            <View style={styles.titleRow}>
              <View style={styles.titleInfo}>
                <ThemedText type="h1">{spot.name}</ThemedText>
                <View style={styles.ratingRow}>
                  <Feather name="star" size={16} color={theme.premium} />
                  <ThemedText type="body" style={{ marginLeft: 4 }}>
                    {spot.rating}
                  </ThemedText>
                  <ThemedText type="small" style={{ color: theme.textSecondary, marginLeft: 4 }}>
                    ({spot.reviewCount} reviews)
                  </ThemedText>
                </View>
              </View>
              <View style={styles.priceContainer}>
                <ThemedText type="hero" style={{ color: theme.primary }}>
                  ₹{spot.pricePerHour}
                </ThemedText>
                <ThemedText type="caption" style={{ color: theme.textSecondary }}>/hour</ThemedText>
              </View>
            </View>

            <Pressable style={styles.addressRow}>
              <Feather name="map-pin" size={16} color={theme.textSecondary} />
              <ThemedText type="body" style={[styles.address, { color: theme.textSecondary }]}>
                {spot.address}
              </ThemedText>
              <Feather name="navigation" size={16} color={theme.primary} />
            </Pressable>
          </Animated.View>

          <Animated.View 
            entering={FadeInUp.delay(200).duration(400)} 
            style={[
              styles.statsCard, 
              { backgroundColor: theme.cardBackground },
              !isDark && Shadows.small,
            ]}
          >
            <View style={styles.statItem}>
              <View style={[styles.availabilityDot, { backgroundColor: availabilityColor }]} />
              <ThemedText type="h3" style={{ color: availabilityColor }}>
                {spot.available}
              </ThemedText>
              <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                Available
              </ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <View style={styles.statItem}>
              <ThemedText type="h3">{spot.total}</ThemedText>
              <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                Total Slots
              </ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <View style={styles.statItem}>
              <ThemedText type="h3">{spot.distance}</ThemedText>
              <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                km away
              </ThemedText>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(400)}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              Safety Features
            </ThemedText>
            <View style={styles.featuresGrid}>
              {spot.hasCCTV && (
                <View style={[styles.featureItem, { backgroundColor: theme.secondary + "15" }]}>
                  <View style={[styles.featureIcon, { backgroundColor: theme.secondary + "30" }]}>
                    <Feather name="video" size={18} color={theme.secondary} />
                  </View>
                  <ThemedText type="small">CCTV</ThemedText>
                </View>
              )}
              {spot.hasGuard && (
                <View style={[styles.featureItem, { backgroundColor: theme.secondary + "15" }]}>
                  <View style={[styles.featureIcon, { backgroundColor: theme.secondary + "30" }]}>
                    <Feather name="shield" size={18} color={theme.secondary} />
                  </View>
                  <ThemedText type="small">Security</ThemedText>
                </View>
              )}
              {spot.hasLighting && (
                <View style={[styles.featureItem, { backgroundColor: theme.secondary + "15" }]}>
                  <View style={[styles.featureIcon, { backgroundColor: theme.secondary + "30" }]}>
                    <Feather name="sun" size={18} color={theme.secondary} />
                  </View>
                  <ThemedText type="small">Lighting</ThemedText>
                </View>
              )}
              {spot.hasEV && (
                <View style={[styles.featureItem, { backgroundColor: theme.primary + "15" }]}>
                  <View style={[styles.featureIcon, { backgroundColor: theme.primary + "30" }]}>
                    <Feather name="zap" size={18} color={theme.primary} />
                  </View>
                  <ThemedText type="small">EV Charging</ThemedText>
                </View>
              )}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(400).duration(400)}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              Operating Hours
            </ThemedText>
            <View style={styles.hoursRow}>
              <Feather name="clock" size={16} color={theme.textSecondary} />
              <ThemedText type="body" style={{ marginLeft: Spacing.sm }}>
                {spot.openTime} - {spot.closeTime}
              </ThemedText>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(500).duration(400)}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              Parking Rules
            </ThemedText>
            {spot.rules.map((rule, index) => (
              <View key={index} style={styles.ruleItem}>
                <View style={[styles.ruleBullet, { backgroundColor: theme.primary }]} />
                <ThemedText type="body" style={{ flex: 1 }}>
                  {rule}
                </ThemedText>
              </View>
            ))}
          </Animated.View>
        </View>
      </ScrollView>

      <Animated.View 
        entering={FadeInUp.delay(600).duration(400)}
        style={[
          styles.footer, 
          { 
            backgroundColor: theme.backgroundRoot,
            paddingBottom: insets.bottom + Spacing.md,
          }
        ]}
      >
        <Button onPress={handleBook} style={styles.bookButton}>
          Book Now - ₹{spot.pricePerHour}/hr
        </Button>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  mapContainer: {
    height: 180,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
  webMapFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  marker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    padding: Spacing.lg,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  titleInfo: {
    flex: 1,
    marginRight: Spacing.lg,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
  priceContainer: {
    alignItems: "flex-end",
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  address: {
    flex: 1,
    marginHorizontal: Spacing.sm,
  },
  statsCard: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: Spacing.xs,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  hoursRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  ruleItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  ruleBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: Spacing.sm,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
  bookButton: {
    width: "100%",
  },
});
