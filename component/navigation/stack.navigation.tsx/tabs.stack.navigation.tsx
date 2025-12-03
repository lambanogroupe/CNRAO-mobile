import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import ArticleConseilScreen from "../../../screen/article/article-conseil.screen";
import ArticleScreen from "../../../screen/article/article-screen";
import TabsNavigation from "../tabs.navigation.tsx/tabs.navigation";
import { ProfileScreen } from "../../../screen/profile/profile.screen";
import ProfileStackNavigation from "./profile.stack.navigation";
import ArticleStackNavigation from "./article.stack.navigation";
import CalandrierStackNavigator from "./calendrier.stack.navigation";
import SuiviStackNavigation from "./suivi.stack.navigation";

const Stack = createNativeStackNavigator();
export default function TabStackNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ScreenName.Tab}
        options={{ headerShown: false }}
        component={TabsNavigation}
      />
      <Stack.Screen
        name={ScreenName.ProfileTab}
        options={{ headerShown: false }}
        component={ProfileStackNavigation}
      />
      <Stack.Screen
        name={ScreenName.ArticleStack}
        options={{ headerShown: false }}
        component={ArticleStackNavigation}
      />
      <Stack.Screen
        name={ScreenName.CalendrierStack}
        options={{ headerShown: false }}
        component={CalandrierStackNavigator}
      />

     <Stack.Screen
        name={ScreenName.SuiviStack}
        options={{ headerShown: false }}
        component={SuiviStackNavigation}
      />
    </Stack.Navigator>
  );
}
