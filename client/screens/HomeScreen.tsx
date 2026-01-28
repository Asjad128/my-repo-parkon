import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, Platform, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { 
  FadeInUp, 
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { mockParkingSpots, ParkingSpot } from "@/constants/mockData";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { MainTabParamList } from "@/navigation/MainTabNavigator";

let MapView: any = null;
let Marker: any = null;
let PROVIDER_GOOGLE: any = null;
let Location: any = null;

if (Platform.OS !== "web") {
  const maps = require("react-native-maps");
  MapView = maps.default;
  Marker = maps.Marker;
  PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
  Location = require("expo-location");
}

const { width } = Dimensions.get("window");

type HomeScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, "Home">,
  BottomTabNavigationProp<MainTabParamList>
>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function WebMapFallback({ theme, isDark }: { theme: any; isDark: boolean }) {
  return (
    <View style={[styles.webMap, { backgroundColor: isDark ? "#1a1a2e" : "#e8f4f8" }]}>
      <View style={styles.webMapContent}>
        <Feather name="map" size={64} color={theme.primary} />
        <ThemedText type="h2" style={{ marginTop: Spacing.lg, textAlign: "center" }}>
          SmartPark
        </ThemedText>
        <ThemedText type="body" style={{ color: theme.textSecondary, marginTop: Spacing.sm, textAlign: "center" }}>
          Map view available in Expo Go
        </ThemedText>
        <View style={[styles.webMapGrid, { borderColor: theme.border }]}>
          {mockParkingSpots.slice(0, 4).map((spot) => (
            <View 
              key={spot.id} 
              style={[styles.webMapSpot, { backgroundColor: theme.primary + "20" }]}
            >
              <ThemedText type="small" style={{ color: theme.primary, fontWeight: "600" }}>
                ₹{spot.pricePerHour}/hr
              </ThemedText>
              <ThemedText type="caption" style={{ color: theme.textSecondary }} numberOfLines={1}>
                {spot.name}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const [location, setLocation] = useState<any>(null);
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const [locationPermission, setLocationPermission] = useState<boolean | null>(null);

  const fabScale = useSharedValue(1);
  const fabAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fabScale.value }],
  }));

  useEffect(() => {
    if (Platform.OS !== "web" && Location) {
      (async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        setLocationPermission(status === "granted");
        
        if (status === "granted") {
          const loc = await Location.getCurrentPositionAsync({});
          setLocation(loc);
        }
      })();
    }
  }, []);

  const handleMarkerPress = (spot: ParkingSpot) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedSpot(spot);
  };

  const handleFindParking = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("SearchResults");
  };

  const handleSpotCardPress = () => {
    if (selectedSpot) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      navigation.navigate("SpotDetail", { spotId: selectedSpot.id });
    }
  };

  const handleBookPress = () => {
    if (selectedSpot) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      navigation.navigate("Booking", { spotId: selectedSpot.id });
    }
  };

  const defaultRegion = {
    latitude: 12.9716,
    longitude: 77.5946,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  const darkMapStyle = [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      {Platform.OS === "web" ? (
        <WebMapFallback theme={theme} isDark={isDark} />
      ) : MapView ? (
        <MapView
          style={styles.map}
          provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
          initialRegion={location ? {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          } : defaultRegion}
          showsUserLocation={locationPermission === true}
          showsMyLocationButton={false}
          customMapStyle={isDark ? darkMapStyle : undefined}
        >
          {mockParkingSpots.map((spot) => (
            <Marker
              key={spot.id}
              coordinate={{ latitude: spot.latitude, longitude: spot.longitude }}
              onPress={() => handleMarkerPress(spot)}
            >
              <View style={[
                styles.marker,
                { 
                  backgroundColor: spot.available > 0 ? theme.primary : theme.occupied,
                  borderColor: selectedSpot?.id === spot.id ? theme.text : "transparent",
                  borderWidth: selectedSpot?.id === spot.id ? 2 : 0,
                }
              ]}>
                <ThemedText type="caption" style={{ color: "#FFFFFF", fontWeight: "700" }}>
                  ₹{spot.pricePerHour}
                </ThemedText>
              </View>
            </Marker>
          ))}
        </MapView>
      ) : null}

      <Animated.View 
        entering={FadeInDown.delay(300).duration(500)}
        style={[
          styles.searchBar, 
          { 
            top: insets.top + Spacing.md,
            backgroundColor: theme.mapOverlay,
          },
          Shadows.medium,
        ]}
      >
        <Feather name="search" size={20} color={theme.textSecondary} />
        <Pressable 
          style={styles.searchInput}
          onPress={() => navigation.navigate("SearchResults")}
        >
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            Search for parking...
          </ThemedText>
        </Pressable>
        <Pressable 
          style={[styles.filterButton, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate("SearchResults")}
        >
          <Feather name="sliders" size={18} color="#FFFFFF" />
        </Pressable>
      </Animated.View>

      {Platform.OS !== "web" ? (
        <Pressable
          style={[
            styles.locationButton,
            { 
              top: insets.top + 80,
              backgroundColor: theme.mapOverlay,
            },
            Shadows.small,
          ]}
          onPress={async () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            if (locationPermission && Location) {
              const loc = await Location.getCurrentPositionAsync({});
              setLocation(loc);
            }
          }}
        >
          <Feather name="navigation" size={20} color={theme.primary} />
        </Pressable>
      ) : null}

      {selectedSpot ? (
        <Animated.View 
          entering={FadeInUp.duration(300)}
          style={[
            styles.spotCard,
            { 
              bottom: tabBarHeight + Spacing.xl,
              backgroundColor: theme.mapOverlay,
            },
            Shadows.large,
          ]}
        >
          <Pressable style={styles.spotCardContent} onPress={handleSpotCardPress}>
            <View style={[styles.spotIcon, { backgroundColor: theme.primary + "20" }]}>
              <Feather name="map-pin" size={20} color={theme.primary} />
            </View>
            <View style={styles.spotInfo}>
              <ThemedText type="h4" numberOfLines={1}>{selectedSpot.name}</ThemedText>
              <View style={styles.spotMeta}>
                <Feather name="navigation" size={12} color={theme.textSecondary} />
                <ThemedText type="caption" style={{ color: theme.textSecondary, marginLeft: 4 }}>
                  {selectedSpot.distance} km
                </ThemedText>
                <Feather name="star" size={12} color={theme.premium} style={{ marginLeft: 12 }} />
                <ThemedText type="caption" style={{ color: theme.textSecondary, marginLeft: 4 }}>
                  {selectedSpot.rating}
                </ThemedText>
              </View>
            </View>
            <View style={styles.spotPrice}>
              <ThemedText type="h3" style={{ color: theme.primary }}>
                ₹{selectedSpot.pricePerHour}
              </ThemedText>
              <ThemedText type="caption" style={{ color: theme.textSecondary }}>/hr</ThemedText>
            </View>
          </Pressable>
          <Pressable
            style={[styles.bookNowButton, { backgroundColor: theme.primary }]}
            onPress={handleBookPress}
          >
            <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
              Book Now
            </ThemedText>
          </Pressable>
        </Animated.View>
      ) : null}

      <AnimatedPressable
        onPress={handleFindParking}
        onPressIn={() => { fabScale.value = withSpring(0.95); }}
        onPressOut={() => { fabScale.value = withSpring(1); }}
        style={[
          styles.fab,
          { 
            bottom: tabBarHeight + Spacing.xl,
            backgroundColor: theme.primary,
          },
          Shadows.fab,
          fabAnimatedStyle,
        ]}
      >
        <Feather name="search" size={20} color="#FFFFFF" />
        <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600", marginLeft: Spacing.sm }}>
          Find Parking
        </ThemedText>
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  webMap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  webMapContent: {
    alignItems: "center",
    padding: Spacing.xl,
  },
  webMapGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: Spacing.xl,
    gap: Spacing.md,
    justifyContent: "center",
  },
  webMapSpot: {
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    minWidth: 120,
  },
  searchBar: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.xs,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.lg,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  locationButton: {
    position: "absolute",
    right: Spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  marker: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  spotCard: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  spotCardContent: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  spotIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  spotInfo: {
    flex: 1,
  },
  spotMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
  spotPrice: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  bookNowButton: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  fab: {
    position: "absolute",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
  },
});
