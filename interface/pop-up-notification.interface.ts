export interface PopUpNotificationInterface {
  title: string;
  content?: string;
  button1?: string;
  button2?: string;
  action1?: Function;
  action2?: Function;
  cancleble?: boolean;
  params1?: any;
  param2?: any;
}
