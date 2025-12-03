import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ScreenName } from "../utils/constant/screen-name.contant";

export default function SuiviHomme20() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Soyez prudent.e</Text>

      <Text style={styles.subtitle}>
        Prévenir et suivre les conseils au quotidien est le meilleur moyen de
        lutter contre le cancer.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate(ScreenName.Home)}
      >
        <Text style={styles.buttonText}>Lire les conseils</Text>
      </TouchableOpacity>

      <Image
        source={require("../../assets/fin-question.png")}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 24,
    color: "#6200ea", // secondary.500
    fontWeight: "bold",
  },
  subtitle: {
    width: "80%",
    marginVertical: 20,
    textAlign: "center",
    fontSize: 18,
    color: "#333333",
  },
  button: {
    width: "80%",
    borderRadius: 75,
    backgroundColor: "#6200ea", // secondary.500
    paddingVertical: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  image: {
    height: "40%",
    width: "55%",
    marginTop: 20,
  },
});
