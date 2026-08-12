import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "../screens/login.jsx";
import Home from "../screens/home.jsx";
import BooksScreen from "../screens/booksScreen.jsx";
import MoviesScreen from "../screens/moviesScreen.jsx";
import AnimesScreen from "../screens/animesScreen.jsx";
import MusicScreen from "../screens/musicScreen.jsx";
import ProfileScreen from "../screens/profileScreen.jsx";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Books" component={BooksScreen} />
      <Stack.Screen name="Movies" component={MoviesScreen} />
      <Stack.Screen name="Anime" component={AnimesScreen} />
      <Stack.Screen name="Music" component={MusicScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}
