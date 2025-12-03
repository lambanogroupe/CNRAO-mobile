import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import ArticleConseilScreen from "../../../screen/article/article-conseil.screen";
import ArticleScreen from "../../../screen/article/article-screen";

const Stack = createNativeStackNavigator();
export default function ArticleStackNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ScreenName.ArticleConseil}
        options={{ headerShown: false }}
        component={ArticleConseilScreen}
      />
      <Stack.Screen
        name={ScreenName.Article}
        options={{ headerShown: false }}
        component={ArticleScreen}
      />
    </Stack.Navigator>
  );
}
