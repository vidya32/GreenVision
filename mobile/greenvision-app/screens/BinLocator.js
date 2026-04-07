import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator
} from "react-native";
import * as Location from "expo-location";
import * as Linking from "expo-linking";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BinLocator() {
  const [bins, setBins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState("recyclable");
  const [selectedBin, setSelectedBin] = useState(null);

  const navigation = useNavigation();

  const types = ["recyclable", "organic", "hazardous", "general", "ewaste"];

  const fetchBins = async () => {
    setLoading(true);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        alert("Location permission needed");
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      const lat = location.coords.latitude;
      const lon = location.coords.longitude;

      const res = await fetch(
        `http://10.115.145.225:5000/nearest-bin?lat=${lat}&lon=${lon}&type=${selectedType}`
      );

      const data = await res.json();

      setBins(data);
      setSelectedBin(null);

    } catch (err) {
      console.log(err);
      alert("Error fetching bins");
    }

    setLoading(false);
  };

  const openMap = (lat, lon) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
    Linking.openURL(url);
  };

  // 🎨 emoji for type
  const getIcon = (type) => {
    switch (type) {
      case "organic": return "🌱";
      case "recyclable": return "♻️";
      case "hazardous": return "⚠️";
      case "ewaste": return "🔌";
      default: return "🗑️";
    }
  };

  const renderItem = ({ item }) => {
    const isSelected = selectedBin?.name === item.name;

    return (
      <TouchableOpacity
        onPress={() => setSelectedBin(item)}
        style={{
          backgroundColor: isSelected ? "#E8F5E9" : "white",
          padding: 16,
          marginVertical: 8,
          borderRadius: 14,
          elevation: 4,
          borderWidth: isSelected ? 2 : 0,
          borderColor: "#2E7D32"
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>
          📍 {item.name}
        </Text>

        <Text style={{ marginTop: 5, color: "#555" }}>
          🚶 {item.distance_km} km away
        </Text>

        <Text style={{ marginTop: 5 }}>
          {getIcon(selectedType)} {selectedType.toUpperCase()}
        </Text>

        {isSelected && (
          <TouchableOpacity
            onPress={() => openMap(item.latitude, item.longitude)}
            style={{
              marginTop: 10,
              backgroundColor: "#2E7D32",
              padding: 10,
              borderRadius: 8
            }}
          >
            <Text style={{ color: "white", textAlign: "center" }}>
              🧭 Navigate
            </Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 20, backgroundColor: "#eef5f1" }}>

        {/* HEADER */}
        <Text style={{ fontSize: 26, fontWeight: "bold", color: "#2E7D32" }}>
          🗺️ Find Nearby Bins
        </Text>

        <Text style={{ color: "#555", marginTop: 5 }}>
          Select waste type and find nearest disposal points
        </Text>

        {/* TYPE SELECTOR */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 15 }}>
          {types.map(type => (
            <TouchableOpacity
              key={type}
              onPress={() => {
                setSelectedType(type);
                setBins([]);
                setSelectedBin(null);
              }}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 14,
                marginRight: 10,
                marginBottom: 10,
                borderRadius: 20,
                backgroundColor:
                  selectedType === type ? "#2E7D32" : "#ccc"
              }}
            >
              <Text style={{ color: "white", textTransform: "capitalize" }}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BUTTONS */}
        <TouchableOpacity
          onPress={fetchBins}
          style={{
            marginTop: 10,
            backgroundColor: "#2E7D32",
            padding: 16,
            borderRadius: 12
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
            🔍 Find Nearest Bins
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("AllBinsMap")}
          style={{
            marginTop: 10,
            backgroundColor: "#4CAF50",
            padding: 14,
            borderRadius: 12
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
            🌍 View All Bins on Map
          </Text>
        </TouchableOpacity>

        {/* LOADING */}
        {loading && (
          <ActivityIndicator size="large" style={{ marginTop: 20 }} />
        )}

        {/* EMPTY */}
        {!loading && bins.length === 0 && (
          <Text style={{ marginTop: 20, color: "#777", textAlign: "center" }}>
            Tap "Find Nearest Bins"
          </Text>
        )}

        {/* LIST */}
        <FlatList
          data={bins}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          style={{ marginTop: 15 }}
          showsVerticalScrollIndicator={false}
        />

      </View>
    </SafeAreaView>
  );
}