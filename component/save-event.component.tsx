import { SetFirstLatterToUpper } from "../utils/function/string.function";
import { useCallback, useState } from "react";
import { EventTypeEnum } from "../enum/event-type.enum";
import { objectIsEmpty } from "../Rethinktecture/functions/object.function";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  GET_RESOURCE_REQUEST,
  addResource,
} from "../Store/reducers/action";
import CalendrierComponent from "./calendrier.component";
import { useDispatch, useSelector } from "react-redux";
import { ReducerEnum } from "../enum/reducer.enum";
import { Can } from "../context/ability.context";
import { Action } from "../enum/actions.enum";
import { SubjectEnum } from "../enum/subject.enum";
import { useNotification } from "../hooks/notifcaition.hooks";
import moment from "moment";
import Animated, { FadeInUp } from "react-native-reanimated";
import {
  CancerColUterusEvent,
  CanserProstate,
  CanserSeinEvent,
  Events,
  eventLabel,
} from "../utils/constant/event-label.constant";
import { EventInterface } from "../interface/event.interface";
import { Pressable, Text, View } from "react-native";
import { ColorTheme } from "../theme/color.theme";
import Button from "./button.component";

export default function SaveEventComponent({
  currentDate,
  setOpen,
  withCalendar,
}) {
  const { fetchData } = useRequest();
  const [isLoading, setIsLoading] = useState({});
  const [date, setDate] = useState();
  const user = useSelector((state: any) => state.user);
  const regle = useSelector((state: any) => state.regle);
  const palpation = useSelector((state: any) => state.palpation);
  const depistage = useSelector((state: any) => state.depistage);
  const [currentEvent, setCurrentEvent] = useState<EventInterface>();
  const pasProstate = useSelector((state: any) => state.pasProstate);
  const echoggraphie = useSelector((state: any) => state.echoggraphie);
  const urologie = useSelector((state: any) => state.urologie);
  const rapport = useSelector((state: any) => state.rapport);
  const autoHPV = useSelector((state: any) => state.autoHPV);
  const inspectionVisuelle = useSelector(
    (state: any) => state.inspectionVisuelle
  );
  const frottis = useSelector((state: any) => state.frottis);
  const dispatch = useDispatch();
  const { createAlertNotifcation } = useNotification();
  const fetchRequest = useCallback(async (uri: string, query?: object) => {
    const { error, data } = await fetchData({
      type: GET_RESOURCE_REQUEST,
      uri: uri,
      payload: { query },
    });
    if (error.code == -1) return data;
  }, []);
  const handleDataWithCalendarClick = useCallback(
    (date: string) => {
      setDate(date);
      handleDateClickSubmit(currentEvent, date);
    },
    [date, currentEvent]
  );
  const handleEventWithCalendarClick = useCallback(
    (event: EventInterface) => {
      setCurrentEvent(event);
    },
    [currentEvent]
  );
  const handleDateClick = useCallback(
    (date: Date) => {
      if (date > new Date()) {
        createAlertNotifcation({
          title: "Alerte",
          description: "Impossible d'enregistrer pour une date future.",
          status: "info",
        });
        return;
      }
      setDate(date);
    },
    [date, createAlertNotifcation]
  );
  const handleDateClickSubmit = useCallback(
    async (event: EventInterface, dateEvent?: Date) => {
      setIsLoading({ [event.type]: true });
      const uri = event.uri;
      if (!uri) {
        setOpen(false);
        return;
      }
      const dataFetch = {
        date: moment(dateEvent || date || currentDate).format("YYYY-MM-DD"),
      };
      if (event.type == EventTypeEnum.Mammographie) dataFetch.type = 2;
      if (event.type == EventTypeEnum.Depistage) dataFetch.type = 1;
      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        payload: dataFetch,
        uri,
      });
      setIsLoading({});
      if (error.code == -1) {
        createAlertNotifcation({
          title: "Info",
          description: `${
            eventLabel[event.type]
          } a été enregistrée avec succès`,
          status: "success",
          placement: "top",
        });
        setOpen(false);
        const eventData = {
          [EventTypeEnum.Palpation]: palpation.data.data || [],
          [EventTypeEnum.Regle]: regle.data.data || [],
          [EventTypeEnum.Depistage]: depistage.data.data || [],
          [EventTypeEnum.Mammographie]: depistage.data.data || [],
          [EventTypeEnum.Urologie]: urologie.data.data || [],
          [EventTypeEnum.Echoggraphie]: echoggraphie.data.data || [],
          [EventTypeEnum.PSA]: pasProstate.data.data || [],
          [EventTypeEnum.Rapport]: rapport.data.data || [],
          [EventTypeEnum.AutoHPV]: autoHPV.data.data || [],
          [EventTypeEnum.InspectionVisuelle]:
            inspectionVisuelle.data.data || [],
          [EventTypeEnum.Frottis]: frottis.data.data || [],
        };
        const elt = eventData[event.type];
        if (elt) {
          dispatch(
            addResource(event.reducer || event.type, {
              data: [...elt, data.data],
            })
          );
        }

        const [quizz, palpationData] = await Promise.all(
          EventTypeEnum.Regle == event.type
            ? [
                fetchRequest("v1/auth/last-quizzes"),
                fetchRequest("v1/web/cancer/palpations"),
              ]
            : [fetchRequest("v1/auth/last-quizzes")]
        );
        if (quizz) dispatch(addResource(ReducerEnum.Quizzes, quizz));
        if (palpationData)
          dispatch(addResource(ReducerEnum.Palpation, palpationData));
      } else if (error.code == 409)
        createAlertNotifcation({
          title: "Une erreur est survenue",
          description:
            "Date invalide. La date de l'auto-palpation ne doit pas être inférieure à la date des règles.",
          status: "error",
        });
      else if (error.code == 400)
        createAlertNotifcation({
          title: "Une erreur est survenue",
          description: "Impossible d'enregistrer pour une date future.",
          status: "error",
        });
      else
        createAlertNotifcation({
          title: "Une erreur est survenue",
          description: "Une erreur s'est produite. Veillez-réessayer",
          status: "error",
        });
    },
    [currentDate, isLoading, date]
  );
  return (
    <View
      style={{
        flex: 1,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {withCalendar && currentEvent && (
        <View style={{ width: "100%" }}>
          <Animated.View entering={FadeInUp}>
            <View
              style={{ alignSelf: "center", marginVertical: 10, width: "85%" }}
            >
              <CalendrierComponent
                initialDate={date || currentDate}
                handleDateClick={
                  withCalendar ? handleDataWithCalendarClick : handleDateClick
                }
              ></CalendrierComponent>
            </View>
          </Animated.View>
        </View>
      )}
      <View
        style={{
          width: "90%",
          paddingVertical: 10,
          backgroundColor: "white",
          borderRadius: 5,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            color: ColorTheme.secondary[500],
            fontSize: 18,
          }}
        >
          {SetFirstLatterToUpper(moment(date || currentDate).format("ddd"))}
          {moment(date || currentDate).format("ll")}
        </Text>
        <Text
          style={{
            marginVertical: 5,
            color: ColorTheme.primary[500],
            textAlign: "center",
            fontSize: 18,
            fontFamily: "roboto-slab",
          }}
        >
          Que souhaitez-vous enregistrer ?
        </Text>
        {Object.values(Events).map((item) => (
          <Can I={Action.Read} a={item.label}>
            {Object.values(item.event).map((item) =>
              item.subject ? (
                <Can I={Action.Read} key={item.label} a={item.subject}>
                  <Button
                    title={item.text}
                    style={{ width: "85%", backgroundColor: "gainsboro" }}
                    textStyle={{ color: "black" }}
                    onPress={() =>
                      withCalendar
                        ? handleEventWithCalendarClick(item)
                        : handleDateClickSubmit(item)
                    }
                    disabled={
                      !objectIsEmpty(isLoading) && !isLoading[item.type]
                    }
                    isLoading={isLoading[item.type]}
                    loadingIndicatorColor={"black"}
                  ></Button>
                </Can>
              ) : (
                <Button
                  title={item.text}
                  style={{ width: "85%", backgroundColor: "gainsboro" }}
                  textStyle={{ color: "black" }}
                  onPress={() =>
                    withCalendar
                      ? handleEventWithCalendarClick(item)
                      : handleDateClickSubmit(item)
                  }
                  disabled={!objectIsEmpty(isLoading) && !isLoading[item.type]}
                  isLoading={isLoading[item.type]}
                  loadingIndicatorColor={"black"}
                ></Button>
                // <Pressable
                //   style={{
                //     marginTop: 20,
                //     width: "85%",
                //     borderRadius: 15,
                //     backgroundColor: "gainsboro",
                //     paddingVertical: 7,
                //     alignSelf: "center",
                //   }}
                //   disabled={!objectIsEmpty(isLoading) && !isLoading[item.type]}
                //   onPress={() =>
                //     withCalendar
                //       ? handleEventWithCalendarClick(item)
                //       : handleDateClickSubmit(item)
                //   }
                // >
                //   <Text
                //     style={{
                //       color: "black",
                //       textAlign: "center",
                //       fontSize: 15,
                //       fontFamily: "roboto-slab",
                //     }}
                //   >
                //     {item.text}
                //   </Text>
                // </Pressable>
                // <Button
                //   w={"80%"}
                //   alignSelf={"center"}
                //   borderRadius={75}
                //   isLoading={isLoading[item.type]}
                //   disabled={!objectIsEmpty(isLoading) && !isLoading[item.type]}
                //   my={1}
                //   variant={"ghost"}
                //   onPress={() =>
                //     withCalendar
                //       ? handleEventWithCalendarClick(item)
                //       : handleDateClickSubmit(item)
                //   }
                //   bg={"gray.200"}
                //   colorScheme={"secondary"}
                // >
                //   <Text>{item.text}</Text>
                // </Button>
              )
            )}
          </Can>
        ))}
        <Pressable
          style={{ alignSelf: "center", marginVertical: 15 }}
          onPress={() => setOpen(false)}
        >
          <Text style={{ fontFamily: "roboto-slab" }}>Fermer</Text>
        </Pressable>
      </View>
    </View>
  );
}
