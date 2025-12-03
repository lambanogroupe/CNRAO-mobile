import React, { useCallback, useMemo, useState } from "react";
import { ActivityIndicator, Image, Platform, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Entypo, FontAwesome } from "@expo/vector-icons";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import moment from "moment";

import { useDispatch } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
} from "../../Store/reducers/action";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ScreenName } from "../../utils/constant/screen-name.contant";
import { momentToFrench } from "../../utils/function/date.function";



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

export default function SuiviQuestionHomeEtape1() {
  const [etape, setEtape] = useState(1);
  const [mammographie, setMammographie] = useState("");

  const [psdeja_effectue, setpsdeja_effectue] = useState("");
  const [condeja_effectue, setcondeja_effectue] = useState("");
  const [ecodeja_effectue, setecodeja_effectue] = useState("");

  const [je_suis_positive, setje_suis_positive] = useState("");
  const [phase_cancer, setphase_cancer] = useState("");
  const [je_suis_suvis, setje_suis_suvis] = useState("");
  const [nom_centre, setnom_centre] = useState("");
  const [nom_medecin, setnom_medecin] = useState("");

  const { createAlertNotifcation } = useNotification();
  const { fetchData } = useRequest();

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDate2, setSelectedDate2] = useState(null);
  const [selectedDate0, setSelectedDate0] = useState(null);

  const [dateOpen, setDateOpen] = useState(false);
  const [dateOpen2, setDateOpen2] = useState(false);
  const [dateOpen3, setDateOpen3] = useState(false);

  const [dateOpen0, setDateOpen0] = useState(false);

  const [nomCentre, setNomCentre] = useState("");
  const [nomMedecin, setNomMedecin] = useState("");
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
  const [etape0, setEtape0] = useState(false);
  const [values, setValues] = useState({});

  const [etape5, setEtape5] = useState(false);
  const [etape6, setEtape6] = useState(false);


  useFocusEffect(
    useCallback(() => {
      // Met ici le code que tu veux exécuter à chaque fois que l'écran est affiché
      console.log("Composant rechargé !");
      setEtape2(false)
      setEtape3(false)
      setEtape4(false)
      setEtape5(false)
      setEtape0(false)
      setEtape1(true)
      setQ1("")
      setQ2("")
      setQ3("")
      setValues({})



      return () => {
        // Code optionnel à exécuter lorsque l'écran perd le focus
      };
    }, [])
  );


  const fetchRequest = useCallback(async (uri: string, query?: object) => {
    const { error, data } = await fetchData({
      type: GET_RESOURCE_REQUEST,
      uri: uri,
      payload: { query },
    });
    if (error.code == -1) return data;
  }, []);

  //////////////////////////////////////////////////////
  const Non1 = async () => {
    setSelectedDate(null);
    setSelectedDate2(null);
    setSelectedDate0(null);

    const dataToSend = {
      psa: {
        deja_effectue: "0",
        date: null,
      },
      consultation: {
        deja_effectue: "",
        date: null,
      },
      echographie: {
        deja_effectue: "", // Mettez true si "Oui", sinon false
        date: null, // Utilisez la date sélectionnée si elle est définie, sinon null
      },
    };

    setQ1("Non");
    setQ2("");
    setQ3("");
    setEtape1(true);
    setEtape2(false);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);
    setEtape0(false);

    console.log(
      "///////////////////////rrr///////////////////////////////////////////////"
    );
    console.log(dataToSend);

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cancer-prostate/quizzes",
      payload: dataToSend,
    });

    console.log("///////////////////////////////////////////////");
    console.log(data);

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




      const quizz = await fetchRequest("v1/auth/last-quizzes");
      if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));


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

      navigation.navigate(ScreenName.FinQuestionH, { data: dataToSend });
    }
  };

  const Oui1 = () => {
    setQ1("Oui");
    setpsdeja_effectue("1");
    setEtape1(true);
    setEtape0(true);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);
  };

  //////////////////////////////////////////////////////

  //////////////////////////////////////////////////////
  const Non2 = async () => {
    const dataToSend = {
      psa: {
        deja_effectue: "1",
        date: values?.date_depspas
          ? moment(values?.date_depspas).format("YYYY-MM-DD")
          : null,
      },
      consultation: {
        deja_effectue: "0",
        date: null,
      },
      echographie: {
        deja_effectue: "", // Mettez true si "Oui", sinon false
        date: null, // Utilisez la date sélectionnée si elle est définie, sinon null
      },
    };


    setQ2("Non");
    setSelectedDate(null);
    setEtape1(true);
    setEtape2(true);
    setEtape3(false);
    setEtape4(false);
    setEtape5(false);
    setQ3("");

    console.log(
      "///////////////////////rrr///////////////////////////////////////////////"
    );
    console.log(dataToSend);

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cancer-prostate/quizzes",
      payload: dataToSend,
    });

    console.log("///////////////////////////////////////////////");
    console.log(data);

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

      const quizz = await fetchRequest("v1/auth/last-quizzes");
      if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));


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

      navigation.navigate(ScreenName.FinQuestionH, { data: dataToSend });
    }
  };

  const Oui2 = () => {
    setcondeja_effectue("1");
    setQ2("Oui");
    setSelectedDate(null);
    setphase_cancer("");
    setEtape1(true);
    setEtape2(true);
    setEtape3(true);
    setEtape4(false);
    setEtape5(false);
  };
  //////////////////////////////////////////////////////

  //////////////////////////////////////////////////////
  const Non3 = async () => {
    setecodeja_effectue("0");
    setQ3("Non");
    setSelectedDate2(null);
    setEtape4(false);
    const dataToSend = {
      psa: {
        deja_effectue: "1",
        date: values?.date_depspas
          ? moment(values?.date_depspas).format("YYYY-MM-DD")
          : null,
      },
      consultation: {
        deja_effectue: "1",
        date: values?.date_conspsa
          ? moment(values?.date_conspsa).format("YYYY-MM-DD")
          : null,
      },
      echographie: {
        deja_effectue: "0", // Mettez true si "Oui", sinon false
        date: null, // Utilisez la date sélectionnée si elle est définie, sinon null
      },
    };



    console.log(
      "///////////////////////rrr///////////////////////////////////////////////"
    );
    console.log(dataToSend);

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cancer-prostate/quizzes",
      payload: dataToSend,
    });

    console.log("///////////////////////////////////////////////");
    console.log(data);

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

      const quizz = await fetchRequest("v1/auth/last-quizzes");
      if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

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

      navigation.navigate(ScreenName.FinQuestionH, { data: dataToSend });
    }
  };

  const Oui3 = () => {
    setQ3("Oui");
    setecodeja_effectue("1");
    setEtape4(true);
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
  const handleDateChange0 = async (date) => {
    const dateToCompare = new Date(moment(new Date(date)).format("YYYY-MM-DD"));
    // Obtenez la date actuelle
    const currentDate = new Date();

    // Calculer la différence en millisecondes
    const differenceInMillis = currentDate - dateToCompare;

    // Convertir la différence en années
    const differenceInYears =
      differenceInMillis / (1000 * 60 * 60 * 24 * 365.25);

    // Vérifier si la différence est supérieure à un an

    if (dateToCompare > currentDate) {
      // La date fournie est supérieure à aujourd'hui, affichez une notification
      createAlertNotifcation({
        title: "info",
        description:
          "Vous ne pouvez pas sélectionner une date supérieure à aujourd'hui !",
        status: "info",
      });
      // Ajoutez ici le code pour afficher une notification
      return; // Ne faites rien d'autre
    }

    if (differenceInYears > 1) {
      const dataToSend = {
        psa: {
          deja_effectue: psdeja_effectue,
          date: moment(new Date(date)).format("YYYY-MM-DD"),
        },
        consultation: {
          deja_effectue: condeja_effectue,
          date: selectedDate,
        },
        echographie: {
          deja_effectue: ecodeja_effectue, // Mettez true si "Oui", sinon false
          date: selectedDate2, // Utilisez la date sélectionnée si elle est définie, sinon null
        },
      };

      console.log(dataToSend);

      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "v1/web/cancer-prostate/quizzes",
        payload: dataToSend,
      });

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

        const quizz = await fetchRequest("v1/auth/last-quizzes");
        if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

        navigation.navigate(ScreenName.FinQuestionH, { data: dataToSend });
      }

      console.log("La différence est supérieure à un an.");
      console.log(dataToSend);
    } else {
      console.log("La différence est d'un an ou moins.");
      setSelectedDate0(moment(new Date(date)).format("YYYY-MM-DD"));
      setEtape2(true);
    }
  };

  const handleDateChange = async (date) => {
    const dateToCompare = new Date(moment(new Date(date)).format("YYYY-MM-DD"));
    // Obtenez la date actuelle
    const currentDate = new Date();

    // Calculer la différence en millisecondes
    const differenceInMillis = currentDate - dateToCompare;

    // Convertir la différence en années
    const differenceInYears =
      differenceInMillis / (1000 * 60 * 60 * 24 * 365.25);

    if (dateToCompare > currentDate) {
      // La date fournie est supérieure à aujourd'hui, affichez une notification
      createAlertNotifcation({
        title: "info",
        description:
          "Vous ne pouvez pas sélectionner une date supérieure à aujourd'hui !",
        status: "info",
      });
      // Ajoutez ici le code pour afficher une notification
      return; // Ne faites rien d'autre
    }

    // Vérifier si la différence est supérieure à un an
    if (differenceInYears > 1) {
      const dataToSend = {
        psa: {
          deja_effectue: psdeja_effectue,
        },
        consultation: {
          deja_effectue: condeja_effectue,
          date: moment(new Date(date)).format("YYYY-MM-DD"),
        },
        echographie: {
          deja_effectue: ecodeja_effectue, // Mettez true si "Oui", sinon false
          date: selectedDate2, // Utilisez la date sélectionnée si elle est définie, sinon null
        },
      };

      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "v1/web/cancer-prostate/quizzes",
        payload: dataToSend,
      });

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

        const quizz = await fetchRequest("v1/auth/last-quizzes");
        if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

        navigation.navigate(ScreenName.FinQuestionH, { data: dataToSend });
      }

      console.log("La différence est supérieure à un an.");
      console.log(dataToSend);
    } else {
      console.log("La différence est d'un an ou moins.");
      setSelectedDate(moment(new Date(date)).format("YYYY-MM-DD"));
    }

    // setEtape(3);
  };

  const handleDateChange2 = (date) => {
    const dateToCompare = new Date(moment(new Date(date)).format("YYYY-MM-DD"));
    // Obtenez la date actuelle
    const currentDate = new Date();

    if (dateToCompare > currentDate) {
      // La date fournie est supérieure à aujourd'hui, affichez une notification
      createAlertNotifcation({
        title: "info",
        description: "Vous ne pouvez pas sélectionner une date supérieure à aujourd'hui !",
        status: "info",
      });
      // Ajoutez ici le code pour afficher une notification
      return; // Ne faites rien d'autre
    }
    setSelectedDate2(moment(new Date(date)).format("YYYY-MM-DD"));
    // setEtape(3);
  };

  const convertDdate = (date) => {
    const value = moment(new Date(date)).format("DD-MM-YYYY");
    return value;
  };

  const hideDatePicker = () => {

    setDateOpen(false);
    setDateOpen0(false);
    setDateOpen2(false);
  };

  const handleSuivi = (response) => {
    if (response === "Oui") {
      setEtape(4);
    } else {
      setEtape(5); // Fin du questionnaire
    }
  };

  const SendData = async () => {
    setLoading(true);
    const dataToSend = {
      psa: {
        deja_effectue: psdeja_effectue,
        date: values?.date_depspas
          ? moment(values?.date_depspas).format("YYYY-MM-DD")
          : null,
      },
      consultation: {
        deja_effectue: condeja_effectue,
        date: values?.date_conspsa
          ? moment(values?.date_conspsa).format("YYYY-MM-DD")
          : null,
      },
      echographie: {
        deja_effectue: ecodeja_effectue, // Mettez true si "Oui", sinon false
        date: values?.date_echo
          ? moment(values?.date_echo).format("YYYY-MM-DD")
          : null,
      },
    };

    console.log(
      "///////////////////////rrr///////////////////////////////////////////////"
    );
    console.log(dataToSend);

    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/cancer-prostate/quizzes",
      payload: dataToSend,
    });

    console.log("///////////////////////////////////////////////");
    console.log(data);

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

      const quizz = await fetchRequest("v1/auth/last-quizzes");
      if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));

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
      setLoading(false);
      navigation.navigate(ScreenName.FinQuestionH, { data: dataToSend });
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
    <ScrollView style={{ flex: 1, backgroundColor: "#DDF4FF" }}>
      <TouchableOpacity
        style={{ marginLeft: 5, marginTop: 10 }}
        onPress={() =>    navigation.navigate(ScreenName.Tab, {
          screen: ScreenName.TabHome,
        })}
      >
        <Entypo name="chevron-thin-left" size={30} color="black" />
      </TouchableOpacity>

      <View style={{ marginVertical: 20, width: "100%" }}>
        <View style={{ width: "100%" }}>
          <Image
            source={require("../../assets/Groupes.png")}
            style={{ width: "95%", alignSelf: "center", marginVertical: 10 }}
            resizeMode="contain"
          />
        </View>

        {etape1 && (
          <View>
            <Text style={{ textAlign: "center", fontSize: 15, width: "70%", alignSelf: "center" }}>
              Avez-vous déjà fait un prélèvement de sang pour le dépistage du cancer de la prostate (taux de PSA) ?
            </Text>

            <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, alignSelf: 'center' }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  marginHorizontal: 10,
                  backgroundColor: q1v === 'Oui' ? '#FC9922' : 'white',
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                }}
                onPress={() => Oui1("Oui")}
              >
                <Text style={{ color: q1v === 'Oui' ? 'white' : 'black' }}>Oui</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  marginHorizontal: 10,
                  backgroundColor: q1v === 'Non' ? '#FC9922' : 'white',
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                }}
                onPress={() => Non1("Non")}
              >
                <Text style={{ color: q1v === 'Non' ? 'white' : 'black' }}>Non</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {etape0 && (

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
                      {values.date_depspas
                        ? moment(values.date_depspas).format("DD-MM-YYYY")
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
                    value={values.date_depspas || new Date()} // 🔹 Ajout de la valeur obligatoire
                    onChange={(event, selectedDate) => {
                      setDateOpen(false);
                      if (selectedDate) {
                        setValues({
                          ...values,
                          date_depspas: selectedDate,
                        });
                      }
                    }}
                  />
                )}
              </View>
            </View>

          </View>


        )}

        {(values?.date_depspas) && (
          <View style={{ marginTop: 10 }}>
            <Text style={{ textAlign: "center", fontSize: 15, width: "70%", alignSelf: "center" }}>
              Avez-vous déjà consulté un médecin pour l’analyse de votre prélèvement du Taux du PSA ?
            </Text>


            <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, alignSelf: 'center' }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  marginHorizontal: 10,
                  backgroundColor: q2v === 'Oui' ? '#FC9922' : 'white',
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                }}
                onPress={() => Oui2("Oui")}
              >
                <Text style={{ color: q2v === 'Oui' ? 'white' : 'black' }}>Oui</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  marginHorizontal: 10,
                  backgroundColor: q2v === 'Non' ? '#FC9922' : 'white',
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                }}
                onPress={() => Non2()}
              >
                <Text style={{ color: q2v === 'Non' ? 'white' : 'black' }}>Non</Text>
              </TouchableOpacity>
            </View>

          </View>
        )}

        {etape3 && (
          // <View style={{
          //   width: "85%",
          //   marginTop: 15,
          //   alignSelf: "center",
          // }}>
          //   <Text
          //     style={{
          //       textAlign: "center",
          //       fontSize: 15,
          //       width: "100%",
          //       alignSelf: "center",
          //       marginTop: "2%"
          //     }}
          //   >
          //     A quelle date ?
          //   </Text>

          //   <View style={{ marginVertical: 5 }}>
          //     {/* Label */}
          //     {/* Sélecteur de date */}
          //     <View
          //       style={{
          //         backgroundColor: "white",
          //         borderRadius: 15,
          //         height: 38,
          //       }}
          //     >
          //       {/* Affichage du bouton seulement si le picker n'est pas ouvert sur iOS */}
          //       {(Platform.OS !== "ios" || (Platform.OS === "ios" && !dateOpen)) && (
          //         <Pressable
          //           style={{
          //             flexDirection: "row",
          //             justifyContent: "space-between",
          //             alignItems: "center",
          //             borderRadius: 15,
          //             height: "100%",
          //             paddingHorizontal: 5,
          //           }}
          //           onPress={() => setDateOpen2(true)}
          //         >
          //           <Text style={{ marginLeft: 5, fontFamily: "roboto-slab" }}>
          //             {values.date_conspsa
          //               ? moment(values.date_conspsa).format("DD-MM-YYYY")
          //               : "Sélectionner une date"}
          //           </Text>
          //           <FontAwesome
          //             name="caret-down"
          //             style={{ marginRight: 5 }}
          //             size={18}
          //             color="gray"
          //           />
          //         </Pressable>
          //       )}

          //       {/* Date Picker */}
          //       {dateOpen2 && (
          //         <RNDateTimePicker
          //           mode="date"
          //           locale="fr"
          //           dateFormat="day month year"
          //           display="default"
          //           value={values.date_conspsa || new Date()} // 🔹 Ajout de la valeur obligatoire
          //           onChange={(event, selectedDate) => {
          //             setDateOpen2(false);
          //             if (selectedDate) {
          //               setValues({
          //                 ...values,
          //                 date_conspsa: selectedDate,
          //               });
          //             }
          //           }}
          //         />
          //       )}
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
              A quelle date ?
            </Text>

            <View style={{ marginVertical: 5 }}>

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
                    onPress={() => setDateOpen2(true)}
                  >
                    <Text style={{ marginLeft: 5, fontFamily: "roboto-slab" }}>
                      {values.date_conspsa
                        ? moment(values.date_conspsa).format("DD-MM-YYYY")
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
                {dateOpen2 && (
                  <RNDateTimePicker
                    mode="date"
                    locale="fr"
                    dateFormat="day month year"
                    display="default"
                    value={values.date_depspas || new Date()} // 🔹 Ajout de la valeur obligatoire
                    onChange={(event, selectedDate) => {
                      setDateOpen2(false);
                      if (selectedDate) {
                        setValues({
                          ...values,
                          date_conspsa: selectedDate,
                        });
                      }
                    }}
                  />
                )}
              </View>
            </View>

          </View>

        )}

        {(values?.date_conspsa) && (
          <View style={{ marginTop: 10 }}>
            <Text style={{ textAlign: "center", fontSize: 15, width: "70%", alignSelf: "center" }}>
              Avez-vous déjà fait une échographie de la prostate ?
            </Text>

            <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, alignSelf: 'center' }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  marginHorizontal: 10,
                  backgroundColor: q3v === 'Oui' ? '#FC9922' : 'white',
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                }}
                onPress={() => Oui3("Oui")}
              >
                <Text style={{ color: q3v === 'Oui' ? 'white' : 'black' }}>Oui</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  marginHorizontal: 10,
                  backgroundColor: q3v === 'Non' ? '#FC9922' : 'white',
                  paddingVertical: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                }}
                onPress={() => Non3()}
              >
                <Text style={{ color: q3v === 'Non' ? 'white' : 'black' }}>Non</Text>
              </TouchableOpacity>
            </View>

          </View>
        )}

        {etape4 && (



          // <View>
          //   <Text
          //     style={{
          //       textAlign: "center",
          //       fontSize: 15,
          //       width: "70%",
          //       alignSelf: "center",
          //       marginTop: "2%"
          //     }}
          //   >
          //     A quelle date ?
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
          //         marginVertical: 5

          //       }}
          //     >

          //       <SelectComponent style={{ height: 40 }}
          //         placeholder={"JJ"}
          //         onValueChange={(e) =>
          //           setValues((old) => ({ ...old, day3: e }))
          //         }
          //         selectedValue={values?.day3}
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
          //         marginVertical: 5

          //       }}
          //     >
          //       <SelectComponent style={{ height: 40 }}
          //         placeholder={"MM"}
          //         onValueChange={(e) =>
          //           setValues((old) => ({ ...old, month3: e }))
          //         }
          //         selectedValue={values?.month3}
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
          //         marginVertical: 5

          //       }}
          //     >
          //       <SelectComponent style={{ height: 40 }}
          //         placeholder={"AAAA"}
          //         selectedValue={values?.year3}
          //         onValueChange={(e) => {
          //           setValues((old) => ({ ...old, year3: e }));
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
                    onPress={() => setDateOpen3(true)}
                  >
                    <Text style={{ marginLeft: 5, fontFamily: "roboto-slab" }}>
                      {values.date_echo
                        ? moment(values.date_echo).format("DD-MM-YYYY")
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
                {dateOpen3 && (
                  <RNDateTimePicker
                    mode="date"
                    locale="fr"
                    dateFormat="day month year"
                    display="default"
                    value={values.date_echo || new Date()} // 🔹 Ajout de la valeur obligatoire
                    onChange={(event, selectedDate) => {
                      setDateOpen3(false);
                      if (selectedDate) {
                        setValues({
                          ...values,
                          date_echo: selectedDate,
                        });
                      }
                    }}
                  />
                )}
              </View>
            </View>

          </View>
        )}

        {(values?.date_echo) && (
          <View style={{ marginTop: 20, width: '80%', height: '10%', alignSelf: 'center' }}>
            <Pressable
              style={{
                marginTop: 20,
                width: "100%",
                borderRadius: 15,
                backgroundColor: "#FC9922",
                paddingVertical: 7,
              }}
              onPress={SendData}
            >
              {loading ? (
                <ActivityIndicator size="small" color="white" style={{ marginRight: 10 }} />
              ) : null}
              {!loading ? (<Text style={{ color: 'white', fontSize: 16, alignSelf: 'center' }}>Terminer</Text>) : null}
            </Pressable>
          </View>
        )}




      </View>
    </ScrollView>
  );
}
