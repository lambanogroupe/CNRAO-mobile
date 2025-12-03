import { Formik } from "formik";

import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import * as yup from "yup";
import { CREATE_RESOURCE_REQUEST } from "../Store/reducers/action";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import { MaterialIcons } from "@expo/vector-icons";
import {
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ColorTheme } from "../theme/color.theme";

export default function UpadtePasswordComponent({ setOpen }) {
  const [defaultValue, setDefaultValue] = useState({});
  const user = useSelector((state: any) => state.user);
  const [showPasswordText, setShowPasswordText] = useState({
    oldpassword: true,
    password: true,
    cPassword: true,
  });
  const { fetchData } = useRequest();
  const schema = yup.object().shape({
    old_password: yup
      .string()
      .equals([user.data.password], "Le mot de passe est incorrect"),
    password: yup
      .string()
      .min(6, "Le mot de passe doit contenir au moins 6 caractères")
      .required("Le mot de passe est obligatoire"),
    password_confirmation: yup
      .string()
      .oneOf([yup.ref("password")], "Les mots de passes sont différents"),
  });
  const submit = useCallback(async (value) => {
    const { data, error } = await fetchData({
      type: CREATE_RESOURCE_REQUEST,
      uri: "v1/auth/update/my-password",
      payload: value,
    });
    if (data.success) setOpen(false);
  }, []);
  return (
    <View
      style={{
        backgroundColor: "white",
        width: "80%",
        borderRadius: 5,
        paddingVertical: 10,
      }}
    >
      <Formik
        initialValues={defaultValue}
        enableReinitialize
        validationSchema={schema}
        onSubmit={submit}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          setValues,
          setTouched,
        }) => (
          <View style={{ width: "90%", alignSelf: "center" }}>
            <View style={{ marginVertical: 5 }}>
              <View style={{ flexDirection: "row" }}>
                <Text style={{ fontFamily: "roboto-slab" }}>
                  Ancien mot de passe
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
                  onChangeText={handleChange("old_password")}
                  onBlur={handleBlur("old_password")}
                  value={values.old_password}
                  secureTextEntry={showPasswordText.oldpassword}
                ></TextInput>
                <Pressable
                  style={{ marginRight: 10 }}
                  onPress={() =>
                    setShowPasswordText({
                      ...showPasswordText,
                      oldpassword: !showPasswordText.oldpassword,
                    })
                  }
                >
                  <MaterialIcons
                    size={24}
                    name={
                      !showPasswordText.oldpassword
                        ? "visibility"
                        : "visibility-off"
                    }
                  />
                </Pressable>
              </View>
              {touched.old_password && Boolean(errors.old_password) && (
                <View>
                  <Text
                    style={{
                      color: "red",
                      fontSize: 13,
                      marginLeft: 5,
                      fontFamily: "roboto-slab",
                    }}
                  >
                    {errors.old_password}
                  </Text>
                </View>
              )}
            </View>
            <View style={{ marginVertical: 5 }}>
              <View style={{ flexDirection: "row" }}>
                <Text style={{ fontFamily: "roboto-slab" }}>
                  Nouveau mot de passe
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
                  value={values.password}
                  secureTextEntry={showPasswordText.password}
                ></TextInput>
                <Pressable
                  style={{ marginRight: 10 }}
                  onPress={() =>
                    setShowPasswordText({
                      ...showPasswordText,
                      password: !showPasswordText.password,
                    })
                  }
                >
                  <MaterialIcons
                    size={24}
                    name={
                      !showPasswordText.password
                        ? "visibility"
                        : "visibility-off"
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
                  value={values.password_confirmation}
                  secureTextEntry={showPasswordText.cPassword}
                ></TextInput>
                <Pressable
                  style={{ marginRight: 10 }}
                  onPress={() =>
                    setShowPasswordText({
                      ...showPasswordText,
                      cPassword: !showPasswordText.cPassword,
                    })
                  }
                >
                  <MaterialIcons
                    size={24}
                    name={
                      !showPasswordText.cPassword
                        ? "visibility"
                        : "visibility-off"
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
                onPress={() => setOpen(false)}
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
                  Changer
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
}
