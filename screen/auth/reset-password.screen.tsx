import {
  Ionicons
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import { useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST
} from "../../Store/reducers/action";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function ResetScreen() {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigation();
  const [value, setValue] = useState({ email: "" });
  const { fetchData } = useRequest();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { createAlertNotifcation } = useNotification();
  const submit = useCallback(async () => {
    if (!value.email.trim()) {
      // Alert the user or do nothing if the code is empty
      createAlertNotifcation({
        title: "Erreur",
        description: "Veuillez entrer le numero ou l'email.",
        status: "error",
      });
      return;
    }

    setLoading(true); // Activer le spinner pendant la requête
    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/auth/email/otp",
      payload: value,
    });

    console.log("resseeeeeeeeeeeeeeets");
    console.log(error);
    setLoading(false);

    if (error.code != -1)
      createAlertNotifcation({
        title: "Erreur",
        description: "Le mail ou le numéro saisi est incorrect!",
        status: "error",
      });
    if (data?.success) {
      createAlertNotifcation({
        title: "info",
        description:
          "Veuillez consulter votre boîte de réception e-mail ou votre messagerie pour obtenir le code de réinitialisation.",
        status: "info",
      });
      navigation.navigate(ScreenName.ResetCode); // Assurez-vous de remplacer 'ResetScreen' par le nom de votre écran de réinitialisation.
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
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate(ScreenName.Login)}
        >
          <Ionicons name="chevron-back" size={35} color="#666" />
        </TouchableOpacity>
        <Text style={{ fontSize: 24 }}>Réinitialisation de mot de passe</Text>
        <View style={{ marginTop: 50, width: "90%" }}>
          <Text style={{ marginBottom: 10 }}>
            Votre Mail 
          </Text>
          <TextInput
            style={{
              paddingHorizontal: 20,
              height: 50,
              backgroundColor: "#DDF5EE",
              borderRadius: 50,
              fontSize: 16,
            }}
            keyboardType="email-address"
            onChangeText={(text) => setValue({ ...value, email: text })}
            value={value.email}
          />
          <View style={{ marginTop: 30, alignItems: "center" }}>
            <TouchableOpacity style={styles.button} onPress={submit}>
              {!loading && <Text style={styles.buttonText}>Valider</Text>}
              {loading && (
                <ActivityIndicator style={{ marginTop: 10 }} color="#FFFFFF" />
              )}
            </TouchableOpacity>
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
    marginBottom: 50,
  },
  backButtonText: {
    fontSize: 24, // Adjusted to fit inside 24px height
    color: "#FFFFFF", // Assuming white for contrast with #757575 background
  },
});
