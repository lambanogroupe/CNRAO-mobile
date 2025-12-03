
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useSelector } from "react-redux";
import { BaseUrl } from "../../api/base-url.api";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function CentreColScreen() {
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [zoneData, setZoneData] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState([]);
  const [typeData, setTypeData] = useState([]);
  const user = useSelector((state) => state.user);
  const navigation = useNavigation();

  const handleZoneChange = async (value) => {
    setSelectedZone(value);
    let url;
    if (user.data.type === "1" || user.data.type === "2") {
      url = `${BaseUrl}v1/web/centers?city=${value}&orientation=${user.data.type}&type_center=${selectedType}`;
    } else {
      url = `${BaseUrl}v1/web/centers?city=${value}&orientation=3&type_center=${selectedType}`;
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => setSelectedCenter(data[0].centers))
      .catch((error) => console.error(error));
  };

  const handleTypeChange = async (value) => {
    setSelectedType(value);
    let url;
    if (user.data.type === "1" || user.data.type === "2") {
      url = `${BaseUrl}v1/web/centers?city=${selectedZone}&orientation=${user.data.type}&type_center=${value}`;
    } else {
      url = `${BaseUrl}v1/web/centers?city=${selectedZone}&orientation=3&type_center=${value}`;
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => setSelectedCenter(data[0].centers))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    fetch(`${BaseUrl}v1/web/centers?orientation=3`)
      .then((response) => response.json())
      .then((data) => setZoneData(data))
      .catch((error) => console.error(error));

    fetch(`${BaseUrl}v1/web/centers/types`)
      .then((response) => response.json())
      .then((data) => setTypeData(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <ScrollView style={styles.container}>
      <StatusBar backgroundColor="#FFEBEF" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() =>  navigation.navigate(ScreenName.Tab, {
                screen: ScreenName.TabHome,
              })}>
          <Ionicons name="chevron-back" size={35} color="#757575" />
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>CENTRES DE PRÉVENTION DU CANCER DU COL DE L'UTERUS</Text>
      <Text style={styles.subtitle}>Trouvez le centre de depistage le plus proche de chez vous</Text>
      <Image source={require("../../assets/nn.png")} style={styles.image} />

      <Text style={styles.label}>Choisissez une zone</Text>
      {/* <Picker
        selectedValue={selectedZone}
        style={styles.picker}
        onValueChange={(itemValue) => handleZoneChange(itemValue)}
      >
        {zoneData.map((zone, index) => (
          <Picker.Item key={index} label={zone.city} value={zone.city} />
        ))}
      </Picker> */}
      <TextInput
          value={selectedZone}
          onChangeText={handleZoneChange}
          placeholder="Veuillez choisir une zone"
          style={styles.selectInput}
        />

      {selectedCenter.length > 0 ? (
        selectedCenter.map((center, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>{center.name}</Text>
            <Text>Type : {center.type || "Indéfini"}</Text>
            <Text>Localisation : {center.location || "Indéfini"}</Text>
            <Text>Téléphone : {center.phone || "Indéfini"}</Text>
            <Text>Prix Novembre blue : {center.price_blue_november ? `${center.price_blue_november} FCFA` : "Indéfini"}</Text>
            <Text>Prix normal : {center.price ? `${center.price} FCFA` : "Indéfini"}</Text>
          </View>
        ))
      ) : (
        <View style={styles.card}>
          <Text>Aucun centre trouvé</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFEBEF",
    flex: 1,
  },
  header: {
    marginTop: 20,
    marginLeft: 10,
  },
  backButton: {
    fontSize: 30,
    color: "#757575",
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 50,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 13,
    textAlign: "center",
  },
  image: {
    width: 277,
    height: 297,
    alignSelf: "center",
    marginTop: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  picker: {
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 100,
    marginVertical: 10,
  },
  card: {
    width: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 5,
    padding: 10,
    alignSelf: "center",
    marginTop: 20,
  },
  cardTitle: {
    fontWeight: "600",
    color: "#0831A3",
  },
  selectInput: {
    width: 358,
    height: 40,
    borderRadius: 100,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    textAlign: "center",
    marginLeft: 24
  },
});

  