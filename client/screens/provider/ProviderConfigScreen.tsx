import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable, Switch } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInUp } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";

export default function ProviderConfigScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();

  const [twoWheelerPrice, setTwoWheelerPrice] = useState("20");
  const [fourWheelerPrice, setFourWheelerPrice] = useState("40");
  const [evPrice, setEvPrice] = useState("50");
  
  const [isOpen, setIsOpen] = useState(true);
  const [openTime, setOpenTime] = useState("06:00");
  const [closeTime, setCloseTime] = useState("23:00");
  
  const [hasCCTV, setHasCCTV] = useState(true);
  const [hasGuard, setHasGuard] = useState(true);
  const [hasLighting, setHasLighting] = useState(true);
  const [hasEV, setHasEV] = useState(true);

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.md,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Animated.View entering={FadeInUp.delay(100).duration(400)}>
            <ThemedText type="h3" style={styles.sectionTitle}>
              Pricing
            </ThemedText>
            <View 
              style={[
                styles.card, 
                { backgroundColor: theme.cardBackground },
                !isDark && Shadows.small,
              ]}
            >
              <View style={styles.priceRow}>
                <View style={styles.priceLabel}>
                  <View style={[styles.priceIcon, { backgroundColor: theme.primary + "20" }]}>
                    <Feather name="smartphone" size={16} color={theme.primary} />
                  </View>
                  <ThemedText type="body">2-Wheeler</ThemedText>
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
              <View style={[styles.divider, { backgroundColor: theme.border }]} />
              <View style={styles.priceRow}>
                <View style={styles.priceLabel}>
                  <View style={[styles.priceIcon, { backgroundColor: theme.primary + "20" }]}>
                    <Feather name="truck" size={16} color={theme.primary} />
                  </View>
                  <ThemedText type="body">4-Wheeler</ThemedText>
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
              <View style={[styles.divider, { backgroundColor: theme.border }]} />
              <View style={styles.priceRow}>
                <View style={styles.priceLabel}>
                  <View style={[styles.priceIcon, { backgroundColor: theme.primary + "20" }]}>
                    <Feather name="battery-charging" size={16} color={theme.primary} />
                  </View>
                  <ThemedText type="body">EV Charging</ThemedText>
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

          <Animated.View entering={FadeInUp.delay(200).duration(400)}>
            <ThemedText type="h3" style={styles.sectionTitle}>
              Operating Hours
            </ThemedText>
            <View 
              style={[
                styles.card, 
                { backgroundColor: theme.cardBackground },
                !isDark && Shadows.small,
              ]}
            >
              <View style={styles.toggleRow}>
                <View style={styles.toggleLabel}>
                  <Feather name="power" size={18} color={isOpen ? theme.success : theme.error} />
                  <ThemedText type="body" style={{ marginLeft: Spacing.md }}>
                    Currently {isOpen ? "Open" : "Closed"}
                  </ThemedText>
                </View>
                <Switch
                  value={isOpen}
                  onValueChange={(value) => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setIsOpen(value);
                  }}
                  trackColor={{ false: theme.border, true: theme.primary + "50" }}
                  thumbColor={isOpen ? theme.primary : theme.textSecondary}
                />
              </View>
              <View style={[styles.divider, { backgroundColor: theme.border }]} />
              <View style={styles.timeRow}>
                <View style={styles.timeInput}>
                  <ThemedText type="small" style={{ color: theme.textSecondary, marginBottom: Spacing.xs }}>
                    Opens At
                  </ThemedText>
                  <View style={[styles.timePicker, { backgroundColor: theme.backgroundSecondary }]}>
                    <Feather name="sun" size={16} color={theme.primary} />
                    <ThemedText type="h4" style={{ marginLeft: Spacing.sm }}>
                      {openTime}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.timeInput}>
                  <ThemedText type="small" style={{ color: theme.textSecondary, marginBottom: Spacing.xs }}>
                    Closes At
                  </ThemedText>
                  <View style={[styles.timePicker, { backgroundColor: theme.backgroundSecondary }]}>
                    <Feather name="moon" size={16} color={theme.secondary} />
                    <ThemedText type="h4" style={{ marginLeft: Spacing.sm }}>
                      {closeTime}
                    </ThemedText>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(400)}>
            <ThemedText type="h3" style={styles.sectionTitle}>
              Safety Features
            </ThemedText>
            <View 
              style={[
                styles.card, 
                { backgroundColor: theme.cardBackground },
                !isDark && Shadows.small,
              ]}
            >
              {[
                { key: "cctv", icon: "video" as const, label: "CCTV Surveillance", value: hasCCTV, setter: setHasCCTV },
                { key: "guard", icon: "shield" as const, label: "Security Guard", value: hasGuard, setter: setHasGuard },
                { key: "light", icon: "sun" as const, label: "Proper Lighting", value: hasLighting, setter: setHasLighting },
                { key: "ev", icon: "battery-charging" as const, label: "EV Charging", value: hasEV, setter: setHasEV },
              ].map((feature, index) => (
                <React.Fragment key={feature.key}>
                  {index > 0 && <View style={[styles.divider, { backgroundColor: theme.border }]} />}
                  <View style={styles.toggleRow}>
                    <View style={styles.toggleLabel}>
                      <View style={[styles.featureIcon, { backgroundColor: theme.secondary + "20" }]}>
                        <Feather name={feature.icon} size={16} color={theme.secondary} />
                      </View>
                      <ThemedText type="body">{feature.label}</ThemedText>
                    </View>
                    <Switch
                      value={feature.value}
                      onValueChange={(value) => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        feature.setter(value);
                      }}
                      trackColor={{ false: theme.border, true: theme.primary + "50" }}
                      thumbColor={feature.value ? theme.primary : theme.textSecondary}
                    />
                  </View>
                </React.Fragment>
              ))}
            </View>
          </Animated.View>
        </View>
      </ScrollView>

      <Animated.View 
        entering={FadeInUp.delay(400).duration(400)}
        style={[
          styles.footer, 
          { 
            backgroundColor: theme.backgroundRoot,
            paddingBottom: insets.bottom + Spacing.md,
          }
        ]}
      >
        <Button onPress={handleSave} disabled={isSaving} style={styles.saveButton}>
          {isSaving ? "Saving..." : "Save Changes"}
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
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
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
  priceIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  priceInputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  priceInputWrapper: {
    width: 60,
    marginHorizontal: Spacing.xs,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggleLabel: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeRow: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  timeInput: {
    flex: 1,
  },
  timePicker: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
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
  saveButton: {
    width: "100%",
  },
});
