import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { ImageBackground, Pressable, Text } from "react-native";
import { ScreenName } from "../utils/constant/screen-name.contant";
import { useSelector } from "react-redux";

export default function ArtileLargeItemComponent({ data }) {
  const navigation = useNavigation();
  const requestConfig = useSelector((state: any) => state.requestConfig);
  return (
    <Pressable
      style={{
        width: "90%",
        borderRadius: 10,
        overflow: "hidden",
        height: 110,
        marginVertical: 3,
        alignSelf: "center",
      }}
      onPress={() =>
        navigation.navigate(ScreenName.ArticleStack, {
          screen: ScreenName.Article,
          params: data,
        })
      }
    >
      <ImageBackground
        source={{
          uri: `${requestConfig.data?.baseUrl.replace("/api", "")}${
            data?.picture
          }`,
        }}
        style={{ flex: 1 }}
      >
        <LinearGradient
          style={{ flex: 1, justifyContent: "center" }}
          colors={[
            "rgba(255,255,255,0.6)",
            "rgba(255,255,255,0.3)",
            "rgba(255,255,255,0.1)",
          ]}
          end={{ x: 1, y: 0 }}
        >
          <Text
            style={{
              width: "50%",
              fontWeight: "bold",
              marginLeft: 5,
              color: "#232323",
              fontSize: 18,
            }}
            numberOfLines={2}
          >
            {data.name}
          </Text>
        </LinearGradient>
      </ImageBackground>
    </Pressable>
  );
}
