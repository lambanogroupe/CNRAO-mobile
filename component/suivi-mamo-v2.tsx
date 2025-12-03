import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  Pressable,
  Button,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Platform,
} from "react-native";
import moment from "moment";
import { useNavigation } from "@react-navigation/native";
import { ScreenName } from "../utils/constant/screen-name.contant";
import { Entypo, FontAwesome, Ionicons } from "@expo/vector-icons";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import { useNotification } from "../hooks/notifcaition.hooks";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
} from "../Store/reducers/action";
import { DbSchemaEnum } from "../enum/data-base-name.enum";
import { useDispatch, useSelector } from "react-redux";
import { ReducerEnum } from "../enum/reducer.enum";
import { useDatabase } from "../hooks/use-data-base.hook";
import { Picker } from "@react-native-picker/picker";
import SelectComponent from "./select.component";
import { Colors } from "react-native/Libraries/NewAppScreen";
import { momentToFrench } from "../utils/function/date.function";
import { ColorTheme } from "../theme/color.theme";

const Phase = [{ name: "Phase 1", id: "Phase1" },
{ name: "Phase 2", id: "Phase2" },
{ name: "Phase 3", id: "Phase3" },
{ name: "Phase 4", id: "Phase4" }];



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

export default function SuiviMamov2() {
  const [etape, setEtape] = useState(1);
  const [mammographie, setMammographie] = useState("");
  const { saveToDatabase } = useDatabase();
  const [deja_effectue, setdeja_effectue] = useState("");
  const [je_suis_positive, setje_suis_positive] = useState("");
  const [phase_cancer, setphase_cancer] = useState("");
  const [je_suis_suvis, setje_suis_suvis] = useState("1");
  const [nom_centre, setnom_centre] = useState("");
  const [nom_medecin, setnom_medecin] = useState("");
  const [values, setValues] = useState({});

  const { createAlertNotifcation } = useNotification();
  const { fetchData } = useRequest();

  const [selectedDate, setSelectedDate] = useState(null);
  const [dateOpen, setDateOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [q1v, setQ1] = useState("");
  const [q2v, setQ2] = useState("");
  const [q3v, setQ3] = useState("");
  const [q4v, setQ] = useState("");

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

  //////////////////////////////////////////////////////
  const Non1 = () => {
    setQ1("Non");
    setdeja_effectue("0");
    setEtape1(true);
    setEtape2(false);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);

    const dataToSend = {
      depistage: {
        deja_effectue: "0",
        je_suis_positive: je_suis_positive,
        date: selectedDate,
        phase_cancer: phase_cancer,
        je_suis_suvis: je_suis_suvis,
        nom_centre: nom_centre,
        nom_medecin: nom_medecin,
      },
      palpation: {
        deja_effectue: null,
        date: null,
        date_derniere_regles: null,
        presence_anomalie: null,
      },

      mammographie: {
        deja_effectue: null, // Mettez true si "Oui", sinon false
        date: null, // Utilisez la date sélectionnée si elle est définie, sinon null
      },
    };

    navigation.navigate(ScreenName.SuiviQuestionPalpv2, { data: dataToSend });
    console.log("/////////////////////////////////////////////////////////");
    console.log(dataToSend);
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
        date: values?.date_consult
          ? moment(values?.date_consult).format("YYYY-MM-DD")
          : null,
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
    setdeja_effectue("1");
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
    setSelectedDate(null);
    setphase_cancer("");
    setEtape1(true);
    setEtape2(true);
    setEtape3(true);
    setEtape4(false);
    setEtape5(false);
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
    setje_suis_suvis("1");
    setQ3("Oui");
    setEtape1(true);
    setEtape2(true);
    setEtape3(false);
    setEtape4(true);
    setEtape5(true);
  };

  const Nom3 = () => {
    setje_suis_suvis("0");
    setnom_centre("");
    setnom_medecin("");
    setQ3("Non");
    setEtape1(true);
    setEtape2(true);
    setEtape3(false);
    // setEtape4(true);
    setEtape5(false);
  };
  //////////////////////////////////////////////////////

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
    console.log("ennnnnnnnnnnnnnnnnnvvvvvoi1");

    console.log(dataToSend);

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cancer/quizzes",
      payload: dataToSend,
    });

    console.log("ennnnnnnnnnnnnnnnnnvvvvvoi1");
    console.log(data);

    const quizz = await fetchRequest("v1/auth/last-quizzes");
    if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

    console.log(
      "qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"
    );
    console.log(quizz);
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
      setdeja_effectue("");
      setje_suis_positive("");
      setphase_cancer("");
      setje_suis_suvis("");
      setnom_centre("");
      setnom_medecin("");
      setQ1("");
      setQ2("");
      setQ3("");

      navigation.navigate(ScreenName.FinQuestion, { data: data.quizzes });
    }
  };

  const handlePhaseChange = (value) => {
    setphase_cancer(value);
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
    <ScrollView style={styles.container}>
      <View>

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
        <Text style={styles.header}>Étape 1/3</Text>
        <Image
          style={styles.image}
          source={require("../assets/cm.png")}
          alt="image"
        />

        {etape1 && (
          <View>
            <Text
              style={{
                textAlign: "center",
                fontSize: 15,
                width: "70%",
                alignSelf: "center",
              }}
            >
              Avez-vous déjà fait une consultation du cancer du sein ?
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
                onPress={Oui1}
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
                onPress={Non1}
              // disabled={non1loading}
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
              Vous a-t-on déjà diagnostiqué un cancer du sein ?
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
                  backgroundColor: q2v === "Oui" ? "#FC9922" : "white",
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: "center",
                }}
                onPress={Oui2}
              >
                <Text style={{ color: q2v === "Oui" ? "white" : "black" }}>
                  Oui
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  marginHorizontal: 10,
                  backgroundColor: q2v === "Non" ? "#FC9922" : "white",
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: "center",
                }}
                onPress={Non2}
              >
                <Text style={{ color: q2v === "Non" ? "white" : "black" }}>
                  Non
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {etape3 && (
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
              Quand avez-vous été consultée ?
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
                      {values.date_consult
                        ? moment(values.date_consult).format("DD-MM-YYYY")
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
                    value={values.date_consult || new Date()} // 🔹 Ajout de la valeur obligatoire
                    onChange={(event, selectedDate) => {
                      setDateOpen(false);
                      if (selectedDate) {
                        setValues({
                          ...values,
                          date_consult: selectedDate,
                        });
                      }
                    }}
                  />
                )}
              </View>
            </View>












         

            {(values?.date_consult) && (
              <Pressable
                style={{
                  marginTop: 20,
                  width: "85%",
                  borderRadius: 15,
                  backgroundColor: "#FC9922",
                  paddingVertical: 7,
                  marginLeft: "7%"
                }}
                onPress={Gopalp}
                disabled={loading}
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
                    Continuer
                  </Text>
                ) : null}
              </Pressable>)}
          </View>
        )}

        {etape4 && (
          <View>
            <Text
              style={{
                textAlign: "center",
                fontSize: 15,
                width: "70%",
                alignSelf: "center",
              }}
            >
              Phase du cancer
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
                  marginLeft: "8%",
                  marginVertical: 10,
                  width: "85%"


                }}
              >
                <SelectComponent style={{ height: 40 }}
                  placeholder="Phase du cancer"
                  onValueChange={handlePhaseChange}

                  selectedValue={phase_cancer}
                  data={Phase?.map((item) => ({
                    label: item.name,
                    value: item.id,
                  }))}
                ></SelectComponent>
              </View>
            </View>

          </View>
        )}

        {phase_cancer && (
          <View
            style={{
              height: 270,
            }}
          >
            <View
              style={{
                marginTop: "-28%",
              }}
            >
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 15,
                  width: "70%",
                  alignSelf: "center",
                }}
              >
                Nom du centre de suivi
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Nom du centre"
                onChangeText={setnom_centre}
                value={nom_centre}
              />
            </View>

            <View>
              {/* <Text >Nom du médecin traitant</Text> */}
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 15,
                  width: "70%",
                  alignSelf: "center",
                }}
              >
                Nom du médecin traitant
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Nom du médecin"
                onChangeText={setnom_medecin}
                value={nom_medecin}
              />
            </View>
            <View>
              {nom_centre && nom_medecin && (
                <Pressable
                  style={{
                    marginTop: 20,
                    width: "85%",
                    borderRadius: 15,
                    backgroundColor: "#FC9922",
                    paddingVertical: 7,
                    marginLeft: "7%"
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
              )}
            </View>
          </View>
        )}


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
    width: "85%",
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
