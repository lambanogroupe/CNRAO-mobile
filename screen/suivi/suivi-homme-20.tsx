import { View, Text, Button, Image, Pressable } from "react-native";

import { useNavigation } from "@react-navigation/native";

import { ScreenName } from "../../utils/constant/screen-name.contant";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector } from "react-redux";

export default function SuiviHomme20() {
  const navigation = useNavigation();
  const user = useSelector((state: any) => state.user);

  const [type, setType] = useState("");

  useEffect(() => {
    const getType = async () => {
      const type = await AsyncStorage.getItem("type");
      // Faire quelque chose avec la valeur récupérée, par exemple, l'afficher dans la console
      console.log("Valeur récupérée depuis AsyncStorage :", type);
      setType(type);
    };

    getType();
  }, []); //

  return (
    <>
      {user.data.type === "2" && (
        <View style={{ flex: 1, width: "100%", justifyContent: "center", alignItems: "center", backgroundColor: "white", padding: 16 }}>
          <Text style={{ fontSize: 24, color: "#FC9922", marginBottom: 10 }}>
            Soyez prudent
          </Text>

          {/* <Text style={{ width: "80%", marginVertical: 10, textAlign: "center", fontSize: 18 }}>
          Nous mettons tout en oeuvre pour vous fournir un suivi de prévenir le cancer de la prostate
          </Text> */}

          <Button
            title="Suivre les conseils et articles"
            onPress={() => navigation.navigate("ArticleConseilHome")}
            color="#FC9922"
            style={{ width: "80%", borderRadius: 75 }}
          />

          <Button
            title="Plus tard"
            onPress={() => navigation.navigate("Home")}
            color="gray"
            style={{
              marginTop: 5,
              width: "80%",
              borderRadius: 75,
              textDecorationLine: "underline",
              backgroundColor: "transparent",
            }}
          />

          <Image
            source={require("../../assets/imh.png")}
            style={{ height: "45%", marginTop: 5, width: "55%" }}
            alt="image"
          />
        </View>
      )}

      {user.data.type === "1" && (
        <View style={{ flex: 1, width: "100%", justifyContent: "center", alignItems: "center", backgroundColor: "white", padding: 16 }}>
          <Text style={{ fontSize: 24, color: "#FC9922" }}>
            Soyez prudent.e
          </Text>

          <Text style={{ width: "80%", marginVertical: 10, textAlign: "center", fontSize: 18 }}>
            Prévenir et suivre les conseils au quotidien est le meilleur moyen de lutter contre le cancer.
          </Text>

          <Button
            title="Lire les conseils"
            onPress={() => navigation.navigate("Home")}
            color="#FC9922"
            style={{ width: "80%", borderRadius: 75 }}
          />

          <Image
            source={require("../../assets/fin-question.png")}
            style={{ height: "40%", marginTop: 5, width: "55%" }}
            alt="image"
          />
        </View>
      )}
    </>
  );
}
