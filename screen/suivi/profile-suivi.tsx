import { useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

import {
  EvilIcons,
  Ionicons
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import ProfileHeaderComponent from "../../component/profile-header.component";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ScreenName } from "../../utils/constant/screen-name.contant";
import HomeScreen from "../home/home.screen";

export default function ProfileSuivi() {
  const route = useRoute();
  const { createAlertNotifcation } = useNotification();
  const { fetchData } = useRequest();
  const navigation = useNavigation();

  const user = useSelector((state: any) => state.user);
  const [age, setAge] = useState(null); // État pour stocker l'âge calculé
  const [statut, setStatus] = useState();
  const quizz = useSelector((state: any) => state.quizz);
  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);

  const toggleDeleteModal = () => {
    setDeleteModalVisible(!isDeleteModalVisible);
  };

  const toggleDeleteModals = () => {
    setDeleteModalVisible(!isDeleteModalVisible);
    navigation.navigate(ScreenName.SuiviQuestion);
  };

  const calculateAge = () => {
    if (!user.data?.birthday) {
      return null;
    }

    const birthdateArray = user.data.birthday.split("-"); // Divise la date en tableau [YYYY, MM, DD]
    const birthYear = parseInt(birthdateArray[0]);
    const birthMonth = parseInt(birthdateArray[1]);
    const birthDay = parseInt(birthdateArray[2]);

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // Les mois sont indexés à partir de 0
    const currentDay = currentDate.getDate();

    let age = currentYear - birthYear;
    if (
      currentMonth < birthMonth ||
      (currentMonth === birthMonth && currentDay < birthDay)
    ) {
      age--;
    }
    return age;
  };

  useEffect(() => {
    const age = calculateAge();
    setAge(age);
    // alert(JSON.stringify(quizz.data?.quizzes?.status_palpation));
  });

  useEffect(() => {
    // alert(JSON.stringify(route))
  }, [route]);

  return (
    <View style={{ backgroundColor: "#DDF5EE", flex: 1 }}>
      <StatusBar></StatusBar>
      <ProfileHeaderComponent></ProfileHeaderComponent>
      <Text
        style={{
          fontWeight: "bold",
          fontSize: 25,
          textAlign: "center",
          borderRadius: 15,
          padding: 10,
          marginBottom: "10%"
        }}
      >
        Mon suivi
      </Text>
      {age > 45 && user.data.sex === "F" && user.data.type === "1" && (
        <View style={styles.container}>
          <View style={styles.card}>
            {(quizz.data?.quizzes.depistage.je_suis_positive === 0 ||
              quizz.data?.quizzes.depistage.je_suis_positive === false) && (
                <>
                  <Text style={styles.text}>
                    Mammographie :{" "}
                    {quizz.data?.quizzes?.status_mamographie ? (
                      <Text>à jour ✅</Text>
                    ) : (
                      <Text>non à jour ❌</Text>
                    )}
                  </Text>
                  <Text style={styles.text}>
                    Consultation :{" "}
                    {quizz.data?.quizzes?.status_depistage ? (
                      <Text>à jour ✅</Text>
                    ) : (
                      <Text>non à jour ❌</Text>
                    )}
                  </Text>
                  <Text style={styles.text}>
                    Auto-palpation :{" "}
                    {quizz.data?.quizzes?.status_palpation ? (
                      <Text>à jour ✅</Text>
                    ) : (
                      <Text>non à jour ❌</Text>
                    )}
                  </Text>
                </>
              )}

            {quizz.data?.quizzes.depistage.je_suis_positive === 1 &&
              quizz.data?.quizzes.depistage.je_suis_suvis === 1 && (
                <TouchableOpacity
                style={styles.buttons}
                onPress={() =>
                  navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.Centre })
                }
              >
                <Text style={styles.buttonTexts}>Trouver un centre</Text>
              </TouchableOpacity>
              )}

            {quizz.data?.quizzes.depistage.je_suis_positive === 1 &&
              quizz.data?.quizzes.depistage.je_suis_suvis === 0 && (
                <>


                  <TouchableOpacity
                    style={styles.buttons}
                    onPress={() =>
                      navigation.navigate(ScreenName.PrendreRendezVousScreen)
                    }
                  >
                    <Text style={styles.buttonTexts}>Prendre rendez-vous</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.buttons}
                    onPress={() =>
                      navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.Centre })
                    }
                  >
                    <Text style={styles.buttonTexts}>Trouver un centre</Text>
                  </TouchableOpacity>
                </>
              )}

            <TouchableOpacity
              style={styles.refaireSuiviButton}
              onPress={() =>
                navigation.navigate(ScreenName.SuiviStack, {
                  screen: ScreenName.SuiviQuestionMamov2,
                  params: { key: Date.now() }, // Ajoute un paramètre key
                })
              }
            >
              <Text style={styles.refaireSuiviText}>Refaire un suivi</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {age >= 40 && user.data.sex === "M" && user.data.type == "2" && (
        <View
          style={{
            alignSelf: "center",
            width: "85%",
            borderRadius: 15,
            backgroundColor: "white",
            padding: 10,
          }}
        >
          {(quizz.data?.quizzes.depistage.je_suis_positive === 0 ||
            quizz.data?.quizzes.depistage.je_suis_positive === false) && (
              <>
                <Text
                  style={{
                    marginBottom: 10,
                    fontSize: 16,
                    textAlign: "center",
                    color: "#757575",
                  }}
                >
                  PSA :{" "}
                  {quizz.data?.prostate_quizzes?.status_psa ? (
                    <Text>
                      à jour{" "}
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#5CA234"
                      />
                    </Text>
                  ) : (
                    <Text>
                      non à jour <Ionicons name="close" size={20} color="red" />
                    </Text>
                  )}
                </Text>

                <Text
                  style={{
                    marginBottom: 10,
                    fontSize: 16,
                    textAlign: "center",
                    color: "#757575",
                  }}
                >
                  Consultation :{" "}
                  {quizz.data?.prostate_quizzes?.status_consultation ? (
                    <Text>
                      à jour{" "}
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#5CA234"
                      />
                    </Text>
                  ) : (
                    <Text>
                      non à jour <Ionicons name="close" size={20} color="red" />
                    </Text>
                  )}
                </Text>

                <Text
                  style={{
                    marginBottom: 10,
                    fontSize: 16,
                    textAlign: "center",
                    color: "#757575",
                  }}
                >
                  Echographie :{" "}
                  {quizz.data?.prostate_quizzes?.status_echographie ? (
                    <Text>
                      à jour{" "}
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#5CA234"
                      />
                    </Text>
                  ) : (
                    <Text>
                      non à jour <Ionicons name="close" size={20} color="red" />
                    </Text>
                  )}
                </Text>
              </>
            )}

          {quizz.data?.quizzes.depistage.je_suis_positive === 1 &&
            quizz.data?.quizzes.depistage.je_suis_suvis === 1 && (
              // <Button
              //   title="Trouver un centre"
              //   onPress={() => {
              //     navigation.navigate("CalendrierTab", { screen: "Centre" });
              //   }}
              // />
              <TouchableOpacity
                style={styles.buttons}
                onPress={() =>
                  navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.Centre })
                }
              >
                <Text style={styles.buttonTexts}>Trouver un centre</Text>
              </TouchableOpacity>
            )}

          {quizz.data?.quizzes.depistage.je_suis_positive === 1 &&
            quizz.data?.quizzes.depistage.je_suis_suvis === 0 && (
              <>

                <TouchableOpacity
                  style={styles.buttons}
                  onPress={() =>
                    navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.RendezVous })
                  }
                >
                  <Text style={styles.buttonTexts}>Prendres rendez-vous</Text>
                </TouchableOpacity>




                <TouchableOpacity
                  style={styles.buttons}
                  onPress={() =>
                    navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.Centre })
                  }
                >
                  <Text style={styles.buttonTexts}>Trouver un centre</Text>
                </TouchableOpacity>
              </>
            )}

          <TouchableOpacity
            style={{
              alignSelf: "center",
              marginTop: 10,
              padding: 10,
              borderRadius: 15,
              backgroundColor: "#DDF5EE",
            }}
          
            onPress={() =>
              navigation.navigate(ScreenName.SuiviStack, {
                screen: ScreenName.suiviHep1,
              })
            }
          >
            <Text
              style={{ textAlign: "center", color: "#00513A", fontSize: 13 }}
            >
              Refaire un suivi{" "}
              <EvilIcons name="refresh" size={20} color="#00513A" />
            </Text>
          </TouchableOpacity>
        </View>
      )
      }

      {
        age >= 20 &&
        age <= 45 &&
        user.data.sex === "F" &&
        user.data.type === "1" && (
          <View style={styles.container}>
            <View style={styles.card}>
              {/* Consultation Status */}
              {(quizz.data?.quizzes.depistage.je_suis_positive === 0 ||
                quizz.data?.quizzes.depistage.je_suis_positive === false) && (
                  <Text style={styles.text}>
                    Consultation :{" "}
                    {quizz.data?.quizzes?.status_depistage ? (
                      <Text style={styles.statusSuccess}>à jour ✅</Text>
                    ) : (
                      <Text style={styles.statusFail}>non à jour ❌</Text>
                    )}
                  </Text>
                )}

              {/* Auto-palpation Status */}
              {(quizz.data?.quizzes.depistage.je_suis_positive === 0 ||
                quizz.data?.quizzes.depistage.je_suis_positive === false) && (
                  <Text style={styles.text}>
                    Auto-palpation :{" "}
                    {quizz.data?.quizzes?.status_palpation ? (
                      <Text style={styles.statusSuccess}>à jour ✅</Text>
                    ) : (
                      <Text style={styles.statusFail}>non à jour ❌</Text>
                    )}
                  </Text>
                )}

              {/* Advice Message */}
              {quizz.data?.quizzes?.status_palpation && (
                <Text style={styles.adviceText}>
                  Rien à signaler dans votre cas. Pensez à faire vos
                  auto-palpations chaque mois et votre consultation chaque 6
                  mois.
                </Text>
              )}

              {/* Action Buttons */}
              {quizz.data?.quizzes.depistage.je_suis_positive === 1 &&
                quizz.data?.quizzes.depistage.je_suis_suvis === 1 && (

                  <TouchableOpacity
                    style={styles.buttons}
                    onPress={() =>
                      navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.RendezVous })
                    }
                  >
                    <Text style={styles.buttonTexts}>Prendre rendez-vous</Text>
                  </TouchableOpacity>
                )}

              {quizz.data?.quizzes.depistage.je_suis_positive === 1 &&
                quizz.data?.quizzes.depistage.je_suis_suvis === 0 && (
                  <View>

                    <TouchableOpacity
                      style={styles.buttons}
                      onPress={() =>
                        navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.RendezVous })
                      }
                    >
                      <Text style={styles.buttonTexts}>Prendre rendez-vous</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.buttons}
                      onPress={() =>
                        navigation.navigate(ScreenName.CalendrierTab, { screen: ScreenName.Centre })
                      }
                    >
                      <Text style={styles.buttonTexts}>Trouver un centre</Text>
                    </TouchableOpacity>
                  </View>
                )}

              {/* Refresh Button */}
              {/* <Button
                title="Refaire un suivi"
                onPress={() => navigation.navigate("Suivi")}
                
                color="#4CAF50"
              /> */}
                 <TouchableOpacity
                style={styles.refaireSuiviButton}
                onPress={() =>
                  navigation.navigate(ScreenName.SuiviStack, {
                    screen: ScreenName.Suivi,
                  })
                }
                // onPress={() =>
                //   navigation.navigate(ScreenName.SuiviStack)
                // }
              >
                <Text style={styles.refaireSuiviText}>Refaire un suivi</Text>
              </TouchableOpacity>
            </View>
          </View>
        )
      }

      {
        age >= 9 && user.data.sex === "F" && user.data.type === "3" && (
          <View style={styles.container}>
            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.text}>
                  Auto-test HPV:{" "}
                  {quizz.data?.cervical_cancer_quizzes?.auto_test_hpvs.date ? (
                    <Text>
                      Oui
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#5CA234"
                      />
                    </Text>
                  ) : (
                    <Text>
                      Non concerné
                      <Ionicons name="close" size={20} color="red" />
                    </Text>
                  )}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.text}>
                  Inspection visuelle:{" "}
                  {quizz.data?.cervical_cancer_quizzes?.inspection_visuelles
                    .date ? (
                    <Text>
                      Oui
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#5CA234"
                      />
                    </Text>
                  ) : (
                    <Text>
                      Non concerné
                      <Ionicons name="close" size={20} color="red" />
                    </Text>
                  )}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.text}>
                  Frottis:{" "}
                  {quizz.data?.cervical_cancer_quizzes?.frottis.date ? (
                    <Text>
                      Oui
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#5CA234"
                      />
                    </Text>
                  ) : (
                    <Text>
                      Non concerné
                      <Ionicons name="close" size={20} color="red" />
                    </Text>
                  )}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.text}>
                  Dépistage:{" "}
                  {quizz.data?.cervical_cancer_quizzes?.status_auto_test_hpvs ||
                    quizz.data?.cervical_cancer_quizzes
                      ?.status_inspection_visuelles ||
                    quizz.data?.cervical_cancer_quizzes?.status_frottis ? (
                    <Text>
                      à jour
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#5CA234"
                      />
                    </Text>
                  ) : (
                    <Text>
                      Non à jour
                      <Ionicons name="close" size={20} color="red" />
                    </Text>
                  )}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.refaireSuiviButton}
                onPress={() =>
                  navigation.navigate(ScreenName.SuiviStack, {
                    screen: ScreenName.SuiviColUterus,
                  })
                }
              >
                <Text style={styles.refaireSuiviText}>Refaire un suivi</Text>
              </TouchableOpacity>
            </View>
          </View>
        )
      }

      {
        age >= 50 && user.data.type == "4" && (
          <View style={styles.container}>
            <View style={styles.cardd}>
              <Text style={styles.text}>
                Colorectal:{" "}
                {quizz.data.colorectal_quizzes?.colorectal?.deja_effectue ? (
                  <Text>
                    Oui
                    <Ionicons name="checkmark-circle" size={20} color="#5CA234" />
                  </Text>
                ) : (
                  <Text>
                    Non
                    <Ionicons name="close" size={20} color="red" />
                  </Text>
                )}
              </Text>

              <Text style={styles.text}>
                Status:{" "}
                {quizz.data.colorectal_quizzes?.status_colorectal ? (
                  <Text>
                    A jour
                    <Ionicons name="checkmark-circle" size={20} color="#5CA234" />
                  </Text>
                ) : (
                  <Text>
                    Non à jour
                    <Ionicons name="close" size={20} color="red" />
                  </Text>
                )}
              </Text>

              <TouchableOpacity
                style={styles.refaireSuiviButton}
             
                onPress={() =>
                  navigation.navigate(ScreenName.SuiviStack, {
                    screen: ScreenName.SuiviQuestion,
                  })
                }
              >
                <Text style={styles.refaireSuiviText}>Refaire un suivi</Text>
              </TouchableOpacity>
            </View>
          </View>
        )
      }

      {
        (quizz.data?.quizzes.depistage.je_suis_positive === 0 ||
          quizz.data?.quizzes.depistage.je_suis_positive === false) && (
          <HomeScreen isComponent={true}></HomeScreen>
        )
      }
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#DDF5EE",
  },
  card: {
    marginTop: -90,
    width: "85%",
    borderRadius: 15,
    backgroundColor: "white",
    padding: 20,
    elevation: 3,
  },

  cardd: {
    marginTop: -90,
    width: "85%",
    borderRadius: 15,
    backgroundColor: "white",
    padding: 20,
    elevation: 3,
    marginBottom: -100,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    color: "#757575",
    marginVertical: 10,
  },
  statusSuccess: {
    color: "#5CA234",
  },
  statusFail: {
    color: "red",
  },
  adviceText: {
    textAlign: "center",
    fontSize: 16,
    padding: 10,
    marginVertical: 15,
    color: "#757575",
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // semi-transparent background
  },
  modalContent: {
    width: "80%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 15,
    alignItems: "center",
  },
  modalHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalBody: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  refaireSuiviButton: {
    marginTop: 8,
    marginBottom: 8,
    width: "100%",
    height: 46,
    backgroundColor: "#DDF5EE",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    opacity: 1,
  },
  buttonTexts: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  buttons: {
    marginTop: 8,
    marginBottom: 8,
    width: "100%",
    height: 46,
    backgroundColor: "#FC9922",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    opacity: 1,
  },
});
