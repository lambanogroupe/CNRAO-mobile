import { Entypo, FontAwesome, Ionicons } from "@expo/vector-icons";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import {
  View,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  Image,
  Platform,
} from "react-native";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
} from "../Store/reducers/action";
import { useNotification } from "../hooks/notifcaition.hooks";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import moment from "moment";
import { useNavigation, useRoute } from "@react-navigation/native";
import { ScreenName } from "../utils/constant/screen-name.contant";
import { ReducerEnum } from "../enum/reducer.enum";
import { useDispatch, useSelector } from "react-redux";
import { DbSchemaEnum } from "../enum/data-base-name.enum";
import { useDatabase } from "../hooks/use-data-base.hook";
import { momentToFrench } from "../utils/function/date.function";
import SelectComponent from "./select.component";
import { Colors } from "react-native/Libraries/NewAppScreen";

const save = {
  name: "save",
  properties: {
    _id: "1",
    isSave: "string",
  },
};



const daysData = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "30",
  "31",
];
const monthData = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
];
export default function SuiviQuestionMamo() {
  const [dateOpen, setDateOpen] = useState(false);
  const [mammographie, setMammographie] = useState("");
  const [valmamo, setValmomo] = useState(0);
  const { saveToDatabase } = useDatabase();
  const [etape, setEtape] = useState(1);
  const [statut, setStatus] = useState();
  const [values, setValues] = useState({});

  const [selectedDate, setSelectedDate] = useState(null); // État pour suivre la date sélectionnée
  const quizzes = useSelector((state: any) => state.quizzes);
  const { createAlertNotifcation } = useNotification();
  const { fetchData } = useRequest();
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const route = useRoute();
  const dataparam = route.params.data;

  const fetchRequest = useCallback(async (uri: string, query?: object) => {
    const { error, data } = await fetchData({
      type: GET_RESOURCE_REQUEST,
      uri: uri,
      payload: { query },
    });
    if (error.code == -1) return data;
  }, []);

  useEffect(() => {
    setEtape(1);
    setMammographie("");
    setDateOpen(false);
    setLoading(false);
  }, []);

  const handleMammographie = (response) => {
    setMammographie(response);
    setValmomo(1);
    setEtape(2);
    setDateOpen(false);
  };

  const handleMammographieNon = (response) => {
    setMammographie(response);
    setValmomo(0);

    setEtape(2);
    setSelectedDate(null);
    setDateOpen(false);
  };

  const hideDatePicker = () => {
    setDateOpen(false);
  };

  const handleDateChange = (date) => {
    const dates = moment(new Date(date)).format("YYYY-MM-DD");
    setSelectedDate(dates);
    hideDatePicker();
  };

  const convertDdate = (date) => {
    const value = moment(new Date(date)).format("DD-MM-YYYY");
    return value;
  };

  const SendData = useCallback(async () => {
    setLoading(true);

    const dataToSend = {
      is_menopausal: dataparam.palpation.is_menopausal,
      palpation: {
        deja_effectue: dataparam.palpation.deja_effectue,
        date: dataparam.palpation.date,
        date_derniere_regles: dataparam.palpation.date_derniere_regles,
        presence_anomalie: dataparam.palpation.presence_anomalie,
      },
      depistage: {
        deja_effectue: dataparam.depistage.deja_effectue,
        je_suis_positive: dataparam.depistage.je_suis_positive,
        date: dataparam.depistage.date,
        phase_cancer: dataparam.depistage.phase_cancer,
        je_suis_suvis: dataparam.depistage.je_suis_suvis,
        nom_centre: dataparam.depistage.nom_centre,
        nom_medecin: dataparam.depistage.nom_medecin,
      },
      mammographie: {
        deja_effectue: valmamo, // Mettez true si "Oui", sinon false
        date: values?.date_mamo
        ? moment(values?.date_mamo).format("YYYY-MM-DD")
        : null,
      },
    };


    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cancer/quizzes",
      payload: dataToSend,
    });
    const quizz = await fetchRequest("v1/auth/last-quizzes");
    if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));


    if (error.code !== -1) {
      createAlertNotifcation({
        title: "Erreur",
        description: error.message,
        status: "error",
      });
 
    } else {
      createAlertNotifcation({
        title: "Succes",
        description: "Opération effectuée avec succès.",
        status: "success",
      });

      const [regle, palpation, depistage] = await Promise.all([
        fetchRequest("v1/web/cancer/menstruations"),
        fetchRequest("v1/web/cancer/palpations"),
        fetchRequest("v1/web/cancer/screening"),
      ]);
      if (regle) dispatch(addResource(ReducerEnum.Regle, regle));
      if (palpation) dispatch(addResource(ReducerEnum.Palpation, palpation));
      if (depistage) dispatch(addResource(ReducerEnum.Depistage, depistage));
      console.log("///////////////////////////////////////////useeeeeeeeee");
      console.log(user.data);

      user.data.is_menopausal = +dataparam.palpation.is_menopausal;
      user.data.username =
        user.data.username === null ? "" : user.data.username;
      user.data.place_residence =
        user.data.place_residence === null ? "" : user.data.place_residence;
      user.data.contry = user.data.contry === null ? "" : user.data.contry;
      user.data.profil = user.data.profil === null ? "" : user.data.profil;

      dispatch(addResource(ReducerEnum.User, user.data));
      saveToDatabase(DbSchemaEnum.User, user.data);
      setLoading(false);
      navigation.navigate(ScreenName.FinQuestion, { data: data.quizzes });
    }
  }, [user, mammographie, selectedDate, fetchData, createAlertNotifcation]);

  const years = useMemo(() => {
    const back = 100;
    const data = Array.from({ length: back }, (v, i) => {
      const year = momentToFrench();
      return year.subtract(i, "year").year().toString();
    });
    return data;
  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#FFEBEF" }}>
      <View style={{ flex: 1, backgroundColor: "#FFEBEF" }}>
        <Pressable
          style={{
            alignSelf: "flex-start",
            marginLeft: 20,
            marginTop: StatusBar.currentHeight + 10,
          }}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={35} color="#757575" />
        </Pressable>
      </View>

      <View flex={1}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            marginTop: 20,
            alignItems: "center",
          }}
        >
          <Text
            style={{ marginVertical: 15, textAlign: "center", fontSize: 24 }}
          >
            Étape 3/3
          </Text>

          <Image
            source={require("../assets/suivi-mamo.png")}
            style={{
              width: "100%",
              resizeMode: "contain",
              marginVertical: 15,
            }}
          />
        </View>

        <View style={{ alignItems: "center", marginTop: 20 }}>
          <Text style={{ textAlign: "center", fontSize: 18, width: "70%" }}>
            Avez-vous déjà effectué une mammographie ?
          </Text>
          <View style={{ flexDirection: "row", width: "90%", marginTop: 15 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                marginHorizontal: 10,
                backgroundColor: mammographie === "Oui" ? "#FC9922" : "white",
                paddingVertical: 10,
                borderRadius: 5,
                alignItems: "center",
              }}
              onPress={() => handleMammographie("Oui")}
            >
              <Text
                style={{ color: mammographie === "Oui" ? "white" : "black" }}
              >
                Oui
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                marginHorizontal: 10,
                backgroundColor: mammographie === "Non" ? "#FC9922" : "white",
                paddingVertical: 10,
                borderRadius: 5,
                alignItems: "center",
              }}
              onPress={() => handleMammographieNon("Non")}
            >
              <Text
                style={{ color: mammographie === "Non" ? "white" : "black" }}
              >
                Non
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {mammographie === "Oui" && (

          //   <View>
          //   <Text
          //     style={{
          //       textAlign: "center",
          //       fontSize: 15,
          //       width: "70%",
          //       alignSelf: "center",
          //       marginTop: "2%"
          //     }}
          //   >
          //     Date de la mammographie
          //   </Text>
          //   <View
          //     style={{
          //       justifyContent: "center",
          //       width: "88%",
          //       marginLeft: "6%"
          //     }}
          //   >
          //     <View
          //       style={{
          //         borderWidth: 1,
          //         borderColor: Colors.white,
          //         backgroundColor: Colors.white,

          //         borderRadius: 5,
          //         height: 40,
          //         flex: 1,
          //         marginHorizontal: 5,
          //         justifyContent: "center",
          //         alignItems: "center",
          //         marginVertical: 10

          //       }}
          //     >

          //       <SelectComponent style={{ height : 40}}
          //         placeholder={"JJ"}
          //         onValueChange={(e) =>
          //           setValues((old) => ({ ...old, day: e }))
          //         }
          //         selectedValue={values?.day}
          //         data={daysData?.map((item) => ({
          //           label: item,
          //           value: item,
          //         }))}
          //       ></SelectComponent>
          //     </View>
          //     <View
          //       style={{
          //         borderWidth: 1,
          //         borderColor: Colors.white,
          //         backgroundColor: Colors.white,
          //         borderRadius: 5,
          //         height: 40,
          //         flex: 1,
          //         marginHorizontal: 5,
          //         justifyContent: "center",
          //         alignItems: "center",
          //         marginVertical: 10

          //       }}
          //     >
          //       <SelectComponent style={{ height : 40}}
          //         placeholder={"MM"}
          //         onValueChange={(e) =>
          //           setValues((old) => ({ ...old, month: e }))
          //         }
          //         selectedValue={values?.month}
          //         data={monthData?.map((item) => ({
          //           label: item,
          //           value: item,
          //         }))}
          //       ></SelectComponent>
          //     </View>
          //     <View
          //       style={{
          //         borderWidth: 1,
          //         borderColor: Colors.white,
          //         backgroundColor: Colors.white,

          //         borderRadius: 5,
          //         height: 40,
          //         flex: 1,
          //         marginHorizontal: 5,
          //         justifyContent: "center",
          //         alignItems: "center",
          //         marginVertical: 10

          //       }}
          //     >
          //       <SelectComponent style={{ height : 40}}
          //         placeholder={"AAAA"}
          //         selectedValue={values?.year}
          //         onValueChange={(e) => {
          //           setValues((old) => ({ ...old, year: e }));
          //         }}
          //         data={years?.map((item) => ({
          //           label: item,
          //           value: item,
          //         }))}
          //       ></SelectComponent>
          //     </View>
          //   </View>
          // </View>



          <View style={{
            width: "85%",
            marginTop: 15,
            alignSelf: "center",
          }}>
            <Text
              style={{
                textAlign: "center",
                fontSize: 15,
                width: "100%",
                alignSelf: "center",
                marginTop: "2%"
              }}
            >
              Date de la mammographie
            </Text>

            <View style={{ marginVertical: 5 }}>
              {/* Label */}
              {/* Sélecteur de date */}
              <View
                style={{
                  backgroundColor: "white",
                  borderRadius: 15,
                  height: 38,
                }}
              >
                {/* Affichage du bouton seulement si le picker n'est pas ouvert sur iOS */}
                {(Platform.OS !== "ios" || (Platform.OS === "ios" && !dateOpen)) && (
                  <Pressable
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderRadius: 15,
                      height: "100%",
                      paddingHorizontal: 5,
                    }}
                    onPress={() => setDateOpen(true)}
                  >
                    <Text style={{ marginLeft: 5, fontFamily: "roboto-slab" }}>
                      {values.date_mamo
                        ? moment(values.date_mamo).format("DD-MM-YYYY")
                        : "Sélectionner une date"}
                    </Text>
                    <FontAwesome
                      name="caret-down"
                      style={{ marginRight: 5 }}
                      size={18}
                      color="gray"
                    />
                  </Pressable>
                )}

                {/* Date Picker */}
                {dateOpen && (
                  <RNDateTimePicker
                    mode="date"
                    locale="fr"
                    dateFormat="day month year"
                    display="default"
                    value={values.date_mamo || new Date()} // 🔹 Ajout de la valeur obligatoire
                    onChange={(event, selectedDate) => {
                      setDateOpen(false);
                      if (selectedDate) {
                        setValues({
                          ...values,
                          date_mamo: selectedDate,
                        });
                      }
                    }}
                  />
                )}
              </View>
            </View>

          </View>


        )}

        {mammographie === "Non" && (
          <View style={{ marginTop: 20, width: "90%", alignSelf: "center" }}>
            <Pressable
              style={{
                marginTop: 20,
                width: "100%",
                borderRadius: 15,
                backgroundColor: "#FC9922",
                paddingVertical: 7,
              }}
              onPress={SendData}
              disabled={loading} // Désactive le bouton pendant le chargement
            >
              {loading ? (
                <ActivityIndicator
                  size="small"
                  color="white"
                  style={{ marginRight: 10 }}
                />
              ) : null}
              {!loading ? (
                <Text
                  style={{ color: "white", fontSize: 16, alignSelf: "center" }}
                >
                  Terminer
                </Text>
              ) : null}
            </Pressable>
          </View>
        )}

        {mammographie === "Oui" && (values?.date_mamo) && (
          <View style={{ marginTop: 20, width: "90%", alignSelf: "center" }}>
            <Pressable
              style={{
                marginTop: 20,
                width: "100%",
                borderRadius: 15,
                backgroundColor: "#FC9922",
                paddingVertical: 7,
              }}
              onPress={SendData}
              disabled={loading} // Désactive le bouton pendant le chargement
            >
              {loading ? (
                <ActivityIndicator
                  size="small"
                  color="white"
                  style={{ marginRight: 10 }}
                />
              ) : null}
              {!loading ? (
                <Text
                  style={{ color: "white", fontSize: 16, alignSelf: "center" }}
                >
                  Terminer
                </Text>
              ) : null}
            </Pressable>
          </View>
        )}

      
      </View>
    </ScrollView>
  );
}
