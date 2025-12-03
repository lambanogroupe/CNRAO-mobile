import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import { addResource, updateResource } from "../../Store/reducers/action";
import { ScreenName } from "../../utils/constant/screen-name.contant";

import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useDatabase } from "../../hooks/use-data-base.hook";

export default function OrientationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const dataparam = route.params.data;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [btn, setBtn] = useState(false);
  const [type, setType] = useState("");
  const [cs, setCs] = useState("");
  const [cp, setCp] = useState("");
  const [cr, setCr] = useState("");
  const [cc, setCc] = useState("");
  const { saveToDatabase } = useDatabase();
  useEffect(() => {
    console.log("User data:", dataparam.user);
  }, []);

  const submit = async () => {
    const user = route.params.userData;
    setLoading(true); // Show loading spinner during request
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

  const csf = () => {
    setType("1");
    setCs("oui");
    setCp("non");
    setCr("non");
    setCc("non");
    setBtn(true);
  };

  const cpc = () => {
    setType("3");
    setCc("oui");
    setCs("non");
    setCr("non");
    setBtn(true);
  };

  const cpr = () => {
    setType("4");
    setCp("non");
    setCs("non");
    setCc("non");
    setCr("oui");
    setBtn(true);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      <TouchableOpacity
        onPress={() => navigation.navigate(ScreenName.HomeAuth)}
        style={{ alignSelf: "flex-start", marginLeft: 20 }}
      >
        <Ionicons name="chevron-back" size={35} color="gray" />
      </TouchableOpacity>

      <Text style={{ fontSize: 34, color: "#00513A", marginVertical: 10 }}>
        Orientation
      </Text>
      <Text style={{ fontSize: 18, color: "#FC9922", marginBottom: 20 }}>
        Faites un choix
      </Text>

      <TouchableOpacity
        style={{
          width: "90%",
          paddingVertical: 12,
          backgroundColor: cs === "oui" ? "#FC9922" : "#DDF5EE",
          marginVertical: 5,
          borderRadius: 75,
        }}
        onPress={csf}
      >
        <Text style={{ color: "#232323", textAlign: "center", fontSize: 18 }}>
          Cancer du sein
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          width: "90%",
          paddingVertical: 12,
          backgroundColor: cc === "oui" ? "#FC9922" : "#DDF5EE",
          marginVertical: 5,
          borderRadius: 75,
        }}
        onPress={cpc}
      >
        <Text style={{ color: "#232323", textAlign: "center", fontSize: 18 }}>
          Cancer du col de l'uterus
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          width: "90%",
          paddingVertical: 12,
          backgroundColor: cr === "oui" ? "#FC9922" : "#DDF5EE",
          marginVertical: 5,
          borderRadius: 75,
        }}
        onPress={cpr}
      >
        <Text style={{ color: "#232323", textAlign: "center", fontSize: 18 }}>
          Cancer colorectal
        </Text>
      </TouchableOpacity>

      {btn && (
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
