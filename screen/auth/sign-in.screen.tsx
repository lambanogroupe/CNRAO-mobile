import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Formik } from "formik";
import moment from "moment";
import { useCallback, useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import * as yup from "yup";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import {
  CREATE_RESOURCE_REQUEST,
  addResource,
  updateResource,
} from "../../Store/reducers/action";
import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import { ScreenName } from "../../utils/constant/screen-name.contant";

import { Linking } from "react-native";
import CheckBox from "react-native-check-box";
import { useNotification } from "../../hooks/notifcaition.hooks";
import { ColorTheme } from "../../theme/color.theme";
import { country } from "../../utils/constant/country";

import Button from "../../component/button.component";
import SelectComponent from "../../component/select.component";
import { useDatabase } from "../../hooks/use-data-base.hook";

export default function SignInScreen() {
  const navigation = useNavigation();
  const { saveToDatabase, updateToDatabase } = useDatabase();
  const [showPassword, setShowPassword] = useState(false);
  const [cShowPassword, setCShowPassword] = useState(false);
  const [defaultValue, setDefaultValue] = useState({});
  const [schema, setSchema] = useState(yup.object().shape({}));
  const { fetchData } = useRequest();
  const dispatch = useDispatch();
  const route = useRoute();
  const [loading, setLoading] = useState(false);
  const { createAlertNotifcation } = useNotification();
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const user = useSelector((state: any) => state.user);
  useEffect(() => {
    if (Platform.OS == "ios") setDateOpen(true);
  }, []);
  useEffect(() => {
    console.log(dateOpen);
  }, [dateOpen]);
  const submit = useCallback(
    async (value: any) => {
      if (!route?.params?.isUpdate && !acceptTerms) {
        // Affichez un message d'erreur si les conditions ne sont pas acceptées
        createAlertNotifcation({
          title: "Alerte",
          description: "Veuillez accepter les conditions d'utilisation.",
          status: "info",
        });
        return;
      }
      setLoading(true);
      const { data, error } = await fetchData({
        type: CREATE_RESOURCE_REQUEST,
        uri: route.params?.isUpdate
          ? "v1/auth/update/my-account"
          : "v1/auth/register/user",
        payload: {
          ...value,
          phone: value.phone,
        },
      });
      setLoading(false);
      if (error.code === 409)
        createAlertNotifcation({
          title: "Erreur",
          description: "Téléphone ou Mail déjà utilisé",
          status: "error",
        });
      else if (error.code != -1) {
        createAlertNotifcation({
          title: "Erreur",
          description:
            "Une erreur s'est porduite lors de la création de votre compte. Veuillez réessayer !",
          status: "error",
        });
        alert(JSON.stringify(error))
      } else if (data?.success) {
        if (!route.params?.isUpdate) {
          navigation.navigate(ScreenName.Login);
          return;
        }

        data.user.type = user.data.type;
        // alert(data.user.type)
        dispatch(addResource(ReducerEnum.User, data.data || data.user));
        const saveData: any = {
          id: data?.data?.id || data?.user.id,
          firstname: data.data?.firstname || data.user?.firstname || "",
          lastname: data.data?.lastname || data.user?.lastname || "",
          email: data.data?.email || data.user?.email || "",
          username: data.data?.username || data.user?.username || "",
          contry: data.data?.contry || data.user?.contry || "",
          profil: data.data?.profil || data.user?.profil || "",
          phone: data.data?.phone || data.user?.phone || "",
          phone_code: data.data?.phone_code || data.user?.phone_code || "",
          birthday: data.data?.birthday || data.user?.birthday || "",
          sexe: data.user?.sex || data.data?.sex || "",
          place_residence:
            data.user?.place_residence || data.user?.place_residence || "",
          type: data.user.type,
        };

        if (!route.params?.isUpdate) saveData.password = value.password;
        dispatch(updateResource(ReducerEnum.User, saveData));
        if (route.params?.isUpdate) {
          updateToDatabase(DbSchemaEnum.User, user.data, saveData);
          navigation.goBack();
        } else {
          dispatch(
            updateResource(ReducerEnum.Config, {
              token: data.token,
              state: ConfigStateEnum.Auth,
            })
          );
          saveToDatabase(DbSchemaEnum.User, saveData);
        }
      }
    },
    [route.params, acceptTerms]
  );
  useEffect(() => {
    let shape = {
      firstname: yup.string().required("Le nom est obligatoire"),
      lastname: yup.string().required("Le prénom sont obligatoire"),
      phone: yup.string().required("Le téléphone est obligatoire"),
      // sex: yup.string().required("Le sexe est obligatoire"),
      // place_residence: yup.string().required("L'adresse' est obligatoire"),
      email: yup
        .string()
        .email("Le format de mail n'est pas correct")
        .required("Le mail est obligatoire"),
      // birthday: yup.string().required("La date de naissance est obligatoire"),
    };
    if (!route?.params?.isUpdate) {
      shape = {
        ...shape,
        password: yup
          .string()
          .min(6, "Le mot de passe doit contenir au moins 6 caractères")
          .required("Le mot de passe est obligatoire"),
        password_confirmation: yup
          .string()
          .oneOf([yup.ref("password")], "Les mots de passes sont différents"),
      };
    }
    setSchema(yup.object().shape(shape));
  }, [route.params]);

  useEffect(() => {
    setDefaultValue({
      firstname: user.data.firstname,
      lastname: user.data.lastname,
      email: user.data.email,
      birthday: user.data.birthday ? new Date(user.data.birthday) : "",
      phone: user.data.phone,
      phone_code: user.data.phone_code,
      sex: user.data.sex || user.data.sexe,
      place: user.data.sex || user.data.sexe,
      place_residence: user.data.place_residence || user.data.place_residence,
      type: user.data.type,
    });
  }, [user.data, route.params]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
      }}
    >
      <ScrollView
        style={{
          flex: 1,
          backgroundColor: "white",
          marginTop: StatusBar.currentHeight,
        }}
      >
        <KeyboardAvoidingView>
          <Pressable
            onPress={() =>
              !route.params?.isUpdate
                ? navigation.navigate(ScreenName.HomeAuth)
                : navigation.goBack()
            }
          >
            <Ionicons name="chevron-back" size={35} color={"gray"} />
          </Pressable>
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              marginTop: 10,
            }}
          >
            <Text style={{ fontSize: 20, fontFamily: "roboto-slab" }}>
              {!route?.params?.isUpdate ? "Inscription" : "Modifier le profil"}
            </Text>
            <Formik
              initialValues={defaultValue}
              enableReinitialize
              validationSchema={schema}
              onSubmit={submit}
              validateOnChange={false}
              validateOnBlur={false}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue,
                values,
                errors,
                touched,
                setValues,
                setTouched,
              }) => (
                <View style={{ width: "90%" }}>
                  <View style={{ marginVertical: 5 }}>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={{ fontFamily: "roboto-slab" }}> Nom</Text>
                      <Text style={{ color: "red" }}>*</Text>
                    </View>
                    <TextInput
                      style={{
                        backgroundColor: ColorTheme.primary[100],
                        borderRadius: 15,
                        paddingVertical: 5,
                        paddingHorizontal: 15,
                        fontFamily: "roboto-slab",
                      }}
                      onChangeText={handleChange("firstname")}
                      onBlur={handleBlur("firstname")}
                      value={values.firstname}
                    ></TextInput>
                    {touched.firstname && Boolean(errors.firstname) && (
                      <View>
                        <Text
                          style={{
                            color: "red",
                            fontSize: 13,
                            marginLeft: 5,
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {errors.firstname}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={{ marginVertical: 5 }}>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={{ fontFamily: "roboto-slab" }}> Prénom</Text>
                      <Text style={{ color: "red" }}>*</Text>
                    </View>
                    <TextInput
                      style={{
                        backgroundColor: ColorTheme.primary[100],
                        borderRadius: 15,
                        paddingVertical: 5,
                        paddingHorizontal: 15,
                        fontFamily: "roboto-slab",
                      }}
                      onChangeText={handleChange("lastname")}
                      onBlur={handleBlur("lastname")}
                      value={values.lastname}
                    ></TextInput>
                    {touched.lastname && Boolean(errors.lastname) && (
                      <View>
                        <Text
                          style={{
                            color: "red",
                            fontSize: 13,
                            marginLeft: 5,
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {errors.lastname}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={{ marginVertical: 5 }}>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={{ fontFamily: "roboto-slab" }}> Sexe</Text>
                      {/* <Text style={{ color: "red" }}>*</Text> */}
                    </View>
                    <View
                      style={{
                        backgroundColor: ColorTheme.primary[100],
                        borderRadius: 15,
                      }}
                    >
                      <SelectComponent
                        selectedValue={values.sex}
                        onValueChange={(value) => setFieldValue("sex", value)}
                        data={[
                          { label: "Homme", value: "M" },
                          { label: "Femme", value: "F" },
                        ]}
                        placeholder={""}
                      />
                      {/* <Picker
                        selectedValue={values.sex}
                        onValueChange={handleChange("sex")}
                        onBlur={handleBlur("sex")}
                        style={{ margin: -7 }}
                      >
                        <Picker.Item label="" value="" />
                        <Picker.Item label="Homme" value="M" />
                        <Picker.Item label="Femme" value="F" />
                      </Picker> */}
                    </View>
                    {touched.sex && Boolean(errors.sex) && (
                      <View>
                        <Text
                          style={{
                            color: "red",
                            fontSize: 13,
                            marginLeft: 5,
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {errors.sex}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={{ marginVertical: 5 }}>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={{ fontFamily: "roboto-slab" }}>
                        Date de naissance
                      </Text>
                      {/* <Text style={{ color: "red" }}>*</Text> */}
                    </View>
                    <View
                      style={{
                        backgroundColor: ColorTheme.primary[100],
                        borderRadius: 15,
                        height: Platform.OS == "ios" ? 200 : 38,
                      }}
                    >
                      {Platform.OS != "ios" && !dateOpen && (
                        <Pressable
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            borderRadius: 15,
                            height: "100%",
                            paddingHorizontal: 5,
                          }}
                          onPress={() => setDateOpen(true)}
                        >
                          <Text
                            style={{
                              marginLeft: 5,
                              fontFamily: "roboto-slab",
                            }}
                          >
                            {moment(values.birthday).isValid()
                              ? moment(values.birthday).format("DD-MM-YYYY")
                              : ""}
                          </Text>
                          <FontAwesome
                            name="caret-down"
                            style={{ marginRight: 5 }}
                            size={18}
                            color="gray"
                          />
                        </Pressable>
                      )}
                      <View
                        style={{
                          justifyContent: "flex-start",
                          alignItems: "flex-start",
                        }}
                      >
                        {dateOpen && (
                          <RNDateTimePicker

                            onChange={(event, selectedDate) => {
                              setDateOpen(Platform.OS === "ios"); // reste ouvert sur iOS
                              if (event.type === "dismissed") return; // évite crash si l'utilisateur annule

                              setTouched({ ...touched, birthday: true });
                              setValues({ ...values, birthday: selectedDate });
                            }}
                            locale="fr"
                            value={
                              values.birthday instanceof Date && !isNaN(values.birthday)
                                ? values.birthday
                                : new Date()
                            }
                            dateFormat="day month year"
                            display={
                              Platform.OS == "ios" ? "spinner" : "default"
                            }
                          />
                        )}
                      </View>
                    </View>
                    {touched.birthday && Boolean(errors.birthday) && (
                      <View>
                        <Text
                          style={{
                            color: "red",
                            fontSize: 13,
                            marginLeft: 5,
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {errors.birthday}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={{ flexDirection: "row", width: "100%" }}>
                    <View style={{ marginVertical: 5, flex: 0.7 }}>
                      <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontFamily: "roboto-slab" }}>
                          Indicatif
                        </Text>
                        <Text style={{ color: "red" }}>*</Text>
                      </View>
                      <View
                        style={{
                          backgroundColor: ColorTheme.primary[100],
                          borderRadius: 15,
                        }}
                      >
                        <SelectComponent
                          selectedValue={values.phone_code}
                          onValueChange={(value) => setFieldValue("phone_code", value)}
                          data={country
                            .slice() // pour éviter de modifier l'original si besoin
                            .sort((a, b) => a.pays.localeCompare(b.pays))
                            .map((item) => ({
                              label: `${item.pays} (${item.code}) `,
                              value: item.code,
                            }))
                          }
                          placeholder={"Indicatif"}
                          style={{ margin: -3 }}
                        />
                        {/* <Picker
                          selectedValue={values.phone_code}
                          onValueChange={handleChange("phone_code")}
                          onBlur={handleBlur("phone_code")}
                          style={{ margin: -7 }}
                        >
                          <Picker.Item label={``} value={""} />
                          {country.map((item) => (
                            <Picker.Item
                              key={item.key}
                              label={`${item.code}(${item.pays})`}
                              value={item.code}
                            />
                          ))}
                        </Picker> */}
                      </View>
                      {touched.phone_code && Boolean(errors.phone_code) && (
                        <View>
                          <Text
                            style={{
                              color: "red",
                              fontSize: 13,
                              marginLeft: 5,
                              fontFamily: "roboto-slab",
                            }}
                          >
                            {errors.phone_code}
                          </Text>
                        </View>
                      )}
                    </View>
                    <View
                      style={{
                        marginVertical: 5,
                        flex: 1,
                        marginLeft: 5,
                      }}
                    >
                      <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontFamily: "roboto-slab" }}>
                          Téléphone
                        </Text>
                        <Text style={{ color: "red" }}>*</Text>
                      </View>
                      <TextInput
                        style={{
                          backgroundColor: ColorTheme.primary[100],
                          borderRadius: 15,
                          paddingVertical: 5,
                          paddingHorizontal: 15,
                          fontFamily: "roboto-slab",
                        }}
                        onChangeText={handleChange("phone")}
                        onBlur={handleBlur("phone")}
                        value={values.phone}
                      ></TextInput>
                      {touched.phone && Boolean(errors.phone) && (
                        <View>
                          <Text
                            style={{
                              color: "red",
                              fontSize: 13,
                              marginLeft: 5,
                              fontFamily: "roboto-slab",
                            }}
                          >
                            {errors.phone}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                  <View style={{ marginVertical: 5 }}>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={{ fontFamily: "roboto-slab" }}> Mail</Text>
                      <Text style={{ color: "red" }}>*</Text>
                    </View>
                    <TextInput
                      style={{
                        backgroundColor: ColorTheme.primary[100],
                        borderRadius: 15,
                        paddingVertical: 5,
                        paddingHorizontal: 15,
                        fontFamily: "roboto-slab",
                      }}
                      onChangeText={handleChange("email")}
                      onBlur={handleBlur("email")}
                      value={values.email}
                    ></TextInput>
                    {touched.email && Boolean(errors.email) && (
                      <View>
                        <Text
                          style={{
                            color: "red",
                            fontSize: 13,
                            marginLeft: 5,
                            fontFamily: "roboto-slab",
                          }}
                        >
                          {errors.email}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={{ marginVertical: 5 }}>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={{ fontFamily: "roboto-slab" }}>
                        Lieu d'habitation
                      </Text>
                      {/* <Text style={{ color: "red" }}>*</Text> */}
                    </View>
                    <TextInput
                      style={{
                        backgroundColor: ColorTheme.primary[100],
                        borderRadius: 15,
                        paddingVertical: 5,
                        paddingHorizontal: 15,
                        fontFamily: "roboto-slab",
                      }}
                      onChangeText={handleChange("place_residence")}
                      onBlur={handleBlur("place_residence")}
                      value={values.place_residence}
                    ></TextInput>
                    {touched.place_residence &&
                      Boolean(errors.place_residence) && (
                        <View>
                          <Text
                            style={{
                              color: "red",
                              fontSize: 13,
                              marginLeft: 5,
                              fontFamily: "roboto-slab",
                            }}
                          >
                            {errors.place_residence}
                          </Text>
                        </View>
                      )}
                  </View>
                  {!route?.params?.isUpdate && (
                    <View style={{ marginVertical: 5 }}>
                      <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontFamily: "roboto-slab" }}>
                          Mot de passe
                        </Text>
                        <Text style={{ color: "red" }}>*</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          backgroundColor: ColorTheme.primary[100],
                          borderRadius: 15,
                        }}
                      >
                        <TextInput
                          style={{
                            paddingVertical: 5,
                            paddingHorizontal: 15,
                            fontFamily: "roboto-slab",
                            flex: 1,
                          }}
                          onChangeText={handleChange("password")}
                          onBlur={handleBlur("password")}
                          secureTextEntry={!showPassword}
                          value={values.password}
                        ></TextInput>
                        <Pressable
                          style={{ marginRight: 10 }}
                          onPress={() => setShowPassword(!showPassword)}
                        >
                          <MaterialIcons
                            size={24}
                            name={
                              !showPassword ? "visibility" : "visibility-off"
                            }
                          />
                        </Pressable>
                      </View>
                      {touched.password && Boolean(errors.password) && (
                        <View>
                          <Text
                            style={{
                              color: "red",
                              fontSize: 13,
                              marginLeft: 5,
                              fontFamily: "roboto-slab",
                            }}
                          >
                            {errors.password}
                          </Text>
                        </View>
                      )}
                    </View>
                  )}
                  {!route?.params?.isUpdate && (
                    <View style={{ marginVertical: 5 }}>
                      <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontFamily: "roboto-slab" }}>
                          Confirmez votre mot de passe
                        </Text>
                        <Text style={{ color: "red" }}>*</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          backgroundColor: ColorTheme.primary[100],
                          borderRadius: 15,
                        }}
                      >
                        <TextInput
                          style={{
                            paddingVertical: 5,
                            paddingHorizontal: 15,
                            fontFamily: "roboto-slab",
                            flex: 1,
                          }}
                          onChangeText={handleChange("password_confirmation")}
                          onBlur={handleBlur("password_confirmation")}
                          secureTextEntry={!cShowPassword}
                          value={values.password_confirmation}
                        ></TextInput>
                        <Pressable
                          style={{ marginRight: 10 }}
                          onPress={() => setCShowPassword(!cShowPassword)}
                        >
                          <MaterialIcons
                            size={24}
                            name={
                              !cShowPassword ? "visibility" : "visibility-off"
                            }
                          />
                        </Pressable>
                      </View>
                      {touched.password_confirmation &&
                        Boolean(errors.password_confirmation) && (
                          <View>
                            <Text
                              style={{
                                color: "red",
                                fontSize: 13,
                                marginLeft: 5,
                                fontFamily: "roboto-slab",
                              }}
                            >
                              {errors.password_confirmation}
                            </Text>
                          </View>
                        )}
                    </View>
                  )}
                  {!route?.params?.isUpdate && (
                    <Text style={{ lineHeight: 25 }}>
                      <View>
                        <CheckBox
                          isChecked={acceptTerms}
                          onClick={() => setAcceptTerms(!acceptTerms)}
                          rightText="J'accepte"
                          style={{ width: 100, marginBottom: -10 }}
                          checkedCheckBoxColor={ColorTheme.primary[500]}
                        ></CheckBox>
                      </View>
                      <Text
                        onPress={() =>
                          Linking.openURL(
                            "https://cnrao-ci.com/politiquedeconfidentialite"
                          )
                        }
                        style={{
                          textDecorationLine: "underline",
                          fontFamily: "roboto-slab",
                        }}
                      >
                        les conditions d’utilisations et la politique de
                        confidentialité.
                      </Text>
                    </Text>
                  )}
                  <Button
                    title={route.params?.isUpdate ? "Valider" : "S'inscrire"}
                    style={{
                      backgroundColor: ColorTheme.primary[500],
                      width: "100%",
                    }}
                    isLoading={loading}
                    onPress={handleSubmit}
                  ></Button>
                  {/* <Pressable
                    style={{
                      marginTop: 20,
                      width: "100%",
                      borderRadius: 15,
                      backgroundColor: ColorTheme.primary[500],
                      paddingVertical: 7,
                    }}
                    onPress={handleSubmit}
                  >
                    <Text
                      style={{
                        color: "white",
                        textAlign: "center",
                        fontSize: 15,

                        fontFamily: "roboto-slab",
                      }}
                    >
                      {route.params?.isUpdate ? "Valider" : "S'inscrire"}
                    </Text>
                  </Pressable> */}
                </View>
              )}
            </Formik>
            {!route?.params?.isUpdate && (
              <Pressable
                style={{
                  marginTop: 20,
                  width: "100%",
                  borderRadius: 15,
                  paddingVertical: 7,
                }}
                onPress={() => navigation.navigate(ScreenName.Login)}
              >
                <Text
                  style={{
                    color: ColorTheme.primary[500],
                    textAlign: "center",
                    fontSize: 15,
                    fontFamily: "roboto-slab",
                  }}
                >
                  Vous avez déjà un compte ?{" "}
                  <Text
                    style={{
                      color: ColorTheme.secondary[500],
                      fontFamily: "roboto-slab",
                    }}
                  >
                    Connectez-vous
                  </Text>
                </Text>
              </Pressable>
            )}
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </View>
  );
}
