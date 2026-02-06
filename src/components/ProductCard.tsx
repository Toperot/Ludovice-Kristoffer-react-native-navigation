import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Product } from "../types";
import { useTheme } from "../context/ThemeContext";
import { DarkTheme, LightTheme } from "../styles/colors";

type Props = {
  product: Product;
  onPress: () => void;
};

export default function ProductCard({ product, onPress }: Props) {
  const { dark } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.card, { backgroundColor: theme.card }]}
    >
      <Image source={{ uri: product.image }} style={styles.image} />

      <Text numberOfLines={2} style={[styles.title, { color: theme.text }]}>
        {product.name}
      </Text>

      <View style={styles.row}>
        <Text style={{ color: theme.muted }}>${product.price}</Text>
        <Ionicons
          name="chevron-forward"
          size={18}
          color={theme.primary}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 12,
    margin: 6,
    borderRadius: 14,
    elevation: 3,
  },
  image: {
    height: 100,
    resizeMode: "contain",
    marginBottom: 8,
  },
  title: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
