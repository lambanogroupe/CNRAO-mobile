import { createContext } from "react";
import { NotificationContextInterface } from "../interface/notification-context.interface";
import { AlertNotificationInterface } from "../interface/alert-notification.interrface";

let data: NotificationContextInterface;
export const NotificationContext = createContext(data);
