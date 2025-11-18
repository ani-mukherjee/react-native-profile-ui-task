import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import { commonColor } from "../Assets/Color";

const { width } = Dimensions.get("window");

// Responsive scaling
const PROFILE_SIZE = width > 600 ? 130 : width > 400 ? 110 : 85;
const USERNAME_FONT = width > 600 ? 30 : width > 400 ? 26 : 22;
const STAT_NUMBER = width > 600 ? 22 : width > 400 ? 20 : 18;
const STAT_LABEL = width > 600 ? 16 : 14;

export default function Header() {
  return (
    <View style={styles.container}>

      {/* Top Row */}
      <View style={styles.row}>

        {/* Profile Image */}
        <Image
          source={require("../Assets/Images/myimage.png")}
          style={[
            styles.profileImage,
            {
              width: PROFILE_SIZE,
              height: PROFILE_SIZE,
              borderRadius: PROFILE_SIZE,
            },
          ]}
        />

        {/* Username + Stats */}
        <View style={styles.rightBox}>

          {/* Username */}
          <Text style={[styles.username, { fontSize: USERNAME_FONT }]}>
            anirban_m
          </Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            {["120|Posts", "5.4k|Followers", "310|Following"].map((item, index) => {
              const [num, label] = item.split("|");

              return (
                <View key={index} style={styles.statBox}>
                  <Text style={[styles.statNumber, { fontSize: STAT_NUMBER }]}>
                    {num}
                  </Text>
                  <Text style={[styles.statLabel, { fontSize: STAT_LABEL }]}>
                    {label}
                  </Text>
                </View>
              );
            })}
          </View>

        </View>

      </View>

      {/* Bio */}
      <View style={styles.bioBox}>
        <Text style={styles.name}>Anirban Mukherjee</Text>
        <Text style={styles.bioText}>
          App Developer • React Native • UI Enthusiast {"\n"}
          <Text style={styles.link}>anirban.dev/portfolio</Text>
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Share Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallButton}>
          <Text style={styles.buttonText}>▼</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: commonColor.pageBackgroundColor,
    paddingVertical: "5%",
    paddingHorizontal: "5%",
    borderBottomWidth: 1,
    borderColor: commonColor.borderColor,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileImage: {
    marginRight: "4%",
  },

  rightBox: {
    flex: 1,
  },

  username: {
    fontWeight: "700",
    color: "#111",
    marginBottom: 12,          
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statBox: {
    alignItems: "center",
    flex: 1,
  },

  statNumber: {
    fontWeight: "800",       
    color: "#111",
  },

  statLabel: {
    color: "#666",
    marginTop: 3,
    fontWeight: "500",
  },

  bioBox: {
    marginTop: 20,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },

  bioText: {
    marginTop: 4,
    color: "#444",
    fontSize: 14,
    lineHeight: 20,
  },

  link: {
    color: "#007AFF",
    fontWeight: "600",
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 16,
    justifyContent: "space-between",
  },

  button: {
    flex: 1,
    backgroundColor: "#eee",
    paddingVertical: 9,
    borderRadius: 8,
    marginRight: 8,
    alignItems: "center",
  },

  smallButton: {
    width: 40,
    backgroundColor: "#eee",
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontWeight: "600",
    color: "#111",
  },
});
