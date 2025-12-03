import Button from "@/component/button.component";
import { eventLabel } from "@/utils/constant/event-label.constant";
import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import { useCallback, useContext, useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import { objectIsEmpty } from "../../Rethinktecture/functions/object.function";
import ArticleItemComponent from "../../component/article-item.component";
import CalendrierComponent from "../../component/calendrier.component";
import ConseilItemComponent from "../../component/conseil-item.component";
import ConseilModalComponent from "../../component/conseil-modal.component";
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
import { eventStyle } from "../../utils/constant/event-style.constant";
import { ScreenName } from "../../utils/constant/screen-name.contant";
import { getMin } from "../../utils/function/array.function";

export default function HomeScreen({ isComponent }) {
  const conseil = useSelector((state: any) => state.conseil);
  const article = useSelector((state: any) => state.article);
  const [currentConseil, setCurrentConseil] = useState({});
  const regle = useSelector((state: any) => state.regle);
  const depistage = useSelector((state: any) => state.depistage);
  const palpation = useSelector((state: any) => state.palpation);
  const pasProstate = useSelector((state: any) => state.pasProstate);
  const echoggraphie = useSelector((state: any) => state.echoggraphie);
  const urologie = useSelector((state: any) => state.urologie);
  const rapport = useSelector((state: any) => state.rapport);
  const quizz = useSelector((state: any) => state.quizz);
  const autoHPV = useSelector((state: any) => state.autoHPV);
  const inspectionVisuelle = useSelector(
    (state: any) => state.inspectionVisuelle
  );
  const frottis = useSelector((state: any) => state.frottis);
  const navigation = useNavigation();
  const [modalOpen, setModalOpen] = useState(false);
  const user = useSelector((state: any) => state.user);
  const [saveEventOpen, setSaveEventOpen] = useState(false);
  const [saveEventWithCalendar, setSaveEventWithCalendar] = useState(false);
  const [currentDate, setCurrentDate] = useState<Date>();
  const [calendrierElementStyle, setCalendrierElementStyle] = useState({});
  const [event, setEvent] = useState({}); //pour les events à afficher dans le cercle
  const ability = useContext(AbilityContext);
  const { createAlertNotifcation } = useNotification();
  const handleDateClick = useCallback(
    (date: Date) => {
      setCurrentDate(date);
      setSaveEventWithCalendar(false);
      // alert(date+ "   ..."+new Date() )
      if (date > new Date()) {
        createAlertNotifcation({
          title: "Alerte",
          description: "Impossible d'enregistrer pour une date future.",
          status: "info",
        });
      } else setSaveEventOpen(true);
    },
    [currentDate, saveEventWithCalendar, createAlertNotifcation]
  );

  //Selection de l'event prochain
  useEffect(() => {
    //  alert(JSON.stringify(inspectionVisuelle.data.data[0].next_date)) 

    let eventArray: any[] = [];
    if (user.data.type == 1)
      eventArray = [
        {
          date: quizz.data?.quizzes?.prochain_palpation,
          type: EventTypeEnum.Palpation,
        },
        {
          date: quizz.data?.quizzes?.prochain_depistage,
          type: EventTypeEnum.Depistage,
        },
        {
          date: quizz.data?.quizzes?.prochain_mamographie,
          type: EventTypeEnum.Mammographie,
        },
      ];
    else if (user.data.type == 2)
      eventArray = [
        {
          date: quizz.data?.prostate_quizzes?.prochain_psa,
          type: EventTypeEnum.PSA,
        },
        {
          date: quizz.data?.prostate_quizzes?.prochain_consultation,
          type: EventTypeEnum.Urologie,
        },
        {
          date: quizz.data?.prostate_quizzes?.prochain_echographie,
          type: EventTypeEnum.Echoggraphie,
        },
      ];
    else if (user.data.type == 3)
      eventArray = [
        {
          date: quizz.data?.cervical_cancer_quizzes?.prochain_auto_test_hpvs,
          type: EventTypeEnum.AutoHPV,
        },
        {
          date: quizz.data?.cervical_cancer_quizzes?.prochain_frottis,
          type: EventTypeEnum.Frottis,
        },
        {
          date: quizz.data?.cervical_cancer_quizzes
            ?.prochain_inspection_visuelles,
          type: EventTypeEnum.InspectionVisuelle,
        },
      ];
    else if (user.data.type == 4)
      eventArray = [
        {
          date: quizz.data?.colorectal_quizzes?.prochain_colorectal,
          type: EventTypeEnum.Depistage,
        },
      ];

    const eventHasMinDate = getMin(eventArray, "date");
    setEvent(eventHasMinDate);
  }, [quizz, user.data.type]);

  //affichage sur le calendrier des dates
  useEffect(() => {
    const data = {};
    console.log("coucou");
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
    setCalendrierElementStyle(data);
  }, [
    regle,
    depistage,
    palpation,
    urologie,
    echoggraphie,
    pasProstate,
    rapport,
    frottis,
    autoHPV,
    inspectionVisuelle,
    user.data.type,
  ]);

  useEffect(() => {
    if (
      !objectIsEmpty(user.data) &&
      (!user.data.birthday || !user.data.sex) &&
      !user.data?.disLout
    ) {
      if (typeof createAlertNotifcation == "function") {
        navigation.navigate(ScreenName.ProfileTab);
        createAlertNotifcation({
          title: "Info",
          status: "info",
          description:
            "Les champs suivants sont requis: date de naissance et sexe",
        });
      }
    }
  }, [createAlertNotifcation, user.data]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: ColorTheme.primary[100] }}>
      {!isComponent && <ProfileHeaderComponent></ProfileHeaderComponent>}
      <Can I={Action.Read} a={SubjectEnum.Calendrier}>
        <View style={{ alignSelf: "center", marginVertical: 10, width: "85%" }}>
          <CalendrierComponent
            handleDateClick={handleDateClick}
            dateItemStyle={calendrierElementStyle}
          ></CalendrierComponent>
        </View>
      </Can>
      <Can I={Action.Read} a={SubjectEnum.Calendrier}>
        <Indicator></Indicator>
        <Can I={Action.Read} a={SubjectEnum.calcule}>
          <Mtcalc></Mtcalc>
        </Can>
      </Can>




















      <Can I={Action.Read} a={SubjectEnum.CancerSein}>
        <View style={{ marginTop: 20 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              alignItems: "center",
            }}
          >
            {/* === 1. Cercle autopalpation === */}
            <View style={{ alignItems: "center", marginRight: 20 }}>
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>


              </Text>
              <View
                style={{
                  backgroundColor: "#F8BBD0", // rose clair
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10
                }}
              >
                <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}>
                  Donnée {eventLabel[EventTypeEnum.Palpation] || ""} :
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: ability.can(Action.Read, SubjectEnum.Palpation)
                      ? "white"
                      : "black",
                    textAlign: "center",
                  }}
                >

                  {
                    regle?.data?.data?.[0]?.date_palpation_start
                      ? moment(new Date(regle.data.data[0].date_palpation_start))
                        .fromNow()
                        .replace("il y a", "en retard de")
                      : "Non à jour"
                  }
                </Text>

              </View>

              <TouchableOpacity
                onPress={() => {
                  setSaveEventOpen(true);
                  setSaveEventWithCalendar(true);
                  setCurrentDate(new Date());
                }}
                style={{
                  marginTop: 8,
                  backgroundColor: "#FC9922",
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ fontSize: 11, color: "white" }}>
                  Renseigner la date
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  // action pour enregistrer la date
                }}
                style={{
                  marginTop: 8,

                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ fontSize: 11, color: "white" }}>

                </Text>
              </TouchableOpacity>
            </View>

            {/* === 2. Cercle consultation === */}
            <Can I={Action.Read} a={SubjectEnum.Depistage}>
              <View style={{ alignItems: "center", marginRight: 20 }}>
                <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>

                </Text>

                <View
                  style={{
                    backgroundColor: "#E91E63", // rose fuchsia
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 60,
                    width: 120,
                    height: 120,
                    elevation: 3,
                    padding: 10

                  }}
                >
                  <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}>Donnée {eventLabel[EventTypeEnum.Depistage] || ""} :</Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: ability.can(Action.Read, SubjectEnum.Depistage)
                        ? "white"
                        : "black",
                      textAlign: "center",
                    }}
                  >
                    {
                      depistage?.data?.data?.[0]?.next_date
                        ? moment(depistage?.data?.data[0]?.next_date)
                          .fromNow()
                          .replace("il y a", "en retard de")
                        : "Non à jour"
                    }
                  </Text>
                </View>

                <View style={{ marginTop: 8, width: 160 }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate(ScreenName.CalendrierStack, {
                      screen: ScreenName.PrendreRendezVousScreen,
                    })
                    }
                    style={{
                      backgroundColor: "#00523A",
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 6,
                      marginBottom: 6,
                    }}
                  >
                    <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                      Faire un dépistage
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      setSaveEventOpen(true);
                      setSaveEventWithCalendar(true);
                      setCurrentDate(new Date());
                    }}
                    style={{
                      backgroundColor: "#FC9922",
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                      Mettre à jour la date
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Can>


            {/* === 3. Cercle mammographie === */}
            <Can I={Action.Read} a={SubjectEnum.Mammogaphie}>
              <View style={{ alignItems: "center", marginRight: 20 }} >
                <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>

                </Text>

                <View
                  style={{
                    backgroundColor: "#F06292", // autre nuance de rose
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 60,
                    width: 120,
                    height: 120,
                    elevation: 3,
                    padding: 10
                  }}
                >
                  <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}> Donnée {eventLabel[EventTypeEnum.Mammographie] || ""} :</Text>

                  <Text
                    style={{
                      fontSize: 12,
                      color: ability.can(Action.Read, SubjectEnum.Mammogaphie)
                        ? "white"
                        : "white",
                      textAlign: "center",
                    }}
                  >
                    {
                      depistage?.data?.data?.[0]?.next_date
                        ? moment(depistage?.data?.data[0]?.next_date)
                          .fromNow()
                          .replace("il y a", "en retard de")
                        : "Non à jour"
                    }
                  </Text>
                </View>

                <View style={{ marginTop: 8, width: 160 }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate(ScreenName.CalendrierStack, {
                      screen: ScreenName.PrendreRendezVousScreen,
                    })
                    }
                    style={{
                      backgroundColor: "#00523A",
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 6,
                      marginBottom: 6,
                    }}
                  >
                    <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                      Faire une mammographie
                    </Text>

                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      setSaveEventOpen(true);
                      setSaveEventWithCalendar(true);
                      setCurrentDate(new Date());
                    }}
                    style={{
                      backgroundColor: "#FC9922",
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                      Mettre à jour la date
                    </Text>
                  </TouchableOpacity>
                </View>
              </View></Can>
          </ScrollView>
        </View>
      </Can>








      <Can I={Action.Read} a={SubjectEnum.CancerColUlterus}>
        <View style={{ marginTop: 20 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              alignItems: "center",
            }}
          >
            {/* === 1. Cercle autopalpation === */}
            <View style={{ alignItems: "center", marginRight: 20 }}>
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>


              </Text>
              <View
                style={{
                  backgroundColor: "#7F00FF", // rose clair
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10
                }}
              >
                <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}>
                  Donnée {eventLabel[EventTypeEnum.AutoHPV] || ""} :
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: ability.can(Action.Read, SubjectEnum.AutoHPV)
                      ? "white"
                      : "black",
                    textAlign: "center",
                  }}
                >

                  {
                    autoHPV?.data?.data?.[0]?.next_date
                      ? moment(new Date(autoHPV.data?.data[0]?.next_date))
                        .fromNow()
                        .replace("il y a", "en retard de")
                      : "Non à jour"
                  }
                </Text>

              </View>

              <TouchableOpacity
                onPress={() => {
                  setSaveEventOpen(true);
                  setSaveEventWithCalendar(true);
                  setCurrentDate(new Date());
                }}
                style={{
                  marginTop: 8,
                  backgroundColor: "#FC9922",
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ fontSize: 11, color: "white" }}>
                  Renseigner la date
                </Text>
              </TouchableOpacity>
              {/* 
              <TouchableOpacity
                onPress={() => {
                  
                }}
                style={{
                  marginTop: 8,

                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ fontSize: 11, color: "white" }}>

                </Text>
              </TouchableOpacity> */}
            </View>

            {/* === 2. Cercle consultation === */}

            <View style={{ alignItems: "center", marginRight: 20 }}>
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>

              </Text>

              <View
                style={{
                  backgroundColor: "#B266FF", // rose fuchsia
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10

                }}
              >
                <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}>Donnée {eventLabel[EventTypeEnum.Frottis] || ""} :</Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: ability.can(Action.Read, SubjectEnum.Frottis)
                      ? "white"
                      : "black",
                    textAlign: "center",
                  }}
                >
                  {
                    frottis?.data?.data?.[0]?.next_date
                      ? moment(frottis?.data?.data[0]?.next_date)
                        .fromNow()
                        .replace("il y a", "en retard de")
                      : "Non à jour"
                  }
                </Text>
              </View>

              <View style={{ marginTop: 8, width: 160 }}>
                {/* <TouchableOpacity
                    onPress={() => navigation.navigate(ScreenName.CalendrierStack, {
                      screen: ScreenName.PrendreRendezVousScreen,
                    })
                    }
                    style={{
                      backgroundColor: "#00523A",
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 6,
                      marginBottom: 6,
                    }}
                  >
                    <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                      Faire un dépistage
                    </Text>
                  </TouchableOpacity> */}

                <TouchableOpacity
                  onPress={() => {
                    setSaveEventOpen(true);
                    setSaveEventWithCalendar(true);
                    setCurrentDate(new Date());
                  }}
                  style={{
                    backgroundColor: "#FC9922",
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 6,
                  }}
                >
                  <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                    Mettre à jour la date
                  </Text>
                </TouchableOpacity>
              </View>
            </View>





            <View style={{ alignItems: "center", marginRight: 20 }} >
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>

              </Text>

              <View
                style={{
                  backgroundColor: "#4B0082", // autre nuance de rose
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10
                }}
              >
                <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}> Donnée {eventLabel[EventTypeEnum.InspectionVisuelle] || ""} :</Text>

                <Text
                  style={{
                    fontSize: 12,
                    color: ability.can(Action.Read, SubjectEnum.Mammogaphie)
                      ? "white"
                      : "white",
                    textAlign: "center",
                  }}
                >
                  {
                    inspectionVisuelle?.data?.data?.[0]?.next_date
                      ? moment(inspectionVisuelle?.data?.data[0]?.next_date)
                        .fromNow()
                        .replace("il y a", "en retard de")
                      : "Non à jour"
                  }
                </Text>
              </View>

              <View style={{ marginTop: 8, width: 160 }}>


                <TouchableOpacity
                  onPress={() => {
                    setSaveEventOpen(true);
                    setSaveEventWithCalendar(true);
                    setCurrentDate(new Date());
                  }}
                  style={{
                    backgroundColor: "#FC9922",
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 6,
                  }}
                >
                  <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                    Mettre à jour la date
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </Can>



































      <Can I={Action.Read} a={SubjectEnum.CancerProstate}>
        <View style={{ marginTop: 20 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              alignItems: "center",
            }}
          >
            {/* === 1. Cercle autopalpation === */}
            <View style={{ alignItems: "center", marginRight: 20 }}>
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>


              </Text>
              <View
                style={{
                  backgroundColor: "#007BFF", // rose clair
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10
                }}
              >
                <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}>
                  Donnée {eventLabel[EventTypeEnum.PSA] || ""} :
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: ability.can(Action.Read, SubjectEnum.CancerProstate)
                      ? "white"
                      : "black",
                    textAlign: "center",
                  }}
                >

                  {
                    pasProstate?.data?.data?.[0]?.next_date
                      ? moment(new Date(pasProstate.data?.data[0]?.next_date))
                        .fromNow()
                        .replace("il y a", "en retard de")
                      : "Non à jour"
                  }
                </Text>

              </View>

              <TouchableOpacity
                onPress={() => {
                  setSaveEventOpen(true);
                  setSaveEventWithCalendar(true);
                  setCurrentDate(new Date());
                }}
                style={{
                  marginTop: 8,
                  backgroundColor: "#FC9922",
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ fontSize: 11, color: "white" }}>
                  Renseigner la date
                </Text>
              </TouchableOpacity>

            </View>
            <View style={{ alignItems: "center", marginRight: 20 }}>
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>

              </Text>

              <View
                style={{
                  backgroundColor: "#66B2FF", // rose fuchsia
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10

                }}
              >
                <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}>Donnée {eventLabel[EventTypeEnum.Urologie] || ""} :</Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: ability.can(Action.Read, SubjectEnum.CancerProstate)
                      ? "white"
                      : "black",
                    textAlign: "center",
                  }}
                >
                  {
                    urologie?.data?.data?.[0]?.next_date
                      ? moment(urologie?.data?.data[0]?.next_date)
                        .fromNow()
                        .replace("il y a", "en retard de")
                      : "Non à jour"
                  }
                </Text>
              </View>

              <View style={{ marginTop: 8, width: 160 }}>

                <TouchableOpacity
                  onPress={() => {
                    setSaveEventOpen(true);
                    setSaveEventWithCalendar(true);
                    setCurrentDate(new Date());
                  }}
                  style={{
                    backgroundColor: "#FC9922",
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 6,
                  }}
                >
                  <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                    Mettre à jour la date
                  </Text>
                </TouchableOpacity>
              </View>
            </View>



            {/* === 3. Cercle mammographie === */}

            <View style={{ alignItems: "center", marginRight: 20 }} >
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>

              </Text>

              <View
                style={{
                  backgroundColor: "#003C8F", // autre nuance de rose
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10
                }}
              >
                <Text style={{ fontSize: 12, color: "white", textAlign: "center" }}> Donnée {eventLabel[EventTypeEnum.Echoggraphie] || ""} :</Text>

                <Text
                  style={{
                    fontSize: 12,
                    color: ability.can(Action.Read, SubjectEnum.CancerProstate)
                      ? "white"
                      : "white",
                    textAlign: "center",
                  }}
                >
                  {
                    echoggraphie?.data?.data?.[0]?.next_date
                      ? moment(echoggraphie?.data?.data[0]?.next_date)
                        .fromNow()
                        .replace("il y a", "en retard de")
                      : "Non à jour"
                  }
                </Text>
              </View>

              <View style={{ marginTop: 8, width: 160 }}>

                <TouchableOpacity
                  onPress={() => {
                    setSaveEventOpen(true);
                    setSaveEventWithCalendar(true);
                    setCurrentDate(new Date());
                  }}
                  style={{
                    backgroundColor: "#FC9922",
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 6,
                  }}
                >
                  <Text style={{ fontSize: 11, color: "white", textAlign: "center" }}>
                    Mettre à jour la date
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </Can>


















      <Can I={Action.Read} a={SubjectEnum.CancerRectum}>
        <View
          style={{
            flex: 1,
            marginTop: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ScrollView
            contentContainerStyle={{
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 20,
            }}
            showsVerticalScrollIndicator={false}
          >
            {/* === Cercle centré === */}
            <View style={{ alignItems: "center" }}>
              <Text style={{ marginBottom: 6, fontSize: 12, fontWeight: "600" }}>
                {/* Ton titre ici si besoin */}
              </Text>

              <View
                style={{
                  backgroundColor: "#00FF00",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 60,
                  width: 120,
                  height: 120,
                  elevation: 3,
                  padding: 10,
                }}
              >
                <Text style={{ fontSize: 12, color: "black", textAlign: "center" }}>
                  Donnée {eventLabel[event?.type] || ""} :
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: "black",
                    textAlign: "center",
                  }}
                >
                  {event?.date
                    ? moment(event?.date).fromNow().replace("il y a", "en retard de")
                    : "Non renseigné"}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  setSaveEventOpen(true);
                  setSaveEventWithCalendar(true);
                  setCurrentDate(new Date());
                }}
                style={{
                  marginTop: 8,
                  backgroundColor: "#FC9922",
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ fontSize: 11, color: "white" }}>
                  Renseigner la date
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Can>










      {/* Gros cercle pour tous les cas sauf Cancer du sein */}
      {!isComponent &&
        !objectIsEmpty(event) &&
        event.date &&
        !ability.can(Action.Read, SubjectEnum.CancerSein) &&
        !ability.can(Action.Read, SubjectEnum.CancerProstate) &&
        !ability.can(Action.Read, SubjectEnum.CancerRectum) &&
        !ability.can(Action.Read, SubjectEnum.CancerColUlterus) && (
          <Can I={Action.Read} a={SubjectEnum.Calendrier}>
            <View
              style={{
                backgroundColor:
                  new Date(event.date) < new Date()
                    ? "#f87171"
                    : ability.can(Action.Read, SubjectEnum.CancerProstate)
                      ? "#00AAFF"
                      : "white",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 150,
                alignSelf: "center",
                marginTop: 10,
                width: 280,
                height: 280,
                elevation: 5,
              }}
            >
              <Text
                style={{
                  fontSize: 25,
                  color: ability.can(Action.Read, SubjectEnum.CancerProstate)
                    ? "white"
                    : "primary.500",
                }}
              >
                {eventLabel[event.type] || ""}
              </Text>

              <Text
                style={{
                  fontSize: 25,
                  color: ability.can(Action.Read, SubjectEnum.CancerProstate)
                    ? "white"
                    : "black",
                  textAlign: "center",
                }}
              >
                {event.date
                  ? moment(event.date).fromNow().replace("il y a", "en retard de")
                  : "Non renseigné"}
              </Text>

              <Button
                title={"Enregistrer"}
                onPress={() => {
                  setSaveEventOpen(true);
                  setSaveEventWithCalendar(true);
                  setCurrentDate(new Date());
                }}
                style={{ width: "50%" }}
              />
            </View>
          </Can>
        )}







      <Can I={Action.Read} a={SubjectEnum.CancerColUlterus}>
        <View style={{ padding: 20 }} padding={10}>
          <Text style={{ textAlign: "center" }}>
            Le saviez-vous ? : Le CNRAO est le seul hôpital public qui possède
            l’auto-test HPV pour le dépistage du cancer du col de l’utérus.
          </Text>
        </View>
      </Can>
      {!isComponent && (
        <View style={{ marginTop: 5 }} mt={2}>
          <Text
            style={{
              marginLeft: 5,
              fontSize: 25,
              color: ColorTheme.primary[500],
            }}
          >
            Conseils
          </Text>
          <ScrollView
            horizontal
            style={{
              marginVertical: 8,
              marginBottom: 10,
              flexDirection: "row",
              flexWrap: "wrap",
            }}
          >
            {conseil.data?.data?.map((item) => (
              <ConseilItemComponent
                key={item.id}
                setModalOpen={setModalOpen}
                data={item}
                setCurrentConseil={setCurrentConseil}
                isHome={false}
              ></ConseilItemComponent>
            ))}
          </ScrollView>
        </View>
      )}
      {!isComponent && (
        <View style={{ marginTop: 5 }} mt={2}>
          <Text
            style={{
              marginLeft: 5,
              fontSize: 18,
              color: ColorTheme.primary[500],
            }}
          >
            Articles
          </Text>
          <View
            style={{
              marginTop: 5,
              marginVertical: 5,
              width: "100%",
              flexWrap: "wrap",
              flexDirection: "row",
            }}
          >
            {article.data?.data?.map((item) => (
              <ArticleItemComponent
                data={item}
                key={item.id}
              ></ArticleItemComponent>
            ))}
          </View>
        </View>
      )}
      <ModalComponent open={modalOpen} cancelble={true} setOpen={setModalOpen}>
        <ConseilModalComponent
          setOpen={setModalOpen}
          currentConseil={currentConseil}
        ></ConseilModalComponent>
      </ModalComponent>

      <ModalComponent
        open={saveEventOpen}
        cancelble={true}
        setOpen={setSaveEventOpen}
      >
        <SaveEventComponent
          setOpen={setSaveEventOpen}
          currentDate={currentDate}
          withCalendar={saveEventWithCalendar}
        ></SaveEventComponent>
      </ModalComponent>
    </ScrollView>
  );
}
