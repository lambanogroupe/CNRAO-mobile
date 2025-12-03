import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useNavigation, useRoute } from "@react-navigation/native";

import moment from "moment";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import { GET_RESOURCE_REQUEST } from "../../Store/reducers/action";
import Mtcalc from "../../screen/methode-calcul";
import { ScreenName } from "../../utils/constant/screen-name.contant";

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

const { width, height } = Dimensions.get("window");

export default function FinQuestion() {
  const navigation = useNavigation();
  const { fetchData } = useRequest();
  const user = useSelector((state: any) => state.user);
  const [age, setAge] = useState(); // État pour stocker l'âge calculé

  const [title, setTitle] = useState(""); // État pour stocker l'âge calculé
  const [messages, setMessage] = useState(""); // État pour stocker l'âge calculé
  const [rdv, setRdv] = useState(false); // État pour stocker l'âge calculé
  const [rdv2, setRdv2] = useState(false); // État pour stocker l'âge calculé
  const [rdv3, setRdv3] = useState(false); // État pour stocker l'âge calculé


  const [op1, setOp1] = useState(false); // État pour stocker l'âge calculé
  const [op2, setOp2] = useState(false); // État pour stocker l'âge calculé

  const route = useRoute();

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
    const age = moment().diff(user.data?.birthday, "years");
    console.log("hhhhhhhhhhhhhhhhh");
    console.log(user.data?.type);

    if (user.data.type !== "3") {
      if (age > 45) {
        if (route.params?.data?.mammographie?.deja_effectue === 0) {
          setTitle("Faites vous consulter");
          setMessage("Prenez un rendez-vous dès maintenant.");
          setRdv(true);
        }

        if (
          route.params?.data?.mammographie?.deja_effectue === 1 &&
          route.params?.data?.status_mamographie === true
        ) {
          setTitle("Continuez à prendre soin de vous");
          setMessage("Suivez les conseils et articles au quotidien.");
          setRdv(false);
        }

        if (
          route.params?.data?.mammographie?.deja_effectue === 1 &&
          route.params?.data?.status_mamographie === false
        ) {
          setTitle("Faites vous consulter");
          setMessage("Prenez un rendez-vous dès maintenant.");
          setRdv(true);
        }

        if (
          route.params?.data?.depistage?.je_suis_positive === 1 &&
          route.params?.data?.depistage?.je_suis_suvis === 1
        ) {
          setRdv(false);
          setRdv2(true);
        }

        if (
          route.params?.data?.depistage?.je_suis_positive === 1 &&
          route.params?.data?.depistage?.je_suis_suvis === 0
        ) {
          setRdv(true);
          setRdv2(true);
        }
      } else if (age >= 20 && age <= 45) {
        if (
          route.params?.data?.depistage?.deja_effectue === 0 &&
          route.params?.data?.palpation?.deja_effectue === 0
        ) {
          setTitle("Faites vous consulter");
          setMessage("Prenez un rendez-vous dès maintenant.");
          setRdv(true);
        }

        if (
          route.params?.data?.depistage?.deja_effectue === 0 &&
          route.params?.data?.status_palpation === true
        ) {
          setTitle("Faites vous consulter");
          setMessage("Prenez un rendez-vous dès maintenant.");
          setRdv(true);
        }

        if (
          route.params?.data?.depistage?.deja_effectue === 0 &&
          route.params?.data?.status_palpation === false
        ) {
          setTitle("Faites vous consulter");
          setMessage("Prenez un rendez-vous dès maintenant.");
          setRdv(true);
        }

        if (
          route.params?.data?.depistage?.deja_effectue === 1 &&
          route.params?.data?.depistage?.je_suis_positive === false &&
          route.params?.data?.status_palpation === true
        ) {
          setTitle("Continuez à prendre soin de vous.");
          setMessage("Suivez les conseils et articles au quotidien.");
          setRdv(false);
        }

        if (
          route.params?.data?.depistage?.deja_effectue === 1 &&
          route.params?.data?.depistage?.je_suis_positive === false &&
          route.params?.data?.status_palpation === false
        ) {
          setTitle("Continuez à prendre soin de vous.");
          setMessage("Suivez les conseils et articles au quotidien.");
          setRdv(false);
        }

        if (
          route.params?.data?.depistage?.deja_effectue === 1 &&
          route.params?.data?.depistage?.je_suis_positive === true &&
          route.params?.data?.status_palpation === true
        ) {
          setTitle("Vous pouvez vaincre le Cancer.");
          setMessage("Le CNRAO vous accompagne dans cette lutte.");
          setRdv(true);
        }

        if (
          route.params?.data?.depistage?.deja_effectue === 1 &&
          route.params?.data?.depistage?.je_suis_positive === true &&
          route.params?.data?.status_palpation === false
        ) {
          setTitle("Vous pouvez vaincre le Cancer.");
          setMessage("Le CNRAO vous accompagne dans cette lutte.");
          setRdv(true);
        }

        if (
          route.params?.data?.depistage?.je_suis_positive === 1 &&
          route.params?.data?.depistage?.je_suis_suvis === 1
        ) {
          setTitle("Continuez à prendre soin de vous");

          setRdv(false);
          setRdv2(true);
        }

        if (
          route.params?.data?.depistage?.je_suis_positive === 1 &&
          route.params?.data?.depistage?.je_suis_suvis === 0
        ) {
          setTitle("Continuez à prendre soin de vous");
          setRdv(true);
          setRdv2(true);
        }
      } else {
        setTitle("Continuez à prendre soin de vous");
        setMessage(
          "Suivez les conseils et faites vous consulter au CNRAO ou dans le centre le plus proche."
        );
        setRdv(true);
      }
    } else {
      // alert(JSON.stringify(route.params?.data))
      if (route.params?.data?.sex?.jai_eu_rapports_intimes === 0) {
        setTitle("");
        setMessage(
          "Dès votre 1er rapport veuillez refaire un suivi ou le renseigner au niveau du calendrier"
        );
        setRdv(false);
        setRdv2(false);
      }

      if (route.params?.data?.depistage?.deja_effectue === 0) {
        setTitle("");
        setMessage(
          "« Le saviez-vous ? Le dépistage c’est venir à l’hôpital alors que l’on ne ressent aucun symptôme. Aussi, même si le test révèle quelque chose d’anormal, sachez que découvert tôt, le cancer du col de l’utérus peut se guérir »"
        );

        setRdv(false);
        setRdv2(false);
      }
      if (
        route.params?.data?.depistage?.deja_effectue === 1 &&
        compareDate(route.params.data.depistage.date) === 1
      ) {
        setTitle("");
        setMessage(
          "Votre santé est notre priorité et votre dernier test date de plus de 5ans. Veuillez-vous rapprocher d’un centre pour réaliser un test de dépistage"
        );

        setRdv(true);
        setRdv2(false);
      }

      if (
        route.params?.data?.depistage?.je_suis_positive == 1 &&
        route.params?.data?.sex?.superieur_un_an == 0
      ) {

        setTitle("");
        setMessage(
          "Pour votre santé, veuillez-vous rapprocher d’un centre pour des tests complémentaires et réaliser le vaccin du col de l’utérus"
        );

        setRdv(true);
        setRdv2(true);
        setRdv3(true)
      }


      if (
        route.params?.data?.depistage?.je_suis_positive == 1 &&
        route.params?.data?.sex?.superieur_un_an == 1
      ) {
        setTitle("");
        setMessage(
          "Pour votre santé, veuillez-vous rapprocher d’un centre pour des tests complémentaires."
        );

        setRdv(true);
        setRdv2(true);
        setRdv3(false)
      }


      if (
        route.params?.data?.depistage?.je_suis_positive == 0
      ) {

        setTitle("");
        setMessage(
          "Votre santé est notre priorité. Votre prochain test de dépistage est dans 5 ans"
        );

        setRdv(false);
        setRdv2(false);
        setRdv3(false)
      }


      if (
        route.params?.data?.depistage_deja_effectue === false
      ) {


        setTitle("");
        setMessage(
          "Vous avez la possibilité de faire votre dépistage du cancer du col del’utérus au service de prévention et de dépistage des cancers du CNRAO ou dans tout autrecentre de dépistage du cancer du col de l’utérus à Abidjan ou dans tout autre ville de votre choix"
        );

        setRdv(true);
        setRdv2(true);
        setRdv3(false)
      }

      if (route.params?.data?.auto_test_hpvs?.date && compareDate3(route.params?.data?.auto_test_hpvs.date) === 0) {
        setTitle("Félicitions vous êtes à jour car le dépistage du cancer du col de l'uterus se réalise tous les 3 ans à bientôt pour votre prochain dépistage");
        setMessage(
          "L’auto-test HPV que vous avez effectué est le test recommandé par l’OMS. Vous devez le faire chaque 3 ans. Nous vous ferons un rappel à l’approche de votre rendez-vous"
        );

        setRdv(false);
        setRdv2(false);
        setRdv3(false);
      }


      if (route.params?.data?.auto_test_hpvs?.date && compareDate3(route.params?.data?.auto_test_hpvs.date) === 1) {
        setTitle("L’auto-test HPV que vous avez effectué est le test recommandé par l’OMS. Vous devez le faire chaque 3 ans");
        setMessage(
          "Vous avez la possibilité de faire votre dépistage du cancer du col de l’utérus au service de prévention et de dépistage des cancers du CNRAO ou dans tout autre centre de dépistage du cancer du col de l’utérus à Abidjan ou dans tout autre ville de votre choix. "
        );

        setRdv(true);
        setRdv2(true);
        setRdv3(false);
      }

      if (route.params?.data?.inspection_visuelles?.date && compareDate1(route.params?.data?.inspection_visuelles.date) === 0) {
        setTitle("Félicitions vous êtes à jour car le dépistage du cancer du col de l'uterus se réalise tous les 1 ans à bientôt pour votre prochain dépistage");
        setMessage(
          ""
        );

        setRdv(false);
        setRdv2(false);
        setRdv3(false);
      }

      if (route.params?.data?.inspection_visuelles?.date && compareDate1(route.params?.data?.inspection_visuelles.date) === 1) {
        setTitle("");
        setMessage(
          "Vous avez la possibilité de faire votre dépistage du cancer du col de l’utérus au service de prévention et de dépistage des cancers du CNRAO ou dans tout autre centre de dépistage du cancer du col de l’utérus à Abidjan ou dans tout autre ville de votre choix."
        );

        setRdv(true);
        setRdv2(true);
        setRdv3(false);
      }


      if (route.params?.data?.frottis?.date && compareDate1(route.params?.data?.frottis.date) === 0) {
        setTitle("Félicitions vous êtes à jour car le dépistage du cancer du col de l'uterus se réalise tous les 1 ans à bientôt pour votre prochain dépistage");
        setMessage(
          ""
        );

        setRdv(false);
        setRdv2(false);
        setRdv3(false);
      }

      if (route.params?.data?.frottis?.date && compareDate1(route.params?.data?.frottis.date) === 1) {
        setTitle("");
        setMessage(
          "Vous avez la possibilité de faire votre dépistage du cancer du col de l’utérus au service de prévention et de dépistage des cancers du CNRAO ou dans tout autre centre de dépistage du cancer du col de l’utérus à Abidjan ou dans tout autre ville de votre choix."
        );

        setRdv(true);
        setRdv2(true);
        setRdv3(false);
      }
    }
  }, [user.data]);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{title}</Text>
  
      <Text style={styles.message}>{messages}</Text>
  
      {rdv && (
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => {
            navigation.navigate(ScreenName.ProfileTab, {
              screen: ScreenName.ProfilSuivi,
            });
            navigation.navigate(ScreenName.CalendrierStack, {
              screen: ScreenName.PrendreRendezVousScreen,
            });
          }}
        >
          <Text style={styles.primaryButtonText}>Prendre rendez-vous</Text>
        </TouchableOpacity>
      )}
  
      {rdv3 && (
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => {
            navigation.navigate(ScreenName.ProfileTab, {
              screen: ScreenName.ProfilSuivi,
            });
            navigation.navigate(ScreenName.CalendrierStack, {
              screen: ScreenName.PrendreRendezVousScreen,
            });
          }}
        >
          <Text style={styles.primaryButtonText}>Faire un vaccin</Text>
        </TouchableOpacity>
      )}
  
      {rdv2 && (
        <TouchableOpacity
          style={styles.outlineButton}
          onPress={() => {
            navigation.navigate(ScreenName.ProfilSuivi);
            navigation.navigate(ScreenName.CalendrierStack, {
              screen: ScreenName.Centre,
            });
          }}
        >
          <Text style={styles.outlineButtonText}>Trouver un centre</Text>
        </TouchableOpacity>
      )}
  
      {!rdv && (
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(ScreenName.ProfilSuivi);
            navigation.navigate(ScreenName.Tab, {
              screen: ScreenName.TabHome,
            });
          }}
          style={styles.homeButton}
        >
          <Text style={styles.homeButtonText}>Retourner à l'accueil</Text>
        </TouchableOpacity>
      )}
  
  {user?.data?.type === "1" && (
  <>
    {/* Rappel dépistage */}
    <View style={styles.reminderContainer}>
      <Text style={styles.reminderTitle}>
        Le dépistage du cancer du sein c’est 3 choses :
      </Text>
      <Text style={styles.reminderItem}>1. L’autopalpation</Text>
      <Text style={styles.reminderItem}>
        2. La consultation de dépistage (2 fois par an)
      </Text>
      <Text style={styles.reminderItem}>
        3. La mammographie (à partir de 40 ans)
      </Text>
    </View>

    {/* Bouton afficher mon suivi */}
    <TouchableOpacity
      style={styles.primaryButton}
      onPress={() => {
        
        navigation.navigate(ScreenName.Tab, {
          screen: ScreenName.Suivi,
        });
  
      }}
    >
      <Text style={styles.primaryButtonText}>Afficher mon suivi</Text>
    </TouchableOpacity>
  </>
)}
      {/* Calculateur ou contenu personnalisé */}
      <View style={styles.mtCalcContainer}>
        <Mtcalc />
      </View>
  
      {/* Illustration */}
      <Image
        source={require("../../assets/fin-question.png")}
        style={styles.image}
        resizeMode="contain"
      />
    </ScrollView>
  );
  
}

function compareDate3(dateString: string) {
  const date = new Date(dateString);
  const threeYears = 1000 * 60 * 60 * 24 * 365 * 3;
  return date.getTime() < new Date().getTime() - threeYears ? 1 : 0;
}

function compareDate1(dateString: string) {
  const date = new Date(dateString);
  const oneYear = 1000 * 60 * 60 * 24 * 365;
  return date.getTime() < new Date().getTime() - oneYear ? 1 : 0;
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    color: "#FC9922",
    marginTop: height * 0.1,
    marginBottom: 10,
  },
  message: {
    width: "90%",
    textAlign: "center",
    fontSize: 16,
    marginVertical: 20,
  },
  primaryButton: {
    width: "90%",
    height: 50,
    backgroundColor: "#FC9922",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  outlineButton: {
    width: "90%",
    height: 50,
    backgroundColor: "white",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#FC9922",
  },
  outlineButtonText: {
    color: "#FC9922",
    fontWeight: "bold",
    fontSize: 16,
  },
  homeButton: {
    width: "90%",
    marginTop: 5,
    borderRadius: 30,
    padding: 12,
    alignItems: "center",
  },
  homeButtonText: {
    color: "gray",
  },
  mtCalcContainer: {
    width: "100%",
    marginTop: 30,
    alignItems: "center",
  },
  image: {
    width: width * 0.6,
    height: height * 0.3,
    marginTop: 20,
  },

  reminderContainer: {
    width: "90%",
    marginTop: 30,
    marginBottom: 20,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
    textAlign: "center",
  },
  reminderItem: {
    fontSize: 15,
    color: "#555",
    marginVertical: 2,
    textAlign: "center",
  },
});