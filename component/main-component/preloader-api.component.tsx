import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { ActivityIndicator, Alert, Image, Linking } from "react-native";
import { useCallback, useEffect, useState } from "react";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
  updateResource,
} from "../../Store/reducers/action";
import { useDispatch, useSelector } from "react-redux";
import { ReducerEnum } from "../../enum/reducer.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { View } from "react-native";
import { ColorTheme } from "../../theme/color.theme";
import { useDatabase } from "../../hooks/use-data-base.hook";
import { postRequest } from "../../Rethinktecture/request/post.request";
import { ConfigStateEnum } from "../../enum/config-state.enum";
import moment from "moment";

let pkg = require("../../app.json");

export default function PreloaderComponent({ setIsLoad }) {
  const navigation = useNavigation();
  const { fetchData } = useRequest();
  const dispatch = useDispatch();
  const { saveToDatabase } = useDatabase();
  const [statut, setStatus] = useState([]);
  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);

  const [nvversion, setNvVersion] = useState("3.0.6");

  const user = useSelector((state) => state.user);
  const config = useSelector((state) => state.config);

  const fetchRequest = useCallback(
    async (uri: string, query?: object, type?: string) => {
      const { error, data } = await fetchData({
        type: type || GET_RESOURCE_REQUEST,
        uri: uri,
        payload: { query },
      });
      if (error.code == -1) return data;
    },
    []
  );

  const toggleDeleteModal = () => {
    setDeleteModalVisible(!isDeleteModalVisible);
  };

  const openStore = () => {
    if (Platform.OS === "ios") {
      Linking.openURL(
        `https://apps.apple.com/fr/app/cnrao-stop-cancer/id6469060394`
      );
    } else {
      Linking.openURL(
        `https://play.google.com/store/apps/details?id=ci.cnrao_stop_cancer.www&hl=fr&gl=US`
      );
    }
  };

  useEffect(() => {
    const fetchDataAndDeleteAccount = async () => {
      const { data, error } = await fetchData({
        type: GET_RESOURCE_REQUEST,
        uri: "v1/auth/last-quizzes",
      });

      // Placez ici la logique pour traiter les données ou les erreurs si nécessaire
      if (data) {
        setStatus(data?.quizzes);
      } else if (error) {
        // Traitez l'erreur
      }

      // Ajoutez ici la logique pour supprimer le compte
      // Par exemple, appelez une fonction deleteAccount()
    };

    fetchDataAndDeleteAccount();
  }, []); // L'effet se déclenchera uniquement lors du montage initial


  useEffect(() => {
    (async () => {
      const today = moment().format("YYYY-MM-DD");
      if ((!config.data.isfirst || config.data.isfirst === "0") && config.data.date !== today ) {
        const { data, error } = await fetchData({
          type: CREATE_RESOURCE_REQUEST,
          uri: "add-connexion-app",
        });
        dispatch(
          addResource(ReducerEnum.Config, {
            isfirst: "1",
            date: today,
          })
        );
        // alert(JSON.stringify(data))
      }
    })();
  }, []);



  useEffect(() => {
    (async () => {
      const dataToSend = { version: pkg.expo.version };

      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "v1/monitoring/settings/versions/latest-confirmation",
        payload: dataToSend,
      });

      if (data.data.status === false) {
        Alert.alert(
          "Nouvelle version disponible" +
          " " +
          "V" + data.data.latest_version.version,
          "Nous vous recommandons d'installer cette dernière mise à jour afin de profiter au maximum de notre application",
          [
            {
              text: "Non merci",
              onPress: () => console.log("Cancel Pressed"),
              style: "cancel",
            },
            {
              text: "mettre a jour",
              onPress: () => openStore(),
              style: "default",
            },
          ],
          { cancelable: false }
        );
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {



      const [conseil, article, quizz, service] = await Promise.all([
        fetchRequest(
          "v1/web/advices",
          user.data?.type ? { orientation: user.data.type } : {}
        ),
        fetchRequest(
          "v1/web/articles",
          user.data?.type ? { orientation: user.data?.type } : {}
        ),
        fetchRequest("v1/auth/last-quizzes"),
        fetchRequest("v1/web/timeslots/services", {}, CREATE_RESOURCE_REQUEST),
      ]);


      if (user.data?.type == 1 || !user.data?.id) {
        const [regle, palpation, depistage] = await Promise.all([
          fetchRequest("v1/web/cancer/menstruations"),
          fetchRequest("v1/web/cancer/palpations"),
          fetchRequest("v1/web/cancer/screening"),
        ]);
        if (regle) dispatch(addResource(ReducerEnum.Regle, regle));
        if (palpation) dispatch(addResource(ReducerEnum.Palpation, palpation));
        if (depistage) dispatch(addResource(ReducerEnum.Depistage, depistage));
      } else if (user.data?.type == 2) {
        const [pasProtate, urologie, echoggraphie] = await Promise.all([
          fetchRequest("v1/web/cancer-prostate/psa"),
          fetchRequest("v1/web/cancer-prostate/consultations"),
          fetchRequest("v1/web/cancer-prostate/ultrasounds"),
        ]);
        if (pasProtate)
          dispatch(addResource(ReducerEnum.PasProstate, pasProtate));
        if (echoggraphie)
          dispatch(addResource(ReducerEnum.Echoggraphie, echoggraphie));
        if (urologie) dispatch(addResource(ReducerEnum.Urologie, urologie));
      } else if (user.data?.type == 3) {
        const [autoHPV, InspectionVisuelle, Frottis] = await Promise.all([
          fetchRequest("v1/web/cervical-cancer/auto-test-hpvs"),
          fetchRequest("v1/web/cervical-cancer/inspection-visuelles"),
          fetchRequest("v1/web/cervical-cancer/frottis"),
        ]);
        if (autoHPV) dispatch(addResource(ReducerEnum.AutoHPV, autoHPV));
        if (InspectionVisuelle)
          dispatch(
            addResource(ReducerEnum.InspectionVisuelle, InspectionVisuelle)
          );
        if (Frottis) dispatch(addResource(ReducerEnum.Frottis, Frottis));
      } else if (user.data.type == 4) {
        const [depistage] = await Promise.all([
          fetchRequest("v1/web/cancer-colorectals/colorectals"),
        ]);
        if (depistage) dispatch(addResource(ReducerEnum.Depistage, depistage));
      }
      if (conseil) dispatch(addResource(ReducerEnum.Conseil, conseil));
      if (article) dispatch(addResource(ReducerEnum.Article, article));
      if (service) dispatch(addResource(ReducerEnum.Service, service));
      if (quizz) {
        dispatch(addResource(ReducerEnum.Quizzes, quizz));
      }

      // Vérifiez si quizz.quizzess.suivis_is_ok est vrai

      setIsLoad(2);
    })();
  }, []);
  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[ColorTheme.primary[400], ColorTheme.primary[500]]}
    >
      <StatusBar backgroundColor={ColorTheme.primary[400]}></StatusBar>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image
          source={require("../../assets/logo.png")}
          style={{ marginBottom: 100, height: 250 }}
          alt="logo"
          resizeMode="contain"
        ></Image>
        <ActivityIndicator
          size="large"
          color={ColorTheme.secondary[500]}
        ></ActivityIndicator>
      </View>
    </LinearGradient>
  );
}
