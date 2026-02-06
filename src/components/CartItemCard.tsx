import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CartItem } from "../types";
import { useTheme } from "../context/ThemeContext";
import { DarkTheme, LightTheme } from "../styles/colors";

type Props = {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
};

export default function CartItemCard({
  item,
  onIncrease,
  onDecrease,
}: Props) {
  const { dark } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <Text style={[styles.name, { color: theme.text }]}>
        {item.name}
      </Text>
      <Text style={{ color: theme.text }}>
        ${item.price * item.quantity}
      </Text>

      <View style={styles.controls}>
        <TouchableOpacity onPress={onDecrease}>
          <Ionicons
            name="remove-circle-outline"
            size={30}
            color={theme.primary}
          />
        </TouchableOpacity>

        <Text style={[styles.qty, { color: theme.text }]}>
          {item.quantity}
        </Text>

        <TouchableOpacity onPress={onIncrease}>
          <Ionicons
            name="add-circle-outline"
            size={30}
            color={theme.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 10,
  },
  qty: {
    fontSize: 16,
    fontWeight: "600",
  },
});
