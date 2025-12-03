import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ScreenName } from "../utils/constant/screen-name.contant";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import { CREATE_RESOURCE_REQUEST, addResource } from "../Store/reducers/action";
import moment from "moment";
import { AbilityContext, Can } from "../context/ability.context";
import { Action } from "../enum/actions.enum";
import { SubjectEnum } from "../enum/subject.enum";
import { objectIsEmpty } from "../Rethinktecture/functions/object.function";
import { Text, TouchableOpacity, View } from "react-native";
import { Pressable } from "react-native";
import { ColorTheme } from "../theme/color.theme";
import ModalComponent from "./modal-component/modal-component";
import { ReducerEnum } from "../enum/reducer.enum";

export default function ProfileHeaderComponent() {
  const user = useSelector((state) => state.user);
  const ability = useContext(AbilityContext);
  const dispatch = useDispatch();

  const navigation = useNavigation();
  const { fetchData } = useRequest();

  // État pour stocker les données des notifications
  const [notifs, setNotifs] = useState([]);

  // État pour stocker le nombre de notifications non lues
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchDataAndSetNotifs = async () => {
      try {
        const { data, error } = await fetchData({
          type: CREATE_RESOURCE_REQUEST,
          uri: "v1/auth/notifications",
        });

        if (data && data.notifications) {
          setNotifs(data.notifications);
          // Mettez à jour le nombre de notifications non lues
          setUnreadCount(data.notifications.length);
        }
      } catch (error) {
        // Gérez les erreurs de manière appropriée
      }
    };

    fetchDataAndSetNotifs(); // Appelez la fonction asynchrone pour récupérer les données
  }, []);

  // Fonction pour marquer une notification comme lue
  const markNotificationAsRead = (index) => {
    // Créez une copie des notifications
    const updatedNotifs = [...notifs];
    // Marquez la notification comme lue
    updatedNotifs[index].isRead = true;
    // Mettez à jour l'état des notifications
    setNotifs(updatedNotifs);
    // Décrémentez le nombre de notifications non lues
    setUnreadCount(unreadCount - 1);
  };

  const convert = (data) => {
    // Utilisez Moment.js pour formater la date en français
    const formattedDateAndTime = moment(data)
      .locale("fr")
      .format("D MMM YYYY à HH:mm:ss");

    return formattedDateAndTime;
  };

  return (
    <View
      style={{
        marginHorizontal: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Pressable onPress={() => navigation.navigate(ScreenName.ProfileTab)}>
          {!objectIsEmpty(user.data) ? (
            <View
              style={{
                height: 55,
                width: 55,
                backgroundColor: ColorTheme.secondary[500],
                borderRadius: 75,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "white",
                  fontSize: 18,
                  fontWeight: "bold",
                  fontFamily: "roboto-slab",
                }}
              >
                {`${user.data.lastname?.at(0)}${user.data?.firstname?.at(
                  0
                )}`.toUpperCase()}
              </Text>
            </View>
          ) : (
            <Ionicons
              name="person-circle-sharp"
              size={50}
              color={ColorTheme.secondary[500]}
            />
          )}
        </Pressable>

        {!ability.can(Action.Read, SubjectEnum.Profile) && (
            <View style={{ flex: 1, backgroundColor: ColorTheme.primary[100], marginTop: 20 }}>

              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <TouchableOpacity
                  style={{
                    // marginTop: 20,
                    width: "90%",
                    borderRadius: 15,
                    backgroundColor: ColorTheme.secondary[500],
                    paddingVertical: 7,
                    alignSelf: "center",
                    marginBottom: 25,
                  }}
                  onPress={() =>
                    dispatch(addResource(ReducerEnum.User, { disLout: true }))
                  }
                >
                  <Text
                    style={{
                      color: "white",
                      textAlign: "center",
                      fontSize: 15,

                      fontFamily: "roboto-slab",
                    }}
                  >
                    Connectez-vous ou Inscrivez-vous
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
     
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          flex: 1,
          marginLeft: 5,
        }}
      >


        <Can I={Action.Read} a={SubjectEnum.Notification}>
          <View style={{ marginLeft: 5 }}>
            <Text style={{ color: ColorTheme.primary[500] }}>Bienvenue </Text>
            <Text
              style={{
                color: "gray",
                fontWeight: "bold",
                fontFamily: "roboto-slab",
              }}
            >
              {user.data?.lastname}
            </Text>
          </View>


        </Can>
      </View>
      <Can I={Action.Read} a={SubjectEnum.Notification}>
        <Pressable
          style={{ flexDirection: "row", alignItems: "center" }}
          onPress={() => {
            navigation.navigate(ScreenName.ProfileTab, {
              screen: ScreenName.Notif,
              data: notifs,
            });
          }}
        >
          <Ionicons
            name="notifications-outline"
            size={30}
            color={ColorTheme.secondary[500]}
          />
          {unreadCount > 0 && (
            <Text
              style={{
                color: ColorTheme.secondary[500],
                marginLeft: 5,
                fontSize: 18,
                fontFamily: "roboto-slab",
              }}
            >
              {user.data?.notif ? user.data?.notif : unreadCount}
            </Text>
          )}
        </Pressable>
      </Can>
    </View>
  );
}
