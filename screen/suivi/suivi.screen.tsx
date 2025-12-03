

import React, { useEffect, useState } from 'react';
import { useNavigation } from "@react-navigation/native";
import { View, Text, Button, Image, ActivityIndicator, TouchableOpacity, Pressable, StatusBar } from 'react-native';
import { useSelector } from 'react-redux';
import { ScreenName } from "../../utils/constant/screen-name.contant";
import { Ionicons } from '@expo/vector-icons';

export default function SuiviScreen() {
  const navigation = useNavigation();

  const user = useSelector((state) => state.user);
  const quizz = useSelector((state) => state.quizz);

  const [age, setAge] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const calculateAge = () => {
    if (!user.data.birthday) {
      return null;
    }

    const birthdateArray = user.data.birthday.split("-");
    const birthYear = parseInt(birthdateArray[0]);
    const birthMonth = parseInt(birthdateArray[1]);
    const birthDay = parseInt(birthdateArray[2]);

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;
    const currentDay = currentDate.getDate();

    let age = currentYear - birthYear;
    if (currentMonth < birthMonth || (currentMonth === birthMonth && currentDay < birthDay)) {
      age--;
    }
    return age;
  };

  useEffect(() => {
    const calculatedAge = calculateAge();

    switch (true) {
      case calculatedAge === null:
        navigation.navigate(ScreenName.ProfileTab, { notif: true });
        break;
      case !user.data.sex:
        navigation.navigate(ScreenName.ProfileTab, { notif: true });
        break;
      case calculatedAge < 20:
        navigation.navigate(ScreenName.SuiviHome20);
        break;
      case user.data.sex === "M" && calculatedAge < 40:
        navigation.navigate(ScreenName.SuiviHome20, { notif: true });
        break;
      case user.data.sex === "M" && calculatedAge >= 40 && user.data.type === "1":
        navigation.navigate(ScreenName.SuiviHome20);
        break;
   
      default:
        break;
    }
    setIsLoading(false);
  }, []);





  const renderContent = (text, onPress) => (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}>
      <Text style={{ fontSize: 24, color: '#FC9922', marginBottom: 20 }}>{text}</Text>
      <Text style={{ width: '80%', textAlign: 'center', fontSize: 18, marginVertical: 10 }}>
        Pour un meilleur suivi vous devrez répondre à quelques questions
      </Text>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={{ color: 'white' }}>Commencer</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, { backgroundColor: 'transparent' }]}


        onPress={() => {
          navigation.navigate(ScreenName.TabHome, {
            screen: ScreenName.home,
          })
        }}

      >
        <Text style={{ color: '#6b7280', textDecorationLine: 'underline' }}>Plus tard</Text>
      </TouchableOpacity>
      <Image source={require("../../assets/suivi-home.png")} style={{ height: '40%', width: '70%', marginTop: 20 }} />
    </View>
  );

  return (
    <>
      {isLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#4f46e5" />
        </View>
      ) : (
        <>
          {user.data.sex === "F" && user.data.type === "1" && renderContent("Avez-vous 2 minutes ?", () => navigation.navigate(ScreenName.SuiviStack, { screen: ScreenName.SuiviQuestionMamov2 }))}
          {user.data.sex === "M" && user.data.type === "4" && renderContent("Avez-vous 2 minutes ?", () => navigation.navigate(ScreenName.SuiviStack, { screen: ScreenName.SuiviColRectal }))}

          {user.data.sex === "F" && user.data.type === "3" && renderContent("Avez-vous 2 minutes ? ", () => navigation.navigate(ScreenName.SuiviStack, { screen: ScreenName.SuiviColUterus }))}
          {user.data.sex === "F" && user.data.type === "4" && renderContent("Avez-vous 2 minutes ?  ", () => navigation.navigate(ScreenName.SuiviStack, { screen: ScreenName.SuiviColRectal }))}



          {user.data.sex === "M" && user.data.type === "2" && (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}>

              <Pressable
                style={{
                  alignSelf: "flex-start",
                  marginLeft: 20,
                  marginTop: StatusBar.currentHeight + 10,
                }}
                onPress={() => navigation.navigate(ScreenName.TabHome, { screen: ScreenName.Home })}
              >
                <Ionicons name="chevron-back" size={35} color="#757575" />
              </Pressable>

              <Text style={{ fontSize: 24, color: '#FC9922', marginVertical: 20 }}>Avez-vous 2 minutes ?</Text>
              <Text style={{ fontSize: 18, color: 'black', marginVertical: 20 }}>Répondez au questionnaire.</Text>
              <Text style={{ width: '80%', textAlign: 'center', fontSize: 18, marginTop: 10 }}>
                Le dépistage du cancer de la prostate se fait en 3 étapes:
              </Text>
              <Text style={{ width: '80%', textAlign: 'center', fontSize: 18 }}>1- Le prélèvement du taux du PSA,</Text>
              <Text style={{ width: '80%', textAlign: 'center', fontSize: 18 }}>2- La consultation avec un médecin,</Text>
              <Text style={{ width: '80%', textAlign: 'center', fontSize: 18 }}>3- L'échographie de la prostate.</Text>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate(ScreenName.SuiviStack, { screen: ScreenName.suiviHep1 })}>
                <Text style={{ color: 'white' }}>Commencer mon suivi</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, { backgroundColor: 'transparent' }]}
                onPress={() => {
                  navigation.navigate(ScreenName.TabHome, {
                    screen: ScreenName.home,
                  })
                }}
              >
                <Text style={{ color: '#6b7280', textDecorationLine: 'underline' }}>Plus tard</Text>
              </TouchableOpacity>
              <Image source={require("../../assets/imh.png")} style={{ height: '43%', width: '53%', marginTop: 20 }} />
            </View>
          )}
        </>
      )}
    </>
  );
}

const styles = {
  button: {
    width: '80%',
    padding: 15,
    backgroundColor: '#FC9922',
    borderRadius: 75,
    alignItems: 'center',
    marginVertical: 10,
  },
};

