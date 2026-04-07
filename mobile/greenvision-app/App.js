import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";

// Screens
import HomeScreen from "./screens/HomeScreen";
import WasteClassifier from "./screens/WasteClassifier";
import DumpReport from "./screens/DumpReport";
import BinLocator from "./screens/BinLocator";
import TrendAnalysis from "./screens/TrendAnalysis";
import ChatbotScreen from "./screens/ChatbotScreen";
import MyReports from "./screens/MyReports";
import AllBinsMap from "./screens/AllBinsMap";
import AuthScreen from "./screens/AuthScreen";
import ProfileScreen from "./screens/ProfileScreen";
import AdminScreen from "./screens/AdminScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


// 🔥 Bottom Tabs
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          height: 60,
          paddingBottom: 5
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") iconName = "home";
          else if (route.name === "Classify") iconName = "scan";
          else if (route.name === "Complain") iconName = "alert-circle";
          else if (route.name === "Bins") iconName = "location";
          else if (route.name === "Trend") iconName = "stats-chart";
          else if (route.name === "Profile") iconName = "person";

          return <Ionicons name={iconName} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Classify" component={WasteClassifier} />

      {/* ✅ NO USER PASSING */}
      <Tab.Screen name="Complain" component={DumpReport} />

      <Tab.Screen name="Bins" component={BinLocator} />
      <Tab.Screen name="Trend" component={TrendAnalysis} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}


// 🔥 Main App
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Auth">

  {/* 🔐 LOGIN */}
  <Stack.Screen
    name="Auth"
    component={AuthScreen}
    options={{ headerShown: false }}
  />

  {/* 🔥 ADD ADMIN SCREEN HERE */}
  <Stack.Screen
    name="Admin"
    component={AdminScreen}
    options={{ headerShown: false }}
  />

  {/* MAIN APP */}
  <Stack.Screen
    name="Main"
    component={TabNavigator}
    options={{ headerShown: false }}
  />

  {/* OTHER SCREENS */}
  <Stack.Screen
    name="Chatbot"
    component={ChatbotScreen}
    options={{ title: "AI Assistant 🤖" }}
  />

  <Stack.Screen
    name="MyReports"
    component={MyReports}
    options={{ title: "My Reports 📋" }}
  />

  <Stack.Screen
    name="AllBinsMap"
    component={AllBinsMap}
    options={{ title: "All Bins Map 🗺️" }}
  />

</Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}