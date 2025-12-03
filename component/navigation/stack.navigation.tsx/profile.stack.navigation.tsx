import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import { ProfileScreen } from "../../../screen/profile/profile.screen";
import SignInScreen from "../../../screen/auth/sign-in.screen";
import { NotifScreen } from "../../../screen/profile/notif.screen";
import ChangeScreen from "../../../screen/profile/change";
import ChangefScreen from "../../../screen/profile/changef";

const Stack = createNativeStackNavigator();
export default function ProfileStackNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ScreenName.Profile}
        options={{ headerShown: false }}
        component={ProfileScreen}
      />

      <Stack.Screen
        name={ScreenName.SignIn}
        options={{ headerShown: false }}
        component={SignInScreen}
      />

      <Stack.Screen
        name={ScreenName.Notif}
        options={{ headerShown: false }}
        component={NotifScreen}
      />

      <Stack.Screen
        name={ScreenName.changeOriantation}
        options={{ headerShown: false }}
        component={ChangeScreen}
      />

      <Stack.Screen
        name={ScreenName.changeOriantationf}
        options={{ headerShown: false }}
        component={ChangefScreen}
      />
    </Stack.Navigator>
  );
}
