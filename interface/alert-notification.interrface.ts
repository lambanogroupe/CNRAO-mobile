export interface AlertNotificationInterface {
  status: "error" | "success" | "info";
  placement?: "top" | "bottom";
  title: string;
  description: string;
}
