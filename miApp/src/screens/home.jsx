import React from "react";
import { View, Text, Button } from "react-native";
import { Link } from "@react-navigation/native";

export default function Home({ navigation }) {
  return (
    <View>
      <Link screen="Books" style={{ color: "blue", marginTop: 10 }}>
        Ir a la pantalla de libros
      </Link>
      <Link screen="Movies" style={{ color: "blue", marginTop: 10 }}>
        Ir a la pantalla de películas
      </Link>
      <Link screen="Anime" style={{ color: "blue", marginTop: 10 }}>
        Ir a la pantalla de anime
      </Link>
      <Link screen="Music" style={{ color: "blue", marginTop: 10 }}>
        Ir a la pantalla de música
      </Link>
      <Link screen="Profile" style={{ color: "blue", marginTop: 10 }}>
        Ir a la pantalla de perfil
      </Link>
    </View>
  );
}
