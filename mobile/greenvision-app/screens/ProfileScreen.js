import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { clearUser, getUser } from "../utils/userStore";

export default function ProfileScreen({ navigation }) {

  const [user, setUserData] = useState(null);
  const [reportCount, setReportCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const u = getUser();

  if (!u) {
    navigation.replace("Auth");
    return;
  }

  setUserData(u);
  fetchReports(u);
}, []);

  const fetchReports = async (u) => {
    try {
      const res = await fetch(
        `http://10.115.145.225:5000/get-reports?user_id=${u.id}`
      );

      const data = await res.json();
      setReportCount(data.length);

    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const handleLogout = () => {
    clearUser();
    navigation.replace("Auth");
  };

  if (loading || !user) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#eef5f1" }}>
      <View style={{ padding: 20 }}>

        {/* HEADER */}
        <Text style={{
          fontSize: 26,
          fontWeight: "bold",
          color: "#2E7D32",
          marginBottom: 20
        }}>
          👤 Profile
        </Text>

        {/* CARD */}
        <View style={{
          backgroundColor: "white",
          borderRadius: 20,
          padding: 20,
          alignItems: "center",
          elevation: 6
        }}>
          <View style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: "#2E7D32",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 15
          }}>
            <Ionicons name="person" size={40} color="white" />
          </View>

          <Text style={{ fontSize: 20, fontWeight: "bold" }}>
            {user.username}
          </Text>

          <Text style={{ marginTop: 5, color: "gray" }}>
            Role: {user.role}
          </Text>
        </View>

        {/* STATS */}
        <View style={{
          marginTop: 20,
          flexDirection: "row",
          justifyContent: "space-between"
        }}>
          <View style={{
            flex: 1,
            backgroundColor: "white",
            padding: 15,
            borderRadius: 15,
            marginRight: 10,
            elevation: 3,
            alignItems: "center"
          }}>
            <Text style={{ fontWeight: "bold", fontSize: 18 }}>
              {reportCount}
            </Text>
            <Text style={{ color: "gray" }}>Reports</Text>
          </View>

          <View style={{
            flex: 1,
            backgroundColor: "white",
            padding: 15,
            borderRadius: 15,
            elevation: 3,
            alignItems: "center"
          }}>
            <Text style={{ fontWeight: "bold", fontSize: 18 }}>
              Active
            </Text>
            <Text style={{ color: "gray" }}>Status</Text>
          </View>
        </View>

        {/* LOGOUT */}
        <TouchableOpacity
          onPress={handleLogout}
          style={{
            marginTop: 30,
            backgroundColor: "#D32F2F",
            padding: 15,
            borderRadius: 15,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Ionicons name="log-out-outline" size={20} color="white" />
          <Text style={{
            color: "white",
            fontWeight: "bold",
            marginLeft: 8
          }}>
            Logout
          </Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}