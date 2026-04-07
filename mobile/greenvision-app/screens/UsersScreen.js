import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator
} from "react-native";

export default function UsersScreen() {
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://10.115.145.225:5000/get-users");
      const data = await res.json();

      // 🔥 SPLIT HERE
      const userList = data.filter(u => u.role === "user");
      const adminList = data.filter(u => u.role === "admin");

      setUsers(userList);
      setAdmins(adminList);

    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const renderItem = ({ item }) => (
    <View
      style={{
        backgroundColor: "white",
        padding: 15,
        marginBottom: 10,
        borderRadius: 10,
        elevation: 3
      }}
    >
      <Text style={{ fontWeight: "bold", fontSize: 16 }}>
        👤 {item.username}
      </Text>

      <Text style={{ marginTop: 5 }}>
        🆔 ID: {item.id}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 15, backgroundColor: "#eef5f1" }}>

      <Text style={{
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15
      }}>
        👥 User Management
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2E7D32" />
      ) : (
        <>
          {/* 👨‍💼 ADMINS */}
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10,
            color: "#D32F2F"
          }}>
            👨‍💼 Admins
          </Text>

          <FlatList
            data={admins}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
          />

          {/* 👤 USERS */}
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            marginTop: 15,
            marginBottom: 10,
            color: "#2E7D32"
          }}>
            👤 Users
          </Text>

          <FlatList
            data={users}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
          />
        </>
      )}
    </View>
  );
}