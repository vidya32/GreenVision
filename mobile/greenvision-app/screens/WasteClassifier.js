import React, { useState, useEffect } from "react";
import { View, Text, Button, Image, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Speech from "expo-speech";
import {ScrollView} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TouchableOpacity } from "react-native";

export default function WasteClassifier() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);



  // 📁 Pick image
 const pickImage = async () => {
  try {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Allow gallery access");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // ✅ FIXED
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setResult(null);
    }

  } catch (error) {
    console.log("Picker error:", error);
    Alert.alert("Error", "Could not open gallery");
  }
};

  // 📷 Take photo
  const takePhoto = async () => {
  try {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Allow camera access");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // ✅ ADD THIS
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setResult(null);
    }

  } catch (error) {
    console.log("Camera error:", error);
    Alert.alert("Error", "Could not open camera");
  }
};
  // 🎨 Color helper
  const getColor = (type) => {
    switch (type) {
      case "organic": return "#4CAF50";
      case "recyclable": return "#2196F3";
      case "hazardous": return "#F44336";
      case "ewaste": return "#9C27B0";
      default: return "#607D8B";
    }
  };

  // 🚀 Send to backend
  const classifyWaste = async () => {
    if (!image) {
      Alert.alert("No image", "Please pick an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", {
      uri: image.uri,
      name: "waste.jpg",
      type: "image/jpeg",
    });

    try {
      const response = await fetch(
        "http://10.115.145.225:5000/classify-waste",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      setResult(data);

    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to connect to backend");
    }
  };

  // 🔊 Voice
  const speakInstructions = () => {
    if (!result) return;

    const text = result.instructions.join(". ");
    Speech.speak(text);
  };

  return (
  <SafeAreaView style={{ flex: 1, backgroundColor: "#eef5f1" }}>
    <ScrollView
      contentContainerStyle={{ padding: 20 }}
      showsVerticalScrollIndicator={false}
    >

      {/* HEADER */}
      <Text style={{
        fontSize: 26,
        fontWeight: "bold",
        color: "#2E7D32"
      }}>
        🌱 Waste Classifier
      </Text>

      <Text style={{ color: "#555", marginTop: 5 }}>
        Upload or capture waste image to classify and get disposal steps
      </Text>

      {/* BUTTONS */}
      <View style={{ flexDirection: "row", marginTop: 20 }}>
        
        <TouchableOpacity
          onPress={pickImage}
          style={{
            flex: 1,
            backgroundColor: "#2E7D32",
            padding: 14,
            borderRadius: 12,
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
            backgroundColor: "#4CAF50",
            padding: 14,
            borderRadius: 12,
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
            height: 250,
            marginTop: 20,
            borderRadius: 15
          }}
        />
      )}

      {/* CLASSIFY BUTTON */}
      <TouchableOpacity
        onPress={classifyWaste}
        style={{
          marginTop: 20,
          backgroundColor: "#2E7D32",
          padding: 16,
          borderRadius: 12
        }}
      >
        <Text style={{
          color: "white",
          textAlign: "center",
          fontSize: 16,
          fontWeight: "bold"
        }}>
          ♻️ Classify Waste
        </Text>
      </TouchableOpacity>

      {/* RESULT CARD */}
      {result && (
        <View style={{
          marginTop: 25,
          padding: 18,
          borderRadius: 15,
          backgroundColor: "white",
          elevation: 4
        }}>

          {/* RESULT TYPE */}
          <Text style={{
            fontSize: 22,
            fontWeight: "bold",
            color: getColor(result.predicted_class)
          }}>
            {result.predicted_class.toUpperCase()}
          </Text>

          <Text style={{ marginTop: 5, color: "#555" }}>
            Confidence: {(result.confidence * 100).toFixed(2)}%
          </Text>

          {/* STEPS */}
          <Text style={{
            marginTop: 15,
            fontWeight: "bold",
            fontSize: 16
          }}>
            📌 Disposal Steps
          </Text>

          {result.instructions.map((step, index) => (
            <Text key={index} style={{ marginTop: 6 }}>
              {index + 1}. {step}
            </Text>
          ))}

          {/* VOICE BUTTON */}
          <TouchableOpacity
            onPress={speakInstructions}
            style={{
              marginTop: 15,
              backgroundColor: "#4CAF50",
              padding: 12,
              borderRadius: 10
            }}
          >
            <Text style={{ color: "white", textAlign: "center" }}>
              🔊 Hear Instructions
            </Text>
          </TouchableOpacity>

        </View>
      )}

    </ScrollView>
  </SafeAreaView>
);
}