import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { HeaderButton } from "@react-navigation/elements";

import HomeScreen from "@/screens/HomeScreen";
import SearchResultsScreen from "@/screens/SearchResultsScreen";
import SpotDetailScreen from "@/screens/SpotDetailScreen";
import BookingScreen from "@/screens/BookingScreen";
import QRAccessScreen from "@/screens/QRAccessScreen";
import RatingScreen from "@/screens/RatingScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useTheme } from "@/hooks/useTheme";

export type HomeStackParamList = {
  Home: undefined;
  Search: undefined;
  Filters: undefined;
  SearchResults: undefined;
  SpotDetail: { spotId: string };
  Booking: { spotId: string };
  QRAccess: { bookingId: string };
  Rating: { bookingId: string };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  const screenOptions = useScreenOptions();
  const { theme } = useTheme();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SearchResults"
        component={SearchResultsScreen}
        options={{
          headerTitle: "Find Parking",
        }}
      />
      <Stack.Screen
        name="SpotDetail"
        component={SpotDetailScreen}
        options={{
          headerTitle: "Parking Details",
          headerRight: () => (
            <HeaderButton onPress={() => {}}>
              <Feather name="heart" size={22} color={theme.text} />
            </HeaderButton>
          ),
        }}
      />
      <Stack.Screen
        name="Booking"
        component={BookingScreen}
        options={{
          headerTitle: "Book Parking",
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="QRAccess"
        component={QRAccessScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="Rating"
        component={RatingScreen}
        options={{
          headerShown: false,
          presentation: "modal",
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
}
