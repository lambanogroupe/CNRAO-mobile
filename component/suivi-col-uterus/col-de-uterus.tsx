import React, { useCallback, useEffect, useMemo, useState } from "react";

import { FontAwesome, Ionicons } from "@expo/vector-icons";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import moment from "moment";
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ScreenName } from "../../utils/constant/screen-name.contant";

import { Colors } from "react-native/Libraries/NewAppScreen";
import { useDispatch, useSelector } from "react-redux";
import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
} from "../../Store/reducers/action";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useDatabase } from "../../hooks/use-data-base.hook";
import { momentToFrench } from "../../utils/function/date.function";
import SelectComponent from "../select.component";

const Typetest = [{ name: "Auto-test HPV", id: 0 },
{ name: "Inspection vusuelle", id: 1 },
{ name: "Frottis", id: 2 }
]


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



function compareDate(dateString: string) {
  // Convertir la chaîne de date en objet Date
  const date = new Date(dateString);

  // Obtenir la date actuelle
  const currentDate = new Date();

  // Définir la différence de temps de 5 ans en millisecondes
  const fiveYears = 1000 * 60 * 60 * 24 * 365 * 5;

  // Calculer la date il y a 5 ans à partir de la date actuelle
  const fiveYearsAgo = new Date(currentDate.getTime() - fiveYears);

  // Comparer les dates
  if (date.getTime() < fiveYearsAgo.getTime()) {
    return 1;
  } else {
    return 0;
  }
}

export default function SuiviColUterus() {
  const [etape, setEtape] = useState(1);
  const [mammographie, setMammographie] = useState("");
  const { saveToDatabase } = useDatabase();
  const [deja_effectue, setdeja_effectue] = useState("");
  const [je_suis_positive, setje_suis_positive] = useState("");
  const [phase_cancer, setphase_cancer] = useState("");
  const [je_suis_suvis, setje_suis_suvis] = useState("");
  const [nom_centre, setnom_centre] = useState("");
  const [nom_medecin, setnom_medecin] = useState("");

  const [jai_eu_rapports_intimes, setjai_eu_rapports_intimes] = useState(0);
  const [superieur_un_an, setsuperieur_un_an] = useState(null);
  const [typedepist, settypedepist] = useState(null);
  const [depistage_deja_effectue, setdepistage_deja_effectue] = useState(false);
  const [depistage_date, setdepistage_date] = useState(null);
  const [depistage_je_suis_positive, setdepistage_je_suis_positive] =
    useState(null);
  const [values, setValues] = useState({});


  const { createAlertNotifcation } = useNotification();
  const { fetchData } = useRequest();

  const [selectedDate, setSelectedDate] = useState(null);
  const [dateOpen, setDateOpen] = useState(false);
  const [selectedDate2, setSelectedDate2] = useState(null);
  const [dateOpen2, setDateOpen2] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [q1v, setQ1] = useState("");
  const [q2v, setQ2] = useState("");
  const [q3v, setQ3] = useState("");
  const [q4v, setQ4] = useState("");

  const [etape1, setEtape1] = useState(true);
  const [etape2, setEtape2] = useState(false);
  const [etape3, setEtape3] = useState(false);
  const [etape4, setEtape4] = useState(false);
  const [etape5, setEtape5] = useState(false);
  const [etape6, setEtape6] = useState(false);
  const user = useSelector((state) => state.user);

  const fetchRequest = useCallback(async (uri: string, query?: object) => {
    const { error, data } = await fetchData({
      type: GET_RESOURCE_REQUEST,
      uri: uri,
      payload: { query },
    });
    if (error.code == -1) return data;
  }, []);

  useFocusEffect(
    useCallback(() => {
      // Met ici le code que tu veux exécuter à chaque fois que l'écran est affiché
      console.log("Composant rechargé !");
      setEtape2(false)
      setEtape3(false)
      setEtape4(false)
      setEtape5(false)
      setEtape1(true)
      setQ1("")
      setQ2("")
      setQ3("")
      setQ4("")
      setValues({})



      return () => {
        // Code optionnel à exécuter lorsque l'écran perd le focus
      };
    }, [])
  );

  //////////////////////////////////////////////////////
  const Non1 = async () => {
    setQ1("Non");
    const dataToSend = {
      depistage_deja_effectue: false,
      frottis: {
        date: null,
      },
      inspection_visuelles: {
        date: null,
      },
      auto_test_hpvs: {
        date: null,
      },
    };

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cervical-cancer/quizzes",
      payload: dataToSend,
    });

    const [depistage_col_uterus] = await Promise.all([
      fetchRequest("v1/web/cervical-cancer/screenings"),
    ]);

    if (depistage_col_uterus)
      dispatch(addResource(ReducerEnum.Depistage, depistage_col_uterus));

    const quizz = await fetchRequest("v1/auth/last-quizzes");
    if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

    console.log(quizz);
    setLoading(false);
    if (error.code !== -1) {
      createAlertNotifcation({
        title: "Erreur",
        description: error.message,
        status: "error",
      });
      alert(JSON.stringify(error));
    } else {
      createAlertNotifcation({
        title: "Succes",
        description: "Opération effectuée avec succès.",
        status: "success",
      });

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

      navigation.navigate(ScreenName.FinQuestion, { data: dataToSend });
      setEtape1(true);
      setEtape2(false);
      setEtape3(false);
      setEtape4(false);
      setEtape5(false);
      setEtape6(false);
    }
  };

  const Gopalp = () => {
    const dataToSend = {
      palpation: {
        deja_effectue: null,
        date: null,
        date_derniere_regles: null,
        presence_anomalie: null,
      },
      depistage: {
        deja_effectue: deja_effectue,
        je_suis_positive: je_suis_positive,
        date: selectedDate,
        phase_cancer: phase_cancer,
        je_suis_suvis: je_suis_suvis,
        nom_centre: nom_centre,
        nom_medecin: nom_medecin,
      },
      mammographie: {
        deja_effectue: null, // Mettez true si "Oui", sinon false
        date: null, // Utilisez la date sélectionnée si elle est définie, sinon null
      },
    };

    console.log("//////////////////////envois//////////////////");
    console.log(dataToSend);
    navigation.navigate(ScreenName.SuiviQuestionPalpv2, { data: dataToSend });

    setEtape1(true);
    setEtape2(false);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);
    setdeja_effectue("");
    setje_suis_positive("");
    setphase_cancer("");
    setje_suis_suvis("");
    setnom_centre("");
    setnom_medecin("");
    setQ1("");
    setQ2("");
    setQ3("");
    // }
  };

  const Oui1 = () => {
    setQ1("Oui");
    setdepistage_deja_effectue(true);
    setEtape1(true);
    setEtape2(true);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);
  };
  //////////////////////////////////////////////////////

  //////////////////////////////////////////////////////
  const Non2 = () => {
    setje_suis_positive("0");
    setje_suis_suvis("");
    setQ2("Non");
    // setSelectedDate(null);
    // setphase_cancer("");
    // setEtape1(true);
    // setEtape2(true);
    // setEtape3(true);
    // setEtape4(false);
    // setEtape5(false);
    navigation.navigate(ScreenName.FinQuestion);
  };

  const Oui2 = () => {
    setSelectedDate(null);
    setje_suis_positive("1");
    setQ2("Oui");
    setEtape1(true);
    setEtape2(true);
    setEtape3(false);
    setEtape4(true);
    setEtape5(false);
  };
  //////////////////////////////////////////////////////

  //////////////////////////////////////////////////////
  const Non3 = () => {
    setje_suis_suvis("0");
    setQ3("Non");
    setEtape1(false);
    setEtape2(false);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);
    navigation.navigate(ScreenName.FinQuestion);
  };

  const Oui3 = () => {
    setdepistage_deja_effectue(1);
    setQ3("Oui");
    setEtape1(true);
    setEtape2(true);
    setEtape3(true);
    setEtape4(true);
    // setEtape6(true);
  };

  const Nom3 = async () => {
    setQ3("Non");
    setdepistage_deja_effectue(0);

    const dataToSend = {
      sex: {
        jai_eu_rapports_intimes: jai_eu_rapports_intimes,
        superieur_un_an: superieur_un_an,
      },
      depistage: {
        deja_effectue: 0,
        date: null,
        je_suis_positive: null,
      },
    };

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cervical-cancer/quizzes",
      payload: dataToSend,
    });

    const [depistage_col_uterus] = await Promise.all([
      fetchRequest("v1/web/cervical-cancer/screenings"),
    ]);

    if (depistage_col_uterus)
      dispatch(addResource(ReducerEnum.Depistage, depistage_col_uterus));

    const quizz = await fetchRequest("v1/auth/last-quizzes");
    if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

    console.log(quizz);
    // alert(JSON.stringify(dataToSend))
    setLoading(false);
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
      // navigation.navigate(ScreenName.FinQuestion);
      navigation.navigate(ScreenName.FinQuestion, { data: dataToSend });

      setEtape1(true);
      setEtape2(true);
      setEtape3(true);
      setEtape4(false);
      setEtape5(false);
      setEtape6(false);
    }
    // navigation.navigate(ScreenName.FinQuestion);
  };
  //////////////////////////////////////////////////////

  const Oui4 = () => {
    setdepistage_je_suis_positive(1);
    setQ4("Oui");
    setEtape1(true);
    setEtape2(true);
    setEtape3(true);
    setEtape4(true);
    setEtape6(true);
  };

  const Non4 = () => {
    setdepistage_je_suis_positive(0);
    setQ4("Non");
    setEtape1(true);
    setEtape2(true);
    setEtape3(true);
    setEtape4(true);
    setEtape6(true);
  };
  const handleMammographie = (response) => {
    setMammographie(response);
    setEtape(2);
  };

  const q1 = (response) => {
    setQ1(response);
    setEtape(2);
  };

  const q2 = (response) => {
    setQ2(response);
    setEtape(3);
  };

  const dp = (response) => {
    setQ2(response);
    setEtape(4);
  };

  const handleDateChange = (date) => {
    setSelectedDate(moment(new Date(date)).format("YYYY-MM-DD"));
    // setEtape(3);
  };

  const handleDateChange2 = async (date) => {
    setSelectedDate2(moment(new Date(date)).format("YYYY-MM-DD"));
    let test = compareDate(moment(new Date(date)).format("YYYY-MM-DD"));
    if (test === 1) {
      const dataToSend = {
        sex: {
          jai_eu_rapports_intimes: jai_eu_rapports_intimes,
          superieur_un_an: superieur_un_an,
        },
        depistage: {
          deja_effectue: 1,
          date: moment(new Date(date)).format("YYYY-MM-DD"),
          je_suis_positive: null,
        },
      };

      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "v1/web/cervical-cancer/quizzes",
        payload: dataToSend,
      });

      const [depistage_col_uterus] = await Promise.all([
        fetchRequest("v1/web/cervical-cancer/screenings"),
      ]);

      if (depistage_col_uterus)
        dispatch(addResource(ReducerEnum.Depistage, depistage_col_uterus));

      const quizz = await fetchRequest("v1/auth/last-quizzes");
      if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

      console.log(quizz);
      // alert(JSON.stringify(dataToSend))
      setLoading(false);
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
        // navigation.navigate(ScreenName.FinQuestion);
        navigation.navigate(ScreenName.FinQuestion, { data: dataToSend });

        setEtape1(true);
        setEtape2(true);
        setEtape3(true);
        setEtape4(false);
        setEtape5(false);
        setEtape6(false);
      }
    }
    // setEtape(3);
  };

  const convertDdate = (date) => {
    const value = moment(new Date(date)).format("DD-MM-YYYY");
    return value;
  };

  const hideDatePicker = () => {
    setDateOpen(false);
  };

  const handleSuivi = (response) => {
    if (response === "Oui") {
      setEtape(4);
    } else {
      setEtape(5); // Fin du questionnaire
    }
  };

  useEffect(() => { }, []);

  const SendData = async () => {
    setLoading(true);

    const dates =  moment(values?.datedeps).format("YYYY-MM-DD")


    console.log("type" + values?.typedepist);

    const dataToSend = {
      depistage_deja_effectue: depistage_deja_effectue,
      frottis: {
        date: values?.typedepist === 2 ? dates : null,
      },
      inspection_visuelles: {
        date: values?.typedepist === 1 ? dates : null,
      },
      auto_test_hpvs: {
        date: values?.typedepist === 0 ? dates : null,
      },
    };
    console.log(dataToSend);

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cervical-cancer/quizzes",
      payload: dataToSend,
    });

    // alert(JSON.stringify(dataToSend))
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

      const [depistage_col_uterus] = await Promise.all([
        fetchRequest("v1/web/cervical-cancer/screenings"),
      ]);

      if (depistage_col_uterus)
        dispatch(addResource(ReducerEnum.Depistage, depistage_col_uterus));

      // console.log(depistage_col_uterus)

      user.data.username =
        user.data.username === null ? "" : user.data.username;
      user.data.place_residence =
        user.data.place_residence === null ? "" : user.data.place_residence;
      user.data.contry = user.data.contry === null ? "" : user.data.contry;
      user.data.profil = user.data.profil === null ? "" : user.data.profil;

      dispatch(addResource(ReducerEnum.User, user.data));
      saveToDatabase(DbSchemaEnum.User, user.data);
      setLoading(false);
      setEtape1(true);
      setEtape2(false);
      setEtape3(false);
      setEtape4(false);
      setEtape5(false);
      setEtape6(false);

      setdeja_effectue("");
      setje_suis_positive("");
      setphase_cancer("");
      setje_suis_suvis("");
      setnom_centre("");
      setnom_medecin("");
      setQ1("");
      setQ2("");
      setQ3("");
      setQ4("");
      setSelectedDate2(null);

      const quizz = await fetchRequest("v1/auth/last-quizzes");
      if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));
      // alert(JSON.stringify(dataToSend))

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

      // console.log(JSON.stringify(dataToSend))
      setLoading(false);

      navigation.navigate(ScreenName.FinQuestion, { data: dataToSend });
    }
  };

  const handlePhaseChange = (value) => {
    settypedepist(value);
    setEtape3(true);
  };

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
      <View style={{ flex: 1 }}>
        <Pressable
          style={{
            alignSelf: "flex-start",
            marginLeft: 20,
            marginTop: StatusBar.currentHeight + 10,
          }}
          onPress={() =>     navigation.navigate(ScreenName.Tab, {screen: ScreenName.TabHome })
        }
        >
          <Ionicons name="chevron-back" size={35} color="#757575" />
        </Pressable>

        <View style={{ flex: 1 }}>
          <View style={{ width: "100%" }}>
            <Image
              source={require("../../assets/coluut.png")}
              style={{
                alignSelf: "center",
                width: "95%",
                resizeMode: "contain",
                marginVertical: 10,
              }}
            />
          </View>

          {etape1 && (
            <View style={{ marginTop: 10 }}>
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 15,
                  width: "70%",
                  alignSelf: "center",
                }}
              >
                Avez-vous déjà fait un dépistage du cancer du col de l’utérus ?
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  width: "90%",
                  marginTop: 15,
                  alignSelf: "center",
                }}
              >
                <TouchableOpacity
                  style={{
                    flex: 1,
                    marginHorizontal: 10,
                    backgroundColor: q1v === "Oui" ? "#FC9922" : "white",
                    paddingVertical: 10,
                    borderRadius: 5,
                    alignItems: "center",
                  }}
                  onPress={() => Oui1("Oui")}
                >
                  <Text style={{ color: q1v === "Oui" ? "white" : "black" }}>
                    Oui
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    flex: 1,
                    marginHorizontal: 10,
                    backgroundColor: q1v === "Non" ? "#FC9922" : "white",
                    paddingVertical: 10,
                    borderRadius: 5,
                    alignItems: "center",
                  }}
                  onPress={() => Non1("Non")}
                >
                  <Text style={{ color: q1v === "Non" ? "white" : "black" }}>
                    Non
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {etape2 && (



            <View>
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 15,
                  width: "70%",
                  alignSelf: "center",
                }}
              >
                Quel type de depistage avez-vous fait ?
              </Text>

              <View mt={"$1"}>


                <View
                  style={{
                    borderWidth: 1,
                    borderColor: Colors.white,
                    marginTop: 10,
                    backgroundColor: "#FFFFFF",
                    marginBottom: "35%",
                    width: "85%",
                    alignItems: "center",
                    alignContent: "center",
                    marginLeft: "8%"
                  }}
                >
                  <SelectComponent style={{ height: 40 }}
                    placeholder="Type de dépistage"

                    onValueChange={(e) => {
                      setValues((old) => ({ ...old, typedepist: e }));
                      setEtape3(true) // Ajoute une autre mise à jour
                    }}
                    selectedValue={values?.typedepist}
                    data={Typetest?.map((item) => ({
                      label: item.name,
                      value: item.id,
                    }))}
                  ></SelectComponent>
                </View>
              </View>

            </View>
          )}

          {etape3 && (

            <View style={{
              marginTop: "-30%"
            }}>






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
                  A quelle date ?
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
                          {values.datedeps
                            ? moment(values.datedeps).format("DD-MM-YYYY")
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
                        value={values.datedeps || new Date()} // 🔹 Ajout de la valeur obligatoire
                        onChange={(event, selectedDate) => {
                          setDateOpen(false);
                          if (selectedDate) {
                            setValues({
                              ...values,
                              datedeps: selectedDate,
                            });
                          }
                        }}
                      />
                    )}
                  </View>
                </View>















              </View>




            </View>




          )}

          {(values?.datedeps) && (
            <View style={{ marginTop: 5 }}>
              <View
                style={{
                  flexDirection: "row",
                  width: "90%",
                  alignSelf: "center",
                  justifyContent: "center",
                }}
              >
                <View style={{ flex: 1, marginHorizontal: 10 }}>
                  <Text
                    style={{
                      textAlign: "center",
                      fontSize: 18,
                      width: "70%",
                      alignSelf: "center",
                    }}
                  >
                    Quel est le résultat de votre test ?
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      width: "90%",
                      alignSelf: "center",
                      marginTop: 10,
                    }}
                  >
                    <TouchableOpacity
                      style={{
                        backgroundColor:
                          q4v === "Positif" ? "#FC9922" : "white",
                        flex: 1,
                        marginHorizontal: 10,
                        paddingVertical: 15,
                        alignItems: "center",
                        borderRadius: 5,
                      }}
                      onPress={() => setQ4("Positif")}
                    >
                      <Text
                        style={{ color: q4v === "Positif" ? "white" : "black" }}
                      >
                        Positif
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{
                        backgroundColor:
                          q4v === "Négatif" ? "#FC9922" : "white",
                        flex: 1,
                        marginHorizontal: 10,
                        paddingVertical: 15,
                        alignItems: "center",
                        borderRadius: 5,
                      }}
                      onPress={() => setQ4("Négatif")}
                    >
                      <Text
                        style={{ color: q4v === "Négatif" ? "white" : "black" }}
                      >
                        Négatif
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          )}

          {q4v && (
            <View
              style={{
                marginTop: 20,
                width: "80%",
                height: "10%",
                alignSelf: "center",
              }}
            >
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
                    style={{
                      color: "white",
                      fontSize: 16,
                      alignSelf: "center",
                    }}
                  >
                    Terminer
                  </Text>
                ) : null}
              </Pressable>
            </View>
          )}

       

          {dateOpen2 && (
            <Modal transparent={true} visible={dateOpen2}>
              <RNDateTimePicker
                value={new Date()}
                mode="date"
                display="spinner"
                onChange={(e) => {
                  setDateOpen2(false);
                  setSelectedDate2(e.nativeEvent.timestamp);
                }}
              />
            </Modal>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFEBEF", height: "auto" },
  header: { textAlign: "center", fontSize: 24, marginVertical: 10 },
  image: { width: "95%", alignSelf: "center", resizeMode: "contain" },
  question: { textAlign: "center", fontSize: 18, marginTop: "-13%" },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  datePicker: {
    alignSelf: "center",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
    width: "85%",
    alignSelf: "center",
  },
  inputs: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
    width: "105%",
    height: "20%",
    alignSelf: "center",
  },

  button: {
    width: 150, // Largeur du bouton
    height: 40, // Hauteur du bouton
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
  },
  activeButton: {
    backgroundColor: "#FC9922",
  },
  inactiveButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FC9922",
  },
  activeText: {
    color: "#FFFFFF", // Texte actif en blanc
    fontWeight: "bold",
  },
  inactiveText: {
    color: "#FC9922", // Texte inactif en orange
    fontWeight: "bold",
  },

  buttos: {
    width: "85%", // Largeur du bouton
    height: 50, // Hauteur du bouton
    backgroundColor: "#FC9922", // Couleur d'arrière-plan
    borderRadius: 25, // Coins arrondis
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10, // Marge verticale
    alignSelf: "center",
  },
  buttonText: {
    color: "#FFFFFF", // Couleur du texte
    fontWeight: "bold",
    fontSize: 16,
  },
  disabledButton: {
    backgroundColor: "#E0E0E0", // Couleur grisée quand désactivé
  },
});
