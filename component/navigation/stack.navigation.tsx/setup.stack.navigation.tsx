import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeLoginPage from "../../../screen/auth/home-auth.screen";
import LoginScreen from "../../../screen/auth/login.screen";
import { ScreenName } from "../../../utils/constant/screen-name.contant";
import SignInScreen from "../../../screen/auth/sign-in.screen";
import SetupScreen from "../../../screen/setup/setup.screen";
import OrientationScreen from "../../../screen/setup/orientation.screen";
import SetupHomeScreen from "../../../screen/setup/home.screen";
import TabsNavigation from "../tabs.navigation.tsx/tabs.navigation";
import ResetScreen from "../../../screen/auth/reset-password.screen";
import ResetCodeScreen from "../../../screen/auth/reset-code-password";
import ResetNewPass from "../../../screen/auth/rest-new-password";
import OrientationfScreen from "../../../screen/setup/orientationf.screen";

const Stack = createNativeStackNavigator();
export default function SetupStackNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ScreenName.SetupHome}
        options={{ headerShown: false }}
        component={SetupHomeScreen}
      />
      <Stack.Screen
        name={ScreenName.Setup}
        options={{ headerShown: false }}
        component={SetupScreen}
      />
      <Stack.Screen
        name={ScreenName.HomeAuth}
        options={{ headerShown: false }}
        component={HomeLoginPage}
      />
      <Stack.Screen
        name={ScreenName.Login}
        options={{ headerShown: false }}
        component={LoginScreen}
      />
      <Stack.Screen
        name={ScreenName.SignIn}
        options={{ headerShown: false }}
        component={SignInScreen}
      />
      <Stack.Screen
        name={ScreenName.Reset}
        options={{ headerShown: false }}
        component={ResetScreen}
      />

      <Stack.Screen
        name={ScreenName.ResetCode}
        options={{ headerShown: false }}
        component={ResetCodeScreen}
      />

      <Stack.Screen
        name={ScreenName.ResetNewPass}
        options={{ headerShown: false }}
        component={ResetNewPass}
      />
      <Stack.Screen
        name={ScreenName.Orientation}
        options={{ headerShown: false }}
        component={OrientationScreen}
      />
        <Stack.Screen
        name={ScreenName.Orientationf}
        options={{ headerShown: false }}
        component={OrientationfScreen}
      />
    </Stack.Navigator>
  );
}
