import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import LoginScreen from "../screens/LoginScreen";
import CreateStoryScreen from "../screens/CreateStoryScreen";
import ProfileSettingsScreen from "../screens/ProfileSettingsScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="CreateStory" component={CreateStoryScreen} />
                <Stack.Screen name="ProfileSettings" component={ProfileSettingsScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}