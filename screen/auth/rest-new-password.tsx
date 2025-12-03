import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { CREATE_RESOURCE_REQUEST } from "../../Store/reducers/action";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function ResetNewPass() {
  const navigation = useNavigation();
  const route = useRoute();
  const dataparam = route.params.data;

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordc, setShowPasswordc] = useState(false);
  const [value, setValue] = useState({
    token: dataparam.token,
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const { fetchData } = useRequest();
  const { createAlertNotifcation } = useNotification();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const togglePasswordConfirmationVisibility = () => {
    setShowPasswordc(!showPasswordc);
  };

  const submit = useCallback(async () => {

    if (!value.password || !value.password_confirmation) {
      // Alert the user or do nothing if the code is empty
      createAlertNotifcation({
        title: "Erreur",
        description: "Veuillez entrer le nouveau mot de passe et la confirmation.",
        status: "error",
      });
      return;
    }

    setLoading(true);
    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/auth/reset",
      payload: value,
    });
    setLoading(false);

    if (data.errors) {
      createAlertNotifcation({
        title: "Erreur",
        description: data.errors.password,
        status: "error",
      });
    }

    if (error.code !== -1) {
      createAlertNotifcation({
        title: "Erreur",
        description: error.message,
        status: "error",
      });
    }

    if (data?.success) {
      createAlertNotifcation({
        title: "Succès",
        description: "Votre mot de passe a été modifié avec succès.",
        status: "success",
      });
      navigation.navigate(ScreenName.Login);
    }
  }, [value]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate(ScreenName.ResetCode)}
      >
        <Ionicons name="chevron-back" size={35} color="#666" />
      </TouchableOpacity>
      <Text style={styles.title}>Réinitialisations de mot de passe</Text>
      <View style={styles.inputContainer}>
        <Text>Nouveau mot de passe</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            secureTextEntry={!showPassword}
            value={value.password}
            onChangeText={(text) => setValue({ ...value, password: text })}
          />
          <TouchableOpacity onPress={togglePasswordVisibility}>
            <MaterialIcons
              name={showPassword ? "visibility" : "visibility-off"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.inputContainer}>
        <Text>Confirmation</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            secureTextEntry={!showPasswordc}
            value={value.password_confirmation}
            onChangeText={(text) =>
              setValue({ ...value, password_confirmation: text })
            }
          />
          <TouchableOpacity onPress={togglePasswordConfirmationVisibility}>
            <MaterialIcons
              name={showPasswordc ? "visibility" : "visibility-off"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity style={styles.button} onPress={submit}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Valider</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
  },
  backButton: {
    alignSelf: "flex-start",
    marginLeft: 10,
    marginTop: 20,
    marginBottom: 200
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
  },
  inputContainer: {
    width: "90%",
    marginVertical: 10,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 0,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginTop: 5,
    backgroundColor: "#DDF5EE",
    
  },
  input: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
    backgroundColor: "#DDF5EE",
  },
  button: {
    backgroundColor: "#00513A",    paddingVertical: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});
