import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import Feather from "react-native-vector-icons/Feather";

Feather.loadFont();
const { width } = Dimensions.get("window");
const PROFILE_SIZE = width > 600 ? 130 : width > 400 ? 110 : 85;
export default function AboutTab() {
  return (
    <ScrollView style={styles.container}>

      {/* ---------- Header ---------- */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Let’s Connect ✨</Text>

        <TouchableOpacity style={styles.editBtn}>
          <Feather name="edit-3" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* ---------- Profile Section ---------- */}
      {/* <View style={styles.profileSection}>
        <Image
          source={require("../Assets/Images/myimage.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Anirban Mukherjee</Text>
        <Text style={styles.username}>@anirban.dev</Text>
      </View> */}

      {/* ---------- Info Card ---------- */}
      <View style={styles.card}>

        <View style={styles.row}>
          <Feather name="mail" size={20} color="#555" />
          <View style={styles.textContainer}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>anirban@example.com</Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.row}>
          <Feather name="phone" size={20} color="#555" />
          <View style={styles.textContainer}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>+91 98765 43210</Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.row}>
          <Feather name="map-pin" size={20} color="#555" />
          <View style={styles.textContainer}>
            <Text style={styles.label}>Location</Text>
            <Text style={styles.value}>Kolkata, India</Text>
          </View>
        </View>

      </View>

      {/* ------------ Social Card ------------ */}
      <View style={styles.card}>

        <View style={styles.row}>
          <Feather name="instagram" size={20} color="#555" />
          <View style={styles.textContainer}>
            <Text style={styles.label}>Instagram</Text>
            <Text style={styles.value}>instagram.com/anirban</Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.row}>
          <Feather name="facebook" size={20} color="#555" />
          <View style={styles.textContainer}>
            <Text style={styles.label}>Facebook</Text>
            <Text style={styles.value}>facebook.com/anirban</Text>
          </View>
        </View>

      </View>
    </ScrollView>
  );
}

// ---------- Styles ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#111",
  },

  editBtn: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    elevation: 3,
  },

  profileSection: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 25,
  },

  avatar: {
    width: PROFILE_SIZE,
    height: PROFILE_SIZE,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },

  username: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 18,
    marginBottom: 18,
    elevation: 3,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",

  },

  textContainer: {
    marginLeft: 12,
  },

  label: {
    fontSize: 13,
    color: "#777",
  },

  value: {
    fontSize: 16,
    color: "#222",
    fontWeight: "500",
    marginTop: 1,
  },

  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 15,
  },
});
