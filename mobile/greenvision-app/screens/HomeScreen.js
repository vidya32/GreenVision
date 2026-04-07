import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
export default function HomeScreen({navigation}) {
  return (
     <SafeAreaView style={{ flex: 1}}>
    <ScrollView contentContainerStyle={styles.container}>

      {/* APP TITLE */}
      <Text style={styles.title}>🌱 GreenVision</Text>

      <Text style={styles.subtitle}>
        AI-powered smart waste management system designed to classify waste,
        guide proper disposal, and promote sustainable living.
      </Text>

      {/* FEATURE CARDS */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🚀 Features</Text>

        <Text style={styles.feature}>♻️ Waste Classification</Text>
        <Text style={styles.feature}>📍 Nearest Bin Locator</Text>
        <Text style={styles.feature}>📊 Waste Trend Prediction</Text>
        <Text style={styles.feature}>🚨 Illegal Dump Reporting</Text>
      </View>

      {/* EXTRA INFO */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Why GreenVision?</Text>
        <Text style={styles.infoText}>
          This application leverages AI and real-time data to improve waste
          segregation, reduce environmental pollution, and support smart city initiatives.
        </Text>
      </View>

      {/* CHATBOT BUTTON */}
      <TouchableOpacity 
  style={styles.chatbotButton} 
  onPress={() => navigation.navigate("Chatbot")}
>
  <Text style={{ color: "white", fontSize: 22 }}>🤖</Text>
</TouchableOpacity>

    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#eef5f1",
    flexGrow: 1
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2E7D32",
    textAlign: "center"
  },

  subtitle: {
    fontSize: 15,
    marginTop: 10,
    textAlign: "center",
    color: "#555",
    lineHeight: 22
  },

  card: {
    marginTop: 25,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    elevation: 5
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },

  feature: {
    marginTop: 5,
    fontSize: 15
  },

  infoCard: {
    marginTop: 20,
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 15,
    elevation: 5
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },

  infoText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20
  },

  chatbotButton: {
  position: "absolute",
  bottom: 30,
  right: 20,
  backgroundColor: "#06890d",
  padding: 18,
  borderRadius: 60,
  elevation: 8,
  shadowColor: "#000",
  shadowOpacity: 0.3,
  shadowRadius: 5
}

});