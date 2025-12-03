import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { objectIsEmpty } from "../../Rethinktecture/functions/object.function";
import { DROP_ALL_DATA, addResource } from "../../Store/reducers/action";
import { BaseUrl } from "../../api/base-url.api";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import SetupStackNavigation from "../navigation/stack.navigation.tsx/setup.stack.navigation";
import LoaderComponent from "./loader.component";
import PreloaderComponent from "./preloader-api.component";

import { Ability } from "@casl/ability";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AbilityContext } from "../../context/ability.context";
import { ConfigStateEnum } from "../../enum/config-state.enum";
import { useDatabase } from "../../hooks/use-data-base.hook";
import { ColorTheme } from "../../theme/color.theme";
import { createAbility } from "../../utils/function/ability.function";
import TabStackNavigation from "../navigation/stack.navigation.tsx/tabs.stack.navigation";
import AlertNotificationComponent from "../notifcation/alert.notification.component";
import PopUpNotificationComponent from "../notifcation/pop-up.notification.component";
import NotificationPushManager from "./notification-push-manager";

export default function MainComponent() {
  const dispatch = useDispatch();
  const [isAuth, setisAuth] = useState(false);
  const [isLoad, setIsLoad] = useState(0);
  const requestConfig = useSelector((state: any) => state.requestConfig);
  const config = useSelector((state: any) => state.config);
  const user = useSelector((state: any) => state.user);
  const quizz = useSelector((state: any) => state.quizz);
  const { saveToDatabase, updateToDatabase, removeAllToDatabase } =
    useDatabase();
  const [ability, setAbility] = useState(new Ability());
  useEffect(() => {
    dispatch(addResource(ReducerEnum.RequestConfig, { baseUrl: BaseUrl }));
  }, []);
  const insets = useSafeAreaInsets();

  //config des requests
  useEffect(() => {
    if (requestConfig.data.token) {
      if (isLoad == -1) setIsLoad(1);
      setisAuth(true);
    } else {
      setisAuth(false);
    }
  }, [requestConfig.data]);
  useEffect(() => {
    setAbility(createAbility(user, quizz));
  }, [user, quizz]);
  //gestion de l'authecification
  useEffect(() => {
    if (!objectIsEmpty(config.data)) {
      saveToDatabase(DbSchemaEnum.Config, config.data);
    }
    if (config.data.token) {
      dispatch(
        addResource(ReducerEnum.RequestConfig, { token: config.data.token })
      );
    }
    if (config.data.state == ConfigStateEnum.Auth && !config.data.token) {
      setisAuth(true);
      setIsLoad(1);
    }
  }, [config.data]);

  useEffect(() => {
    if (user.data.disLout) {
      removeAllToDatabase();
      dispatch({ type: DROP_ALL_DATA });
      setisAuth(false);
      dispatch(addResource(ReducerEnum.RequestConfig, { baseUrl: BaseUrl }));
      setIsLoad(-1);
    }
  }, [user.data]);

  //sauvegarder l'orientation en cas de changement
  useEffect(() => {
    if (user.data.type) {
      updateToDatabase(DbSchemaEnum.User, user.data, user.data);
    }
  }, [user.data.type]);

  if (isLoad == 0) {
    return <LoaderComponent setIsLoad={setIsLoad}></LoaderComponent>;
  }
  if (isLoad == 1) {
    return (
      <AbilityContext.Provider value={ability}>
        <PreloaderComponent setIsLoad={setIsLoad}></PreloaderComponent>
      </AbilityContext.Provider>
    );
  }
  return (
    <View
      style={{
        flex: 1,
        // marginTop: insets.top,
        // marginLeft: insets.left,
        // marginRight: insets.right,
      }}
    >
      <StatusBar backgroundColor={ColorTheme.primary[100]}></StatusBar>
      <AbilityContext.Provider value={ability}>
        {!isAuth ? (
          <SetupStackNavigation></SetupStackNavigation>
        ) : (
          <TabStackNavigation></TabStackNavigation>
        )}
        <AlertNotificationComponent></AlertNotificationComponent>
        <PopUpNotificationComponent></PopUpNotificationComponent>
        <NotificationPushManager isAuth={isAuth}></NotificationPushManager>
      </AbilityContext.Provider>
    </View>
  );
}
