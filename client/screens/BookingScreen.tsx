import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInUp } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { FilterChip } from "@/components/FilterChip";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { mockParkingSpots } from "@/constants/mockData";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type BookingScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "Booking">;
  route: RouteProp<HomeStackParamList, "Booking">;
};

const vehicleTypes = [
  { id: "2W", label: "2-Wheeler", icon: "smartphone" as const },
  { id: "4W", label: "4-Wheeler", icon: "truck" as const },
  { id: "EV", label: "Electric", icon: "battery-charging" as const },
];

const durations = ["1 hr", "2 hrs", "3 hrs", "4 hrs", "6 hrs", "8 hrs"];

const paymentMethods = [
  { id: "upi", label: "UPI", icon: "smartphone" as const },
  { id: "card", label: "Card", icon: "credit-card" as const },
  { id: "wallet", label: "Wallet", icon: "briefcase" as const },
];

export default function BookingScreen({ navigation, route }: BookingScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  
  const spot = mockParkingSpots.find((s) => s.id === route.params.spotId);
  
  const [vehicleType, setVehicleType] = useState("4W");
  const [duration, setDuration] = useState("2 hrs");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [isLoading, setIsLoading] = useState(false);

  if (!spot) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Spot not found</ThemedText>
      </View>
    );
  }

  const durationHours = parseInt(duration);
  const basePrice = spot.pricePerHour * durationHours;
  const convenienceFee = Math.round(basePrice * 0.05);
  const gst = Math.round(basePrice * 0.18);
  const totalPrice = basePrice + convenienceFee + gst;

  const handlePayment = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsLoading(true);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    navigation.reset({
      index: 0,
      routes: [
        { name: "Home" },
        { name: "QRAccess", params: { bookingId: "new-booking" } },
      ],
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: headerHeight + Spacing.md, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Animated.View 
            entering={FadeInUp.delay(100).duration(400)}
            style={[
              styles.spotCard, 
              { backgroundColor: theme.cardBackground },
              !isDark && Shadows.small,
            ]}
          >
            <View style={[styles.spotIcon, { backgroundColor: theme.primary + "20" }]}>
              <Feather name="map-pin" size={20} color={theme.primary} />
            </View>
            <View style={styles.spotInfo}>
              <ThemedText type="h4">{spot.name}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {spot.address}
              </ThemedText>
            </View>
            <View style={styles.priceTag}>
              <ThemedText type="h4" style={{ color: theme.primary }}>
                ₹{spot.pricePerHour}
              </ThemedText>
              <ThemedText type="caption" style={{ color: theme.textSecondary }}>/hr</ThemedText>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(200).duration(400)}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              Vehicle Type
            </ThemedText>
            <View style={styles.vehicleGrid}>
              {vehicleTypes.map((type) => (
                <Pressable
                  key={type.id}
                  style={[
                    styles.vehicleOption,
                    {
                      backgroundColor: vehicleType === type.id 
                        ? theme.primary + "15" 
                        : theme.cardBackground,
                      borderColor: vehicleType === type.id 
                        ? theme.primary 
                        : theme.border,
                    },
                    !isDark && vehicleType !== type.id && Shadows.small,
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setVehicleType(type.id);
                  }}
                >
                  <Feather 
                    name={type.icon} 
                    size={24} 
                    color={vehicleType === type.id ? theme.primary : theme.textSecondary} 
                  />
                  <ThemedText 
                    type="small" 
                    style={{ 
                      marginTop: Spacing.xs,
                      color: vehicleType === type.id ? theme.primary : theme.text,
                      fontWeight: vehicleType === type.id ? "600" : "400",
                    }}
                  >
                    {type.label}
                  </ThemedText>
                </Pressable>
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(400)}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              Duration
            </ThemedText>
            <View style={styles.durationGrid}>
              {durations.map((d) => (
                <FilterChip
                  key={d}
                  label={d}
                  selected={duration === d}
                  onPress={() => setDuration(d)}
                />
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(400).duration(400)}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              Payment Method
            </ThemedText>
            <View style={styles.paymentOptions}>
              {paymentMethods.map((method) => (
                <Pressable
                  key={method.id}
                  style={[
                    styles.paymentOption,
                    {
                      backgroundColor: paymentMethod === method.id 
                        ? theme.primary + "15" 
                        : theme.cardBackground,
                      borderColor: paymentMethod === method.id 
                        ? theme.primary 
                        : theme.border,
                    },
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setPaymentMethod(method.id);
                  }}
                >
                  <Feather 
                    name={method.icon} 
                    size={20} 
                    color={paymentMethod === method.id ? theme.primary : theme.textSecondary} 
                  />
                  <ThemedText 
                    type="body" 
                    style={{ 
                      marginLeft: Spacing.md,
                      color: paymentMethod === method.id ? theme.primary : theme.text,
                      fontWeight: paymentMethod === method.id ? "600" : "400",
                    }}
                  >
                    {method.label}
                  </ThemedText>
                  <View style={styles.radioOuter}>
                    {paymentMethod === method.id && (
                      <View style={[styles.radioInner, { backgroundColor: theme.primary }]} />
                    )}
                  </View>
                </Pressable>
              ))}
            </View>
          </Animated.View>

          <Animated.View 
            entering={FadeInUp.delay(500).duration(400)}
            style={[
              styles.priceBreakdown, 
              { backgroundColor: theme.cardBackground },
              !isDark && Shadows.small,
            ]}
          >
            <ThemedText type="h4" style={styles.breakdownTitle}>
              Price Breakdown
            </ThemedText>
            <View style={styles.priceRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                Parking ({duration})
              </ThemedText>
              <ThemedText type="body">₹{basePrice}</ThemedText>
            </View>
            <View style={styles.priceRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                Convenience Fee
              </ThemedText>
              <ThemedText type="body">₹{convenienceFee}</ThemedText>
            </View>
            <View style={styles.priceRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                GST (18%)
              </ThemedText>
              <ThemedText type="body">₹{gst}</ThemedText>
            </View>
            <View style={[styles.priceDivider, { backgroundColor: theme.border }]} />
            <View style={styles.priceRow}>
              <ThemedText type="h3">Total</ThemedText>
              <ThemedText type="h2" style={{ color: theme.primary }}>
                ₹{totalPrice}
              </ThemedText>
            </View>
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
        <Button onPress={handlePayment} disabled={isLoading} style={styles.payButton}>
          {isLoading ? "Processing..." : `Pay ₹${totalPrice}`}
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
  content: {
    padding: Spacing.lg,
  },
  spotCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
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
  priceTag: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  vehicleGrid: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  vehicleOption: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
  },
  durationGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  paymentOptions: {
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    marginLeft: "auto",
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  priceBreakdown: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  breakdownTitle: {
    marginBottom: Spacing.md,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  priceDivider: {
    height: 1,
    marginVertical: Spacing.md,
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
  payButton: {
    width: "100%",
  },
});
