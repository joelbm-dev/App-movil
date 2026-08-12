import React from "react";
import { View, Text, Button } from "react-native";

export default function Login({ navigation }) {
  return (
    <View>
      <Button
        title="Iniciar sesión"
        onPress={() => navigation.navigate("Home")}
      />
    </View>
  );
}
