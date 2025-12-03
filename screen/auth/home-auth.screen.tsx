import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { ScreenName } from "../../utils/constant/screen-name.contant";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateResource } from "../../Store/reducers/action";
import { ReducerEnum } from "../../enum/reducer.enum";
import { ConfigStateEnum } from "../../enum/config-state.enum";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image, Pressable, Text, View } from "react-native";
import { ColorTheme } from "../../theme/color.theme";

export default function HomeLoginPage() {
  const navigation = useNavigation();
  const config = useSelector((state: any) => state.config);
  const dispatch = useDispatch();
  const passWithoutAccount = useCallback(async () => {
    await AsyncStorage.setItem("type", "3");
    dispatch(
      updateResource(ReducerEnum.Config, {
        state: ConfigStateEnum.Auth,
      })
    );
  }, []);
  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[ColorTheme.primary[400], ColorTheme.primary[500]]}
    >
      <StatusBar backgroundColor={ColorTheme.primary[400]}></StatusBar>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image
          source={require("../../assets/logo.png")}
          alt="logo"
          resizeMode="contain"
          style={{ height: 250, marginBottom: 40 }}
        ></Image>
        <Text
          style={{ fontSize: 30, color: "white", fontFamily: "roboto-slab" }}
        >
          Akwaba !
        </Text>
        <Text
          style={{
            marginTop: 15,
            color: "white",
            fontSize: 15,
            width: "70%",
            textAlign: "center",
            fontFamily: "roboto-slab",
          }}
        >
          sur votre application de lutte contre le cancer
        </Text>

        <Pressable
          style={{
            marginTop: 20,
            width: "80%",
            borderRadius: 15,
            backgroundColor: ColorTheme.secondary[500],
            paddingVertical: 10,
          }}
          onPress={() => navigation.navigate(ScreenName.Login)}
        >
          <Text
            style={{
              color: "white",
              textAlign: "center",
              fontSize: 15,
              fontFamily: "roboto-slab",
            }}
          >
            Se connecter
          </Text>
        </Pressable>
        <Pressable
          style={{
            marginTop: 20,
            width: "80%",
            borderRadius: 15,
            backgroundColor: "white",
            paddingVertical: 10,
          }}
          onPress={() => navigation.navigate(ScreenName.SignIn)}
        >
          <Text
            style={{
              textAlign: "center",
              fontSize: 15,
              fontFamily: "roboto-slab",
            }}
          >
            S'inscrire
          </Text>
        </Pressable>
        <Pressable style={{ marginTop: 20 }} onPress={passWithoutAccount}>
          <Text style={{ color: "white", fontFamily: "roboto-slab" }}>
            Continuer sans compte
          </Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}
