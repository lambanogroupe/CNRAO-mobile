import AntDesign from "@expo/vector-icons/AntDesign";
import React, { useState } from "react";
import { FlatList, Modal, Pressable, Text, TouchableOpacity, View } from "react-native";

export default function CustomSelect({ data, placeholder, selectedValue, onValueChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ width: "100%" }}>
      {/* Sélecteur principal */}
      <Pressable
        onPress={() => setVisible(true)}
        style={{
          flexDirection: "row",
          alignItems: "center",      // centre verticalement
          justifyContent: "space-between",
          paddingVertical: 12,
          paddingHorizontal: 12,
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          backgroundColor: "#f9f9f9",
        }}
      >
        <Text
          style={{
            fontSize: 14,
            color: selectedValue ? "black" : "#999",
            textAlignVertical: "center", // important pour Android
            flexShrink: 1,                // le texte ne déborde pas
          }}
        >
          {selectedValue
            ? data.find((d) => d.value === selectedValue)?.label ?? placeholder
            : placeholder ?? "Choisir une option"}
        </Text>
        <AntDesign name="down" size={18} color="black" style={{ marginLeft: 10 }} />
      </Pressable>

      {/* Modal pour afficher les options */}
      <Modal visible={visible} transparent animationType="slide">
        <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.3)" }}>
          <View
            style={{
              maxHeight: "60%",
              backgroundColor: "white",
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
              padding: 16,
            }}
          >
            <FlatList
              data={data}
              keyExtractor={(item) => item.value.toString()}
              renderItem={({ item }) => {
                const isSelected = item.value === selectedValue;
                return (
                  <TouchableOpacity
                    style={{
                      paddingVertical: 12,
                      paddingHorizontal: 10,
                      borderWidth: 1,
                      borderColor: isSelected ? "#FC9922" : "#FC9922", // ✅ bleu si sélectionné
                      borderRadius: 8,
                      marginBottom: 10,
                      backgroundColor: isSelected ? "#FC9922" : "#fff", // ✅ fond bleu clair si sélectionné
                    }}
                    onPress={() => {
                      onValueChange(item.value);
                      setVisible(false);
                    }}
                  >
                    <Text style={{ fontSize: 14, flexWrap: "wrap", color: isSelected ? "white" : "black" }}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
            <Pressable
              onPress={() => setVisible(false)}
              style={{
                marginTop: 12,
                alignSelf: "center",
                paddingVertical: 8,
                paddingHorizontal: 16,
              }}
            >
              <Text style={{ color: "red", fontWeight: "600" }}>Annuler</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
