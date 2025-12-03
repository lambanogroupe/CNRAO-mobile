import "react-native-get-random-values";
import {
  KeyboardAvoidingView,
  LogBox,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import MainComponent from "./component/main-component/main-component";
import { Provider } from "react-redux";
import Store from "./Store/configStore";
import { NotificationContext } from "./context/notfication.context";
import { AlertNotificationInterface } from "./interface/alert-notification.interrface";
import { PopUpNotificationInterface } from "./interface/pop-up-notification.interface";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
// import { schema } from "./data-base/db";
import { RealmProvider } from "@realm/react";
import { schema } from "./data-base/db";

export default function App() {
  const [fontsLoaded] = useFonts({
    "roboto-slab": require("./assets/fonts/roboto-slab.ttf"),
  });
  const [createAlertNotification, setCreateAlertNotification] = useState<
    (params: AlertNotificationInterface) => {}
  >((params: AlertNotificationInterface) => {});

  const [createPopUpNotification, setCreatePopUpNotification] = useState<
    (params: PopUpNotificationInterface) => {}
  >((params: PopUpNotificationInterface) => {});

  useEffect(() => {}, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.container} onLayout={onLayoutRootView}>
          <RealmProvider schema={schema} schemaVersion={14}>
            <Provider store={Store}>
              <NavigationContainer>
                <NotificationContext.Provider
                  value={{
                    setAlertNotification: setCreateAlertNotification,
                    createAlertNotifcation: createAlertNotification,
                    createPopUpNotification: createPopUpNotification,
                    setCreatePopUpNotification: setCreatePopUpNotification,
                  }}
                >
                  <MainComponent></MainComponent>
                </NotificationContext.Provider>
              </NavigationContainer>
            </Provider>
          </RealmProvider>
        </SafeAreaView>
      </SafeAreaProvider>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
