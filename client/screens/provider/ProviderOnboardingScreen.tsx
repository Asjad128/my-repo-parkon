import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInUp } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

let MapView: any = null;
let Marker: any = null;
let PROVIDER_GOOGLE: any = null;

if (Platform.OS !== "web") {
  const maps = require("react-native-maps");
  MapView = maps.default;
  Marker = maps.Marker;
  PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
}

type ProviderOnboardingScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "ProviderOnboarding">;
};

const steps = ["Business Details", "Location", "Parking Setup", "Pricing"];

export default function ProviderOnboardingScreen({ navigation }: ProviderOnboardingScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState("");
  
  const [twoWheelerSlots, setTwoWheelerSlots] = useState("");
  const [fourWheelerSlots, setFourWheelerSlots] = useState("");
  const [evSlots, setEvSlots] = useState("");
  const [hasCCTV, setHasCCTV] = useState(false);
  const [hasGuard, setHasGuard] = useState(false);
  const [hasLighting, setHasLighting] = useState(true);
  
  const [twoWheelerPrice, setTwoWheelerPrice] = useState("20");
  const [fourWheelerPrice, setFourWheelerPrice] = useState("40");
  const [evPrice, setEvPrice] = useState("50");

  const handleMapPress = (e: any) => {
    if (Platform.OS === "web") return;
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setLocation({ lat: latitude, lng: longitude });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    navigation.navigate("ProviderVerification");
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Animated.View entering={FadeInUp.duration(400)}>
            <ThemedText type="h2" style={styles.stepTitle}>
              Business Details
            </ThemedText>
            <ThemedText type="body" style={[styles.stepDescription, { color: theme.textSecondary }]}>
              Tell us about your parking business
            </ThemedText>
            <Input
              label="Business Name"
              placeholder="Enter your business name"
              leftIcon="briefcase"
              value={businessName}
              onChangeText={setBusinessName}
            />
            <Input
              label="Contact Person"
              placeholder="Full name"
              leftIcon="user"
              value={contactName}
              onChangeText={setContactName}
            />
            <Input
              label="Email Address"
              placeholder="business@example.com"
              leftIcon="mail"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </Animated.View>
        );

      case 1:
        return (
          <Animated.View entering={FadeInUp.duration(400)}>
            <ThemedText type="h2" style={styles.stepTitle}>
              Parking Location
            </ThemedText>
            <ThemedText type="body" style={[styles.stepDescription, { color: theme.textSecondary }]}>
              {Platform.OS === "web" 
                ? "Enter your parking address below"
                : "Tap on the map to set your parking location"}
            </ThemedText>
            <View style={styles.mapContainer}>
              {Platform.OS === "web" ? (
                <View style={[styles.webMapFallback, { backgroundColor: theme.backgroundSecondary }]}>
                  <Feather name="map-pin" size={48} color={theme.primary} />
                  <ThemedText type="body" style={{ color: theme.textSecondary, marginTop: Spacing.md }}>
                    Map available in Expo Go
                  </ThemedText>
                </View>
              ) : MapView ? (
                <MapView
                  style={styles.map}
                  provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
                  initialRegion={{
                    latitude: 12.9716,
                    longitude: 77.5946,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                  }}
                  onPress={handleMapPress}
                >
                  {location && (
                    <Marker
                      coordinate={{ latitude: location.lat, longitude: location.lng }}
                    >
                      <View style={[styles.marker, { backgroundColor: theme.primary }]}>
                        <Feather name="map-pin" size={16} color="#FFFFFF" />
                      </View>
                    </Marker>
                  )}
                </MapView>
              ) : null}
            </View>
            <Input
              label="Full Address"
              placeholder="Enter complete address"
              leftIcon="map-pin"
              value={address}
              onChangeText={setAddress}
            />
          </Animated.View>
        );

      case 2:
        return (
          <Animated.View entering={FadeInUp.duration(400)}>
            <ThemedText type="h2" style={styles.stepTitle}>
              Parking Setup
            </ThemedText>
            <ThemedText type="body" style={[styles.stepDescription, { color: theme.textSecondary }]}>
              Configure your parking spaces
            </ThemedText>
            <View style={styles.slotsRow}>
              <View style={styles.slotInput}>
                <Input
                  label="2-Wheeler Slots"
                  placeholder="0"
                  leftIcon="smartphone"
                  keyboardType="number-pad"
                  value={twoWheelerSlots}
                  onChangeText={setTwoWheelerSlots}
                />
              </View>
              <View style={styles.slotInput}>
                <Input
                  label="4-Wheeler Slots"
                  placeholder="0"
                  leftIcon="truck"
                  keyboardType="number-pad"
                  value={fourWheelerSlots}
                  onChangeText={setFourWheelerSlots}
                />
              </View>
            </View>
            <Input
              label="EV Charging Slots"
              placeholder="0"
              leftIcon="battery-charging"
              keyboardType="number-pad"
              value={evSlots}
              onChangeText={setEvSlots}
            />
            <ThemedText type="h4" style={styles.sectionLabel}>
              Safety Features
            </ThemedText>
            <View style={styles.featuresRow}>
              {[
                { key: "cctv", icon: "video" as const, label: "CCTV", value: hasCCTV, setter: setHasCCTV },
                { key: "guard", icon: "shield" as const, label: "Guard", value: hasGuard, setter: setHasGuard },
                { key: "light", icon: "sun" as const, label: "Lighting", value: hasLighting, setter: setHasLighting },
              ].map((feature) => (
                <Pressable
                  key={feature.key}
                  style={[
                    styles.featureOption,
                    {
                      backgroundColor: feature.value ? theme.primary + "15" : theme.backgroundSecondary,
                      borderColor: feature.value ? theme.primary : theme.border,
                    },
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    feature.setter(!feature.value);
                  }}
                >
                  <Feather
                    name={feature.icon}
                    size={20}
                    color={feature.value ? theme.primary : theme.textSecondary}
                  />
                  <ThemedText
                    type="small"
                    style={{
                      marginTop: Spacing.xs,
                      color: feature.value ? theme.primary : theme.text,
                    }}
                  >
                    {feature.label}
                  </ThemedText>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        );

      case 3:
        return (
          <Animated.View entering={FadeInUp.duration(400)}>
            <ThemedText type="h2" style={styles.stepTitle}>
              Set Pricing
            </ThemedText>
            <ThemedText type="body" style={[styles.stepDescription, { color: theme.textSecondary }]}>
              Set hourly rates for each vehicle type
            </ThemedText>
            <View style={[styles.priceCard, { backgroundColor: theme.cardBackground }, !isDark && Shadows.small]}>
              <View style={styles.priceRow}>
                <View style={styles.priceLabel}>
                  <Feather name="smartphone" size={18} color={theme.textSecondary} />
                  <ThemedText type="body" style={{ marginLeft: Spacing.sm }}>
                    2-Wheeler
                  </ThemedText>
                </View>
                <View style={styles.priceInputContainer}>
                  <ThemedText type="h4" style={{ color: theme.primary }}>₹</ThemedText>
                  <View style={styles.priceInputWrapper}>
                    <Input
                      placeholder="20"
                      keyboardType="number-pad"
                      value={twoWheelerPrice}
                      onChangeText={setTwoWheelerPrice}
                    />
                  </View>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>/hr</ThemedText>
                </View>
              </View>
              <View style={[styles.priceDivider, { backgroundColor: theme.border }]} />
              <View style={styles.priceRow}>
                <View style={styles.priceLabel}>
                  <Feather name="truck" size={18} color={theme.textSecondary} />
                  <ThemedText type="body" style={{ marginLeft: Spacing.sm }}>
                    4-Wheeler
                  </ThemedText>
                </View>
                <View style={styles.priceInputContainer}>
                  <ThemedText type="h4" style={{ color: theme.primary }}>₹</ThemedText>
                  <View style={styles.priceInputWrapper}>
                    <Input
                      placeholder="40"
                      keyboardType="number-pad"
                      value={fourWheelerPrice}
                      onChangeText={setFourWheelerPrice}
                    />
                  </View>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>/hr</ThemedText>
                </View>
              </View>
              <View style={[styles.priceDivider, { backgroundColor: theme.border }]} />
              <View style={styles.priceRow}>
                <View style={styles.priceLabel}>
                  <Feather name="battery-charging" size={18} color={theme.textSecondary} />
                  <ThemedText type="body" style={{ marginLeft: Spacing.sm }}>
                    EV Charging
                  </ThemedText>
                </View>
                <View style={styles.priceInputContainer}>
                  <ThemedText type="h4" style={{ color: theme.primary }}>₹</ThemedText>
                  <View style={styles.priceInputWrapper}>
                    <Input
                      placeholder="50"
                      keyboardType="number-pad"
                      value={evPrice}
                      onChangeText={setEvPrice}
                    />
                  </View>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>/hr</ThemedText>
                </View>
              </View>
            </View>
          </Animated.View>
        );

      default:
        return null;
    }
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + Spacing.xl }]}>
      <View style={styles.progressContainer}>
        {steps.map((step, index) => (
          <View key={step} style={styles.progressItem}>
            <View
              style={[
                styles.progressDot,
                {
                  backgroundColor: index <= currentStep ? theme.primary : theme.border,
                },
              ]}
            >
              {index < currentStep ? (
                <Feather name="check" size={12} color="#FFFFFF" />
              ) : (
                <ThemedText type="caption" style={{ color: index === currentStep ? "#FFFFFF" : theme.textSecondary }}>
                  {index + 1}
                </ThemedText>
              )}
            </View>
            {index < steps.length - 1 && (
              <View
                style={[
                  styles.progressLine,
                  { backgroundColor: index < currentStep ? theme.primary : theme.border },
                ]}
              />
            )}
          </View>
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderStepContent()}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.md }]}>
        <View style={styles.buttonRow}>
          {currentStep > 0 && (
            <Pressable
              style={[styles.backButton, { borderColor: theme.border }]}
              onPress={handleBack}
            >
              <Feather name="arrow-left" size={20} color={theme.text} />
            </Pressable>
          )}
          <Button
            onPress={handleNext}
            disabled={isLoading}
            style={[styles.nextButton, currentStep === 0 && styles.fullWidth]}
          >
            {isLoading
              ? "Submitting..."
              : currentStep === steps.length - 1
              ? "Submit for Verification"
              : "Continue"}
          </Button>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  progressItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  progressLine: {
    width: 40,
    height: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing["3xl"],
  },
  stepTitle: {
    marginBottom: Spacing.xs,
  },
  stepDescription: {
    marginBottom: Spacing.xl,
  },
  mapContainer: {
    height: 200,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
    marginBottom: Spacing.lg,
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
  slotsRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  slotInput: {
    flex: 1,
  },
  sectionLabel: {
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  featuresRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  featureOption: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  priceCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  priceLabel: {
    flexDirection: "row",
    alignItems: "center",
  },
  priceInputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  priceInputWrapper: {
    width: 60,
    marginHorizontal: Spacing.xs,
  },
  priceDivider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
  buttonRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  backButton: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  nextButton: {
    flex: 1,
  },
  fullWidth: {
    width: "100%",
  },
});
