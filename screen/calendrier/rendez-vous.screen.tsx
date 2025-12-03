import { Entypo } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeInLeft,
  FadeInRight,
  FadeOutLeft,
  FadeOutRight,
} from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
  deleteResource
} from "../../Store/reducers/action";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ColorTheme } from "../../theme/color.theme";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function RendezVousScreen() {
  const [index, setIndex] = useState(1);
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const { fetchData } = useRequest();
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user);

  const [reversationData, setRevervationData] = useState({
    futur: [],
    passe: [],
  });
  const { createPopUpNotification, createAlertNotifcation } = useNotification();
  const redezVous = useSelector((state: any) => state.redezVous);
  const fetchRequest = useCallback(
    async (uri: string, stateName?: string, type?: string) => {
      const { error, data } = await fetchData({
        type: type || GET_RESOURCE_REQUEST,
        uri: uri,
        stateName,
        payload: {},
      });
      if (error.code == -1) return data;
    },
    []
  );
  useEffect(() => {
    (async () => {
      if (redezVous.data?.length) return;
      setIsLoading(true);
      const revervation = await fetchRequest(
        "v1/web/timeslots/reservation/me",
        null,
        CREATE_RESOURCE_REQUEST
      );
      if (revervation) {
        dispatch(
          addResource(
            ReducerEnum.RendezVous,
            revervation.map((item) => {
              return { ...item, id: item.code };
            })
          )
        );
      }
      setIsLoading(false);
    })();
  }, []);

  useEffect(() => {
    const data = { futur: [], passe: [] };
    for (let element of redezVous.data) {
      if (new Date(element.date) < new Date()) data.passe.push(element);
      else data.futur.push(element);
    }
    setRevervationData(data);
  }, [redezVous]);
  const cancleReservation = useCallback(async (value) => {
    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/timeslots/reservation/cancel",
      payload: { timeslot: value.code },
    });
    if (error.code == -1) {
      createAlertNotifcation({
        title: "Alerte",
        description: "Le rendez-vous à été annulé avec succès",
        status: "success",
      });
      dispatch(deleteResource(ReducerEnum.RendezVous, { id: value.id }));
    } else {
      createAlertNotifcation({
        title: "Alerte",
        description: "Une erreur s'est produite! Veuillez-réessayer",
        status: "error",
      });
    }
  }, []);
  return (
    <View
      style={{
        flex: 1,
        width: "100%",
        backgroundColor: ColorTheme.primary[100],
      }}
    >
      <Pressable style={{ marginLeft: 10 }} onPress={() =>   navigation.navigate(ScreenName.Tab, {
                screen: ScreenName.TabHome,
              })}>
        <Entypo name="chevron-thin-left" size={30} color="black" />
      </Pressable>
      {!isLoading ? (
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: ColorTheme.primary[500],
              textAlign: "center",
              marginVertical: 5,
              fontFamily: "roboto-slab",
            }}
          >
            Mes rendez-vous
          </Text>
          {user.data.type === "2" && (
            <View>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  color: ColorTheme.primary[500],
                  textAlign: "center",
                  fontFamily: "roboto-slab",
                }}
              >
                Tarif consultation CNRAO : 8.000 FCFA
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  color: ColorTheme.primary[500],
                  textAlign: "center",
                  fontFamily: "roboto-slab",
                }}
              >
                Tarif PSA : 15.000 FCFA
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  color: ColorTheme.primary[500],
                  textAlign: "center",
                  fontFamily: "roboto-slab",
                }}
              >
                Tel : +225 27 22 22 16 67
              </Text>
            </View>
          )}

          <View
            style={{
              alignSelf: "center",
              marginBottom: 5,
              marginTop: 10,
              flexDirection: "row",
              width: "85%",
            }}
          >
            <Pressable
              style={{
                paddingVertical: 3,
                borderRadius: 75,
                flex: 1,
                marginHorizontal: 5,
                backgroundColor:
                  index == 0 ? ColorTheme.secondary[500] : "white",
              }}
              onPress={() => setIndex(0)}
            >
              <Text
                style={{
                  color: index == 0 ? "white" : ColorTheme.secondary[500],
                  textAlign: "center",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                Passé
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setIndex(1)}
              style={{
                paddingVertical: 3,
                borderRadius: 75,
                flex: 1,
                marginHorizontal: 5,
                backgroundColor:
                  index == 1 ? ColorTheme.secondary[500] : "white",
              }}
            >
              <Text
                style={{
                  color: index == 1 ? "white" : ColorTheme.secondary[500],
                  textAlign: "center",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                A venir
              </Text>
            </Pressable>
          </View>
          <View style={{ flex: 1 }}>
            {index == 0 && (
              <Animated.View entering={FadeInRight} exiting={FadeOutRight}>
                <FlatList
                  data={reversationData.passe}
                  keyExtractor={(item) => item.code}
                  renderItem={({ item }) => (
                    <View
                      style={{
                        width: "85%",
                        borderRadius: 5,
                        backgroundColor: "white",
                        alignSelf: "center",
                        marginVertical: 5,
                        padding: 10,
                      }}
                    >
                      <Text
                        style={{
                          color: "gray",
                          fontWeight: "bold",
                          fontSize: 12,
                          fontFamily: "roboto-slab",
                        }}
                      >
                        {item.service}
                      </Text>
                      <View style={{ marginVertical: 3, flexDirection: "row" }}>
                        <Text
                          style={{ color: "gray", fontFamily: "roboto-slab" }}
                        >
                          {moment(item.date).format("dddd LL")}
                        </Text>
                        <Text
                          style={{
                            color: "gray",
                            fontFamily: "roboto-slab",
                            marginLeft: 10,
                          }}
                        >
                          {item.time}
                        </Text>
                      </View>
                      <Text
                        style={{
                          color: "gray",
                          marginLeft: 10,
                          fontSize: 15,
                          fontFamily: "roboto-slab",
                        }}
                      >
                        {item.doctor}
                      </Text>
                    </View>
                  )}
                  ListEmptyComponent={() => (
                    <View
                      style={{
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Text style={{ marginTop: 50, color: "gray" }}>
                        Aucun rendez-vous passé
                      </Text>
                    </View>
                  )}
                ></FlatList>
              </Animated.View>
            )}
            {index == 1 && (
              <Animated.View entering={FadeInLeft} exiting={FadeOutLeft}>
                <FlatList
                  data={reversationData.futur}
                  keyExtractor={(item) => item.code}
                  renderItem={({ item }) => (
                    <View
                      style={{
                        width: "85%",
                        borderRadius: 5,
                        backgroundColor: "white",
                        alignSelf: "center",
                        marginVertical: 5,
                        padding: 10,
                      }}
                    >
                      <Text
                        style={{
                          color: "black",
                          fontWeight: "bold",
                          fontSize: 12,
                          fontFamily: "roboto-slab",
                        }}
                      >
                        {item.service}
                      </Text>
                      <View style={{ marginVertical: 5, flexDirection: "row" }}>
                        <Text
                          style={{
                            color: ColorTheme.primary[500],
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {moment(item.date).format("dddd LL")}
                        </Text>
                        <Text
                          style={{
                            color: ColorTheme.primary[500],
                            marginLeft: 10,
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {item.time}
                        </Text>
                      </View>
                      <Text
                        style={{
                          color: "gray",
                          fontSize: 15,
                          fontFamily: "roboto-slab",
                        }}
                      >
                        {item.doctor}
                      </Text>

                      <TouchableOpacity
                        style={{
                          marginTop: 20,
                          width: "50%",
                          borderRadius: 15,
                          backgroundColor: ColorTheme.secondary[500],
                          paddingVertical: 7,
                          alignSelf: "flex-end",
                        }}
                        onPress={() =>
                          createPopUpNotification({
                            title: "Alerte",
                            content: "Voulez-vous annuler ce rendez-vous",
                            button1: "Non",
                            button2: "Oui",
                            action2: cancleReservation,
                            param2: item,
                          })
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
                          Annuler
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                  ListEmptyComponent={() => (
                    <View
                      style={{
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Text style={{ marginTop: 50, color: "gray" }}>
                        Aucun rendez-vous à venir
                      </Text>
                    </View>
                  )}
                ></FlatList>
              </Animated.View>
            )}
          </View>
        </View>
      ) : (
        <View
          style={{ justifyContent: "center", alignItems: "center", flex: 1 }}
        >
          <ActivityIndicator
            size={"large"}
            color={ColorTheme.secondary[500]}
          ></ActivityIndicator>
        </View>
      )}

      <TouchableOpacity
        style={{
          marginTop: 20,
          width: "80%",
          borderRadius: 15,
          backgroundColor: ColorTheme.secondary[500],
          paddingVertical: 7,
          alignSelf: "center",
          marginBottom: 10,
        }}
        onPress={() => navigation.navigate(ScreenName.PrendreRendezVousScreen)}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontSize: 15,

            fontFamily: "roboto-slab",
          }}
        >
          Prendre rendez-vous
        </Text>
      </TouchableOpacity>
    </View>
  );
}
