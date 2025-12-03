import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useRef, useState } from "react";
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from "react-native";
import Swiper from "react-native-swiper";
import { ColorTheme } from "../../theme/color.theme";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function SetupScreen() {
  const [index, setIndex] = useState(0);
  const swiper = useRef(null);
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Swiper
        loop={false}
        ref={swiper}
        dotColor={ColorTheme.secondary[200]}
        activeDotColor={ColorTheme.secondary[500]}
        onIndexChanged={(index) => setIndex(index)}
      >
        <View style={styles.stepContainer}>
          <View style={styles.stepElementTop}>
            <Image
              alt="setup-1"
              source={require("../../assets/setup-1.png")}
            ></Image>
          </View>
          <View style={{ flex: 1, width: "100%" }}>
            <Text
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 20,
                color: ColorTheme.primary[500],
                fontFamily: "roboto-slab",
              }}
            >
              Prévenir le cancer
            </Text>
            <Text
              style={{
                width: "70%",
                marginTop: 15,
                alignSelf: "center",
                textAlign: "center",
                fontFamily: "roboto-slab",
              }}
            >
              Informer et donner des conseils et astuces sur le cancer
            </Text>
            <Pressable
              style={{ alignSelf: "center", marginVertical: 20 }}
              onPress={() => swiper.current.scrollBy(1)}
            >
              <Feather
                name="arrow-right-circle"
                size={30}
                color={ColorTheme.secondary[500]}
              />
            </Pressable>

            <Pressable onPress={() => navigation.navigate(ScreenName.HomeAuth)}>
              <Text
                style={{
                  color: ColorTheme.primary[500],
                  textAlign: "center",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                Passer cette étape
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.stepContainer}>
          <View style={styles.stepElementTop}>
            <Image
              alt="setup-1"
              source={require("../../assets/setup-2.png")}
            ></Image>
          </View>
          <View style={{ flex: 1, width: "100%" }}>
            <Text
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 20,
                color: ColorTheme.primary[500],
                fontFamily: "roboto-slab",
              }}
            >
              Vous suivre
            </Text>
            <Text
              style={{
                width: "70%",
                marginTop: 15,
                alignSelf: "center",
                textAlign: "center",
                fontFamily: "roboto-slab",
              }}
            >
              Notifier et alerter les personnes de façon automatique sur les
              périodes de consultation.
            </Text>
            <Pressable
              style={{ alignSelf: "center", marginVertical: 20 }}
              onPress={() => swiper.current.scrollBy(1)}
            >
              <Feather
                name="arrow-right-circle"
                size={30}
                color={ColorTheme.secondary[500]}
              />
            </Pressable>
            <Pressable onPress={() => navigation.navigate(ScreenName.HomeAuth)}>
              <Text
                style={{
                  color: ColorTheme.primary[500],
                  textAlign: "center",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                Passer cette étape
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.stepContainer}>
          <View style={styles.stepElementTop}>
            <Image
              alt="setup-1"
              source={require("../../assets/setup-3.png")}
            ></Image>
          </View>
          <View style={{ flex: 1, width: "100%" }}>
            <Text
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 20,
                color: ColorTheme.primary[500],
                fontFamily: "roboto-slab",
              }}
            >
              Gérer vos rendez-vous
            </Text>
            <Text
              style={{
                width: "70%",
                marginTop: 15,
                alignSelf: "center",
                textAlign: "center",
                fontFamily: "roboto-slab",
              }}
            >
              Prendre rendez-vous au CNRAO pour faire un examen ou trouver
              centre de dépistage
            </Text>
            <Pressable
              style={{ alignSelf: "center", marginVertical: 20 }}
              onPress={() => navigation.navigate(ScreenName.HomeAuth)}
            >
              <Feather
                name="arrow-right-circle"
                size={30}
                color={ColorTheme.secondary[500]}
              />
            </Pressable>
            <Pressable onPress={() => navigation.navigate(ScreenName.HomeAuth)}>
              <Text
                style={{
                  color: ColorTheme.primary[500],
                  textAlign: "center",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                Passer cette étape
              </Text>
            </Pressable>
          </View>
        </View>
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  stepContainer: {
    flex: 1,
    justifyContent: "center",
    overflow: "hidden",
    alignItems: "center",
  },
  stepElementTop: {
    flex: 1.5,
    borderBottomLeftRadius: 1000,
    borderBottomRightRadius: 1000,
    width: Dimensions.get("window").width * 2.2,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: ColorTheme.primary[100],
  },
});
