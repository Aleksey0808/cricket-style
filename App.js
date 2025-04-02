
import { View, Image, StyleSheet, StatusBar } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import DetailedScreen from "./src/screens/DetailedScreen";
import QuizScreen from "./src/screens/QuizScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import QuizProvider from "./src/context/QuizProvider";

const Stack = createStackNavigator();

export default function App() {

  return (
    <FontProvider>
      <QuizProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Detailed" component={DetailedScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Quiz" component={QuizScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      </QuizProvider>
    </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1C1C1D", 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
    position: "absolute",
    height: 90,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  iconWrapper: {
    borderTopWidth: 1,
    borderTopColor: '#4B576B',
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#BD286B",
    borderRadius: 3,
    marginTop: 20,
  },
});
