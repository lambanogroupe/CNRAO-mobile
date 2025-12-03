







import { ScreenName } from "@/utils/constant/screen-name.contant";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Colors } from "react-native/Libraries/NewAppScreen";
import { BaseUrl } from "../../api/base-url.api";
import SelectComponent from "../../component/select.component";

export default function CentreMammographieScreen() {
  const [selectedZone, setSelectedZone] = useState("");
  const [zoneData, setZoneData] = useState([]);
  const [typeDada, settypeDada] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState([]);
  const navigation = useNavigation();

  const handleZoneChange = async (value) => {
    const type = await AsyncStorage.getItem("type");
    const url = `${BaseUrl}v1/web/centers?city=${value}&orientation=1`;

    setSelectedZone(value);
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erreur HTTP! Statut : ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setSelectedCenter(data[0]?.centers ?? []);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    fetch(`${BaseUrl}v1/web/centers`)
      .then((response) => response.json())
      .then((data) => setZoneData(data))
      .catch((error) => console.error(error));

    fetch(`${BaseUrl}v1/web/centers/types`)
      .then((response) => response.json())
      .then((data) => settypeDada(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <ScrollView style={styles.container}>
      <StatusBar backgroundColor="#FFEBEF" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() =>   navigation.navigate(ScreenName.Tab, {
                screen: ScreenName.TabHome,
              })}>
          <Ionicons name="chevron-back" size={35} color="#757575" />
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Centre de mammographies</Text>
        <Text style={styles.subtitle}>
          Trouvez le centre de mammographie le plus proche de chez vous
        </Text>
        <View style={styles.imageContainer}>
          <Image
            source={require("../../assets/carte.png")}
            style={styles.image}
            alt="Zone"
          />
        </View>
        <Text style={styles.selectLabel}>Choisissez une zone</Text>

        <View style={{
          marginBottom: "-30%"
        }}>
          <View mt={"$1"}  >
            <View
              style={{
                borderWidth: 1,
                borderColor: Colors.white,
                backgroundColor: "#FFFFFF",
                marginBottom: "35%",
                width: "85%",
                alignItems: "center",
                alignContent: "center",
                marginLeft: "8%"
              }}
            >
              <SelectComponent style={{ height : 40}}
                placeholder="Zone"
                onValueChange={handleZoneChange}
                selectedValue={selectedZone}
                data={zoneData?.map((item) => ({
                  label: item.city,
                  value: item.city,
                }))}
              ></SelectComponent>
            </View>
          </View>
        </View>

        {selectedCenter.length > 0 ? (
          selectedCenter?.map((center, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.centerName}>{center.name}</Text>
              <Text>Type : {center.type || "Indéfini"}</Text>
              <Text>Localisation : {center.location || "Indéfini"}</Text>
              <Text>Téléphone : {center.phone || "Indéfini"}</Text>
              <Text style={styles.highlightedText}>
                Prix octobre rose :{" "}
                {center.price_octobre_rose
                  ? `${center.price_octobre_rose} FCFA`
                  : "Indéfini"}
              </Text>
              <Text>Prix normal : {center.price ? `${center.price} FCFA` : "Indéfini"}</Text>
            </View>
          ))
        ) : (
          <View style={styles.card}>
            <Text>Aucun centre trouvé</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFEBEF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 20,
    marginTop: StatusBar.currentHeight || 10,
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
  },
  imageContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  image: {
    width: 277,
    height: 297,
  },
  selectLabel: {
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  selectInput: {
    width: 358,
    height: 40,
    borderRadius: 100,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    textAlign: "center",
  },
  card: {
    width: "100%",
    padding: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 5,
    marginTop: 20,
    alignItems: "flex-start",
  },
  centerName: {
    color: "#B21655",
    fontWeight: "600",
  },
  highlightedText: {
    color: "#B21655",
  },
});

