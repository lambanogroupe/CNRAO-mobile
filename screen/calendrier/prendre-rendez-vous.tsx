import SelectpComponent from "@/component/selectp.component";
import { ScreenName } from "@/utils/constant/screen-name.contant";
import { Entypo } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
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
  addResource,
} from "../../Store/reducers/action";
import Button from "../../component/button.component";
import ModalComponent from "../../component/modal-component/modal-component";
import PlageComponent from "../../component/plage-component";
import SelectComponent from "../../component/select.component";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ColorTheme } from "../../theme/color.theme";

export default function PrendreRendezVousScreen() {
  const [open, setOpen] = useState(false);
  const navigation = useNavigation();
  const service = useSelector((state: any) => state.service);
  const [serviceSelected, setServiceSelected] = useState(-1);
  const [docteurSelected, setDocteurSelected] = useState("");
  const [serviceLabel, setServiceLabel] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { fetchData } = useRequest();
  const [timeSlots, setTimesSlots] = useState([]);
  const [currentTimeSlots, setCurrentTime] = useState({});
  const [value, setValue] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [jj, setJj] = useState(false);
  const { createAlertNotifcation } = useNotification();
  const [nextDataFinished, setNextDataFinished] = useState(false);
  const dispatch = useDispatch();
  const [nextIsLoading, setNextIsLoaging] = useState(false);
  const handleTimeSlotOnClick = useCallback(
    (data) => {
      setOpen(true);
      setValue(data);
    },
    [open, value]
  );
  const submit = useCallback(async () => {
    setIsSending(true);
    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/web/timeslots/reservation",
      payload: { timeslot: value.code },
    });
    if (error.code == -1) {
      createAlertNotifcation({
        title: "Alerte",
        description: "erci d’avoir pris votre rendez-vous, vous recevrez une confirmation par sms",
        status: "success",
      });
      setServiceSelected(-1);
      setCurrentTime({});
      setOpen(false);
      dispatch(
        addResource(ReducerEnum.RendezVous, {
          ...data.data,
          id: data?.data?.code,
        })
      );
    } else if (error.code == 404)
      createAlertNotifcation({
        title: "Alerte",
        description:
          "Le rendez-vous est déjà réserver. Veuillez-selectionner un autre",
        status: "info",
      });
    else
      createAlertNotifcation({
        title: "Alerte",
        description: "Une erreur s'est produite! Veuillez-réessayer",
        status: "error",
      });
    setIsSending(false);
  }, [value]);
  const changeStructure = useCallback(
    (data, isAdded = false) => {
      const timeSlotsData = [];
      //changer la structure des données pour faciliter l'affichage
      for (let element of data) {
        const daysData = {
          doctor: element.doctor,
          doctor_id: element.doctor_id,
          data: [],
        };
        for (let week of element.weeks) {
          for (let days in week) {
            if (Array.isArray(week[days])) {
              daysData.data.push({
                date: week[days][0].date,
                timeSlots: week[days][0].timeslots,
              });
            }
          }
        }
        timeSlotsData.push(daysData);
      }
      setTimesSlots((old) =>
        isAdded ? [...old, ...timeSlotsData] : timeSlotsData
      );
    },
    [timeSlots]
  );
  useEffect(() => {
    (async () => {
      if (serviceSelected == -1) return;
      setIsLoading(true);
      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: "v1/web/timeslots/weeks", // la version en production,
        // uri: "v1/web/timeslots/services-test", //la version de test,
        payload: { service: serviceSelected },
      });
      if (error.code == -1) {
        changeStructure(data);
      }
      setIsLoading(false);
    })();
  }, [serviceSelected]);

  useEffect(() => {
    const doctorTimeSlots = timeSlots.filter(
      (item) => item.doctor_id == docteurSelected
    );
    console.log(doctorTimeSlots);
    let currentTimeSlots = { data: [] } as any;
    for (let element of doctorTimeSlots) {
      const { data, ...other } = element;
      currentTimeSlots.data = [...currentTimeSlots.data, ...data];
      currentTimeSlots = { ...currentTimeSlots, ...other };
    }
    setCurrentTime(currentTimeSlots);

    // alert(JSON.stringify(currentTimeSlots))

  }, [docteurSelected, timeSlots]);

  useEffect(() => {
    setNextDataFinished(false);
  }, [docteurSelected, serviceSelected]);

  useEffect(() => {
    const serviceLabel = service.data.filter(
      (item: any) => item.id == serviceSelected
    );
    setServiceLabel(serviceLabel[0]?.name || "");
  }, [serviceSelected]);

  const getNextPage = useCallback(async () => {
    setNextIsLoaging(true);
    const dateWeek = moment(currentTimeSlots?.data?.at(-1)?.date).week();
    const year = moment(currentTimeSlots?.data?.at(-1)?.date).year();
    const { error, data } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      payload: {
        week_index: dateWeek + 1,
        service: serviceSelected,
        doctor: docteurSelected,
        year,
      },
      uri: "v1/web/timeslots/weeks",
    });
    setNextIsLoaging(false);
    if (error.code == -1) {
      if (!data?.length) setNextDataFinished(true);
      else {
        changeStructure(data, true);
      }
    }
  }, [currentTimeSlots?.data, serviceSelected, docteurSelected]);
  return (
    <ScrollView
      style={{
        flex: 1,
        width: "100%",
        backgroundColor: ColorTheme.primary[100],
      }}
    >
      <Pressable style={{ marginLeft: 10 }}
        onPress={() => {
          navigation.navigate(ScreenName.Tab, {
            screen: ScreenName.TabHome,
          });
        }}
      >
        <Entypo name="chevron-thin-left" size={30} color="black" />
      </Pressable>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          color: ColorTheme.primary[500],
          textAlign: "center",
          marginVertical: 10,
          fontFamily: "roboto-slab",
        }}
      >
        Prendre rendez-vous
      </Text>

      <Text
        style={{
          textAlign: "center",
          marginVertical: 5,
          fontSize: 12,
          color: ColorTheme.secondary[500],
          fontFamily: "roboto-slab",
        }}
      >
        Choisissez une option
      </Text>

      <View
        style={{
          width: "85%",
          marginVertical: 5,
          alignSelf: "center",
          backgroundColor: "white",
          borderRadius: 75,
        }}
      >
        <SelectpComponent style={{ height: 40 }}
          data={service.data?.map((item) => ({
            value: item.id,
            label: item.comment,
          }))}
          onValueChange={(itemValue) => {
            setServiceSelected(itemValue);
            setDocteurSelected("");
          }}
          placeholder={"Choisir une option"}
          selectedValue={serviceSelected}
        ></SelectpComponent>


        {/* <Picker
          selectedValue={}
          onValueChange={}
          style={{ margin: -7, fontFamily: "roboto-slab" }}
        >
          <Picker.Item label="" value="" />
          {service.data?.map((item) => (
            <Picker.Item
              key={item?.id?.toString()}
              label={item.name}
              style={{ margin: -7, fontFamily: "roboto-slab" }}
              value={item.id}
            />
          ))}
        </Picker> */}
      </View>

      {serviceSelected === service.data?.[1]?.id && (
        <View style={{ marginTop: 15, paddingHorizontal: 10 }}>
          <Text
            style={{
              textAlign: "center",
              fontSize: 13,
              color: "black",
              fontFamily: "roboto-slab",
              marginBottom: 10,

            }}
          >
            Le CNRAO est situé derrière le CHU de Cocody à Abidjan.
          </Text>

          {/* <Text style={{ fontSize: 14, fontWeight: "bold", textAlign: "center", marginTop: 5 }}>
            « Je souhaite prendre rendez-vous »
          </Text> */}
          <View style={{ marginTop: 10, alignItems: "center" }}>

            <TouchableOpacity
              style={{
                backgroundColor: "#FC9922",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
              }}
              onPress={() => {
                // setJj(true);

                // Sélection automatique du premier médecin
                const firstDoctorId = timeSlots?.[0]?.doctor_id;
                if (firstDoctorId) {
                  setDocteurSelected(firstDoctorId);
                }
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Je souhaite prendre rendez-vous
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      )}





      {serviceSelected === service.data?.[0]?.id && (
        <View style={{ marginTop: 10, alignItems: "center" }}>

          <TouchableOpacity
            style={{
              backgroundColor: "#FC9922",
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 20,
            }}
            onPress={() => {
              // navigation vers ta page des centres / CHU
              // navigation.navigate(ScreenName.Calendrier);

              navigation.navigate(ScreenName.Tab, {
                screen: ScreenName.CalendrierTab,
              });
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>
              Trouver un centre
            </Text>
          </TouchableOpacity>
        </View>
      )}


      {Boolean(serviceSelected != -1 && !isLoading && serviceSelected !== service.data?.[1]?.id && jj) && (<View
        style={{
          width: "85%",
          marginVertical: 5,
          alignSelf: "center",
          backgroundColor: "white",
          borderRadius: 75,
        }}
      >
        <SelectComponent style={{ height: 40 }}
          data={timeSlots?.map((item) => ({
            value: item.doctor_id,
            label: item.doctor,
          }))}
          onValueChange={(itemValue) => setDocteurSelected(itemValue)}
          placeholder={"Medecin"}
          selectedValue={docteurSelected}
        ></SelectComponent>
      </View>
      )}

      {!isLoading ? (
        <View>
          {Boolean(currentTimeSlots?.data?.length) &&
            docteurSelected &&
            serviceLabel ? (
            <Text
              style={{
                marginLeft: 15,
                fontSize: 12,
                fontWeight: "bold",
                color: ColorTheme.primary[500],
                textAlign: "center",
                fontFamily: "roboto-slab",
              }}
            >
              Plages horaires disponibles
            </Text>
          ) : (
            docteurSelected &&
            serviceLabel && (
              <Text
                style={{
                  marginLeft: 15,
                  fontSize: 12,
                  marginTop: 30,
                  color: "gray",
                  textAlign: "center",
                  fontFamily: "roboto-slab",
                }}
              >
                Aucune plage disponible
              </Text>
            )
          )}
          {currentTimeSlots?.data?.map((item) =>
            item.timeSlots?.length && docteurSelected ? (
              <PlageComponent
                key={item.date?.toString() + docteurSelected}
                data={item}
                handleOnClick={handleTimeSlotOnClick}
              ></PlageComponent>
            ) : (
              <View></View>
            )
          )}
          {Boolean(currentTimeSlots?.data?.length) && (
            <View>
              {!nextDataFinished ? (
                <Button
                  style={{ width: "80%" }}
                  isLoading={nextIsLoading}
                  title={"Voir plus"}
                  loadingIndicatorColor={"black"}
                  onPress={getNextPage}
                ></Button>
              ) : (
                <View>
                  <Text
                    style={{
                      fontSize: 18,
                      color: "gray",
                      textAlign: "center",
                      marginBottom: 5,
                    }}
                  >
                    Plus de crénaux disponibles
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            marginTop: 20,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ActivityIndicator
            size={"large"}
            color={ColorTheme.secondary[500]}
          ></ActivityIndicator>
        </View>
      )}
      <ModalComponent cancelble={false} open={open} setOpen={setOpen}>
        <View
          style={{
            width: "80%",
            backgroundColor: "white",
            borderRadius: 15,
            alignSelf: "center",
            paddingVertical: 10,
          }}
        >
          <Text
            style={{
              padding: 5,
              textAlign: "center",
              fontSize: 15,
              fontWeight: "bold",
              color: ColorTheme.primary[500],
              fontFamily: "roboto-slab",
            }}
          >
            Veuillez confirmer le rendez-vous
          </Text>
          <View>
            <View>
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 12,
                  fontFamily: "roboto-slab",
                }}
              >
                Service:
              </Text>
              <Text
                style={{
                  textAlign: "center",
                  color: ColorTheme.secondary[500],
                  fontWeight: "bold",
                  fontSize: 15,
                }}
              >
                {serviceLabel}
              </Text>
            </View>
            <View style={{ marginVertical: 5 }}>
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 12,
                  fontFamily: "roboto-slab",
                }}
              >
                Date:
              </Text>
              <Text
                style={{
                  textAlign: "center",
                  color: ColorTheme.secondary[500],
                  fontWeight: "bold",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                {moment(value.date).format("ll")}
              </Text>
            </View>
            <View style={{ marginVertical: 5 }}>
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                Heure:
              </Text>
              <Text
                style={{
                  textAlign: "center",
                  color: ColorTheme.secondary[500],
                  fontWeight: "bold",
                  fontSize: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                {value.time_start_convert}
              </Text>
            </View>
            <View style={{ marginBottom: 10 }}>
              <Button
                onPress={() => submit()}
                title={"Confirmer"}
                style={{ width: "80%" }}
                isLoading={isSending}
              ></Button>
              <Button
                onPress={() => setOpen(false)}
                title={"Annuler"}
                style={{
                  width: "80%",
                  backgroundColor: "white",
                  borderColor: ColorTheme.secondary[500],
                  borderWidth: 2,
                }}
                textStyle={{ color: "black" }}
                disabled={isSending}
              ></Button>
            </View>
          </View>
        </View>
      </ModalComponent>
    </ScrollView>
  );
}
