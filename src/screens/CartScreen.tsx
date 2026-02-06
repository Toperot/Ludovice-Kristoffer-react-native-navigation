import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { DarkTheme, LightTheme } from "../styles/colors";

export default function CartScreen({ navigation }: any) {
  const { cart, increaseQty, decreaseQty } = useCart();
  const { dark } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    if (cart.length === 0) setSelected([]);
  }, [cart]);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const allSelected = cart.length > 0 && selected.length === cart.length;

  const toggleSelectAll = () => {
    setSelected(allSelected ? [] : cart.map((i) => i.id));
  };

  if (cart.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.background }}>
        <Text style={{ color: theme.muted }}>Your cart is empty</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: theme.background }}>
      <TouchableOpacity
        onPress={toggleSelectAll}
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        <Ionicons
          name={allSelected ? "checkbox" : "square-outline"}
          size={22}
          color={theme.primary}
        />
        <Text style={{ marginLeft: 8, color: theme.text, fontWeight: "600" }}>
          Select All
        </Text>
      </TouchableOpacity>

      {cart.map((item) => {
        const checked = selected.includes(item.id);

        return (
          <View
            key={item.id}
            style={{
              backgroundColor: theme.card,
              padding: 14,
              borderRadius: 14,
              marginBottom: 12,
              flexDirection: "row",
              gap: 12,
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: 60, height: 60, resizeMode: "contain" }}
            />

            <View style={{ flex: 1 }}>
              <TouchableOpacity onPress={() => toggleSelect(item.id)}>
                <Ionicons
                  name={checked ? "checkbox" : "square-outline"}
                  size={20}
                  color={theme.primary}
                />
              </TouchableOpacity>

              <Text style={{ color: theme.text, fontWeight: "600" }}>
                {item.name}
              </Text>

              <Text style={{ color: theme.muted }}>
                ${item.price * item.quantity}
              </Text>

              <View style={{ flexDirection: "row", gap: 16, marginTop: 6 }}>
                <TouchableOpacity onPress={() => decreaseQty(item.id)}>
                  <Ionicons name="remove-circle" size={26} color={theme.primary} />
                </TouchableOpacity>
                <Text style={{ color: theme.text }}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => increaseQty(item.id)}>
                  <Ionicons name="add-circle" size={26} color={theme.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );
      })}

      <TouchableOpacity
        disabled={selected.length === 0}
        onPress={() => navigation.navigate("Checkout", { selected })}
        style={{
          backgroundColor:
            selected.length === 0 ? theme.border : theme.primary,
          padding: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          Checkout Selected
        </Text>
      </TouchableOpacity>
    </View>
  );
}
