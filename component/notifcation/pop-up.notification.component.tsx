import ModalComponent from "../modal-component/modal-component";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { PopUpNotificationInterface } from "../../interface/pop-up-notification.interface";
import { NotificationContext } from "../../context/notfication.context";
import { Text, TouchableOpacity, View } from "react-native";
import { ColorTheme } from "../../theme/color.theme";

export default function PopUpNotificationComponent() {
  const [open, setOpen] = useState(false);
  const [params, setParams] = useState<PopUpNotificationInterface>();
  const cancelRef = useRef(null);
  const { setCreatePopUpNotification } = useContext(NotificationContext);
  const action1 = useCallback(() => {
    if (typeof params?.action1 == "function") {
      params.action1(params.params1);
    }
    setOpen(false);
  }, [open]);
  const action2 = useCallback(() => {
    if (typeof params?.action2 == "function") {
      params.action2(params.param2);
    }
    setOpen(false);
  }, [open]);
  const createPopUpNotification = useCallback(
    (params: PopUpNotificationInterface) => {
      setOpen(true);
      setParams({ ...params });
    },
    [params]
  );
  useEffect(() => {
    setCreatePopUpNotification(() => createPopUpNotification);
  }, []);

  return (
    <ModalComponent open={open} setOpen={setOpen} cancelble={params?.cancleble}>
      <View
        style={{
          backgroundColor: "white",
          width: "80%",
          padding: 20,
          borderRadius: 5,
        }}
      >
        <View>
          <Text>{params?.title}</Text>
        </View>
        <View>
          <Text>{params?.content}</Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
          <TouchableOpacity
            style={{
              marginTop: 20,
              minWidth: "30%",
              borderRadius: 15,
              backgroundColor: "white",
              paddingVertical: 7,
              borderColor: ColorTheme.secondary[500],
              borderWidth: 2,
              alignSelf: "center",
              marginHorizontal: 10,
            }}
            onPress={action1}
          >
            <Text
              style={{
                color: "black",
                textAlign: "center",
                fontSize: 15,

                fontFamily: "roboto-slab",
              }}
            >
              {params?.button1}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              marginTop: 20,
              minWidth: "30%",
              borderRadius: 15,
              backgroundColor: ColorTheme.primary[500],
              paddingVertical: 7,
              borderWidth: 2,
              alignSelf: "center",
              marginHorizontal: 10,
            }}
            onPress={action2}
          >
            <Text
              style={{
                color: "white",
                textAlign: "center",
                fontSize: 15,

                fontFamily: "roboto-slab",
              }}
            >
              {params?.button2}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ModalComponent>
  );
}
