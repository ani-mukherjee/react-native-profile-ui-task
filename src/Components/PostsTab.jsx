import React, { useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import Video from "react-native-video";
import { useFocusEffect } from "@react-navigation/native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function PostsTab() {
  // ---------- Dummy Data ----------
  const posts = [
    {
      id: "1",
      type: "image",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
      description: "Beautiful mountain view ⛰️✨",
      time: "2h ago",
    },
    {
      id: "2",
      type: "video",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1200",
      description: "Running in the wild 🏃‍♂️🔥",
      time: "5h ago",
    },
    {
      id: "3",
      type: "video",
      videoUrl: "https://www.w3schools.com/html/movie.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
      description: "Ocean waves 🌊💙",
      time: "1d ago",
    },
    {
      id: "4",
      type: "image",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
      description: "Minimal workspace 💻✨",
      time: "3d ago",
    },
    {
      id: "5",
      type: "video",
      videoUrl: "https://www.w3schools.com/html/movie.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
      description: "Ocean waves 🌊💙",
      time: "1d ago",
    },
    {
      id: "6",
      type: "image",
      image: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0",
      description: "Ocean waves 🌊💙",
      time: "3d ago",
    },
  ];

  const myAvatar = require("../Assets/Images/myimage.png");
  const myName = "Anirban Mukherjee";

  const [visibleItems, setVisibleItems] = useState([]);
  const videoRefs = useRef({});

  // ---------- Auto Pause When Screen Unfocused ----------
  useFocusEffect(
    useCallback(() => {
      return () => {
        // Screen lose focus -> pause all videos
        Object.values(videoRefs.current).forEach((player) => {
          player?.pause?.();
        });
      };
    }, [])
  );

  // ---------- Auto Play Video When Visible ----------
  const viewabilityConfig = {
    itemVisiblePercentThreshold: 30,
  };

  const onViewableItemsChanged = ({ viewableItems }) => {
    const visibleIds = viewableItems.map((v) => v.item.id);
    setVisibleItems(visibleIds);
  };

  const renderCard = ({ item }) => {
    const isVisible = visibleItems.includes(item.id);

    return (
      <View style={styles.card}>
        {/* ---------- USER HEADER ---------- */}
        <View style={styles.userRow}>
          <Image source={myAvatar} style={styles.avatar} />
          <View>
            <Text style={styles.username}>{myName}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        </View>

        {/* ---------- IMAGE / VIDEO ---------- */}
        {item.type === "image" ? (
          <Image source={{ uri: item.image }} style={styles.media} />
        ) : (
          <Video
            ref={(ref) => (videoRefs.current[item.id] = ref)}
            source={{ uri: item.videoUrl }}
            style={styles.media}
            resizeMode="cover"
            repeat
            controls={true}
            paused={!isVisible} // auto play / pause logic
            poster={item.thumbnail}
            posterResizeMode="cover"
          />
        )}

        {/* ---------- DESCRIPTION ---------- */}
        <Text style={styles.desc}>{item.description}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// ---------- Styles ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f3f3",
  },
  card: {
    marginBottom: 5,
    backgroundColor: "#fff",
    overflow: "hidden",
    width: "100%",
    alignSelf: "center",
    paddingBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    paddingBottom: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 50,
    marginRight: 10,
  },
  username: {
    fontSize: 15.5,
    fontWeight: "600",
    color: "#222",
  },
  time: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },
  media: {
    width: "100%",
    height: SCREEN_HEIGHT * 0.42,
    backgroundColor: "#ddd",
  },
  desc: {
    paddingHorizontal: 12,
    paddingTop: 10,
    fontSize: 15,
    color: "#333",
    lineHeight: 20,
  },
});
