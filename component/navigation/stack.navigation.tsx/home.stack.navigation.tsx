import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import ArticleScreen from "../../../screen/article/article-screen";
import HomeScreen from "../../../screen/home/home.screen";

const Stack = createNativeStackNavigator();
export default function HomeStackNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ScreenName.Home}
        options={{ headerShown: false }}
        component={HomeScreen}
      />
      <Stack.Screen
        name={ScreenName.HomeArticle}
        options={{ headerShown: false }}
        component={ArticleScreen}
      />
    </Stack.Navigator>
  );
}
