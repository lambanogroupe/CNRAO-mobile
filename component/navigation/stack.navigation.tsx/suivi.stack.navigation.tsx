import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import ArticleConseilScreen from "../../../screen/article/article-conseil.screen";
import ArticleScreen from "../../../screen/article/article-screen";
import SuiviScreen from "../../../screen/suivi/suivi.screen";
import SuiviQuestionScreen from "../../../screen/suivi/suivi-question.screen";
import FinQuestion from "../../../screen/suivi/fin-question";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import SuiviQuestionPalp from "../../suivi-question-palpation";
import SuiviHomme20 from "../../../screen/suivi/suivi-homme-20";
import ProfileSuivi from "../../../screen/suivi/profile-suivi";
import SuiviPlapv2 from "../../suivi-palp-v2";
import SuiviMamov2 from "../../suivi-mamo-v2";
import SuiviQuestionMamo from "../../suivi-question-mamographie";
import { useSelector } from "react-redux";
import SuiviQuestionHomeEtape1 from "../../suivi-homme/homme-etape1";
import FinQuestionH from "../../../screen/suivi/fin-questionH";
import SuiviColUterus from "../../suivi-col-uterus/col-de-uterus";
import SuiviColRectal from "../../suivi-col-rectal/col-rectal";
import SuiviQuestionDepist from "../../suivi-question-depistage";

const Stack = createNativeStackNavigator();
export default function SuiviStackNavigation() {
  const navigation = useNavigation();
  const quizz = useSelector((state: any) => state.quizz);
  return (
    <Stack.Navigator>
      {/* <Stack.Screen
        name={ScreenName.Suivi}
        options={{ headerShown: false }}
        component={!quizz.data?.suivis_is_ok ? SuiviScreen : ProfileSuivi}
      /> */}
      <Stack.Screen
        name={ScreenName.SuiviQuestion}
        options={{ headerShown: false }}
        component={SuiviQuestionScreen}
      />
      <Stack.Screen
        name={ScreenName.FinQuestion}
        options={{ headerShown: false }}
        component={FinQuestion}
      />

      <Stack.Screen
        name={ScreenName.FinQuestionH}
        options={{ headerShown: false }}
        component={FinQuestionH}
      />

      <Stack.Screen
        name={ScreenName.SuiviQuestionPalp}
        options={{ headerShown: false }}
        component={SuiviQuestionPalp}
      />

      <Stack.Screen
        name={ScreenName.SuiviQuestionPalpv2}
        options={{ headerShown: false }}
        component={SuiviPlapv2}
      />

      <Stack.Screen
        name={ScreenName.SuiviQuestionMamov2}
        options={{ headerShown: false }}
        component={SuiviMamov2}
      />

      <Stack.Screen
        name={ScreenName.SuiviColUterus}
        options={{ headerShown: false }}
        component={SuiviColUterus}
      />

      <Stack.Screen
        name={ScreenName.SuiviColRectal}
        options={{ headerShown: false }}
        component={SuiviColRectal}
      />

      <Stack.Screen
        name={ScreenName.SuiviQuestionMamo}
        options={{ headerShown: false }}
        component={SuiviQuestionMamo}
      />

      <Stack.Screen
        name={ScreenName.SuiviHome20}
        options={{ headerShown: false }}
        component={SuiviHomme20}
      />

      <Stack.Screen
        name={ScreenName.suiviHep1}
        options={{ headerShown: false }}
        component={SuiviQuestionHomeEtape1}
      />

      <Stack.Screen
        name={ScreenName.SuiviQuestionDeps}
        options={{ headerShown: false }}
        component={SuiviQuestionDepist}
      />

      <Stack.Screen
        name={ScreenName.ProfilSuivi}
        options={{ headerShown: false }}
        component={ProfileSuivi}
      />
    </Stack.Navigator>
  );
}
