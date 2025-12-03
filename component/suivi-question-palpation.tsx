import React, { useState, useEffect, useCallback, useMemo } from "react";

import moment from "moment";
import { useRoute } from "@react-navigation/native";
import {
  View,
  Text,
  ScrollView,
  Image,
  Button,
  Pressable,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from "react-native";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { ScreenName } from "../utils/constant/screen-name.contant";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import { useNotification } from "../hooks/notifcaition.hooks";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import { Entypo } from "@expo/vector-icons";

import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
} from "../Store/reducers/action";
import { DbSchemaEnum } from "../enum/data-base-name.enum";
import { useDispatch, useSelector } from "react-redux";
import { ReducerEnum } from "../enum/reducer.enum";
import { useDatabase } from "../hooks/use-data-base.hook";
import { Colors } from "react-native/Libraries/NewAppScreen";
import SelectComponent from "./select.component";
import { momentToFrench } from "../utils/function/date.function";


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


export default function SuiviQuestionPalp() {
  const [deja_effectue, setdeja_effectue] = useState("");
  const [presence_anomalie, setpresence_anomalie] = useState("");
  const route = useRoute();
  const { saveToDatabase } = useDatabase();
  const dataparam = route.params.data; // Récupère la valeur de parametre1
  const [values, setValues] = useState({});

  const { createAlertNotifcation } = useNotification();
  const { fetchData } = useRequest();

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDate2, setSelectedDate2] = useState(null);
  const [dateOpen, setDateOpen] = useState(false);
  const [dateOpen2, setDateOpen2] = useState(false);
  const [dateOpen0, setDateOpen0] = useState(false);

  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [q1v, setQ1] = useState("");
  const [q0v, setQ0] = useState("");
  const user = useSelector((state) => state.user);

  const [q3v, setQ3] = useState("");

  const [etape0, setEtape0] = useState(true);

  const [etape1, setEtape1] = useState(false);
  const [etape2, setEtape2] = useState(false);
  const [etape3, setEtape3] = useState(false);
  const [etape4, setEtape4] = useState(false);
  const [etape5, setEtape5] = useState(false);
  const requestConfig = useSelector((state: any) => state.requestConfig);

  const [deja_effectuep, setdeja_effectuep] = useState("");
  const [is_menopausal, setis_menopausal] = useState("");
  const [presence_anomaliep, setpresence_anomaliep] = useState("");

  const convertDdate = (date) => {
    const value = moment(new Date(date)).format("DD-MM-YYYY");
    return value;
  };
  const fetchRequest = useCallback(async (uri: string, query?: object) => {
    const { error, data } = await fetchData({
      type: GET_RESOURCE_REQUEST,
      uri: uri,
      payload: { query },
    });
    if (error.code == -1) return data;
  }, []);

  //////////////////////////////////////////////////////
  const Non0 = () => {
    setis_menopausal("0");
    setQ0("Non");
    setEtape0(true);
    setEtape1(true);
    setEtape2(false);
    setEtape3(false);
    setEtape4(false);
  };

  const Oui0 = () => {
    setis_menopausal("1");
    setQ0("Oui");
    setEtape1(true);
    setEtape2(false);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);
  };

  //////////////////////////////////////////////////////

  //////////////////////////////////////////////////////
  const Non1 = () => {
    setQ1("Non");
    setdeja_effectuep("0");
    setEtape1(true);
    setEtape2(true);
    setEtape3(false);
    setEtape4(false);
    setValues({})
  };

  const Oui1 = () => {
    setQ1("Oui");
    setdeja_effectuep("1");
    setEtape1(true);
    setEtape2(false);
    setEtape3(true);
    setEtape4(true);
    setEtape5(false);
  };

  //////////////////////////////////////////////////////
  const Non3 = () => {
    setpresence_anomalie("0");
    setQ3("Non");
    setEtape1(true);
    setEtape2(false);
    setEtape3(true);
    setEtape4(true);
    setEtape5(true);
  };

  const Oui3 = () => {
    setpresence_anomalie("1");
    setQ3("Oui");
    setEtape1(true);
    setEtape2(false);
    setEtape3(true);
    setEtape4(true);
    setEtape5(true);
  };

  const handleDateChange = (date) => {
    setSelectedDate(moment(new Date(date)).format("YYYY-MM-DD"));
    // setEtape(3);
  };
  const handleDateChange2 = (date) => {
    setSelectedDate2(moment(new Date(date)).format("YYYY-MM-DD"));
    console.log(new Date(date));
    // setEtape(3);
  };

  const hideDatePicker = () => {
    setDateOpen(false);
    setDateOpen2(false);
  };

  const SendData = async () => {
    setLoading(true);
    const newDataToSend = {
      ...dataparam, // Copiez toutes les données existantes
      palpation: {
        deja_effectue: deja_effectuep, // Remplacez la valeur de deja_effectue par true par exemple
        date: values?.date_autopalp
          ? moment(values?.date_autopalp).format("YYYY-MM-DD")
          : null, // Remplacez la date par une date spécifique
        date_derniere_regles: values?.date_regle  
        ? moment(values?.date_regle).format("YYYY-MM-DD")
        : null,
        presence_anomalie: presence_anomalie,
      },
    };

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cancer/quizzes",
      payload: newDataToSend,
    });


    const quizz = await fetchRequest("v1/auth/last-quizzes");
    if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));
    if (error.code !== -1) {
      createAlertNotifcation({
        title: "Erreur",
        description: error.message,
        status: "error",
      });
      setLoading(false);
      setSelectedDate(moment(new Date()).format("YYYY-MM-DD"));
    } else {
      createAlertNotifcation({
        title: "Succes",
        description: "Opération effectuée avec succès.",
        status: "success",
      });
      setLoading(false);

      const [regle, palpation, depistage] = await Promise.all([
        fetchRequest("v1/web/cancer/menstruations"),
        fetchRequest("v1/web/cancer/palpations"),
        fetchRequest("v1/web/cancer/screening"),
      ]);
      if (regle) dispatch(addResource(ReducerEnum.Regle, regle));
      if (palpation) dispatch(addResource(ReducerEnum.Palpation, palpation));
      if (depistage) dispatch(addResource(ReducerEnum.Depistage, depistage));


      // user.data.is_menopausal = +dataparam.palpation.is_menopausal;
      // user.data.username =
      //   user.data.username === null ? "" : user.data.username;
      // user.data.place_residence =
      //   user.data.place_residence === null ? "" : user.data.place_residence;
      // user.data.contry = user.data.contry === null ? "" : user.data.contry;
      // user.data.profil = user.data.profil === null ? "" : user.data.profil;

      // dispatch(addResource(ReducerEnum.User, user.data));
      // saveToDatabase(DbSchemaEnum.User, user.data);
      // setLoading(false);
      // console.log("///////////////////////////////////////////useeeeeeeeee3");

      navigation.navigate(ScreenName.FinQuestion, { data: data.quizzes });

    }
  };

  const Gopalp = () => {
    const dataToSend = {
      palpation: {
        deja_effectue: deja_effectuep,
        date: values?.date_autopalp
          ? moment(values?.date_autopalp).format("YYYY-MM-DD")
          : null,
        date_derniere_regles: values?.date_dnregle
          ? moment(values?.date_dnregle).format("YYYY-MM-DD")
          : null,
        presence_anomalie: presence_anomalie,
        is_menopausal: is_menopausal,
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
        deja_effectue: null, // Mettez true si "Oui", sinon false
        date: null, // Utilisez la date sélectionnée si elle est définie, sinon null
      },
    };
    console.log("//////////////////////envois//////////////////");
    console.log(dataToSend);

    navigation.navigate(ScreenName.SuiviQuestionMamo, { data: dataToSend });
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
    <ScrollView flex={1} style={{ flex: 1, backgroundColor: "#FFEBEF" }}>
      <View flex={1}>
        <View style={{ flex: 1, backgroundColor: "#FFEBEF" }}>
          {/* Bouton Retour */}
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

          {/* Titre et Image */}
          <View>
            <Text
              style={{
                marginVertical: 20,
                textAlign: "center",
                fontSize: 24,
                fontWeight: "bold",
              }}
            >
              Étape 2/2
            </Text>

            <Image
              source={require("../assets/op.png")}
              style={{
                width: "90%",
                height: 200,
                alignSelf: "center",
                marginVertical: 10,
                resizeMode: "contain",
              }}
            />
          </View>
        </View>

        {etape0 && (

          <View >

            <Text
              style={{
                textAlign: "center",
                fontSize: 15,
                width: "70%",
                alignSelf: "center",
              }}
            >
              Avez-vous déjà effectué une auto-palpation ?
            </Text>
            <View style={{
              flexDirection: "row",
              width: "90%",
              marginTop: 15,
              alignSelf: "center",
            }}>
              <TouchableOpacity
                style={[
                  styles.button,
                  q1v === "Oui" && styles.selectedButton,
                ]}
                onPress={() => Oui1("Oui")}
              >
                <Text style={styles.buttonText}>Oui</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.button,
                  q1v === "Non" && styles.selectedButton,
                ]}
                onPress={() => Non1("Non")}
              >
                <Text style={styles.buttonText}>Non</Text>
              </TouchableOpacity>
            </View>
          </View>

        )}

        {etape1 && (
          <View>
            {is_menopausal === "0" && (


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
                  Date des dernière règles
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
                          {values.date_dnregle
                            ? moment(values.date_dnregle).format("DD-MM-YYYY")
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
                        value={values.date_dnregle || new Date()} // 🔹 Ajout de la valeur obligatoire
                        onChange={(event, selectedDate) => {
                          setDateOpen(false);
                          if (selectedDate) {
                            setValues({
                              ...values,
                              date_dnregle: selectedDate,
                            });
                          }
                        }}
                      />
                    )}
                  </View>
                </View>

              </View>
            )}
            {(values?.date_dnregle) && (
              <View >

                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 15,
                    width: "70%",
                    alignSelf: "center",
                    marginTop: "2%"
                  }}
                >
                  Avez-vous déjà effectué une auto-palpation ?
                </Text>
                <View style={{
                  flexDirection: "row",
                  width: "90%",
                  marginTop: 15,
                  alignSelf: "center",
                }}>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      q1v === "Oui" && styles.selectedButton,
                    ]}
                    onPress={() => Oui1("Oui")}
                  >
                    <Text style={styles.buttonText}>Oui</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      q1v === "Non" && styles.selectedButton,
                    ]}
                    onPress={() => Non1("Non")}
                  >
                    <Text style={styles.buttonText}>Non</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {is_menopausal === "1" && (
              <View >

                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 15,
                    width: "70%",
                    alignSelf: "center",
                  }}
                >
                  Avez-vous déjà effectué une auto-palpation ?
                </Text>
                <View style={{
                  flexDirection: "row",
                  width: "90%",
                  marginTop: 15,
                  alignSelf: "center",
                }}>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      q1v === "Oui" && styles.selectedButton,
                    ]}
                    onPress={() => Oui1("Oui")}
                  >
                    <Text style={styles.buttonText}>Oui</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      q1v === "Non" && styles.selectedButton,
                    ]}
                    onPress={() => Non1("Non")}
                  >
                    <Text style={styles.buttonText}>Non</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}

        {etape2 && (
          <View >
            <Pressable
              style={{
                marginTop: 20,
                width: "85%",
                borderRadius: 15,
                backgroundColor: "#FC9922",
                paddingVertical: 7,
                marginLeft: "7%"
              }}
              onPress={() => SendData()}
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
                  style={{ color: "white", fontSize: 16, alignSelf: "center" }}
                >
                  Terminer
                </Text>
              ) : null}
            </Pressable>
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
              Date de l'auto-palpation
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
                {(Platform.OS !== "ios" || (Platform.OS === "ios" && !dateOpen0)) && (
                  <Pressable
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderRadius: 15,
                      height: "100%",
                      paddingHorizontal: 5,
                    }}
                    onPress={() => setDateOpen0(true)}
                  >
                    <Text style={{ marginLeft: 5, fontFamily: "roboto-slab" }}>
                      {values.date_autopalp
                        ? moment(values.date_autopalp).format("DD-MM-YYYY")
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


                {dateOpen0 && (
                  <RNDateTimePicker
                    mode="date"
                    locale="fr"
                    dateFormat="day month year"
                    display="default"
                    value={values.date_autopalp || new Date()} // 🔹 Ajout de la valeur obligatoire
                    onChange={(event, selectedDate) => {
                      setDateOpen0(false);
                      if (selectedDate) {
                        setValues({
                          ...values,
                          date_autopalp: selectedDate,
                        });
                      }
                    }}
                  />
                )}
              </View>
            </View>

          </View>


        )}


{(values?.date_autopalp) && (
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
            Quand avez-vous eu vos dernières règles ?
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
                    {values.date_regle
                      ? moment(values.date_regle).format("DD-MM-YYYY")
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
                  value={values.date_regle || new Date()} // 🔹 Ajout de la valeur obligatoire
                  onChange={(event, selectedDate) => {
                    setDateOpen(false);
                    if (selectedDate) {
                      setValues({
                        ...values,
                        date_regle: selectedDate,
                      });
                    }
                  }}
                />
              )}
            </View>
          </View>

        </View>
)}

        {(values?.date_regle) && (
          <View >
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

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    width: "70%",
    backgroundColor: "#FFEBEF",
    alignSelf: "center",
  },
  question: {
    textAlign: "center",
    fontSize: 18,
    marginVertical: 10,
  },
  buttonsContainer: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: "white",
    borderRadius: 5,
    alignItems: "center",
  },
  selectedButton: {
    backgroundColor: "#FC9922",
  },
  buttonText: {
    fontSize: 16,
    color: "black",
  },

  dateContainer: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  label: {
    marginBottom: 10,
    fontSize: 16,
    fontWeight: "bold",
  },
  pressable: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    height: 41,
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "white",
    borderRadius: 5,
  },
  questionContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  questionText: {
    textAlign: "center",
    fontSize: 18,
    width: "70%",
  },

  buttons: {
    width: "100%",
    borderRadius: 75,
    backgroundColor: "#FC9922", // Remplace 'secondary.500' par la couleur choisie
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    marginTop: 20,
  },
  buttonTexts: {
    color: "white",
    fontSize: 18,
  },

  row: {
    flexDirection: "row",
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    flex: 1,
    marginHorizontal: 8,
  },

  dateText: {
    fontSize: 16,
    color: "black",
  },
  spinner: {
    marginRight: 10, // Espace entre le spinner et le texte
  },
});