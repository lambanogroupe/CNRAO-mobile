import React from "react";
import { View, TouchableOpacity, Linking, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";

const mtcal = () => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginHorizontal: 5,
      }}
    >
      <TouchableOpacity
        onPress={() => {
          // Gérez ici l'ouverture du lien dans le navigateur
          Linking.openURL("https://cnrao-ci.com/condition-dutilisation-cnrao");
        }}
      >
        <Text
          style={{
            textDecorationLine: "underline",
            marginLeft: 5,
            alignSelf: "center",
            fontFamily: "roboto-slab",
            textAlign: "center",
          }}
        >
          {"Cliquez ici pour obtenir notre méthode de calcul"}
        </Text>
      </TouchableOpacity>

      <Text
        style={{
          marginLeft: 5,
          alignSelf: "center",
          alignContent: "center",
          textAlign: "center",
          fontFamily: "roboto-slab",
        }}
      >
        {
          " La consultation d'un médecin est toujours exigée. Prendre rendez-vous au CNRAO ou dans des centres agréés."
        }
      </Text>
    </View>
  );
};

export default mtcal;
