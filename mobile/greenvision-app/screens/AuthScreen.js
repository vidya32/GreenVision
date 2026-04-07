import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { setUser } from "../utils/userStore"; // 🔥 IMPORTANT

export default function AuthScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!username || !password) {
      Alert.alert("Enter all fields");
      return;
    }

    setLoading(true);

    try {
      const url = isLogin
        ? "http://10.115.145.225:5000/login"
        : "http://10.115.145.225:5000/register";

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      const data = await res.json();

      if (data.error) {
        Alert.alert(data.error);
        setLoading(false);
        return;
      }

      if (isLogin) {
        // 🔥 STORE USER (THIS FIXES EVERYTHING)
        setUser(data);

        console.log("✅ USER SAVED:", data);

        Alert.alert("Login successful");

        // 🔥 Navigate to app
        if (data.role === "admin") {
  navigation.replace("Admin");
} else {
  navigation.replace("Main", { user: data });
}

      } else {
        Alert.alert("Registered successfully");
        setIsLogin(true);
      }

    } catch (err) {
      console.log("ERROR:", err);
      Alert.alert("Server error");
    }

    setLoading(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", padding: 20 }}>

      <Text style={{
        fontSize: 26,
        fontWeight: "bold",
        color: "#2E7D32",
        textAlign: "center"
      }}>
        🌱 GreenVision
      </Text>

      <Text style={{ textAlign: "center", marginBottom: 20 }}>
        {isLogin ? "Login" : "Register"}
      </Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={{
          backgroundColor: "white",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10
        }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          backgroundColor: "white",
          padding: 15,
          borderRadius: 10,
          marginBottom: 20
        }}
      />

      <TouchableOpacity
        onPress={handleAuth}
        style={{
          backgroundColor: "#2E7D32",
          padding: 15,
          borderRadius: 10
        }}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={{ color: "white", textAlign: "center" }}>
            {isLogin ? "Login" : "Register"}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setIsLogin(!isLogin)}
        style={{ marginTop: 15 }}
      >
        <Text style={{ textAlign: "center", color: "#2E7D32" }}>
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}