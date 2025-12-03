import { useCallback, useContext, useEffect } from "react";
import { AlertNotificationInterface } from "../../interface/alert-notification.interrface";
import { NotificationContext } from "../../context/notfication.context";
import Toast from "react-native-toast-message";

export default function AlertNotificationComponent() {
  const { setAlertNotification } = useContext(NotificationContext);
  const createAlertNotification = useCallback(
    (param: AlertNotificationInterface) => {
      Toast.show({
        type: param.status,
        text1: param.title,
        text2: param.description,
        position: param.placement,
      });
    },
    []
  );
  useEffect(() => {
    setAlertNotification(() => createAlertNotification);
  }, []);
  return <Toast autoHide={true} />;
}
