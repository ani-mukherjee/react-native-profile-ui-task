import React from "react";
import { View, Text, Image, FlatList, StyleSheet, Dimensions } from "react-native";
import Feather from "react-native-vector-icons/Feather";

Feather.loadFont(); // ensure icons load

const { width } = Dimensions.get("window");
const ITEM_SIZE = width / 3 - 2; // 3 column grid

export default function TaggedTab() {
  const taggedPosts = []; // EMPTY UI (for now)

  // Example structure (when you add real data)
  // const taggedPosts = [
  //   { id: "1", thumbnail: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200" },
  //   { id: "2", thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200" },
  // ];

  if (taggedPosts.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconBox}>
          <Feather
            name="tag"
            size={60}
            color={"black"}
          />
        </View>
        <Text style={styles.emptyTitle}>Photos and videos of you</Text>
        <Text style={styles.emptySubtitle}>
          When people tag you in posts, they'll show up here.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={taggedPosts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={{ uri: item.thumbnail }} style={styles.gridItem} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// ---------- Styles ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // ---------- EMPTY UI ----------
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  emptyIconBox: {
    width: 90,
    height: 90,
    borderRadius: 60,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    lineHeight: 20,
  },

  // ---------- GRID ----------
  gridItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE + 30,
    margin: 1,
    backgroundColor: "#ddd",
  },
});
