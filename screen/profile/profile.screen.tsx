import { AntDesign, Entypo, Feather } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";
import moment from "moment";

import { useCallback, useContext, useState } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  DELETE_RESOURCE_REQUEST,
  addResource,
} from "../../Store/reducers/action";
import ModalComponent from "../../component/modal-component/modal-component";
import UpadtePasswordComponent from "../../component/update-password.component";
import { AbilityContext, Can } from "../../context/ability.context";
import { Action } from "../../enum/actions.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import { SubjectEnum } from "../../enum/subject.enum";
import { useNotification } from "../../hooks/notifcaition.hooks";
import Mtcalc from "../../screen/methode-calcul";
import { ColorTheme } from "../../theme/color.theme";
import { ScreenName } from "../../utils/constant/screen-name.contant";
export function ProfileScreen() {
  const ability = useContext(AbilityContext);
  const user = useSelector((state: any) => state.user);
  const { createAlertNotifcation } = useNotification();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const { fetchData } = useRequest();
  const toggleDeleteModal = () => {
    setDeleteModalVisible(!isDeleteModalVisible);
  };

  const disLout = useCallback(() => {
    dispatch(addResource(ReducerEnum.User, { disLout: true }));
  }, []);

  const [open, setOpen] = useState(false);

  const changeOrientation = async () => {
    navigation.navigate(ScreenName.ProfileTab, {
      screen: ScreenName.changeOriantation,
    });

    // dispatch(addResource(ReducerEnum.User, { disLout: true }));
  };

  const changeOrientationf = async () => {
    navigation.navigate(ScreenName.ProfileTab, {
      screen: ScreenName.changeOriantationf,
    });

    // dispatch(addResource(ReducerEnum.User, { disLout: true }));
  };

  const deleteAccount = async () => {
    const { data, error } = await fetchData({
      type: DELETE_RESOURCE_REQUEST,
      uri: "v1/auth/destroy-my-account",
    });
    if (error.code != -1)
      createAlertNotifcation({
        title: "Erreur",
        description: error.message,
        status: "error",
      });
    else {
      disLout();
    }
  };

  return (
    <>
      <Can I={Action.Read} a={SubjectEnum.Profile}>
        <ScrollView
          style={{ flex: 1, backgroundColor: ColorTheme.primary[100] }}
        >
          <Pressable
            style={{ marginLeft: 10, marginTop: 5, marginBottom: 10 }}
            onPress={() => navigation.goBack()}
          >
            <Entypo name="chevron-thin-left" size={24} color="black" />
          </Pressable>
          <View
            style={{
              alignSelf: "center",
              width: "85%",
              borderRadius: 15,
              backgroundColor: "white",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "flex-end",
                marginVertical: 10,
              }}
            >
              <TouchableOpacity
                style={{
                  marginTop: 20,
                  width: "40%",
                  borderRadius: 15,
                  backgroundColor: ColorTheme.primary[100],
                  paddingVertical: 7,
                  marginRight: 5,
                  flexDirection: "row",
                  alignItems: "center",
                  alignSelf: "flex-end",
                }}
                onPress={() =>
                  navigation.navigate(ScreenName.SignIn, { isUpdate: true })
                }
              >
                <Text
                  style={{
                    color: "black",
                    textAlign: "center",
                    fontSize: 15,
                    fontFamily: "roboto-slab",
                    flex: 1,
                  }}
                >
                  Modifier
                </Text>
                <Feather
                  name="edit"
                  style={{ marginRight: 10 }}
                  size={15}
                  color={ColorTheme.primary[500]}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                height: 100,
                width: 100,
                backgroundColor: ColorTheme.secondary[500],
                borderRadius: 75,
                justifyContent: "center",
                alignItems: "center",
                alignSelf: "center",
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
            <View style={{ flexDirection: "row", alignSelf: "center" }}>
              <Text
                style={{
                  color: "#5CA234",
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  fontFamily: "roboto-slab",
                }}
              >
                {user.data.firstname}
              </Text>

              <Text
                style={{
                  color: "#5CA234",
                  fontSize: 18,
                  marginLeft: 5,
                  fontWeight: "bold",
                  alignSelf: "center",
                  fontFamily: "roboto-slab",
                }}
              >
                {user.data.lastname} 
              </Text>
            </View>
            <Text
              style={{
                marginBottom: 10,
                textAlign: "center",
                marginVertical: 5,
                fontFamily: "roboto-slab",
              }}
            >
              {user.data.username || "pas de pseudo"}
            </Text>
            <Text
              style={{
                color: ColorTheme.secondary[500],
                marginLeft: 10,
                fontSize: 15,
                textAlign: "center",
                fontWeight: "bold",
                fontFamily: "roboto-slab",
              }}
            >
              Orientation :
              {user.data.type === "1"
                ? "Cancer du Sein"
                : user.data.type === "2"
                ? "Cancer de la prostate"
                : user.data.type === "3"
                ? "Col de l'uterus"
                : user.data.type === "4"
                ? "Cancer colorectal"
                : null}
            </Text>
            <Can I={Action.Read} a={SubjectEnum.calcule}>
              <View style={{ marginHorizontal: 10 }}>
                <Mtcalc></Mtcalc>
              </View>
            </Can>
          </View>
          <View style={{ alignSelf: "center", marginTop: 10, width: "85%" }}>
            <Text
              style={{
                fontSize: 18,
                color: ColorTheme.primary[500],
                fontWeight: "bold",
                fontFamily: "roboto-slab",
              }}
            >
              Vos informations
            </Text>
            {(!user.data.sex || !user.data.birthday) && (
              <View
                style={{
                  backgroundColor: "#fecaca",
                  padding: 10,
                  marginVertical: 5,
                }}
              >
                <Text style={{ fontFamily: "roboto-slab" }}>
                  Les champs suivants sont requis:
                </Text>
                <Text style={{ fontWeight: "bold", fontFamily: "roboto-slab" }}>
                   date de naissance et sexe
                </Text>

              </View>
            )}
              {(!user.data.type) && (
              <View
                style={{
                  backgroundColor: "#fecaca",
                  padding: 10,
                  marginVertical: 5,
                }}
              >
                <Text style={{ fontWeight: "bold", fontFamily: "roboto-slab" }}>
                   Vous devez également choisir une orientation
                </Text>
              </View>
            )}
            <View
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
            >
              <Text style={{ color: "#3f3f46", fontFamily: "roboto-slab" }}>
                Sexe :
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                {user.data.sex == "M"
                  ? "Homme"
                  : user.data.sex == "F"
                  ? "Femme"
                  : "Non défini"}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
            >
              <Text style={{ color: "#3f3f46", fontFamily: "roboto-slab" }}>
                Date de naissance :
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                {user.data.birthday
                  ? moment(user.data.birthday).format("DD-MM-YYYY")
                  : "Non definie"}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
            >
              <Text style={{ color: "#3f3f46", fontFamily: "roboto-slab" }}>
                Téléphone :
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                {user.data.phone_code} {user.data.phone}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
            >
              <Text style={{ color: "#3f3f46", fontFamily: "roboto-slab" }}>
                Mail :
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                {user.data.email}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
            >
              <Text style={{ color: "#3f3f46", fontFamily: "roboto-slab" }}>
                Lieu d'habitation :
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                {user.data.place_residence || "Non défini"}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
            >
              <Text style={{ color: "#3f3f46", fontFamily: "roboto-slab" }}>
                Mot de passe :
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                *******
              </Text>
              <Pressable
                style={{
                  marginLeft: "auto",
                  marginTop: 5,
                  marginBottom: 10,
                  marginHorizontal: "auto",
                  padding: 6,
                  borderRadius: 75,
                  backgroundColor: ColorTheme.secondary[500],
                }}
                onPress={() => setOpen(true)}
              >
                <AntDesign name="edit" size={24} color="white" />
              </Pressable>
            </View>

            <Can I={Action.Read} a={SubjectEnum.change}>
              <Pressable
                style={{
                  backgroundColor: "white",
                  paddingHorizontal: 10,
                  flexDirection: "row",
                  width: "100%",
                  borderRadius: 10,
                  // marginHorizontal: 5,
                  elevation: 2,
                  alignItems: "center",
                  paddingVertical: 10,
                  marginVertical: 5,
                }}
                onPress={changeOrientation}
              >
                <AntDesign
                  name="arrowsalt"
                  size={20}
                  color={ColorTheme.secondary[400]}
                />
                <Text
                  style={{
                    fontSize: 15,
                    marginLeft: 10,
                    fontFamily: "roboto-slab",
                  }}
                >
                  Changer d'orientation
                </Text>
              </Pressable>
            </Can>

            <Can I={Action.Read} a={SubjectEnum.changef}>
              <Pressable
                style={{
                  backgroundColor: "white",
                  paddingHorizontal: 10,
                  flexDirection: "row",
                  width: "100%",
                  borderRadius: 10,
                  // marginHorizontal: 5,
                  elevation: 2,
                  alignItems: "center",
                  paddingVertical: 10,
                  marginVertical: 5,
                }}
                onPress={changeOrientationf}
              >
                <AntDesign
                  name="arrowsalt"
                  size={20}
                  color={ColorTheme.secondary[400]}
                />
                <Text
                  style={{
                    fontSize: 15,
                    marginLeft: 10,
                    fontFamily: "roboto-slab",
                  }}
                >
                  Changer d'orientation
                </Text>
              </Pressable>
            </Can>
            <Pressable
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
              onPress={disLout}
            >
              <AntDesign
                name="poweroff"
                size={20}
                color={ColorTheme.secondary[400]}
              />
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                Se déconnecter
              </Text>
            </Pressable>
            <ModalComponent open={open} setOpen={setOpen}>
              <UpadtePasswordComponent
                setOpen={setOpen}
              ></UpadtePasswordComponent>
            </ModalComponent>

            <Pressable
              style={{
                backgroundColor: "white",
                paddingHorizontal: 10,
                flexDirection: "row",
                width: "100%",
                borderRadius: 10,
                // marginHorizontal: 5,
                elevation: 2,
                alignItems: "center",
                paddingVertical: 10,
                marginVertical: 5,
              }}
              onPress={() => {
                // Affichez la boîte de dialogue de confirmation
                toggleDeleteModal();
              }}
            >
              <AntDesign
                name="delete"
                size={20}
                color={ColorTheme.secondary[400]}
              />
              <Text
                style={{
                  fontSize: 15,
                  marginLeft: 10,
                  fontFamily: "roboto-slab",
                }}
              >
                Supprimer mon compte
              </Text>
            </Pressable>
            <ModalComponent
              open={isDeleteModalVisible}
              setOpen={setDeleteModalVisible}
            >
              <View
                style={{
                  width: "80%",
                  backgroundColor: "white",
                  padding: 10,
                  borderRadius: 15,
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    fontFamily: "roboto-slab",
                  }}
                >
                  Alerte
                </Text>
                <Text
                  style={{
                    marginTop: 15,
                    textAlign: "justify",
                    fontSize: 15,
                    fontFamily: "roboto-slab",
                  }}
                >
                  Êtes-vous sûr de vouloir supprimer votre compte ? Cette action
                  est irréversible. Êtes-vous sûr de vouloir continuer ?
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    marginTop: 10,
                    width: "100%",
                    justifyContent: "space-between",
                  }}
                >
                  <TouchableOpacity
                    style={{
                      marginTop: 20,
                      width: "45%",
                      borderRadius: 15,
                      backgroundColor: "gray",
                      paddingVertical: 7,
                    }}
                    onPress={() => setDeleteModalVisible(false)}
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
                  <TouchableOpacity
                    style={{
                      marginTop: 20,
                      width: "45%",
                      borderRadius: 15,
                      backgroundColor: ColorTheme.primary[500],
                      paddingVertical: 7,
                    }}
                    onPress={deleteAccount}
                  >
                    <Text
                      style={{
                        color: "white",
                        textAlign: "center",
                        fontSize: 15,

                        fontFamily: "roboto-slab",
                      }}
                    >
                      Confirmer
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ModalComponent>
          </View>
        </ScrollView>
      </Can>
      {!ability.can(Action.Read, SubjectEnum.Profile) && (
        <View style={{ flex: 1, backgroundColor: ColorTheme.primary[100] }}>
          <View style={{ marginTop: StatusBar.currentHeight }}></View>
          <Pressable
            style={{ marginTop: 10 }}
            onPress={() => {
              navigation.goBack();
            }}
          >
            <Entypo name="chevron-thin-left" size={24} color="black" />
          </Pressable>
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
                marginBottom: 50,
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
    </>
  );
}
