import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";

export default function HeaderThemeToggle() {
  const { dark, toggleTheme } = useTheme();

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={styles.iconTouch}
      hitSlop={8}
    >
      <Ionicons
        name={dark ? "sunny-outline" : "moon-outline"}
        size={24}
        color="#FFFFFF"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  iconTouch: {
    padding: 6,
  },
});
