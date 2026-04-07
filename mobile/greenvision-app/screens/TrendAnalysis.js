import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TrendAnalysis() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getTrend = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://10.115.145.225:5000/trend");
      const result = await res.json();
      setData(result);
    } catch (e) {
      console.log(e);
    }

    setLoading(false);
  };

  // 🎨 Risk color
  const getRiskColor = (risk) => {
    if (risk === "Low") return "#4CAF50";
    if (risk === "Medium") return "#FFA000";
    return "#D32F2F";
  };

  return (
    <SafeAreaView style={{ flex: 1}}>
    <ScrollView style={{ flex: 1, backgroundColor: "#eef5f1" }}>

      <View style={{ padding: 20 }}>

        {/* HEADER */}
        <Text style={{
          fontSize: 26,
          fontWeight: "bold",
          color: "#2E7D32"
        }}>
          📊 Waste Trend Analysis
        </Text>

        <Text style={{ color: "#555", marginTop: 5 }}>
          Analyze future waste generation trends
        </Text>

        {/* BUTTON */}
        <TouchableOpacity
          onPress={getTrend}
          style={{
            marginTop: 20,
            backgroundColor: "#2E7D32",
            padding: 15,
            borderRadius: 12
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
            Analyze Trends
          </Text>
        </TouchableOpacity>

        {/* LOADING */}
        {loading && (
          <ActivityIndicator size="large" style={{ marginTop: 20 }} />
        )}

        {/* DATA */}
        {data && (

          <View style={{ marginTop: 20 }}>

            {/* BASIC INFO */}
            <Text style={{ fontWeight: "bold" }}>
              📍 Zone: {data.zone}
            </Text>

            <Text style={{ marginBottom: 10 }}>
              ♻️ Waste Type: {data.waste_type}
            </Text>

            {/* KPI CARDS */}
            <View style={{ flexDirection: "row", marginTop: 10 }}>

              {/* CURRENT */}
              <View style={{
                flex: 1,
                backgroundColor: "white",
                padding: 15,
                borderRadius: 12,
                marginRight: 5,
                elevation: 3
              }}>
                <Text style={{ color: "#777" }}>📦 Current</Text>
                <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                  {data.current}
                </Text>
              </View>

              {/* GROWTH */}
              <View style={{
                flex: 1,
                backgroundColor: "white",
                padding: 15,
                borderRadius: 12,
                marginHorizontal: 5,
                elevation: 3
              }}>
                <Text style={{ color: "#777" }}>📈 Growth</Text>
                <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                  {data.growth}%
                </Text>
              </View>

              {/* RISK */}
              <View style={{
                flex: 1,
                backgroundColor: "white",
                padding: 15,
                borderRadius: 12,
                marginLeft: 5,
                elevation: 3
              }}>
                <Text style={{ color: "#777" }}>⚠️ Risk</Text>
                <Text style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  color: getRiskColor(data.risk)
                }}>
                  {data.risk}
                </Text>
              </View>

            </View>

            {/* SHORT TERM */}
            <Text style={{
              marginTop: 20,
              fontWeight: "bold"
            }}>
              📅 Short-term Forecast
            </Text>

            {data.short_term.map((val, i) => (
              <Text key={i}>Day {i + 1}: {val.toFixed(2)}</Text>
            ))}

            {/* LONG TERM */}
            <Text style={{
              marginTop: 10,
              fontWeight: "bold"
            }}>
              📈 Long-term Forecast
            </Text>

            {data.long_term.map((val, i) => (
              <Text key={i}>Month {i + 1}: {val}</Text>
            ))}

            {/* INSIGHT */}
            <View style={{
              marginTop: 15,
              backgroundColor: "white",
              padding: 15,
              borderRadius: 10
            }}>
              <Text style={{ fontWeight: "bold" }}>💡 Insight</Text>
              <Text style={{ marginTop: 5 }}>
                {data.insight}
              </Text>
            </View>

          </View>

        )}

      </View>

    </ScrollView>
    </SafeAreaView>
  );
}