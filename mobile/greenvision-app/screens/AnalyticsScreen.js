import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AnalyticsScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch("http://10.115.145.225:5000/admin-analytics");
      const result = await res.json();
      setData(result);
    } catch (e) {
      console.log(e);
    }
    setLoading(false);
  };

  const renderList = (title, list) => (
    <View style={{ marginTop: 15 }}>
      <Text style={{ fontWeight: "bold", fontSize: 16 }}>{title}</Text>

      {list.map((item, index) => (
        <Text key={index} style={{ marginTop: 5 }}>
          {item[0]} : {item[1]}
        </Text>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, backgroundColor: "#eef5f1" }}>
        <View style={{ padding: 20 }}>

          <Text style={{
            fontSize: 26,
            fontWeight: "bold",
            color: "#2E7D32"
          }}>
            📊 Admin Analytics
          </Text>

          {loading ? (
            <ActivityIndicator size="large" style={{ marginTop: 20 }} />
          ) : data && (

            <View style={{ marginTop: 20 }}>

              {/* TOTAL */}
              <View style={{
                backgroundColor: "white",
                padding: 15,
                borderRadius: 12,
                elevation: 3
              }}>
                <Text>Total Complaints</Text>
                <Text style={{ fontSize: 22, fontWeight: "bold" }}>
                  {data.total}
                </Text>
              </View>

              {/* STATUS */}
              {renderList("📌 Status Breakdown", data.status)}

              {/* WASTE */}
              {renderList("♻️ Waste Types", data.waste)}

              {/* SEVERITY */}
              {renderList("⚠️ Severity", data.severity)}

              {/* 🔥 SMART INSIGHT */}
              <View style={{
                marginTop: 20,
                backgroundColor: "white",
                padding: 15,
                borderRadius: 12
              }}>
                <Text style={{ fontWeight: "bold" }}>💡 Insight</Text>

                <Text style={{ marginTop: 5 }}>
                  {data.status.some(s => s[0] === "pending" && s[1] > 3)
                    ? "⚠️ Too many pending complaints. Immediate action needed."
                    : "✅ System is under control."}
                </Text>
              </View>

            </View>
          )}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}