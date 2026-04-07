import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator
} from "react-native";


export default function ComplaintsScreen() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await fetch("http://10.115.145.225:5000/get-reports");
      const data = await res.json();

      setReports(data);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const getColor = (status) => {
    if (status === "pending") return "#FFA000";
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
        elevation: 3
      }}
    >
      {/* IMAGE */}
      <Image
  source={{ uri: `http://10.115.145.225:5000/${item.image}` }}
  style={{
    height: 180,
    borderRadius: 10,
    marginBottom: 10
  }}
/>

      {/* USER */}
      <Text style={{ marginTop: 8, fontWeight: "bold" }}>
        👤 {item.username}
      </Text>

      {/* DESCRIPTION */}
      <Text>📝 {item.description}</Text>

      {/* LOCATION */}
      <Text>📍 {item.latitude}, {item.longitude}</Text>

      {/* TYPE */}
      <Text>🧠 {item.waste_type}</Text>

      {/* SEVERITY */}
      <Text>⚠️ {item.severity}</Text>

      {/* STATUS */}
      <Text style={{
        marginTop: 5,
        color: getColor(item.status),
        fontWeight: "bold"
      }}>
        {item.status.toUpperCase()}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 15, backgroundColor: "#eef5f1" }}>
      
      <Text style={{
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 10
      }}>
        🚨 All Complaints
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