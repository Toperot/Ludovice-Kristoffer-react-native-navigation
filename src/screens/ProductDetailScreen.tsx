import React, { useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import Toast from "../components/Toast";
import { DarkTheme, LightTheme } from "../styles/colors";
import { Product } from "../types";

export default function ProductDetailScreen({ route }: any) {
  const { product }: { product: Product } = route.params;
  const { addToCart, increaseQty, decreaseQty, cart } = useCart();
  const { dark } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  const [showToast, setShowToast] = useState(false);

  const cartItem = cart.find((i) => i.id === product.id);
  const qty = cartItem?.quantity ?? 0;

  const handleAdd = () => {
    addToCart(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1600);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: theme.background }}>
      <Image
        source={{ uri: product.image }}
        style={{ height: 220, resizeMode: "contain", marginBottom: 20 }}
      />

      <Text style={{ fontSize: 22, fontWeight: "700", color: theme.text }}>
        {product.name}
      </Text>

      <Text style={{ color: theme.muted, marginVertical: 12 }}>
        {product.description}
      </Text>

      <Text style={{ fontSize: 18, fontWeight: "700", color: theme.text }}>
        ${product.price}
      </Text>

      <View style={{ marginTop: 24 }}>
        {qty === 0 ? (
          <TouchableOpacity
            onPress={handleAdd}
            style={{
              backgroundColor: theme.primary,
              padding: 14,
              borderRadius: 12,
              flexDirection: "row",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Ionicons name="cart" size={20} color="#fff" />
            <Text style={{ color: "#fff", fontWeight: "700" }}>
              Add to Cart
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
            <TouchableOpacity onPress={() => decreaseQty(product.id)}>
              <Ionicons name="remove-circle" size={32} color={theme.primary} />
            </TouchableOpacity>

            <Text style={{ fontWeight: "700", color: theme.text }}>{qty}</Text>

            <TouchableOpacity onPress={() => increaseQty(product.id)}>
              <Ionicons name="add-circle" size={32} color={theme.primary} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Toast message="Added to cart" visible={showToast} />
    </ScrollView>
  );
}
