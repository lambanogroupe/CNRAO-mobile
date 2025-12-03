import { useContext } from "react";
import { NotificationContext } from "../context/notfication.context";

export function useNotification() {
  return useContext(NotificationContext);
}
