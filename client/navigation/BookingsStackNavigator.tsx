import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BookingsScreen from "@/screens/BookingsScreen";
import QRAccessScreen from "@/screens/QRAccessScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type BookingsStackParamList = {
  BookingsList: undefined;
  QRAccess: { bookingId: string };
};

const Stack = createNativeStackNavigator<BookingsStackParamList>();

export default function BookingsStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="BookingsList"
        component={BookingsScreen}
        options={{
          headerTitle: "My Bookings",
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
    </Stack.Navigator>
  );
}
