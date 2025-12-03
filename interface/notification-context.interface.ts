import { AlertNotificationInterface } from "./alert-notification.interrface";
import { PopUpNotificationInterface } from "./pop-up-notification.interface";

export interface NotificationContextInterface {
  createAlertNotifcation: (params: AlertNotificationInterface) => {};
  setAlertNotification: Function;
  createPopUpNotification: (params: PopUpNotificationInterface) => {};
  setCreatePopUpNotification: Function;
}
