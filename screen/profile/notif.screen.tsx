import { Entypo } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  addResource
} from "../../Store/reducers/action";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useDatabase } from "../../hooks/use-data-base.hook";
import { ColorTheme } from "../../theme/color.theme";

export function NotifScreen() {
  const navigation = useNavigation();
  const { fetchData } = useRequest();
  const [notifs, setNotifs] = useState([]);
  const [notifs2, setNotifs2] = useState([]);
  const { saveToDatabase } = useDatabase();
  const [unreadCount, setUnreadCount] = useState(0);
  const [unreadCount2, setUnreadCount2] = useState(0);

  const [mammographie, setMammographie] = useState("Oui");
  const [loading, setLoading] = useState(true);

  const [lu, setLu] = useState(false);
  const [nlu, setNlu] = useState(true);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const handleOui = (response) => {
    setMammographie(response);
    setNlu(true);
    setLu(false);
  };

  const handleNon = (response) => {
    setMammographie(response);
    setNlu(false);
    setLu(true);
  };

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
    } finally {
    }
  };

  const fetchDataAndSetNotifs2 = async () => {
    try {
      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "auth/notifications/read",
      });

      if (data && data.notifications) {
        setNotifs2(data.notifications);
        // Mettez à jour le nombre de notifications non lues
        setUnreadCount2(data.notifications.length);
        setLoading(false);
      }
    } catch (error) {
      // Gérez les erreurs de manière appropriée
    } finally {
    }
  };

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

    const fetchDataAndSetNotifs2 = async () => {
      try {
        const { data, error } = await fetchData({
          type: CREATE_RESOURCE_REQUEST,
          uri: "v1/auth/notifications/read",
        });

        if (data && data.notifications) {
          setNotifs2(data.notifications);
          // Mettez à jour le nombre de notifications non lues
          setUnreadCount2(data.notifications.length);
          setLoading(false);
        }
      } catch (error) {
        // Gérez les erreurs de manière appropriée
      }
    };

    fetchDataAndSetNotifs(); // Appelez la fonction asynchrone pour récupérer les données
    fetchDataAndSetNotifs2(); // Appelez la fonction asynchrone pour récupérer les données
  }, []);

  const convert = (data) => {
    const formattedDateAndTime = moment(data)
      .locale("fr")
      .format("D MMM YYYY à HH:mm:ss");

    return formattedDateAndTime;
  };

  const handleNotificationClick = async (notifs) => {
    const val = {
      id: notifs.id,
    };
    try {
      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "v1/auth/mark-as-read",
        payload: val,
      });

      fetchDataAndSetNotifs(); // Appelez la fonction asynchrone pour récupérer les données
      fetchDataAndSetNotifs2();
      console.log("okkkkkkkkkkkkkkkkkkk");
      console.log(error);
    } catch (error) {
      // Gérez les erreurs de manière appropriée
      console.log(error);
    }

    Alert.alert("Notification", notifs.data.notification);
  };

  const handleNotificationClick2 = async (notifs) => {
    Alert.alert("Notification", notifs.data.notification);
  };

  const mise = () => {
    user.data.notif = +unreadCount;
    user.data.username = user.data.username === null ? "" : user.data.username;
    user.data.place_residence =
      user.data.place_residence === null ? "" : user.data.place_residence;
    user.data.contry = user.data.contry === null ? "" : user.data.contry;
    user.data.profil = user.data.profil === null ? "" : user.data.profil;

    dispatch(addResource(ReducerEnum.User, user.data));
    saveToDatabase(DbSchemaEnum.User, user.data);
    navigation.goBack();
  };

  return (
    <>
      <View style={{ flex: 1, backgroundColor: ColorTheme.primary[100] }}>
        <Pressable
          style={{ marginLeft: 5, marginBottom: 10, marginTop: 5 }}
          onPress={() => mise()}
        >
          <Entypo name="chevron-thin-left" size={24} color="black" />
        </Pressable>

        <View>
          <Text
            style={{
              textAlign: "center",
              fontSize: 18,
              color: ColorTheme.primary[500],
              fontWeight: "bold",
              fontFamily: "roboto-slab",
            }}
          >
            Notifications ({unreadCount + unreadCount2})
          </Text>
          <View
            style={{
              flexDirection: "row",
              width: "90%",
              alignSelf: "center",
              marginTop: 5,
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              style={{
                marginTop: 20,
                width: "45%",
                borderRadius: 15,
                backgroundColor: mammographie === "Oui" ? "#FC9922" : "white",
                paddingVertical: 7,
              }}
              onPress={() => handleOui("Oui")}
            >
              <Text
                style={{
                  color: "black",
                  textAlign: "center",
                  fontSize: 15,

                  fontFamily: "roboto-slab",
                }}
              >
                Non lu ({unreadCount})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginTop: 20,
                width: "45%",
                borderRadius: 15,
                backgroundColor: mammographie === "Non" ? "#FC9922" : "white",
                paddingVertical: 7,
              }}
              onPress={() => handleNon("Non")}
            >
              <Text
                style={{
                  color: "black",
                  textAlign: "center",
                  fontSize: 15,

                  fontFamily: "roboto-slab",
                }}
              >
                Lu ({unreadCount2})
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {nlu && (
          <View
            style={{
              alignSelf: "center",
              width: "100%",
              borderRadius: 15,
              marginTop: 20,
            }}
          >
            <View style={{ alignSelf: "center", marginTop: 5, width: "100%" }}>
              <ScrollView
                style={{
                  marginBottom: 3,
                  width: "100%",
                  marginTop: -10,
                  height: "100%",
                }}
              >
                {loading ? (
                  <ActivityIndicator size="large" color="#000" />
                ) : notifs.length === 0 ? (
                  <Text
                    style={{
                      textAlign: "center",
                      marginTop: 250,
                      marginBottom: 250,
                      fontFamily: "roboto-slab",
                    }}
                  >
                    Aucune notification non lu
                  </Text>
                ) : (
                  notifs.map((notif, index) => (
                    <TouchableOpacity
                      key={index}
                      style={{
                        width: "85%",
                        alignSelf: "center",
                      }}
                      onPress={() => handleNotificationClick(notif)}
                    >
                      <View
                        style={{
                          backgroundColor: "white",
                          paddingVertical: 5,
                          paddingHorizontal: 5,
                          borderRadius: 5,
                          marginVertical: "2%",
                        }}
                      >
                        <Text style={{ marginLeft: 5 }}>
                          {notif.data.notification}
                        </Text>
                        <Text
                          style={{
                            fontSize: 10,
                            color: "gray",
                            alignSelf: "center",
                          }}
                        >
                          {moment(notif.created_at).fromNow()}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))
                )}
              </ScrollView>
            </View>
          </View>
        )}

        {lu && (
          <View
            style={{
              alignSelf: "center",
              width: "100%",
              borderRadius: 15,
              marginTop: 20,
            }}
          >
            <View style={{ alignSelf: "center", marginTop: 15, width: "100%" }}>
              <ScrollView
                style={{
                  marginBottom: 20,
                  width: "100%",
                  marginTop: -20,
                  height: "91%",
                }}
              >
                {notifs2.length === 0 ? (
                  <Text
                    style={{
                      textAlign: "center",
                      marginTop: 250,
                      marginBottom: 250,
                      fontFamily: "roboto-slab",
                    }}
                  >
                    Aucune notification lu
                  </Text>
                ) : (
                  notifs2.map((notif, index) => (
                    <TouchableOpacity
                      style={{ width: "85%", alignSelf: "center" }}
                      key={index}
                    >
                      <View
                        style={{
                          backgroundColor: "white",
                          paddingVertical: 5,
                          paddingHorizontal: 5,
                          borderRadius: 5,
                          marginHorizontal: 5,
                          marginVertical: "2%",
                        }}
                      >
                        <Text
                          style={{ marginLeft: 5, fontFamily: "roboto-slab" }}
                        >
                          {notif.data.notification}
                        </Text>
                        <Text
                          style={{
                            fontSize: 10,
                            color: "gray",
                            alignSelf: "flex-end",
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {moment(notif.created_at).fromNow()}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))
                )}
              </ScrollView>
            </View>
          </View>
        )}
      </View>
    </>
  );
}
