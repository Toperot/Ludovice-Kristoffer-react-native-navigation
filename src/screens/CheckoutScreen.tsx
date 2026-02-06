import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { CommonActions } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { DarkTheme, LightTheme } from "../styles/colors";

export default function CheckoutScreen({ route, navigation }: any) {
  const { selected } = route.params;
  const { cart, clearCart } = useCart();
  const { dark } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  const items = cart.filter((item) => selected.includes(item.id));
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    Alert.alert("Checkout successful", "Thank you for your purchase", [
      {
        text: "OK",
        onPress: () => {
          clearCart();
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "Home" }],
            })
          );
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: theme.background }}>
      {items.map((item) => (
        <View
          key={item.id}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginBottom: 12,
            backgroundColor: theme.card,
            padding: 12,
            borderRadius: 12,
          }}
        >
          <Image
            source={{ uri: item.image }}
            style={{
              width: 50,
              height: 50,
              resizeMode: "contain",
            }}
          />

          {/* TEXT CONTAINER */}
          <View style={{ flex: 1 }}>
            <Text
              numberOfLines={2}
              ellipsizeMode="tail"
              style={{
                color: theme.text,
                fontWeight: "600",
                marginBottom: 4,
              }}
            >
              {item.name}
            </Text>

            <Text style={{ color: theme.muted }}>
              {item.quantity} × ${item.price}
            </Text>
          </View>
        </View>
      ))}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: theme.text,
          marginVertical: 16,
        }}
      >
        Total: ${total}
      </Text>

      <TouchableOpacity
        onPress={handleCheckout}
        style={{
          backgroundColor: theme.primary,
          padding: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          Confirm Checkout
        </Text>
      </TouchableOpacity>
    </View>
  );
}
