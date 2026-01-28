import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { 
  FadeIn, 
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withSequence,
} from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Rect, G } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { mockBookings } from "@/constants/mockData";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type QRAccessScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "QRAccess">;
  route: RouteProp<HomeStackParamList, "QRAccess">;
};

function SimpleQRCode({ size, color }: { size: number; color: string }) {
  const cellSize = size / 21;
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,1,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,0,1,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,1,0,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,1,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0],
    [1,1,1,0,1,1,1,1,0,0,1,0,1,1,1,0,1,1,0,1,1],
    [0,1,0,1,0,1,0,1,1,0,1,1,0,0,1,1,0,1,1,0,0],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,1,0,0,1,0,1,1,1],
    [0,1,0,0,1,1,0,1,1,0,0,1,1,0,1,1,0,1,0,0,0],
    [1,1,0,1,0,0,1,0,0,1,1,0,0,1,0,0,1,0,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,1,1,1,0,1,0,0,1,0,1,0],
    [1,1,1,1,1,1,1,0,0,1,0,0,1,1,1,0,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,1,1,0,0,0,1,0,1,1,0,0],
    [1,0,1,1,1,0,1,0,1,1,0,0,1,1,1,0,1,0,0,1,1],
    [1,0,1,1,1,0,1,0,0,0,1,1,0,0,1,1,0,1,1,0,0],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,1,0,0,1,0,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,1,0,1,1,0,1,0,0,0],
    [1,1,1,1,1,1,1,0,1,0,1,0,0,1,0,0,1,0,1,1,1],
  ];

  return (
    <Svg width={size} height={size}>
      <G>
        {pattern.map((row, rowIndex) =>
          row.map((cell, colIndex) =>
            cell === 1 ? (
              <Rect
                key={`${rowIndex}-${colIndex}`}
                x={colIndex * cellSize}
                y={rowIndex * cellSize}
                width={cellSize}
                height={cellSize}
                fill={color}
              />
            ) : null
          )
        )}
      </G>
    </Svg>
  );
}

export default function QRAccessScreen({ navigation, route }: QRAccessScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const [timeLeft, setTimeLeft] = useState(7200);
  
  const booking = mockBookings.find((b) => b.status === "active") || mockBookings[0];
  
  const glowOpacity = useSharedValue(0.3);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ),
      -1,
      true
    );

    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.02, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleExit = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("Rating", { bookingId: booking.id });
  };

  return (
    <LinearGradient
      colors={isDark ? ["#1E1E1E", "#0D1F12"] : ["#F5F5F5", "#E8F5E9"]}
      style={[styles.container, { paddingTop: insets.top + Spacing["3xl"] }]}
    >
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <ThemedText type="h1" style={styles.title}>
          Your Parking Pass
        </ThemedText>
        <ThemedText type="body" style={{ color: theme.textSecondary, textAlign: "center" }}>
          Show this QR code at entry/exit
        </ThemedText>
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.delay(200).duration(600)}
        style={[styles.qrContainer, pulseStyle]}
      >
        <Animated.View 
          style={[
            styles.qrGlow,
            { 
              backgroundColor: theme.primary,
              shadowColor: theme.primary,
            },
            glowStyle,
          ]} 
        />
        <View style={[styles.qrCard, { backgroundColor: "#FFFFFF" }]}>
          <SimpleQRCode size={200} color={theme.primary} />
        </View>
        <View style={[styles.qrCode, { backgroundColor: theme.primary }]}>
          <ThemedText type="h4" style={{ color: "#FFFFFF" }}>
            {booking.qrCode}
          </ThemedText>
        </View>
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.delay(400).duration(600)}
        style={styles.timerContainer}
      >
        <Feather name="clock" size={20} color={theme.primary} />
        <ThemedText type="h2" style={[styles.timer, { color: theme.primary }]}>
          {formatTime(timeLeft)}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          remaining
        </ThemedText>
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.delay(600).duration(600)}
        style={[
          styles.detailsCard, 
          { backgroundColor: theme.cardBackground },
          !isDark && Shadows.medium,
        ]}
      >
        <View style={styles.detailRow}>
          <Feather name="map-pin" size={16} color={theme.textSecondary} />
          <View style={styles.detailText}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Location
            </ThemedText>
            <ThemedText type="body">{booking.spotName}</ThemedText>
          </View>
        </View>
        <View style={[styles.detailDivider, { backgroundColor: theme.border }]} />
        <View style={styles.detailRow}>
          <Feather name="truck" size={16} color={theme.textSecondary} />
          <View style={styles.detailText}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Vehicle
            </ThemedText>
            <ThemedText type="body">{booking.vehicleNumber}</ThemedText>
          </View>
        </View>
        <View style={[styles.detailDivider, { backgroundColor: theme.border }]} />
        <View style={styles.detailRow}>
          <Feather name="credit-card" size={16} color={theme.textSecondary} />
          <View style={styles.detailText}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Amount Paid
            </ThemedText>
            <ThemedText type="body" style={{ color: theme.primary }}>
              ₹{booking.totalAmount}
            </ThemedText>
          </View>
        </View>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Button onPress={handleExit} style={styles.exitButton}>
          End Parking Session
        </Button>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  title: {
    marginBottom: Spacing.sm,
  },
  qrContainer: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  qrGlow: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: BorderRadius["2xl"],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 10,
  },
  qrCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  qrCode: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing["2xl"],
    gap: Spacing.sm,
  },
  timer: {
    fontVariant: ["tabular-nums"],
  },
  detailsCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailText: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  detailDivider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  footer: {
    marginTop: "auto",
    paddingTop: Spacing.lg,
  },
  exitButton: {
    width: "100%",
  },
});
