import { HapticTab } from "@/components/haptic-tab";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import React from "react";
// import { AppIcon } from '@/components/ui/AppIcon';
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarLabelStyle: {
          fontFamily: "Zain-Regular",
          fontSize: 16,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "تسبيحة",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="touch-app" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="adkar"
        options={{
          title: "الأذكار",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="quran" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}