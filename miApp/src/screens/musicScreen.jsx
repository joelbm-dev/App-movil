import React from "react";
import { View, Text, ImageBackground } from "react-native";

import musicBackground from "../../assets/backgrounds/musicBackground.jpg";

export default function MusicScreen() {
  return (
    <View>
      <ImageBackground source={musicBackground}>
        <Text>Music Screen</Text>
      </ImageBackground>
    </View>
  );
}