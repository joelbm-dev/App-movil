import React from "react";
import { View, Text, ImageBackground } from "react-native";

import booksBackground from "../../assets/backgrounds/booksBackground.jpg";

export default function BooksScreen() {
  return (
    <View>
      <ImageBackground source={booksBackground}>
        <Text>Books Screen</Text>
      </ImageBackground>
    </View>
  );
}
