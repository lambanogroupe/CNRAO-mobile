import { useNavigation } from "@react-navigation/native";
import { ImageBackground, Pressable, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { ScreenName } from "../utils/constant/screen-name.contant";

export default function ArticleItemComponent({ data }) {
  const requestConfig = useSelector((state: any) => state.requestConfig);
  const navigation = useNavigation();
  return (
    <Pressable
      style={{
        width: 120,
        marginVertical: 10,
        marginHorizontal: 5,
        height: 180,
        borderRadius: 5,
        overflow: "hidden",
      }}
      onPress={() => navigation.navigate(ScreenName.HomeArticle, data)}
    >
      <ImageBackground
        source={{
          uri: `${requestConfig.data?.baseUrl.replace("/api", "")}${
            data?.picture
          }`,
        }}
        style={{ flex: 1 }}
      >
        <View
          style={{
            marginTop: "auto",
            height: "40%",
            padding: 5,
            borderTopEndRadius: 15,
            borderTopStartRadius: 15,
            backgroundColor: "white",
          }}
        >
          <Text
            style={{ textAlign: "center", fontFamily: "roboto-slab" }}
            numberOfLines={3}
          >
            {data.name}
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}
