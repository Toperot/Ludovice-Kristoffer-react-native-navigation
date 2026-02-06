import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { DarkTheme, LightTheme } from "../styles/colors";

import HomeScreen from "../screens/HomeScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import HeaderThemeToggle from "../components/HeaderThemeToggle";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { dark } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  const BackButton = ({ navigation }: any) => (
    <TouchableOpacity
      onPress={() => navigation.goBack()}
      style={styles.iconTouch}
      hitSlop={8}
    >
      <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
    </TouchableOpacity>
  );

  const CartButton = ({ navigation }: any) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Cart")}
      style={styles.iconTouch}
      hitSlop={8}
    >
      <Ionicons name="cart-outline" size={24} color="#FFFFFF" />
    </TouchableOpacity>
  );

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.primary,
        },
        headerTitleStyle: {
          fontWeight: "700",
          color: "#FFFFFF",
        },
        headerTitleAlign: "center",
      }}
    >
      {/* HOME */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          headerLeft: () => null,
          headerRight: () => (
            <View style={styles.rightRow}>
              <CartButton navigation={navigation} />
              <HeaderThemeToggle />
            </View>
          ),
        })}
      />

      {/* PRODUCT DETAIL */}
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={({ navigation }) => ({
          headerTitle: "Product Detail",
          headerLeft: () => <BackButton navigation={navigation} />,
          headerRight: () => (
            <View style={styles.rightRow}>
              <CartButton navigation={navigation} />
              <HeaderThemeToggle />
            </View>
          ),
        })}
      />

      {/* CART */}
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={({ navigation }) => ({
          headerLeft: () => <BackButton navigation={navigation} />,
          headerRight: () => <HeaderThemeToggle />,
        })}
      />

      {/* CHECKOUT */}
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{
          headerLeft: () => null,
          headerRight: () => null,
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  iconTouch: {
    padding: 6,
  },
  rightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingRight: 4,
  },
});
