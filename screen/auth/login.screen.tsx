import {
  Ionicons,
  MaterialIcons
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as React from "react";
import { useCallback, useState } from "react";
import {
  Dimensions,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  addResource,
  updateResource,
} from "../../Store/reducers/action";
import Button from "../../component/button.component";
import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { useDatabase } from "../../hooks/use-data-base.hook";
import { ColorTheme } from "../../theme/color.theme";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function LoginScreen() {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);
  const [value, setValue] = useState({ email: "", password: "" });
  const { fetchData } = useRequest();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { createAlertNotifcation } = useNotification();
  const { saveToDatabase } = useDatabase();

  // const [userInfo, setUserInfo] = React.useState(null);
  // const [request, response, promptAsync] = Google.useAuthRequest({
  //   expoClientId:
  //     "627234257582-dl2438kmipvu2obak4kficin2f9pej3e.apps.googleusercontent.com",
  //   iosClientId:
  //     "627234257582-06u3d4so9e2qhb02gcabmhj6iqkrr8qk.apps.googleusercontent.com",
  //   androidClientId:
  //     "627234257582-0d5t1vss1eg10ja9ipsrlv3niosl9vcf.apps.googleusercontent.com",
  // });

  const handleTextClick = () => {
    navigation.navigate(ScreenName.Reset); // Assurez-vous de remplacer 'ResetScreen' par le nom de votre écran de réinitialisation.
  };

  const submit = useCallback(async () => {
    // alert(JSON.stringify("okkkkk"))
    setLoading(true); // Activer le spinner pendant la requête
    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/auth/login",
      payload: value,
    });
    setLoading(false);
    console.log(data, error);
    if (error.code === 404) {
      createAlertNotifcation({
        title: "Erreur",
        description: "Utilisateur non trouvé !",
        status: "error",
      });
    } else if (error.code === 400) {
      createAlertNotifcation({
        title: "Erreur",
        description: "Nom d'utilisateur ou mot de passe incorrect !",
        status: "error",
      });
    } else if (error.code != -1)
      createAlertNotifcation({
        title: "Erreur",
        description: error.message,
        status: "error",
      });
    else if (data?.success) {
      // if (data.user?.sex != "M")
      //   dispatch(
      //     updateResource(ReducerEnum.Config, {
      //       token: data.token,
      //       state: ConfigStateEnum.Auth,
      //     })
      //   );

      const userData = {
        id: data?.user.id,
        firstname: data.user?.firstname,
        lastname: data.user?.lastname,
        email: data.user?.email || "",
        username: data.user?.username || "",
        contry: data.user?.contry || "",
        profil: data.user?.profil || "",
        password: value.password,
        phone: data.user?.phone,
        phone_code: data.user?.phone_code || "",
        birthday: data.user?.birthday || "",
        sexe: data.user?.sex || "",
        sex: data.user?.sex || "",
        is_menopausal: data.user?.is_menopausal || 0,
        place_residence: data.user?.place_residence || "",
        type: data.user?.sex == "F" ? "1" : "",
      };
      // dispatch(addResource(ReducerEnum.User, userData));
      // saveToDatabase(DbSchemaEnum.User, userData);
      if (data.user?.sex === "M")
        navigation.navigate(ScreenName.Orientation, { data: data, userData });
      // navigation.navigate(ScreenName.Orientation);

      if (data.user?.sex === "F")
        navigation.navigate(ScreenName.Orientationf, { data: data, userData });
      if (data.user?.sex === null) {
        const user = userData;
        setLoading(true);
        dispatch(
          updateResource(ReducerEnum.Config, {
            token: data.token,
            state: ConfigStateEnum.Auth,
          })
        );
        dispatch(addResource(ReducerEnum.User, user));
        saveToDatabase(DbSchemaEnum.User, user);
        dispatch(addResource(ReducerEnum.User, { type }));
        setLoading(false);
      }
    }
  }, [value]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "white" }}>
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          height: Dimensions.get("window").height,
          width: "100%",
        }}
      >
        <Pressable
          style={{ alignSelf: "flex-start", marginLeft: 10 }}
          onPress={() => navigation.navigate(ScreenName.HomeAuth)}
        >
          <Ionicons name="chevron-back" size={35} color={"gray"} />
        </Pressable>
        <Text style={{ fontSize: 20, fontFamily: "roboto-slab" }}>
          Connexion
        </Text>
        <View style={{ marginTop: 50, width: "90%" }} mt={20} w={"90%"}>
          <View style={{ marginVertical: 5 }}>
            <Text style={{ fontFamily: "roboto-slab" }}>Mail ou Numéro</Text>
            <TextInput
              style={{
                backgroundColor: ColorTheme.primary[100],
                borderRadius: 15,
                paddingVertical: 5,
                paddingHorizontal: 15,
                fontFamily: "roboto-slab",
              }}
              onChangeText={(text) => setValue({ ...value, email: text })}
            ></TextInput>
          </View>
          <View style={{ marginVertical: 5 }}>
            <Text style={{ fontFamily: "roboto-slab" }}> Mot de passe</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: ColorTheme.primary[100],
                borderRadius: 15,
              }}
            >
              <TextInput
                style={{
                  paddingVertical: 5,
                  paddingHorizontal: 15,
                  fontFamily: "roboto-slab",
                  flex: 1,
                }}
                secureTextEntry={!showPassword}
                onChangeText={(text) => setValue({ ...value, password: text })}
              ></TextInput>
              <Pressable
                style={{ marginRight: 10 }}
                onPress={() => setShowPassword(!showPassword)}
              >
                <MaterialIcons
                  size={24}
                  name={!showPassword ? "visibility" : "visibility-off"}
                />
              </Pressable>
            </View>
          </View>
          <Pressable onPress={handleTextClick}>
            <Text
              style={{
                color: ColorTheme.secondary[500],
                alignSelf: "flex-end",
                marginRight: 15,
                fontFamily: "roboto-slab",
              }}
            >
              Mot de passe oublié ?
            </Text>
          </Pressable>
          <Button
            title={"Se connecter"}
            style={{ width: "100%", backgroundColor: ColorTheme.primary[500] }}
            onPress={submit}
            isLoading={loading}
          ></Button>
          {/* <Box flexDirection={"row"} mt={10} alignItems={"center"}>
            <Divider flex={1} h={1.6} bg={"primary.500"}></Divider>
            <Text mx={5}>Ou se connecter avec</Text>
            <Divider flex={1} h={1.6} bg={"primary.500"}></Divider>
          </Box>
          <Box mt={5} flexDir={"row"} justifyContent={"space-evenly"}>
            <TouchableOpacity onPress={promptAsync}>
              <Box flexDirection={"row"} alignItems={"center"}>
                <Image
                  style={{ width: 20, height: 20 }}
                  source={require("../../assets/google.png")}
                ></Image>
                <Text ml={2} fontSize={"lg"}>
                  Gmail
                </Text>
              </Box>
            </TouchableOpacity>
            <Box flexDirection={"row"} alignItems={"center"}>
              <AntDesign name="apple1" size={20} color="black" />
              <Text ml={1} fontSize={"lg"}>
                Apple
              </Text>
            </Box>
            <Box flexDirection={"row"} alignItems={"center"}>
              <FontAwesome name="facebook-f" size={20} color="#4285F4" />
              <Text ml={2} fontSize={"lg"}>
                Facebook
              </Text>
            </Box>
          </Box> */}
        </View>
      </View>
    </ScrollView>
  );
}
