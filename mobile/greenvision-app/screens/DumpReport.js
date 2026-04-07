import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Alert,
  TextInput,
  TouchableOpacity,
  ActivityIndicator
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { getUser } from "../utils/userStore";

export default function DumpReport({ navigation }) {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [severity, setSeverity] = useState("medium");

  // 📁 Pick from gallery
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission needed");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  // 📷 Take photo
  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Camera permission required");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 1
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  // 🚀 Submit
  const submitReport = async () => {
    if (!image) {
      Alert.alert("Select or capture an image");
      return;
    }

    if (!description.trim()) {
      Alert.alert("Please add a description");
      return;
    }

    const user = getUser();

    if (!user) {
      Alert.alert("Please login again");
      return;
    }

    setLoading(true);

    try {
      console.log("📤 USER:", user);

      const location = await Location.getCurrentPositionAsync({});
      const lat = location.coords.latitude;
      const lon = location.coords.longitude;

      const formData = new FormData();

      // 🔥 VERY IMPORTANT FIX
      formData.append("image", {
        uri: image.uri,
        name: "photo.jpg",
        type: "image/jpeg"
      });

      formData.append("latitude", String(lat));
      formData.append("longitude", String(lon));
      formData.append("description", description);
      formData.append("severity", severity);

      formData.append("user_id", String(user.id));
      formData.append("username", user.username);

      console.log("📤 Sending request...");

      const response = await fetch(
        "http://10.115.145.225:5000/report-dump",
        {
          method: "POST",
          // ❌ DO NOT manually set Content-Type
          // React Native will handle it automatically
          body: formData
        }
      );

      const data = await response.json();

      console.log("📥 Response:", data);

      if (data.error) {
        Alert.alert(data.error);
        return;
      }

      Alert.alert("✅ Report submitted successfully");

      // reset
      setImage(null);
      setDescription("");

    } catch (err) {
      console.log("❌ ERROR:", err);
      Alert.alert("Backend connection failed");
    }

    setLoading(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#eef5f1" }}>
      <View style={{ flex: 1, padding: 20 }}>

        {/* HEADER */}
        <Text style={{ fontSize: 24, fontWeight: "bold", color: "#2E7D32" }}>
          🚨 Report Illegal Dump
        </Text>

        <Text style={{ marginTop: 5, color: "#555" }}>
          Help keep your city clean by reporting waste dumps.
        </Text>

        {/* VIEW REPORTS */}
        <TouchableOpacity
          onPress={() => navigation.navigate("MyReports")}
          style={{
            marginTop: 10,
            marginBottom: 10,
            backgroundColor: "#1976D2",
            padding: 10,
            borderRadius: 10,
            alignSelf: "flex-end"
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            📋 View My Reports
          </Text>
        </TouchableOpacity>

        {/* IMAGE BUTTONS */}
        <View style={{ flexDirection: "row", marginTop: 10 }}>
          <TouchableOpacity
            onPress={pickImage}
            style={{
              flex: 1,
              backgroundColor: "#2E7D32",
              padding: 12,
              borderRadius: 10,
              marginRight: 5
            }}
          >
            <Text style={{ color: "white", textAlign: "center" }}>
              📁 Gallery
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={takePhoto}
            style={{
              flex: 1,
              backgroundColor: "#2E7D32",
              padding: 12,
              borderRadius: 10,
              marginLeft: 5
            }}
          >
            <Text style={{ color: "white", textAlign: "center" }}>
              📷 Camera
            </Text>
          </TouchableOpacity>
        </View>

        {/* IMAGE PREVIEW */}
        {image && (
          <Image
            source={{ uri: image.uri }}
            style={{
              width: "100%",
              height: 220,
              marginTop: 15,
              borderRadius: 12
            }}
          />
        )}

        {/* DESCRIPTION */}
        <TextInput
          placeholder="Describe the issue (e.g., plastic waste near road)"
          value={description}
          onChangeText={setDescription}
          multiline
          style={{
            marginTop: 15,
            backgroundColor: "white",
            padding: 15,
            borderRadius: 10,
            height: 100,
            textAlignVertical: "top"
          }}
        />

        {/* SEVERITY */}
        <View style={{ marginTop: 10 }}>
          <Text style={{ fontWeight: "bold" }}>Severity:</Text>

          <View style={{ flexDirection: "row", marginTop: 5 }}>
            {["low", "medium", "high"].map((level) => (
              <TouchableOpacity
                key={level}
                onPress={() => setSeverity(level)}
                style={{
                  padding: 10,
                  marginRight: 10,
                  borderRadius: 8,
                  backgroundColor: severity === level ? "#2E7D32" : "#ccc"
                }}
              >
                <Text style={{ color: "white" }}>{level}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* SUBMIT */}
        <TouchableOpacity
          onPress={submitReport}
          style={{
            marginTop: 20,
            backgroundColor: "#2E7D32",
            padding: 15,
            borderRadius: 12
          }}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
              Submit Report
            </Text>
          )}
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}