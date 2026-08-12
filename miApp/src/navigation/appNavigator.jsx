import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "../screens/login.jsx";
import Home from "../screens/home.jsx";
import BooksScreen from "../screens/booksScreen.jsx";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Home" component={Home} />
      {/* <Stack.Screen name="Books" component={BooksScreen} /> */}
    </Stack.Navigator>
  );
}
