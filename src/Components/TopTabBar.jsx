import React from "react";
import { Dimensions } from "react-native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import Feather from "react-native-vector-icons/Feather";
import { commonColor } from "../Assets/Color";

// Screens
import PostsTab from "./PostsTab";
import VideosTab from "./VideosTab";
import TaggedTab from "./TaggedTab";
import AboutTab from "./AboutTab";

Feather.loadFont(); // ensure icons load

const Tab = createMaterialTopTabNavigator();
const { height } = Dimensions.get("window");

export default function TopTabBar() {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarShowLabel: false,          // hide text
                tabBarIndicatorStyle: {
                    backgroundColor: "#000",
                    height: 2,
                },
                tabBarStyle: {
                    backgroundColor: commonColor.pageBackgroundColor,
                    borderBottomWidth: 1,
                    borderColor: commonColor.borderColor,
                    height: height * 0.065,
                    minHeight: 50,
                    elevation: 0,
                },
                tabBarItemStyle: {
                    justifyContent: "center",
                    alignItems: "center",
                    paddingVertical: 8,
                },
            }}
        >

            <Tab.Screen
                name="Posts"
                component={PostsTab}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <Feather
                            name="grid"
                            size={26}
                            color={focused ? "#000" : "#999"}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Videos"
                component={VideosTab}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <Feather
                            name="video"
                            size={26}
                            color={focused ? "#000" : "#999"}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Tagged"
                component={TaggedTab}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <Feather
                            name="tag"
                            size={26}
                            color={focused ? "#000" : "#999"}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="About"
                component={AboutTab}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <Feather
                            name="user"
                            size={26}
                            color={focused ? "#000" : "#999"}
                        />
                    ),
                }}
            />

        </Tab.Navigator>
    );
}
