import { Dimensions, Image, Pressable, ScrollView, StyleSheet, Text } from "react-native";

import { useNavigation, useRoute } from "@react-navigation/native";

import { Entypo } from "@expo/vector-icons";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import { GET_RESOURCE_REQUEST } from "../../Store/reducers/action";
import { ScreenName } from "../../utils/constant/screen-name.contant";

const { width, height } = Dimensions.get("window");

export default function FinQuestionH() {
  const navigation = useNavigation();
  const { fetchData } = useRequest();

  const user = useSelector((state: any) => state.user);
  const [age, setAge] = useState(); // État pour stocker l'âge calculé

  const [title, setTitle] = useState(""); // État pour stocker l'âge calculé
  const [title2, setTitle2] = useState(""); // État pour stocker l'âge calculé

  const [messages, setMessage] = useState(""); // État pour stocker l'âge calculé
  const [rdv, setRdv] = useState(false); // État pour stocker l'âge calculé
  const [rdv2, setRdv2] = useState(true); // État pour stocker l'âge calculé

  const [im1, setim1] = useState(false); // État pour stocker l'âge calculé
  const [im2, setim2] = useState(false); // État pour stocker l'âge calculé
  const [blog, setblog] = useState(false); // État pour stocker l'âge calculé


  const route = useRoute();

  const currentDate = new Date();



  const fetchRequest = useCallback(
    async (uri: string, stateName?: string, query?: object) => {
      const { error, data } = await fetchData({
        type: GET_RESOURCE_REQUEST,
        uri: uri,
        payload: { query },
        stateName,
      });
      if (error.code == -1) return data;
    },
    []
  );

  useEffect(() => {

    // alert(JSON.stringify(route.params?.data))

    const dateToCompare = new Date(route.params?.data?.echographie?.date);
    // Obtenez la date actuelle
    const currentDate = new Date();

    // Calculer la différence en millisecondes
    const differenceInMillis = currentDate - dateToCompare;

    // Convertir la différence en années
    const differenceInYears = differenceInMillis / (1000 * 60 * 60 * 24 * 365.25);

    // Vérifier si la différence est supérieure à un an
    if (differenceInYears > 1) {
      console.log("La différence est supérieure à un an.");
    } else {
      console.log("La différence est d'un an ou moins.");
    }
    if (route.params?.data?.psa?.deja_effectue === "0") {
      setTitle("Prenez rendez-vous");
      setMessage(
        "Si vous êtes un homme et si vous avez au moins 45 ans , il faut absolument aller vous faire dépister via les 3 étapes suivantes : \n - Réaliser un taux de PSA \n - Consulter chez un urologue ou un cancérologue ou un médecin géneraliste \n - Réaliser une réaliserune"
      );
      setRdv(true);
      setRdv2(true);
      setim1(true);

    }

    if (route.params?.data?.consultation?.deja_effectue === "0") {
      setTitle("Prenez rendez-vous");
      setMessage(
        "Si vous êtes un homme et si vous avez au moins 45 ans , il faut absolument aller vous faire dépister via les 3 étapes suivantes : \n - Réaliser un taux de PSA \n - Consulter chez un urologue ou un cancérologue ou un médecin géneraliste \n - Réaliser une réaliserune"
      );
      setRdv(true);
      setRdv2(true);
      setim1(true);

    }

    // if (route.params?.data?.echographie.deja_effectue === "0") {
    //   setTitle("Prenez rendez-vous");
    //   setMessage(
    //     "La prévention du cancer de la prostate se fait en 3 étapes par an. Merci de prendre rendez-vous pour votre échographie."
    //   );
    //   setRdv(true);
    //   setRdv2(true);
    //   setim1(true);

    // }







    if (
      route.params?.data?.psa?.deja_effectue === "1" &&
      route.params?.data?.consultation?.deja_effectue === "1" &&
      route.params?.data?.echographie?.deja_effectue === "1" &&
      differenceInYears > 1
    ) {
      setTitle("Prenez rendez-vous");
      setMessage(
        "Si vous êtes un homme et si vous avez au moins 45 ans , il faut absolument aller vous faire dépister via les 3 étapes suivantes : \n - Réaliser un taux de PSA \n - Consulter chez un urologue ou un cancérologue ou un médecin géneraliste \n - Réaliser une réaliserune"
      );
      setRdv(false);
      setRdv2(true);
      setim1(true);

    }




    if (
      route.params?.data?.psa?.deja_effectue === "1" &&
      route.params?.data?.consultation?.deja_effectue === "1" &&
      route.params?.data?.echographie?.deja_effectue === ""

    ) {
      setTitle("Prenez rendez-vous");
      setMessage(
        "Si vous êtes un homme et si vous avez au moins 45 ans , il faut absolument aller vous faire dépister via les 3 étapes suivantes : \n - Réaliser un taux de PSA \n - Consulter chez un urologue ou un cancérologue ou un médecin géneraliste \n - Réaliser une réaliserune"
      );
      setRdv(true);
      setRdv2(true);
      setim1(true);
    }



    if (
      route.params?.data?.psa?.deja_effectue === "1" &&
      route.params?.data?.consultation?.deja_effectue === "1" &&
      route.params?.data?.echographie?.deja_effectue === "1" &&
      differenceInYears <= 1
    ) {
      setTitle("Vous êtes à jour !");
      setMessage(
        "Continuez ainsi. Nous programmons un rappel pour votre prochain dépistage dans 1 an."
      );
      setRdv(false);
      setRdv2(false);
      setblog(true)
      setim2(true);

    }


    if (
      route.params?.data?.psa?.deja_effectue === "1" &&
      route.params?.data?.consultation?.deja_effectue === "" &&
      route.params?.data?.echographie?.deja_effectue === ""

    ) {
      setTitle("Prenez rendez-vous");
      setMessage(
        "Si vous êtes un homme et si vous avez au moins 45 ans , il faut absolument aller vous faire dépister via les 3 étapes suivantes : \n - Réaliser un taux de PSA \n - Consulter chez un urologue ou un cancérologue ou un médecin géneraliste \n - Réaliser une réaliserune"
      );
      setRdv(true);
      setRdv2(true);
      setim1(true);
    }


    if (route.params?.data?.colorectal?.deja_effectue === "0") {
      setTitle("Le dépistage c’est venir à l’hôpital pendant que l’on est en bonne santé.");
      setMessage(
        "Vous avez la possibilité de faire votre dépistage dans le service de prévention et de dépistage des cancers du CNRAO ou dans un service de gastro-antérologie de votre choix, à Abidjan ou dans toute autre ville de la Côte d’Ivoire."
      );
      setTitle2("« Je souhaite aller au service de prévention et du dépistage des cancers du CNRAO »\n Tarif : 8.000fr \n  Contact : 27 22 22 16 67");

      setRdv(true);
      setRdv2(false);
      setim1(false);
      setim2(true)

    }


    if (route.params?.data?.colorectal?.deja_effectue === "1" && route.params?.data?.colorectal?.status === false) {
      setTitle("Félicitions vous êtes à jour car le dépistage du cancer colorectal se réalise tous les 1 an à bientôt pour votre prochain dépistage");
      setMessage(
        ""
      );
      setTitle2("");

      setRdv(false);
      setRdv2(false);
      setim1(false);
      setim2(true)

    }

    if (route.params?.data?.colorectal?.deja_effectue === "1" && route.params?.data?.colorectal?.status === true) {
      setTitle("Le dépistage du cancer du colorectal se fait une fois par an .");
      setMessage(
        "Vous avez la possibilité de faire votre dépistage dans le service de prévention et de dépistage des cancers du CNRAO ou dans un service de gastro-antérologie de votre choix, à Abidjan ou dans toute autre ville de la Côte d’Ivoire."
      );
      setTitle2("« Je souhaite aller au service de prévention et du dépistage des cancers du CNRAO »\n Tarif : 8.000fr \n  Contact : 27 22 22 16 67");

      setRdv(true);
      setRdv2(false);
      setim1(false);
      setim2(true)

    }

  }, [user.data]);
  return (
    <>
      <Pressable
          onPress={() => {
            navigation.navigate(ScreenName.ProfilSuivi);
            navigation.navigate(ScreenName.Tab, {
              screen: ScreenName.TabHome,
            });
          }}
        style={{ padding: 10, backgroundColor: "white" }}
      >
        <Entypo name="chevron-thin-left" size={30} color="black" />
      </Pressable>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.message}>{messages}</Text>

        {title2 && <Text style={styles.subtitle}>{title2}</Text>}

        {rdv && (
          <Pressable
            style={styles.button}
            onPress={() => {
              navigation.navigate(ScreenName.ProfileTab, {
                screen: ScreenName.ProfilSuivi,
              });
              navigation.navigate(ScreenName.CalendrierStack, {
                screen: ScreenName.PrendreRendezVousScreen,
              });
            }}
          >
            <Text style={styles.buttonText}>Prendre rendez-vous</Text>
          </Pressable>
        )}

        {rdv2 && (
          <Pressable
            style={styles.button}
            onPress={() => {
              navigation.navigate(ScreenName.ProfilSuivi);
              navigation.navigate(ScreenName.CalendrierStack, {
                screen: ScreenName.CentreEuro,
              });
            }}
          >
            <Text style={styles.buttonText}>Trouver un centre</Text>
          </Pressable>
        )}

        {blog && (
          <Pressable style={styles.button}   onPress={() => {
            navigation.navigate(ScreenName.ProfilSuivi);
            navigation.navigate(ScreenName.Tab, {
              screen: ScreenName.TabHome,
            });
          }}>
            <Text style={styles.buttonText}>Continuer vers le blog</Text>
          </Pressable>
        )}

        <Pressable style={styles.outlineButton}   onPress={() => {
            navigation.navigate(ScreenName.ProfilSuivi);
            navigation.navigate(ScreenName.Tab, {
              screen: ScreenName.TabHome,
            });
          }}>
          <Text style={styles.outlineButtonText}>Plus tard</Text>
        </Pressable>

        {im1 && (
          <Image
            source={require("../../assets/hh.png")}
            style={[styles.image, { width: width * 0.33, height: height * 0.3 }]}
            resizeMode="contain"
          />
        )}

        {im2 && (
          <Image
            source={require("../../assets/gb1.png")}
            style={[styles.image, { width: width * 0.7, height: height * 0.4 }]}
            resizeMode="contain"
          />
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: "#FC9922",
    textAlign: "center",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 13,
    color: "#FC9922",
    textAlign: "center",
    marginVertical: 8,
  },
  message: {
    width: "90%",
    fontSize: 18,
    textAlign: "center",
    marginVertical: 10,
  },
  button: {
    marginVertical: 10,
    width: "90%",
    height: 50,
    backgroundColor: "#FC9922",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  outlineButton: {
    marginVertical: 10,
    width: "90%",
    height: 50,
    borderRadius: 30,
    borderColor: "#666666",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  outlineButtonText: {
    color: "#666666",
    fontSize: 16,
    textDecorationLine: "underline",
  },
  image: {
    marginTop: 10,
  },
});