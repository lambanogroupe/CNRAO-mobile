import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import { GET_RESOURCE_REQUEST, addResource } from "../../Store/reducers/action";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function ChangeScreen() {
  const navigation = useNavigation();
  const { fetchData } = useRequest();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [btn, setBtn] = useState(false);
  const { createAlertNotification } = useNotification();
  const user = useSelector((state) => state.user);

  const fetchRequest = useCallback(
    async (uri, query = {}, type = GET_RESOURCE_REQUEST) => {
      try {
        const { error, data } = await fetchData({
          type,
          uri,
          payload: { query },
        });
        if (error.code === -1) return data;
        return null;
      } catch (error) {
        createAlertNotification({
          title: "Erreur",
          description: "Échec de récupération des données.",
          status: "error",
        });
        return null;
      }
    },
    [fetchData, createAlertNotification]
  );

  const submit = async () => {
    setLoading(true);

    const [
      conseil,
      article,
      conseils,
      articles,
      conseilp,
      articlep,
      conseilr,
      articler,
    ] = await Promise.all([
      fetchRequest("v1/web/advices"),
      fetchRequest("v1/web/articles"),
      fetchRequest("v1/web/advices", { orientation: 1 }),
      fetchRequest("v1/web/articles", { orientation: 1 }),
      fetchRequest("v1/web/advices", { orientation: 2 }),
      fetchRequest("v1/web/articles", { orientation: 2 }),
      fetchRequest("v1/web/advices", { orientation: 4 }),
      fetchRequest("v1/web/articles", { orientation: 4 }),
    ]);

    if (selectedType === "1") {
      dispatch(addResource("Conseil", conseils || []));
      dispatch(addResource("Article", articles || []));
    }

    if (selectedType === "2") {
      dispatch(addResource("Conseil", conseilp || []));
      dispatch(addResource("Article", articlep || []));
    }

    if (selectedType === "4") {
      dispatch(addResource("Conseil", conseilr || []));
      dispatch(addResource("Article", articler || []));
    }

    dispatch(
      addResource(ReducerEnum.User, { ...user.data, type: selectedType })
    );
    setLoading(false);
    navigation.navigate(ScreenName.Tab, {screen: ScreenName.TabHome })

    createAlertNotification({
      title: "Alerte",
      description: "Votre orientation a été changée!",
      status: "info",
    });
  };

  const handleSelection = (type) => {
    setSelectedType(type);
    setBtn(true);
  };

  const renderChoiceButton = (label, type) => (
    <TouchableOpacity
      style={[
        styles.choiceButton,
        { backgroundColor: selectedType === type ? "#FC9922" : "#DDF5EE" },
      ]}
      onPress={() => handleSelection(type)}
    >
      <Text style={styles.choiceButtonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={35} color="#757575" />
      </TouchableOpacity>
      <Text style={styles.title}>Orientation</Text>
      <Text style={styles.subtitle}>Faites un choix</Text>

      {renderChoiceButton("Cancer du sein", "1")}
      {renderChoiceButton("Cancer de la prostate", "2")}
      {renderChoiceButton("Cancer colorectal", "4")}

      {btn && (
        <TouchableOpacity
          style={styles.submitButton}
          onPress={submit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitButtonText}>Changer</Text>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "white",
  },
  backButton: {
    alignSelf: "flex-start",
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    color: "#00513A",
  },
  subtitle: {
    fontSize: 18,
    color: "#FC9922",
    marginTop: 20,
    marginBottom: 20,
  },
  choiceButton: {
    width: "90%",
    paddingVertical: 10,
    alignSelf: "center",
    marginTop: 10,
    borderRadius: 25,
  },
  choiceButtonText: {
    color: "#00513A",
    textAlign: "center",
    fontSize: 18,
  },
  submitButton: {
    width: "90%",
    paddingVertical: 12,
    marginTop: 20,
    borderRadius: 25,
    backgroundColor: "#00513A",
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
  },
});
