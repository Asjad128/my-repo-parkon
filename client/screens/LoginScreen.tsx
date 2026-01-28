import React, { useState } from "react";
import { View, StyleSheet, Image, Pressable, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useApp } from "@/context/AppContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Login">;
};

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const { userMode, setUserMode, setAuthState } = useApp();
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async () => {
    if (phone.length < 10) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsLoading(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setAuthState("otp_sent");
    setIsLoading(false);
    navigation.navigate("OTP", { phone });
  };

  const toggleMode = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setUserMode(userMode === "driver" ? "provider" : "driver");
  };

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + Spacing["3xl"] }]}>
      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <ThemedText type="h1" style={styles.title}>
          SmartPark
        </ThemedText>
        <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
          {userMode === "driver" 
            ? "Find & book parking in seconds" 
            : "Manage your parking business"}
        </ThemedText>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(200).duration(500)} style={styles.modeToggle}>
        <Pressable
          onPress={toggleMode}
          style={[
            styles.toggleButton,
            {
              backgroundColor: userMode === "driver" ? theme.primary : theme.backgroundSecondary,
            },
          ]}
        >
          <Feather 
            name="navigation" 
            size={16} 
            color={userMode === "driver" ? "#FFFFFF" : theme.textSecondary} 
          />
          <ThemedText
            type="small"
            style={{
              color: userMode === "driver" ? "#FFFFFF" : theme.textSecondary,
              marginLeft: Spacing.xs,
              fontWeight: userMode === "driver" ? "600" : "400",
            }}
          >
            Driver
          </ThemedText>
        </Pressable>
        <Pressable
          onPress={toggleMode}
          style={[
            styles.toggleButton,
            {
              backgroundColor: userMode === "provider" ? theme.primary : theme.backgroundSecondary,
            },
          ]}
        >
          <Feather 
            name="briefcase" 
            size={16} 
            color={userMode === "provider" ? "#FFFFFF" : theme.textSecondary} 
          />
          <ThemedText
            type="small"
            style={{
              color: userMode === "provider" ? "#FFFFFF" : theme.textSecondary,
              marginLeft: Spacing.xs,
              fontWeight: userMode === "provider" ? "600" : "400",
            }}
          >
            Provider
          </ThemedText>
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(300).duration(500)} style={styles.form}>
        <Input
          label="Phone Number"
          placeholder="Enter your 10-digit number"
          leftIcon="phone"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          maxLength={10}
        />

        <Button 
          onPress={handleSendOTP} 
          disabled={phone.length < 10 || isLoading}
          style={styles.button}
        >
          {isLoading ? "Sending..." : "Get OTP"}
        </Button>

        <View style={styles.divider}>
          <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
          <ThemedText type="caption" style={{ color: theme.textSecondary, marginHorizontal: Spacing.md }}>
            or continue with
          </ThemedText>
          <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
        </View>

        <View style={styles.socialButtons}>
          <Pressable 
            style={[styles.socialButton, { backgroundColor: theme.backgroundSecondary }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
          >
            <Feather name="mail" size={20} color={theme.text} />
          </Pressable>
          {Platform.OS === "ios" && (
            <Pressable 
              style={[styles.socialButton, { backgroundColor: theme.backgroundSecondary }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
            >
              <Feather name="smartphone" size={20} color={theme.text} />
            </Pressable>
          )}
        </View>
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.delay(400).duration(500)} 
        style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}
      >
        <ThemedText type="caption" style={{ color: theme.textSecondary, textAlign: "center" }}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </ThemedText>
      </Animated.View>
    </ThemedView>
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
  logo: {
    width: 80,
    height: 80,
    marginBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.xs,
  },
  subtitle: {
    textAlign: "center",
  },
  modeToggle: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing["3xl"],
  },
  toggleButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  form: {
    flex: 1,
  },
  button: {
    marginTop: Spacing.sm,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: Spacing["2xl"],
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  socialButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.lg,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    paddingTop: Spacing.lg,
  },
});
