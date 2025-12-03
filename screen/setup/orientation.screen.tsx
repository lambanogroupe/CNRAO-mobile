import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { updateResource, addResource } from "../../Store/reducers/action";
import { ScreenName } from "../../utils/constant/screen-name.contant";
import { ReducerEnum } from "../../enum/reducer.enum";
import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { useDatabase } from "../../hooks/use-data-base.hook";

export default function OrientationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const dataparam = route.params.data;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [btnVisible, setBtnVisible] = useState(false);
  const [type, setType] = useState("");
  const [cs, setCs] = useState("");
  const [cp, setCp] = useState("");
  const [cr, setCr] = useState("");
  const { saveToDatabase } = useDatabase();
  useEffect(() => {
    console.log("/////////////////////");
    console.log(dataparam.user);
  }, []);

  const submit = async () => {
    const user = route.params.userData;
    setLoading(true);
    dispatch(
      updateResource(ReducerEnum.Config, {
        state: ConfigStateEnum.Auth,
        token: dataparam.token,
      })
    );
    dispatch(addResource(ReducerEnum.User, user));
    saveToDatabase(DbSchemaEnum.User, user);
    dispatch(addResource(ReducerEnum.User, { type }));
    setLoading(false);
  };

  const selectOption = (selectedType, selectedCs, selectedCp, selectedCr) => {
    setType(selectedType);
    setCs(selectedCs);
    setCp(selectedCp);
    setCr(selectedCr);
    setBtnVisible(true);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate(ScreenName.HomeAuth)}
      >
        <Ionicons name="chevron-back" size={35} color="#666" />
      </TouchableOpacity>

      <Text style={styles.title}>Orientation </Text>
      <Text style={styles.subtitle}>Faites un choix</Text>

      <TouchableOpacity
        style={[styles.optionButton, cs === "oui" && styles.activeOption]}
        onPress={() => selectOption("1", "oui", "non", "non")}
      >
        <Text style={styles.optionText}>Cancer du sein</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.optionButton, cp === "oui" && styles.activeOption]}
        onPress={() => selectOption("2", "non", "oui", "non")}
      >
        <Text style={styles.optionText}>Cancer de la prostate</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.optionButton, cr === "oui" && styles.activeOption]}
        onPress={() => selectOption("4", "non", "non", "oui")}
      >
        <Text style={styles.optionText}>Cancer colorectal</Text>
      </TouchableOpacity>

      {btnVisible && (
        <TouchableOpacity style={styles.submitButton} onPress={submit}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>Commencer</Text>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
  },
  title: {
    fontSize: 28,
    color: "#232323",
    fontWeight: "bold",
  },
  subtitle: {
    marginTop: 20,
    fontSize: 18,
    color: "#FF9500",
  },
  optionButton: {
    width: "90%",
    paddingVertical: 15,
    backgroundColor: "#DDF5EE",
    marginTop: 10,
    borderRadius: 50,
    alignItems: "center",
  },
  activeOption: {
    backgroundColor: "#FC9922",
  },
  optionText: {
    fontSize: 18,
    color: "#232323",
  },
  submitButton: {
    width: "90%",
    paddingVertical: 15,
    backgroundColor: "#00513A",
    borderRadius: 50,
    alignItems: "center",
    marginTop: 20,
  },
  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
