import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { getUser } from "../utils/userStore";

export default function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
  useCallback(() => {
    fetchReports();
  }, [])
);

  const fetchReports = async () => {
  const user = getUser();

  try {
    const res = await fetch(
      `http://10.115.145.225:5000/get-reports?user_id=${user.id}`
    );

    const data = await res.json();
    setReports(data);

  } catch (err) {
    console.log(err);
  }

  setLoading(false);
};

  const getStatusColor = (status) => {
    if (status === "pending") return "#FFA000";
    if (status === "in_progress") return "#1976D2";
    if (status === "resolved") return "#2E7D32";
    return "#999";
  };

  const renderItem = ({ item }) => (
    <View
      style={{
        backgroundColor: "white",
        marginBottom: 12,
        borderRadius: 12,
        padding: 12,
        elevation: 2
      }}
    >
      <Image
        source={{ uri: `http://10.115.145.225:5000/${item.image}` }}
        style={{ height: 150, borderRadius: 10 }}
      />

      <Text style={{ marginTop: 8, fontWeight: "bold" }}>
        📝 {item.description}
      </Text>

      <Text>📍 {item.latitude}, {item.longitude}</Text>

      <Text>⚠️ Severity: {item.severity}</Text>

      <Text>🧠 Type: {item.waste_type}</Text>

      <Text>📊 Confidence: {item.confidence}</Text>

      <Text
        style={{
          marginTop: 5,
          color: getStatusColor(item.status),
          fontWeight: "bold"
        }}
      >
        {item.status.toUpperCase()}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 15, backgroundColor: "#eef5f1" }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        📋 My Reports
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2E7D32" />
      ) : (
        <FlatList
          data={reports}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </View>
  );
}