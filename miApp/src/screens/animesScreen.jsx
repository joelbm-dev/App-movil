import React from "react";
import { View, Text, ImageBackground } from "react-native";

import animesBackground from "../../assets/backgrounds/animesBackground.jpg";

export default function AnimesScreen() {
  return (
    <View>
      <ImageBackground source={animesBackground}>
        <Text>Animes Screen</Text>
      </ImageBackground>
    </View>
  );
}
