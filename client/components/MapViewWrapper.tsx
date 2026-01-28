import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface MapViewWrapperProps {
  children: React.ReactNode;
  style?: any;
}

export function MapViewWrapper({ children, style }: MapViewWrapperProps) {
  const { theme } = useTheme();

  if (Platform.OS === "web") {
    return (
      <View 
        style={[
          styles.webFallback, 
          { backgroundColor: theme.backgroundSecondary },
          style,
        ]}
      >
        <Feather name="map" size={48} color={theme.textSecondary} />
        <ThemedText type="body" style={[styles.webText, { color: theme.textSecondary }]}>
          Map view available in Expo Go
        </ThemedText>
        <ThemedText type="caption" style={{ color: theme.textSecondary, textAlign: "center" }}>
          Scan the QR code to test on your device
        </ThemedText>
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  webFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
  },
  webText: {
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
    textAlign: "center",
  },
});
