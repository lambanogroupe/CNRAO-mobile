import SuiviQuestionEtape1 from "../../component/suivi-question-etapt-1";
import { StatusBar, Text } from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import SuiviQuestionEtape2 from "../../component/suivi-question-etapt-2";
import SuiviQuestionMamo from "../../component/suivi-question-mamographie";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { ScreenName } from "../../utils/constant/screen-name.contant";
import SuiviQuestionDepist from "../../component/suivi-question-depistage";
import SuiviHomme20 from "./suivi-homme-20";
import { ProfileScreen } from "../profile/profile.screen";
import SuiviMamov2 from "../../component/suivi-mamo-v2";

export default function SuiviQuestionScreen() {
  const navigation = useNavigation();
  const user = useSelector((state: any) => state.user);
  const quizz = useSelector((state: any) => state.quizz);
  const route = useRoute();
  const key = route.params?.key;
  const sex = "f";
  console.log(user.data.sexe);
  const calculateAge = () => {
    if (!user.data.birthday) {
      return null;
    }

    const birthdateArray = user.data.birthday.split("-"); // Divise la date en tableau [YYYY, MM, DD]
    const birthYear = parseInt(birthdateArray[0]);
    const birthMonth = parseInt(birthdateArray[1]);
    const birthDay = parseInt(birthdateArray[2]);

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // Les mois sont indexés à partir de 0
    const currentDay = currentDate.getDate();

    let age = currentYear - birthYear;
    if (
      currentMonth < birthMonth ||
      (currentMonth === birthMonth && currentDay < birthDay)
    ) {
      age--;
    }
    return age;
  };

  const [age, setAge] = useState(calculateAge()); // État pour stocker l'âge calculé


  const navigateToScreen = () => {
    switch (true) {
      case age === null:
        navigation.navigate(ScreenName.ProfileTab, { notif: true });
        break;
      case !user.data.sex:
        navigation.navigate(ScreenName.ProfileTab, { notif: true });
        break;
      case age < 20:
        navigation.navigate(ScreenName.SuiviHome20);
        break;
      case user.data.sex === "M" && age < 40:
        navigation.navigate(ScreenName.SuiviHome20, { notif: true });
        break;

      case (user.data.sex === "M" && age >= 40  &&  user.data.type === "2"):
        navigation.navigate(ScreenName.suiviHep1, { notif: true });
        break;

      case (user.data.sex === "M" && age >= 40  &&  user.data.type === "1"):
        navigation.navigate(ScreenName.SuiviHome20);
      break;

      case (user.data.sex === "F" && age >= 9  &&  user.data.type === "3"):
        navigation.navigate(ScreenName.SuiviColUterus);

      case (age >= 50  &&  user.data.type === "4"):
          navigation.navigate(ScreenName.SuiviColRectal);
      break;

      // case !quizz.data?.quizzes?.suivis_is_ok || !quizz.data?.prostate_quizzes?.suivis_is_ok :
      //   navigation.navigate(ScreenName.ProfilSuivi);
      //   break;
        
      case age >= 20 && age <= 45:
        // return <SuiviQuestionDepist></SuiviQuestionDepist>;
        navigation.navigate(ScreenName.SuiviQuestionDeps);
      case age > 45:
        return <SuiviMamov2></SuiviMamov2>;

      // return <SuiviQuestionMamo></SuiviQuestionMamo>;
      default:
        break;
    }

    
  };

  useEffect(()=>{

    navigateToScreen()
  },[key])

  // return (
  //   <ScrollView flex={1} bg={"#FFEBEF"}>
  //     <Pressable ml={5} onPress={() => navigation.goBack()} marginTop={10}>
  //       <Ionicons name="chevron-back" size={35} color={"#757575"} />
  //     </Pressable>
  //     {/* {navigateToScreen()} */}
  //     {/* <SuiviQuestionEtape1></SuiviQuestionEtape1> */}
  //     {/* <SuiviQuestionMamo></SuiviQuestionMamo> */}
  //     {/* <SuiviQuestionEtape2></SuiviQuestionEtape2> */}
  //   </ScrollView>
  // );
}
