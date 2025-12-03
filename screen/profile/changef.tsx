import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import { GET_RESOURCE_REQUEST, addResource } from "../../Store/reducers/action";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function ChangefScreen() {
  const navigation = useNavigation();
  const { fetchData } = useRequest();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [btn, setBtn] = useState(false);
  const [type, setType] = useState("");

  const { createAlertNotification } = useNotification();
  const [cs, setCs] = useState("");
  const [cp, setCp] = useState("");
  const [cr, setCr] = useState("");
  const [cc, setCc] = useState("");

  const user = useSelector((state) => state.user);

  const fetchRequest = useCallback(
    async (uri, query = {}, type = GET_RESOURCE_REQUEST) => {
      const { error, data } = await fetchData({
        type,
        uri,
        payload: { query },
      });
      if (error?.code === -1) return data;
    },
    [fetchData]
  );

  const submit = async () => {
    setLoading(true);
    const [
      conseil,
      article,
      conseils,
      articles,
      conseilc,
      articlec,
      conseilr,
      articler,
    ] = await Promise.all([
      fetchRequest("v1/web/advices"),
      fetchRequest("v1/web/articles"),
      fetchRequest("v1/web/advices", { orientation: 1 }),
      fetchRequest("v1/web/articles", { orientation: 1 }),
      fetchRequest("v1/web/advices", { orientation: 3 }),
      fetchRequest("v1/web/articles", { orientation: 3 }),
      fetchRequest("v1/web/advices", { orientation: 4 }),
      fetchRequest("v1/web/articles", { orientation: 4 }),
    ]);

    if (type === "1") {
      dispatch(addResource("Conseil", conseils || []));
      dispatch(addResource("Article", articles || []));
    }

    if (type === "3") {
      dispatch(addResource("Conseil", conseilc || []));
      dispatch(addResource("Article", articlec || []));
    }

    if (type === "4") {
      dispatch(addResource("Conseil", conseilr || []));
      dispatch(addResource("Article", articler || []));
    }

    user.data.type = type;
    dispatch(addResource("User", user.data));
    setLoading(false);
    // navigation.navigate(ScreenName.TabHome);
   navigation.navigate(ScreenName.Tab, {screen: ScreenName.TabHome })

    createAlertNotification({
      title: "Alerte",
      description: "Votre orientation a été changé!",
      status: "info",
    });
  };

  const csf = () => {
    setType("1");
    setCs("oui");
    setCr("non");
    setCc("non");
    setBtn(true);
  };

  const ccf = () => {
    setType("3");
    setCs("non");
    setCr("non");
    setCc("oui");
    setBtn(true);
  };

  const crf = () => {
    setType("4");
    setCs("non");
    setCr("oui");
    setCc("non");
    setBtn(true);
  };

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        padding: 20,
        backgroundColor: "white",
      }}
    >
      <TouchableOpacity
        style={{ alignSelf: "flex-start", marginVertical: 20 }}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={35} color="#888" />
      </TouchableOpacity>
      <Text style={{ fontSize: 24, color: "#00513A" }}>Orientation</Text>

      <Text style={{ marginTop: 20, fontSize: 18, color: "#FC9922" }}>
        Faites un choix
      </Text>

      <TouchableOpacity
        style={{
          width: "90%",
          paddingVertical: 15,
          backgroundColor: cs === "oui" ? "#FC9922" : "#DDF5EE",
          marginVertical: 10,
          borderRadius: 50,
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
          paddingVertical: 15,
          backgroundColor: cc === "oui" ? "#FC9922" : "#DDF5EE",
          marginVertical: 10,
          borderRadius: 50,
        }}
        onPress={ccf}
      >
        <Text style={{ color: "#232323", textAlign: "center", fontSize: 18 }}>
          Cancer du col de l'utérus
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          width: "90%",
          paddingVertical: 15,
          backgroundColor: cr === "oui" ? "#FC9922" : "#DDF5EE",
          marginVertical: 10,
          borderRadius: 50,
        }}
        onPress={crf}
      >
        <Text style={{ color: "#232323", textAlign: "center", fontSize: 18 }}>
          Cancer colorectal
        </Text>
      </TouchableOpacity>

      {btn && (
        <TouchableOpacity
          style={{
            width: "90%",
            paddingVertical: 15,
            backgroundColor: "#00513A",
            borderRadius: 50,
            marginTop: 30,
            alignItems: "center",
          }}
          onPress={submit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={{ color: "#fff", fontSize: 18 }}>Changer</Text>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}
