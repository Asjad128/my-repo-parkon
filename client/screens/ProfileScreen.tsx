import React from "react";
import { View, StyleSheet, ScrollView, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInRight } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp } from "@/context/AppContext";
import { ProfileStackParamList } from "@/navigation/ProfileStackNavigator";

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, "Profile">;
};

const menuItems = [
  { id: "vehicles", icon: "truck" as const, label: "My Vehicles", badge: "2" },
  { id: "payments", icon: "credit-card" as const, label: "Payment Methods" },
  { id: "favorites", icon: "heart" as const, label: "Favorite Spots" },
  { id: "notifications", icon: "bell" as const, label: "Notifications" },
  { id: "help", icon: "help-circle" as const, label: "Help & Support" },
  { id: "about", icon: "info" as const, label: "About" },
];

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const { user, setAuthState, setUser, userMode, setUserMode } = useApp();

  const handleMenuPress = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleSwitchMode = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setUserMode(userMode === "driver" ? "provider" : "driver");
  };

  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setAuthState("unauthenticated");
    setUser(null);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.md,
        paddingBottom: tabBarHeight + Spacing.xl,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInRight.delay(100).duration(400)} style={styles.profileSection}>
        <View style={[styles.avatar, { backgroundColor: theme.primary + "20" }]}>
          <ThemedText type="hero" style={{ color: theme.primary }}>
            {user?.name?.charAt(0) || "U"}
          </ThemedText>
        </View>
        <ThemedText type="h2" style={styles.userName}>
          {user?.name || "User"}
        </ThemedText>
        <ThemedText type="body" style={{ color: theme.textSecondary }}>
          +91 {user?.phone || "9876543210"}
        </ThemedText>
        <Pressable
          style={[styles.editButton, { borderColor: theme.border }]}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
        >
          <Feather name="edit-2" size={14} color={theme.text} />
          <ThemedText type="small" style={{ marginLeft: Spacing.xs }}>
            Edit Profile
          </ThemedText>
        </Pressable>
      </Animated.View>

      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <Animated.View
            key={item.id}
            entering={FadeInRight.delay(150 + index * 50).duration(400)}
          >
            <Pressable
              style={[
                styles.menuItem,
                { backgroundColor: theme.cardBackground },
                !isDark && Shadows.small,
              ]}
              onPress={() => handleMenuPress(item.id)}
            >
              <View style={[styles.menuIcon, { backgroundColor: theme.primary + "15" }]}>
                <Feather name={item.icon} size={18} color={theme.primary} />
              </View>
              <ThemedText type="body" style={styles.menuLabel}>
                {item.label}
              </ThemedText>
              {item.badge ? (
                <View style={[styles.badge, { backgroundColor: theme.primary }]}>
                  <ThemedText type="caption" style={{ color: "#FFFFFF", fontWeight: "600" }}>
                    {item.badge}
                  </ThemedText>
                </View>
              ) : null}
              <Feather name="chevron-right" size={20} color={theme.textSecondary} />
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <Animated.View entering={FadeInRight.delay(500).duration(400)}>
        <Pressable
          style={[
            styles.switchModeButton,
            { backgroundColor: theme.secondary + "15", borderColor: theme.secondary },
          ]}
          onPress={handleSwitchMode}
        >
          <Feather name="repeat" size={18} color={theme.secondary} />
          <ThemedText type="body" style={{ color: theme.secondary, marginLeft: Spacing.sm }}>
            Switch to Provider Mode
          </ThemedText>
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInRight.delay(550).duration(400)}>
        <Pressable
          style={[styles.logoutButton, { borderColor: theme.error }]}
          onPress={handleLogout}
        >
          <Feather name="log-out" size={18} color={theme.error} />
          <ThemedText type="body" style={{ color: theme.error, marginLeft: Spacing.sm }}>
            Logout
          </ThemedText>
        </Pressable>
      </Animated.View>

      <ThemedText type="caption" style={[styles.version, { color: theme.textSecondary }]}>
        SmartPark v1.0.0
      </ThemedText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileSection: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing["2xl"],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  userName: {
    marginBottom: Spacing.xs,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    marginTop: Spacing.md,
  },
  menuSection: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  menuLabel: {
    flex: 1,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
  },
  switchModeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  version: {
    textAlign: "center",
    marginTop: Spacing.xl,
  },
});
