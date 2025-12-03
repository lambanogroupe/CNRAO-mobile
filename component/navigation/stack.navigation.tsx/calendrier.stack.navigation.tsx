import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import CalendrierScreen from "../../../screen/calendrier/calendrier.screen";
import RendezVousScreen from "../../../screen/calendrier/rendez-vous.screen";
import PrendreRendezVousScreen from "../../../screen/calendrier/prendre-rendez-vous";
import CentreMamographieScreen from "../../../screen/calendrier/centre-mamographie";
import { ProfileScreen } from "../../../screen/profile/profile.screen";
import ProfileStackNavigation from "./profile.stack.navigation";
import CentreEurologieScreen from "../../../screen/calendrier/centre-eurologie";
import CentreColScreen from "../../../screen/calendrier/centre-col";
const Stack = createNativeStackNavigator();
export default function CalandrierStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ScreenName.Calendrier}
        options={{ headerShown: false }}
        component={CalendrierScreen}
      />
      <Stack.Screen
        name={ScreenName.RendezVous}
        options={{ headerShown: false }}
        component={RendezVousScreen}
      />
      <Stack.Screen
        name={ScreenName.PrendreRendezVousScreen}
        options={{ headerShown: false }}
        component={PrendreRendezVousScreen}
      />
      <Stack.Screen
        name={ScreenName.Centre}
        options={{ headerShown: false }}
        component={CentreMamographieScreen}
      />

      <Stack.Screen
        name={ScreenName.CentreEuro}
        options={{ headerShown: false }}
        component={CentreEurologieScreen}
      />
      <Stack.Screen
        name={ScreenName.CentreCol}
        options={{ headerShown: false }}
        component={CentreColScreen}
      />
    </Stack.Navigator>
  );
}
