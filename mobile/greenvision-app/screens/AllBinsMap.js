import React, { useEffect, useState, useRef } from "react";
import {
  View,
  ActivityIndicator,
  Text,
  TouchableOpacity
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Linking from "expo-linking";

export default function AllBinsMap() {
  const [bins, setBins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBin, setSelectedBin] = useState(null);
  const [selectedType, setSelectedType] = useState("all");

  const mapRef = useRef(null);

  useEffect(() => {
    fetchBins();
  }, []);

  const fetchBins = async () => {
    try {
      const res = await fetch("http://10.115.145.225:5000/all-bins");
      const data = await res.json();
      setBins(data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  // 🎨 Emoji markers
  const getEmoji = (type) => {
    switch (type) {
      case "organic": return "🌱";
      case "recyclable": return "♻️";
      case "hazardous": return "⚠️";
      case "ewaste": return "🔌";
      case "general": return "🗑️";
      case "all": return "🌍";
      default: return "📍";
    }
  };

  const getLabel = (type) => {
    switch (type) {
      case "organic": return "🌱 Organic";
      case "recyclable": return "♻️ Recyclable";
      case "hazardous": return "⚠️ Hazardous";
      case "ewaste": return "🔌 E-Waste";
      default: return "🗑️ General";
    }
  };

  // 🔥 Filter bins
  const filteredBins =
    selectedType === "all"
      ? bins
      : bins.filter((bin) => bin.type === selectedType);

  // 📍 Select bin
  const handleSelectBin = (bin) => {
    setSelectedBin(bin);

    mapRef.current.animateToRegion({
      latitude: bin.latitude,
      longitude: bin.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01
    }, 800);
  };

  // 🧭 Navigation
  const openNavigation = () => {
    if (!selectedBin) return;

    const url = `https://www.google.com/maps/dir/?api=1&destination=${selectedBin.latitude},${selectedBin.longitude}`;
    Linking.openURL(url);
  };

  // 🔥 Auto zoom when filter changes
  useEffect(() => {
    if (filteredBins.length > 0) {
      const first = filteredBins[0];

      mapRef.current?.animateToRegion({
        latitude: first.latitude,
        longitude: first.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05
      });
    }
  }, [selectedType]);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} />;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>

      {/* 🔥 FILTER BUTTONS */}
      <View style={{
        position: "absolute",
        top: 10,
        left: 10,
        right: 10,
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        zIndex: 1
      }}>
        {["all", "organic", "recyclable", "hazardous", "general", "ewaste"].map(type => (
          <TouchableOpacity
            key={type}
            onPress={() => {
              setSelectedType(type);
              setSelectedBin(null);
            }}
            style={{
              paddingVertical: 6,
              paddingHorizontal: 12,
              margin: 4,
              borderRadius: 20,
              backgroundColor: selectedType === type ? "#2E7D32" : "white",
              elevation: 3
            }}
          >
            <Text style={{
              color: selectedType === type ? "white" : "#333",
              fontSize: 12
            }}>
              {getEmoji(type)} {type.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🗺️ MAP */}
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        showsUserLocation={true}
        initialRegion={{
          latitude: 13.0827,
          longitude: 80.2707,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08
        }}
      >
        {filteredBins.map((bin, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: bin.latitude,
              longitude: bin.longitude
            }}
            onPress={() => handleSelectBin(bin)}
          >
            <Text style={{ fontSize: 22 }}>
              {getEmoji(bin.type)}
            </Text>
          </Marker>
        ))}
      </MapView>

      {/* 📦 SELECTED BIN CARD */}
      {selectedBin && (
        <View style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          backgroundColor: "white",
          padding: 15,
          borderRadius: 12,
          elevation: 5
        }}>
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>
            📍 {selectedBin.name}
          </Text>

          <Text style={{ marginTop: 5 }}>
            {getLabel(selectedBin.type)}
          </Text>

          <TouchableOpacity
            onPress={openNavigation}
            style={{
              marginTop: 10,
              backgroundColor: "#2E7D32",
              padding: 12,
              borderRadius: 10
            }}
          >
            <Text style={{ color: "white", textAlign: "center" }}>
              🧭 Navigate
            </Text>
          </TouchableOpacity>
        </View>
      )}

    </SafeAreaView>
  );
}