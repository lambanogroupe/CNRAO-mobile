import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text } from "react-native";
import { ImageBackground } from "react-native";
import { useSelector } from "react-redux";

export default function ConseilItemComponent({
  isHome,
  setModalOpen,
  data,
  setCurrentConseil,
}) {
  const requestConfig = useSelector((state: any) => state.requestConfig);
  return (
    <Pressable
      style={{
        width: isHome ? 120 : 150,
        marginHorizontal: 5,
        height: 180,
        borderRadius: 5,
        overflow: "hidden",
      }}
      onPress={() => {
        setModalOpen(true);
        setCurrentConseil(data);
      }}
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
          style={{ flex: 1 }}
          colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.5)"]}
        >
          <Text
            style={{
              marginTop: "auto",
              fontWeight: "bold",
              textAlign: "center",
              color: "white",
              padding: 5,
              fontFamily: "roboto-slab",
            }}
          >
            {data?.name}
          </Text>
        </LinearGradient>
      </ImageBackground>
    </Pressable>
  );
}
