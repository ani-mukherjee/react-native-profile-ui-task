import { View, Text, FlatList, Image, TouchableOpacity, Dimensions, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Feather from "react-native-vector-icons/Feather";

const { width } = Dimensions.get("window");
const ITEM_SIZE = width / 2 - 3; // perfect responsive square

// Dummy video data (thumbnail + video url)
const videos = [
  {
    id: "1",
    thumbnail: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "2",
    thumbnail: "https://i.imgur.com/lceHsT6l.jpg",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: "3",
    thumbnail: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "4",
    thumbnail: "https://i.imgur.com/2nCt3Sbl.jpeg",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: "5",
    thumbnail: "https://i.imgur.com/lceHsT6l.jpg",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "6",
    thumbnail: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: "7",
    thumbnail: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "8",
    thumbnail: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: "9",
    thumbnail: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "10",
    thumbnail: "https://i.imgur.com/2nCt3Sbl.jpeg",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
  },
];

export default function VideosTab() {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("VideoPlayerScreen", { video: item })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
      <View style={styles.darkOverlay} />
      {/* Play Icon Overlay */}
      <View style={styles.playIconWrapper}>
        <Feather name="play-circle" size={35} color="white" />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={videos}
        numColumns={2}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    margin: 1.5,
    backgroundColor: "#000",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },

    // Elevation for Android
    elevation: 5,
    overflow: "hidden",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
    resizeMode: "cover"
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.18)",
  },

  playIconWrapper: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginLeft: -16,
    marginTop: -16,
    opacity: 0.9,
  },
});
