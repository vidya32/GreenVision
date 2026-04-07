import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { clearUser } from "../utils/userStore";

// Screens
import UsersScreen from "./UsersScreen";
import ComplaintsScreen from "./ComplaintsScreen";
import AnalyticsScreen from "./AnalyticsScreen";

const Tab = createBottomTabNavigator();

export default function AdminScreen({ navigation }) {

  const handleLogout = () => {
    clearUser();
    navigation.replace("Auth");
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarActiveTintColor: "#2E7D32",

        // 🔥 LOGOUT BUTTON IN HEADER
        headerRight: () => (
          <TouchableOpacity
            onPress={handleLogout}
            style={{ marginRight: 15 }}
          >
            <Ionicons name="log-out-outline" size={24} color="#D32F2F" />
          </TouchableOpacity>
        ),

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Users") iconName = "people";
          else if (route.name === "Complaints") iconName = "alert-circle";
          else if (route.name === "Analytics") iconName = "stats-chart";

          return <Ionicons name={iconName} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Users" component={UsersScreen} />
      <Tab.Screen name="Complaints" component={ComplaintsScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
    </Tab.Navigator>
  );
}