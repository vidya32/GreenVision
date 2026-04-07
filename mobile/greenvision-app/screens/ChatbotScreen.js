import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  TouchableWithoutFeedback,
  Keyboard
} from "react-native";

export default function ChatbotScreen() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const flatListRef = useRef();

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => {});
    const hideSub = Keyboard.addListener("keyboardDidHide", () => {});
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      text: input,
      sender: "user"
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://10.115.145.225:5000/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();

      const botMsg = {
        id: (Date.now() + 1).toString(),
        text: data.reply,
        sender: "bot"
      };

      setMessages(prev => [...prev, botMsg]);

    } catch {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        text: "⚠️ AI not responding",
        sender: "bot"
      }]);
    }

    setLoading(false);

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const renderText = (text, isUser) => {
    return text.split("\n").map((line, index) => (
      <Text
        key={index}
        style={{
          color: isUser ? "white" : "#333",
          fontSize: 14,
          lineHeight: 22,
          marginBottom: 4,
          fontWeight: line.endsWith(":") ? "bold" : "normal"
        }}
      >
        {line}
      </Text>
    ));
  };

  const renderItem = ({ item }) => (
    <View
      style={{
        alignSelf: item.sender === "user" ? "flex-end" : "flex-start",
        backgroundColor: item.sender === "user" ? "#2E7D32" : "#ffffff",
        padding: 14,
        borderRadius: 20,
        marginVertical: 6,
        maxWidth: "80%",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3
      }}
    >
      {renderText(item.text, item.sender === "user")}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#eef5f1" }}
      behavior="padding"
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 100}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>

          {/* 🔥 HEADER */}
          <View
            style={{
              padding: 15,
              backgroundColor: "#2E7D32",
              flexDirection: "row",
              alignItems: "center",
              elevation: 5
            }}
          >
            <Text style={{ fontSize: 22 }}>🤖</Text>
            <Text
              style={{
                color: "white",
                fontSize: 18,
                fontWeight: "bold",
                marginLeft: 10
              }}
            >
              AI Assistant
            </Text>
          </View>

          {/* CHAT LIST */}
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              padding: 15,
              paddingBottom: 140
            }}
            keyboardShouldPersistTaps="handled"
          />

          {/* 🔥 LOADING (typing feel) */}
          {loading && (
            <View style={{ paddingLeft: 15, marginBottom: 5 }}>
              <ActivityIndicator size="small" color="#2E7D32" />
              <Text style={{ color: "#555", fontSize: 12 }}>
                🤖 Typing...
              </Text>
            </View>
          )}

          {/* 🔥 INPUT BAR */}
          <View
            style={{
              flexDirection: "row",
              padding: 10,
              backgroundColor: "#fff",
              borderTopWidth: 1,
              borderColor: "#ddd",
              alignItems: "center",
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20
            }}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Ask anything about waste..."
              placeholderTextColor="#999"
              style={{
                flex: 1,
                backgroundColor: "#f1f1f1",
                borderRadius: 25,
                paddingHorizontal: 15,
                height: 45
              }}
            />

            <TouchableOpacity
              onPress={sendMessage}
              style={{
                marginLeft: 10,
                backgroundColor: "#2E7D32",
                padding: 12,
                borderRadius: 50
              }}
            >
              <Text style={{ color: "white", fontSize: 18 }}>➤</Text>
            </TouchableOpacity>
          </View>

        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}