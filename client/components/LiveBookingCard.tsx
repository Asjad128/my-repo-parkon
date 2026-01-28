import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInRight } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { LiveBooking } from "@/constants/mockData";

interface LiveBookingCardProps {
  booking: LiveBooking;
  index?: number;
}

export function LiveBookingCard({ booking, index = 0 }: LiveBookingCardProps) {
  const { theme, isDark } = useTheme();
  const [duration, setDuration] = useState("");

  useEffect(() => {
    const updateDuration = () => {
      const diff = Date.now() - booking.entryTime.getTime();
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      setDuration(`${hours}h ${minutes}m`);
    };

    updateDuration();
    const interval = setInterval(updateDuration, 60000);
    return () => clearInterval(interval);
  }, [booking.entryTime]);

  const getVehicleIcon = () => {
    switch (booking.vehicleType) {
      case "2W":
        return "smartphone";
      case "EV":
        return "battery-charging";
      default:
        return "truck";
    }
  };

  const getVehicleLabel = () => {
    switch (booking.vehicleType) {
      case "2W":
        return "2-Wheeler";
      case "EV":
        return "Electric";
      default:
        return "4-Wheeler";
    }
  };

  return (
    <Animated.View
      entering={FadeInRight.delay(index * 100).duration(400)}
      style={[
        styles.container,
        {
          backgroundColor: theme.cardBackground,
          borderColor: isDark ? theme.border : "transparent",
          borderWidth: isDark ? 1 : 0,
        },
        !isDark && Shadows.small,
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.vehicleIcon, { backgroundColor: theme.primary + "20" }]}>
          <Feather name={getVehicleIcon()} size={18} color={theme.primary} />
        </View>
        <View style={styles.vehicleInfo}>
          <ThemedText type="h4">{booking.vehicleNumber}</ThemedText>
          <ThemedText type="caption" style={{ color: theme.textSecondary }}>
            {getVehicleLabel()}
          </ThemedText>
        </View>
        <View style={[styles.statusBadge, { 
          backgroundColor: booking.status === "in_progress" ? theme.primary + "20" : theme.secondary + "20" 
        }]}>
          <ThemedText type="caption" style={{ 
            color: booking.status === "in_progress" ? theme.primary : theme.secondary,
            fontWeight: "600"
          }}>
            {booking.status === "in_progress" ? "Active" : "Done"}
          </ThemedText>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Feather name="clock" size={14} color={theme.textSecondary} />
          <ThemedText type="small" style={{ color: theme.textSecondary, marginLeft: 6 }}>
            {duration}
          </ThemedText>
        </View>
        <View style={styles.footerItem}>
          {booking.qrScanned ? (
            <Feather name="check-circle" size={14} color={theme.success} />
          ) : (
            <Feather name="x-circle" size={14} color={theme.warning} />
          )}
          <ThemedText type="small" style={{ 
            color: booking.qrScanned ? theme.success : theme.warning, 
            marginLeft: 6 
          }}>
            {booking.qrScanned ? "QR Verified" : "Pending"}
          </ThemedText>
        </View>
        <ThemedText type="h4" style={{ color: theme.primary, marginLeft: "auto" }}>
          ₹{booking.amount}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  vehicleIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  vehicleInfo: {
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  footerItem: {
    flexDirection: "row",
    alignItems: "center",
  },
});
