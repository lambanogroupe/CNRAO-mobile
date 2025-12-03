import { LinearGradient } from "expo-linear-gradient";
import {
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import HTMLRender from "react-native-render-html";
import { useSelector } from "react-redux";
import moment from "moment";
export default function ArticleScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const requestConfig = useSelector((state: any) => state.requestConfig);
  return (
    <View style={{ flex: 1, width: "100%", backgroundColor: "white" }}>
      <ImageBackground
        source={{
          uri: `${requestConfig.data.baseUrl.replace("/api", "")}${
            route.params?.picture
          }`,
        }}
        alt="photo-article"
        style={{ width: "100%", height: 200 }}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.3)", "rgba(0,0,0,0.1)"]}
          style={{ flex: 1, width: "100%" }}
        >
          <View style={{ marginLeft: 0, width: 20, marginTop: 20 }}>
            <Pressable
              style={{ width: 61, height: 61, borderRadius: 75, marginLeft: 3 }}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={35} color="white" />
            </Pressable>
          </View>
        </LinearGradient>
      </ImageBackground>
      <View
        style={{
          width: "100%",
          backgroundColor: "white",
          flex: 1,
          borderTopEndRadius: 20,
          borderTopStartRadius: 20,
          marginTop: -20,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginLeft: 15,
            padding: 5,
            paddingBottom: 0,
            fontFamily: "roboto-slab",
          }}
        >
          {route.params?.name}
        </Text>
        <Text
          style={{
            color: "gray",
            paddingLeft: 5,
            marginLeft: 15,
            fontFamily: "roboto-slab",
          }}
        >
          {route.params?.created_at
            ? moment(route.params?.created_at).fromNow()
            : ""}
        </Text>
        <ScrollView style={{ flex: 1, width: "100%" }}>
          <View style={{ width: "90%", alignSelf: "center" }}>
            <HTMLRender
              source={{ html: route.params?.comment }}
              baseStyle={{ fontSize: 18, fontFamily: "roboto-slab" }}
              contentWidth={100}
            ></HTMLRender>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
