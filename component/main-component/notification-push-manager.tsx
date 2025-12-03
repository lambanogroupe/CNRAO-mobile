import { useCallback, useEffect } from "react";
import { OneSignal } from "react-native-onesignal";
import { useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import { CREATE_RESOURCE_REQUEST } from "../../Store/reducers/action";

export default function NotificationPushManager({ isAuth }) {
  const user = useSelector((state: any) => state.user);
  const { fetchData } = useRequest();

  const updatePushId = useCallback(
    async (idPush: string) => {
      if (user?.data?.idPush != idPush && isAuth) {
        const { data, error } = await fetchData({
          type: CREATE_RESOURCE_REQUEST,
          uri: "v1/auth/onesignale-id",
          payload: { id: idPush },
        });
        if (error.code == -1) {
          //   console.log(data);
        }
      }
    },
    [user.data]
  );
  useEffect(() => {
    OneSignal.initialize("4da2b0a9-99ae-4a2f-aecc-1158ede8652a");
    // Also need enable notifications to complete OneSignal setup
    OneSignal.Notifications.requestPermission(true);
    OneSignal.User.pushSubscription.getPushSubscriptionToken();
    setTimeout(
      () =>
        updatePushId(OneSignal.User.pushSubscription.getPushSubscriptionId()),
      3000
    );
  }, [OneSignal.User.pushSubscription]);

  return null;
}
