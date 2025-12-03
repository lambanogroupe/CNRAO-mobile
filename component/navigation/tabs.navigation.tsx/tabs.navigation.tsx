import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useContext } from "react";
import { useSelector } from "react-redux";
import { AbilityContext } from "../../../context/ability.context";
import { Action } from "../../../enum/actions.enum";
import { SubjectEnum } from "../../../enum/subject.enum";
import ArticleConseilScreen from "../../../screen/article/article-conseil.screen";
import CalendrierScreen from "../../../screen/calendrier/calendrier.screen";
import ProfileSuivi from "../../../screen/suivi/profile-suivi";
import SuiviScreen from "../../../screen/suivi/suivi.screen";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import HomeStackNavigation from "../stack.navigation.tsx/home.stack.navigation";
import CustomTabBarNavigation from "./custom-tab-bar.navigation";

const Tab = createBottomTabNavigator();

export default function TabsNavigation() {
  const ability = useContext(AbilityContext);
  const quizz = useSelector((state: any) => state.quizz);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { position: "absolute" },
      }}
      tabBar={(props) => <CustomTabBarNavigation {...props} />}
    >
      <Tab.Screen
        name={ScreenName.TabHome}
        options={{ headerShown: false }}
        component={HomeStackNavigation}
      />
      {ability.can(Action.Read, SubjectEnum.Suivi) ? (
        // <Tab.Screen
        //   name={ScreenName.SuiviTabHome}
        //   options={{ headerShown: false }}
        //   component={SuiviStackNavigation}
        // />
        <Tab.Screen
          name={ScreenName.Suivi}
          options={{ headerShown: false }}
          component={!quizz.data?.suivis_is_ok ? SuiviScreen : ProfileSuivi}
        />

        // <Tab.Screen
        // name={ScreenName.Suivi}
        // options={{ headerShown: false }}
        // component={!quizz.data?.suivis_is_ok ? SuiviScreen : ProfileSuivi}
        // />
      ) : null}
      <Tab.Screen
        name={ScreenName.ArticleConseilHome}
        options={{ headerShown: false, unmountOnBlur: true }}
        component={ArticleConseilScreen}
      />
      {/* {ability.can(Action.Read, SubjectEnum.RendezVous) ? ( */}
      <Tab.Screen
        name={ScreenName.CalendrierTab}
        options={{ headerShown: false }}
        component={CalendrierScreen}
      />
      {/* ) : null} */}
    </Tab.Navigator>
  );
}
