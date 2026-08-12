import React from "react";
import { View, Text, ImageBackground } from "react-native";

import moviesBackground from "../../assets/backgrounds/moviesBackground.jpg";

export default function MoviesScreen() {
  return (
    <View>
      <ImageBackground source={moviesBackground}>
        <Text>Movies Screen</Text>
      </ImageBackground>
    </View>
  );
}