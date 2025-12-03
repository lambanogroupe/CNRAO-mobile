import {
    AntDesign,
    EvilIcons,
    FontAwesome,
    Ionicons,
    MaterialIcons,
  } from "@expo/vector-icons";
  import { useNavigation } from "@react-navigation/native";

  import { Dimensions, ScrollView, View, Text, TextInput, Button, StyleSheet,TouchableOpacity, ActivityIndicator, Alert } from "react-native";

  import { ScreenName } from "../../utils/constant/screen-name.contant";
  import { useCallback, useEffect, useState } from "react";
  import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
  import { useDispatch } from "react-redux";
  import {
    CREATE_RESOURCE_REQUEST,
    addResource,
    updateResource,
  } from "../../Store/reducers/action";
  import { ReducerEnum } from "../../enum/reducer.enum";
  import { ConfigStateEnum } from "../../enum/config-state.enum";
  import { DbSchemaEnum } from "../../enum/data-base-name.enum";
  import * as Updates from "expo-updates";
  import { useNotification } from "../../hooks/notifcaition.hooks";
  import { err } from "react-native-svg/lib/typescript/xml";
  
  export default function ResetCodeScreen() {
    const navigation = useNavigation();
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigation();
    const [value, setValue] = useState({ code_otp: ""});
    const { fetchData } = useRequest();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { createAlertNotifcation } = useNotification();
    const submit = useCallback(async () => {

      if (!value.code_otp.trim()) {
        // Alert the user or do nothing if the code is empty
        createAlertNotifcation({
          title: "Erreur",
          description: "Veuillez entrer un code.",
          status: "error",
        });
        return;
      }
    

      setLoading(true); // Activer le spinner pendant la requête
      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "v1/auth/email/check-otp",
        payload: value,
      });

      console.log("resseeeeeeeeeeeeeeet333")
      console.log(error)
      console.log("DATATATATATATATA")

      console.log(data)

      setLoading(false);
      if (error.code != -1)
        createAlertNotifcation({
          title: "Erreur",
          description: "Code invalide",
          status: "error",
        });
      if (data?.success) {
        createAlertNotifcation({
          title: "Info",
          description: "Veuillez soumettre votre nouveau mot de passe",
          status: "info",
        });

        navigation.navigate(ScreenName.ResetNewPass, { data: data });
        // Assurez-vous de remplacer 'ResetScreen' par le nom de votre écran de réinitialisation.
      }
    }, [value]);
    return (


<ScrollView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ justifyContent: "center", alignItems: "center", height: Dimensions.get("window").height, width: "100%" }}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate(ScreenName.Reset)}
      >
        <Ionicons name="chevron-back" size={35} color="#666" />
      </TouchableOpacity>
        <Text style={{ fontSize: 24 }}>Réinitialisation de mot de passe</Text>
        <View style={{ marginTop: 50, width: "90%" }}>
        <Text>Veuillez entrer le code</Text>
          <TextInput
            style={{
              paddingHorizontal: 20,
              height: 50,
              backgroundColor: "#DDF5EE",
              borderRadius: 50,
              fontSize: 16,
            }}
            keyboardType="email-address"
            onChangeText={(text) => setValue({ ...value, code_otp: text })}
            value={value.code_otp}
          />
          <View style={{ marginTop: 30, alignItems: "center" }}>
 
            <TouchableOpacity style={styles.button}  onPress={submit}>{!loading &&<Text style={styles.buttonText}>Valider</Text>}{loading && <ActivityIndicator style={{ marginTop: 10  }} color="#FFFFFF" />}</TouchableOpacity>
      
          </View>
          
        </View>
      </View>
    </ScrollView>
    );
  }



  const styles = StyleSheet.create({
    button: {
      position: "absolute",
      width: "100%",
      height: 46,
      backgroundColor: "#00513A",
      borderRadius: 30,
      opacity: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    buttonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
    },
  
    backButton: {
      alignSelf: "flex-start",
      marginLeft: 10,
      marginBottom: 50
    },
    backButtonText: {
      fontSize: 24, // Adjusted to fit inside 24px height
      color: "#FFFFFF", // Assuming white for contrast with #757575 background
    },
  });
  