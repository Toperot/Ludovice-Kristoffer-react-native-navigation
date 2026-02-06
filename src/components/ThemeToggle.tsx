import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { DarkTheme, LightTheme } from "../styles/colors";

export default function ThemeToggle() {
  const { dark, toggleTheme } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  return (
    <View style={styles.container}>
      <Text style={{ color: theme.text }}>
        {dark ? "Dark Mode" : "Light Mode"}
      </Text>
      <Switch value={dark} onValueChange={toggleTheme} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
});
