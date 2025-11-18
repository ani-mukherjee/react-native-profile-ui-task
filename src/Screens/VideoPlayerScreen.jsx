import { View, StyleSheet, TouchableOpacity, StatusBar } from "react-native";
import Video from "react-native-video";
import Feather from "react-native-vector-icons/Feather";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function VideoPlayerScreen() {
    const route = useRoute();
    const navigation = useNavigation();

    const { video } = route.params; // videoUrl + thumbnail

    return (
        <View style={styles.container}>
            <StatusBar hidden />

            <View style={styles.videoWrapper}>
                <Video
                    source={{ uri: video.videoUrl }}
                    style={styles.video}
                    resizeMode="contain"     // Full video visible
                    controls={true}
                />
            </View>

            {/* Back Button */}
            <TouchableOpacity
                style={styles.backBtn}
                onPress={() => navigation.goBack()}
            >
                <Feather name="arrow-left" size={26} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
    },

    videoWrapper: {
        flex: 1,
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
    },

    video: {
        ...StyleSheet.absoluteFillObject, // Best scaling
    },

    backBtn: {
        position: "absolute",
        top: 40,
        left: 10,
        padding: 8,
        backgroundColor: "rgba(247, 246, 246, 0.5)",
        borderRadius: 26,
    },
});
