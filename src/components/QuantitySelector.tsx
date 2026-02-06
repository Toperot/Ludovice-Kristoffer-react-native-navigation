import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
};

export default function QuantitySelector({ qty, onAdd, onRemove }: Props) {
  return (
    <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
      <TouchableOpacity onPress={onRemove}>
        <Ionicons name="remove-circle" size={28} color="#4F46E5" />
      </TouchableOpacity>
      <Text style={{ fontWeight: "700" }}>{qty}</Text>
      <TouchableOpacity onPress={onAdd}>
        <Ionicons name="add-circle" size={28} color="#4F46E5" />
      </TouchableOpacity>
    </View>
  );
}
