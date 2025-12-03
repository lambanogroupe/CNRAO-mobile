import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { ScreenName } from "../../utils/constant/screen-name.contant";
import { Image, Pressable } from "react-native";
import { useEffect, useState } from "react";
import { ColorTheme } from "../../theme/color.theme";

export default function SetupHomeScreen() {
  const navigation = useNavigation();
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    setIsOpen(true);
    setTimeout(() => {
      setIsOpen(false);
      navigation.navigate(ScreenName.Setup);
    }, 500);
  }, []);
  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[ColorTheme.primary[400], ColorTheme.primary[500]]}
    >
      <Pressable
        onPress={() => navigation.navigate(ScreenName.Setup)}
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Image
          source={require("../../assets/logo.png")}
          alt="logo"
          resizeMode="contain"
          style={{ height: 250 }}
        ></Image>
      </Pressable>
    </LinearGradient>
  );
}
