import { Entypo } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import moment from "moment";
import { useCallback, useContext, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import GlobalCalendrierComponent from "../../component/global-calendrier.component";
import Indicator from "../../component/indicator.compotent";
import ModalComponent from "../../component/modal-component/modal-component";
import ProfileHeaderComponent from "../../component/profile-header.component";
import SaveEventComponent from "../../component/save-event.component";
import { AbilityContext, Can } from "../../context/ability.context";
import { Action } from "../../enum/actions.enum";
import { EventTypeEnum } from "../../enum/event-type.enum";
import { SubjectEnum } from "../../enum/subject.enum";
import { useNotification } from "../../hooks/notifcaition.hooks";
import Mtcalc from "../../screen/methode-calcul";
import { ColorTheme } from "../../theme/color.theme";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function CalendrierScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [saveEventWithCalendar, setSaveEventWithCalendar] = useState(false);
  const { createAlertNotifcation } = useNotification();
  const regle = useSelector((state: any) => state.regle);
  const depistage = useSelector((state: any) => state.depistage);
  const palpation = useSelector((state: any) => state.palpation);
  const pasProstate = useSelector((state: any) => state.pasProstate);
  const echoggraphie = useSelector((state: any) => state.echoggraphie);
  const urologie = useSelector((state: any) => state.urologie);
  const user = useSelector((state: any) => state.user);
  const ability = useContext(AbilityContext);
  const rapport = useSelector((state: any) => state.rapport);
  const [initialDate, setInitialDate] = useState(new Date());
  const autoHPV = useSelector((state: any) => state.autoHPV);
  const inspectionVisuelle = useSelector(
    (state: any) => state.inspectionVisuelle
  );
  const frottis = useSelector((state: any) => state.frottis);
  const onInitialDataChange = useCallback((date) => {
    setInitialDate(date);
  }, []);
  const handleCalendrierOnClick = useCallback((date: object) => {
    if (new Date(date.dateString) > new Date()) {
      createAlertNotifcation({
        title: "Alerte",
        description: "Impossible d'enregistrer pour une date future.",
        status: "info",
      });
      return;
    }
    setModalVisible(true);
    setCurrentDate(date.dateString);
    setSaveEventWithCalendar(false);
  }, []);

  //definition des couleurs
  const eventStyle = useMemo(() => {
    return {
      [EventTypeEnum.Palpation]: {
        selected: true,
        selectedColor: ColorTheme.primary[500],
      },
      [EventTypeEnum.Regle]: {
        selected: true,
        selectedColor: ColorTheme.secondary[500],
      },
      [EventTypeEnum.Mammographie]: {
        selected: true,
        selectedColor: "#ec4899",
      },
      [EventTypeEnum.Depistage]: {
        selected: true,
        selectedColor: "#71717a",
      },
      [EventTypeEnum.Rapport]: {
        selected: true,
        selectedColor: ColorTheme.primary[500],
      },
      [EventTypeEnum.RendezVous]: {
        selected: true,
        selectedColor: "#71717a",
      },
      [EventTypeEnum.PSA]: {
        selected: true,
        selectedColor: ColorTheme.primary[300],
      },
      [EventTypeEnum.Echoggraphie]: {
        selected: true,
        selectedColor: ColorTheme.secondary[300],
      },
      [EventTypeEnum.Urologie]: {
        selected: true,
        selectedColor: "#00AAFF",
      },
      [EventTypeEnum.AutoHPV]: {
        selectedColor: "#00AAFF",
        selected: true,
      },
      [EventTypeEnum.InspectionVisuelle]: {
        selectedColor: ColorTheme.secondary[500],
        selected: true,
      },
      [EventTypeEnum.Frottis]: {
        selectedColor: ColorTheme.primary[500],
        selected: true,
      },
    };
  }, []);
  //affichage sur le calendrier des dates
  const markedDate = useMemo(() => {
    const data = {};
    if (ability.can(Action.Read, SubjectEnum.CancerSein)) {
      for (let element of regle.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Regle];
        data[moment(element.next_date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Regle];
        data[moment(element.date_palpation_start).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Palpation];
      }
      for (let element of palpation.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Palpation];
      }
      for (let element of depistage.data?.data || []) {
        if (element.type_id == 1) {
          data[moment(element.date).format("YYYY-MM-DD")] =
            eventStyle[EventTypeEnum.Depistage];
          data[moment(element.next_date).format("YYYY-MM-DD")] =
            eventStyle[EventTypeEnum.Depistage];
        } else {
          data[moment(element.date).format("YYYY-MM-DD")] =
            eventStyle[EventTypeEnum.Mammographie];
          data[moment(element.next_date).format("YYYY-MM-DD")] =
            eventStyle[EventTypeEnum.Mammographie];
        }
      }
    } else if (ability.can(Action.Read, SubjectEnum.CancerProstate)) {
      for (let element of pasProstate.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.PSA];
        data[moment(element.next_date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.PSA];
      }
      for (let element of echoggraphie.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Echoggraphie];
        data[moment(element.next_date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Echoggraphie];
      }
      for (let element of urologie.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Urologie];
        data[moment(element.next_date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Urologie];
      }
    } else if (ability.can(Action.Read, SubjectEnum.CancerColUlterus)) {
      console.log("lmm");
      console.log("autoHPV :", frottis.data);
      for (let element of autoHPV.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.AutoHPV];
        data[moment(element.next_date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.AutoHPV];
      }
      for (let element of inspectionVisuelle.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.InspectionVisuelle];
        data[moment(element.next_date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.InspectionVisuelle];
      }
      for (let element of frottis.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Frottis];
        data[moment(element.next_date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Frottis];
      }
    } else if (ability.can(Action.Read, SubjectEnum.CancerRectum)) {
      for (let element of depistage.data?.data || []) {
        data[moment(element.date).format("YYYY-MM-DD")] =
          eventStyle[EventTypeEnum.Depistage];
      }
    }
    return data;
  }, [
    regle,
    depistage,
    palpation,
    rapport,
    urologie,
    echoggraphie,
    user.data.type,
    autoHPV,
    frottis,
    inspectionVisuelle,
  ]);

  return (
    <ScrollView
      style={{
        flex: 1,
        width: "100%",
        backgroundColor: ColorTheme.primary[100],
      }}
    >
      <ProfileHeaderComponent></ProfileHeaderComponent>
      <Can I={Action.Read} a={SubjectEnum.calcule}>
        <View style={{ marginVertical: 15 }}>
          <Indicator></Indicator>
          <Mtcalc></Mtcalc>
        </View>
      </Can>

      <Can I={Action.Read} a={SubjectEnum.Calendrier}>
        <View
          style={{
            width: "85%",
            borderRadius: 15,
            overflow: "hidden",
            alignSelf: "center",
            marginTop: 5,
            backgroundColor: "white",
          }}
        >
          <GlobalCalendrierComponent
            handleCalendrierOnClick={handleCalendrierOnClick}
            initialDate={initialDate}
            markedDate={markedDate}
            onInitialDataChange={onInitialDataChange}
          ></GlobalCalendrierComponent>
          <TouchableOpacity
            style={{
              marginTop: 20,
              width: "70%",
              borderRadius: 15,
              backgroundColor: ColorTheme.secondary[500],
              paddingVertical: 7,
              alignSelf: "center",
              marginBottom: 10,
            }}
            onPress={() => {
              setModalVisible(true);
              setSaveEventWithCalendar(true);
              setCurrentDate(new Date());
            }}
          >
            <Text
              style={{
                color: "white",
                textAlign: "center",
                fontSize: 15,

                fontFamily: "roboto-slab",
              }}
            >
              Enregistrer
            </Text>
          </TouchableOpacity>
        </View>
      </Can>

      <Can I={Action.Read} a={SubjectEnum.RendezVous}>
        <Pressable
          style={{
            width: "85%",
            alignSelf: "center",
            borderRadius: 5,
            overflow: "hidden",
            marginVertical: 10,
            minHeight: 145,
            backgroundColor: "#fecaca",
          }}
          onPress={() =>
            navigation.navigate(ScreenName.CalendrierStack, {
              screen: ScreenName.RendezVous,
            })
          }
        >
          <LinearGradient
            colors={[ColorTheme.primary[500], ColorTheme.primary[400]]}
            style={{ flex: 1 }}
            end={{ x: 1, y: 0.8 }}
            start={{ x: 0.1, y: 0.6 }}
          >
            <View
              style={{
                padding: 15,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ fontSize: 20, color: "white" }}>
                Mes rendez-vous
              </Text>
              <Entypo name="chevron-small-right" size={35} color="white" />
            </View>
            <Text
              style={{
                color: "white",
                fontSize: 15,
                marginBottom: 5,
                marginHorizontal: 15,
              }}
            >
              Cet espace vous permet de prendre, modifier et supprimer vos
              rendez-vous
            </Text>
          </LinearGradient>
        </Pressable>
      </Can>
      <Can I={Action.Read} a={SubjectEnum.centreFemme}>
        <Pressable
          style={{
            width: "85%",
            alignSelf: "center",
            borderRadius: 5,
            overflow: "hidden",
            marginVertical: 10,
            minHeight: 145,
            backgroundColor: "#fecaca",
          }}
          onPress={() =>
            navigation.navigate(ScreenName.CalendrierStack, {
              screen: ScreenName.Centre,
            })
          }
        >
          <LinearGradient
            colors={["#FA6E9C", "#CB3C6B"]}
            style={{ flex: 1 }}
            end={{ x: 1, y: 0.8 }}
            start={{ x: 0.1, y: 0.6 }}
          >
            <View
              style={{
                padding: 15,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ fontSize: 20, color: "white" }}>
                Centre de mammographie
              </Text>
              <Entypo name="chevron-small-right" size={35} color="white" />
            </View>
            <Text
              style={{
                color: "white",
                fontSize: 15,
                marginBottom: 5,
                marginHorizontal: 15,
              }}
            >
              Vous trouverez ici des centres de mammographie classés par zone
            </Text>
          </LinearGradient>
        </Pressable>
      </Can>

      <Can I={Action.Read} a={SubjectEnum.centreHome}>
        <Pressable
          style={{
            width: "85%",
            alignSelf: "center",
            borderRadius: 5,
            overflow: "hidden",
            marginVertical: 10,
            minHeight: 145,
            backgroundColor: "#fecaca",
          }}
          onPress={() =>
            navigation.navigate(ScreenName.CalendrierStack, {
              screen: ScreenName.CentreEuro,
            })
          }
        >
          <LinearGradient
            colors={[ColorTheme.secondary[10], ColorTheme.secondary[11]]}
            style={{ flex: 1 }}
            end={{ x: 1, y: 0.8 }}
            start={{ x: 0.1, y: 0.6 }}
          >
            <View
              style={{
                padding: 15,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ fontSize: 20, color: "white" }}>
                Centre d'urologie
              </Text>
              <Entypo name="chevron-small-right" size={35} color="white" />
            </View>
            <Text
              style={{
                color: "white",
                fontSize: 15,
                marginBottom: 5,
                marginHorizontal: 15,
              }}
            >
              Vous trouverez ici des centres d' urologie classés par zone{" "}
            </Text>
          </LinearGradient>
        </Pressable>
      </Can>

      <ModalComponent open={modalVisible} setOpen={setModalVisible}>
        <SaveEventComponent
          currentDate={currentDate}
          withCalendar={saveEventWithCalendar}
          setOpen={setModalVisible}
        ></SaveEventComponent>
      </ModalComponent>
    </ScrollView>
  );
}
