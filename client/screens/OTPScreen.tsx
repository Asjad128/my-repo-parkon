import React, { useState, useRef, useEffect } from "react";
import { View, StyleSheet, TextInput, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useApp } from "@/context/AppContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type OTPScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "OTP">;
  route: RouteProp<RootStackParamList, "OTP">;
};

export default function OTPScreen({ navigation, route }: OTPScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const { userMode, setAuthState, setUser } = useApp();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      handleVerify(newOtp.join(""));
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (code: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setUser({
      id: "user-1",
      name: "Test User",
      phone: route.params.phone,
    });
    setAuthState("authenticated");
    setIsLoading(false);
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    if (userMode === "provider") {
      navigation.reset({
        index: 0,
        routes: [{ name: "ProviderOnboarding" }],
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: "Main" }],
      });
    }
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setResendTimer(30);
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + Spacing["3xl"] }]}>
      <Pressable 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Feather name="arrow-left" size={24} color={theme.text} />
      </Pressable>

      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + "20" }]}>
          <Feather name="message-circle" size={32} color={theme.primary} />
        </View>
        <ThemedText type="h1" style={styles.title}>
          Verify OTP
        </ThemedText>
        <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
          Enter the 6-digit code sent to{"\n"}+91 {route.params.phone}
        </ThemedText>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(200).duration(500)} style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputRefs.current[index] = ref)}
            style={[
              styles.otpInput,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: digit ? theme.primary : theme.border,
                color: theme.text,
              },
            ]}
            value={digit}
            onChangeText={(value) => handleOtpChange(value.slice(-1), index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
          />
        ))}
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(300).duration(500)} style={styles.actions}>
        <Button
          onPress={() => handleVerify(otp.join(""))}
          disabled={otp.some((d) => !d) || isLoading}
          style={styles.button}
        >
          {isLoading ? "Verifying..." : "Verify & Continue"}
        </Button>

        <View style={styles.resendContainer}>
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            Didn't receive code?{" "}
          </ThemedText>
          <Pressable onPress={handleResend} disabled={resendTimer > 0}>
            <ThemedText
              type="body"
              style={{
                color: resendTimer > 0 ? theme.textSecondary : theme.primary,
                fontWeight: "600",
              }}
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend"}
            </ThemedText>
          </Pressable>
        </View>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -Spacing.sm,
    marginBottom: Spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  subtitle: {
    textAlign: "center",
    lineHeight: 24,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.sm,
    marginBottom: Spacing["3xl"],
  },
  otpInput: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderRadius: BorderRadius.sm,
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  actions: {
    flex: 1,
  },
  button: {
    marginBottom: Spacing.xl,
  },
  resendContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
