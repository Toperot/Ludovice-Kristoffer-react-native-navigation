import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  Text,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { fetchProducts } from "../api/productsApi";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";
import { useTheme } from "../context/ThemeContext";
import { DarkTheme, LightTheme } from "../styles/colors";

export default function HomeScreen({ navigation }: any) {
  const { dark } = useTheme();
  const theme = dark ? DarkTheme : LightTheme;

  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "price">("name");
  const [showSort, setShowSort] = useState(false);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const filtered = useMemo(() => {
    return products
      .filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) =>
        sort === "price"
          ? a.price - b.price
          : a.name.localeCompare(b.name)
      );
  }, [products, query, sort]);

  return (
    <View style={{ flex: 1, padding: 10, backgroundColor: theme.background }}>
      {/* Search + Sort */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: theme.card,
          borderRadius: 12,
          paddingHorizontal: 12,
          marginBottom: 10,
        }}
      >
        <TouchableOpacity onPress={() => setShowSort(true)}>
          <Ionicons name="filter" size={18} color={theme.muted} />
        </TouchableOpacity>

        <Ionicons
          name="search"
          size={18}
          color={theme.muted}
          style={{ marginLeft: 8 }}
        />

        <TextInput
          placeholder="Search products"
          placeholderTextColor={theme.muted}
          value={query}
          onChangeText={setQuery}
          style={{
            flex: 1,
            padding: 10,
            color: theme.text,
          }}
        />
      </View>

      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate("ProductDetail", { product: item })
            }
          />
        )}
      />

      {/* Sort Modal */}
      <Modal transparent visible={showSort} animationType="fade">
        <TouchableOpacity
          onPress={() => setShowSort(false)}
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: theme.card,
              padding: 20,
              borderRadius: 14,
              width: "70%",
            }}
          >
            <Text style={{ fontWeight: "700", color: theme.text }}>
              Sort by
            </Text>

            <TouchableOpacity
              onPress={() => {
                setSort("name");
                setShowSort(false);
              }}
            >
              <Text style={{ color: theme.primary, marginTop: 10 }}>
                Name
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setSort("price");
                setShowSort(false);
              }}
            >
              <Text style={{ color: theme.primary, marginTop: 10 }}>
                Price
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
