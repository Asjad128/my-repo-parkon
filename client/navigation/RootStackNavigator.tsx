import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "@/screens/LoginScreen";
import OTPScreen from "@/screens/OTPScreen";
import MainTabNavigator from "@/navigation/MainTabNavigator";
import ProviderOnboardingScreen from "@/screens/provider/ProviderOnboardingScreen";
import ProviderVerificationScreen from "@/screens/provider/ProviderVerificationScreen";
import ProviderDrawerNavigator from "@/navigation/ProviderDrawerNavigator";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useApp } from "@/context/AppContext";

export type RootStackParamList = {
  Login: undefined;
  OTP: { phone: string };
  Main: undefined;
  ProviderOnboarding: undefined;
  ProviderVerification: undefined;
  ProviderMain: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();
  const { authState, userMode, isProviderVerified } = useApp();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {authState !== "authenticated" ? (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="OTP"
            component={OTPScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : userMode === "provider" ? (
        isProviderVerified ? (
          <Stack.Screen
            name="ProviderMain"
            component={ProviderDrawerNavigator}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="ProviderOnboarding"
              component={ProviderOnboardingScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ProviderVerification"
              component={ProviderVerificationScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ProviderMain"
              component={ProviderDrawerNavigator}
              options={{ headerShown: false }}
            />
          </>
        )
      ) : (
        <Stack.Screen
          name="Main"
          component={MainTabNavigator}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
}
