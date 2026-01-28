import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { createDrawerNavigator, DrawerContentScrollView, DrawerContentComponentProps } from "@react-navigation/drawer";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";

import ProviderDashboardScreen from "@/screens/provider/ProviderDashboardScreen";
import ProviderLiveBookingsScreen from "@/screens/provider/ProviderLiveBookingsScreen";
import ProviderEarningsScreen from "@/screens/provider/ProviderEarningsScreen";
import ProviderConfigScreen from "@/screens/provider/ProviderConfigScreen";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useApp } from "@/context/AppContext";
import { Spacing, BorderRadius } from "@/constants/theme";

export type ProviderDrawerParamList = {
  Dashboard: undefined;
  LiveBookings: undefined;
  Earnings: undefined;
  Configuration: undefined;
};

const Drawer = createDrawerNavigator<ProviderDrawerParamList>();

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const { user, setUserMode } = useApp();
  const { state, navigation } = props;

  const menuItems = [
    { name: "Dashboard", icon: "grid" as const, label: "Dashboard" },
    { name: "LiveBookings", icon: "activity" as const, label: "Live Bookings" },
    { name: "Earnings", icon: "trending-up" as const, label: "Earnings" },
    { name: "Configuration", icon: "settings" as const, label: "Configuration" },
  ];

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[
        styles.drawerContent,
        { backgroundColor: theme.backgroundRoot },
      ]}
    >
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <ThemedText type="h3">SmartPark Provider</ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {user?.name || "Provider"}
        </ThemedText>
      </View>

      <View style={styles.menu}>
        {menuItems.map((item, index) => {
          const isActive = state.index === index;
          return (
            <Pressable
              key={item.name}
              style={[
                styles.menuItem,
                {
                  backgroundColor: isActive ? theme.primary + "15" : "transparent",
                },
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                navigation.navigate(item.name);
              }}
            >
              <View
                style={[
                  styles.menuIcon,
                  {
                    backgroundColor: isActive ? theme.primary + "30" : theme.backgroundSecondary,
                  },
                ]}
              >
                <Feather
                  name={item.icon}
                  size={18}
                  color={isActive ? theme.primary : theme.textSecondary}
                />
              </View>
              <ThemedText
                type="body"
                style={{
                  color: isActive ? theme.primary : theme.text,
                  fontWeight: isActive ? "600" : "400",
                }}
              >
                {item.label}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Pressable
          style={[styles.switchButton, { backgroundColor: theme.secondary + "15" }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setUserMode("driver");
          }}
        >
          <Feather name="repeat" size={16} color={theme.secondary} />
          <ThemedText type="small" style={{ color: theme.secondary, marginLeft: Spacing.sm }}>
            Switch to Driver Mode
          </ThemedText>
        </Pressable>
      </View>
    </DrawerContentScrollView>
  );
}

export default function ProviderDrawerNavigator() {
  const screenOptions = useScreenOptions({ transparent: false });
  const { theme } = useTheme();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        ...screenOptions,
        headerTintColor: theme.text,
        drawerType: "front",
        drawerStyle: {
          width: 280,
        },
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={ProviderDashboardScreen}
        options={{
          headerTitle: "Dashboard",
        }}
      />
      <Drawer.Screen
        name="LiveBookings"
        component={ProviderLiveBookingsScreen}
        options={{
          headerTitle: "Live Bookings",
        }}
      />
      <Drawer.Screen
        name="Earnings"
        component={ProviderEarningsScreen}
        options={{
          headerTitle: "Earnings & Reports",
        }}
      />
      <Drawer.Screen
        name="Configuration"
        component={ProviderConfigScreen}
        options={{
          headerTitle: "Parking Setup",
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.05)",
    marginBottom: Spacing.lg,
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: Spacing.md,
  },
  menu: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xs,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
  switchButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
});
