
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "react-native/Libraries/NewAppScreen";
import { useSelector } from "react-redux";
import { BaseUrl } from "../../api/base-url.api";
import SelectComponent from "../../component/select.component";
import { ScreenName } from "../../utils/constant/screen-name.contant";

export default function CentreEurologieScreen() {
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [zoneData, setZoneData] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState([]);
  const [centerData, setCenterData] = useState([]);
  const [typeData, setTypeData] = useState([]);
  const navigation = useNavigation();
  const user = useSelector((state) => state.user);

  const handleZoneChange = async (value) => {
    setSelectedZone(value);
    fetchCenters(value, selectedType);
  };

  const handleTypeChange = async (value) => {
    setSelectedType(value);
    fetchCenters(selectedZone, value);
  };

  const fetchCenters = (zone, type) => {
    let url;
    if (user.data.type === "1" || user.data.type === "2") {
      url = `${BaseUrl}v1/web/centers?city=${zone}&orientation=${user.data.type}&type_center=${type}`;
    } else {
      url = `${BaseUrl}v1/web/centers?city=${zone}&orientation=2&type_center=${type}`;
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erreur HTTP! Statut : ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setSelectedCenter(data[0]?.centers || []);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    fetch(`${BaseUrl}v1/web/centers?orientation=2`)
      .then((response) => response.json())
      .then((data) => setZoneData(data))
      .catch((error) => console.error(error));

    fetch(`${BaseUrl}v1/web/centers/types`)
      .then((response) => response.json())
      .then((data) => setTypeData(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <ScrollView style={{ backgroundColor: "#DDF4FF" }}>
      <StatusBar backgroundColor="#DDF4FF" />
      <TouchableOpacity onPress={() =>   navigation.navigate(ScreenName.Tab, {
                screen: ScreenName.TabHome,
              })} style={{ margin: 10 }}>
        <Ionicons name="chevron-back" size={35} color="#757575" />
      </TouchableOpacity>

      <View style={{ padding: 20, alignItems: "center" }}>
        <Text style={{ fontSize: 21, fontWeight: "bold", marginTop: 5, textAlign: "center" }}>
          Centre d'urologie
        </Text>
        <Text style={{ fontSize: 14, textAlign: "center" }}>
          Trouvez le centre d'urologie le plus proche de chez vous
        </Text>
        <Image source={require("../../assets/nn.png")} style={{ width: 277, height: 297, marginTop: 20 }} />

        <Text style={{ fontSize: 15, fontWeight: "bold", marginTop: 20 }}>Choisissez le type d'analyse</Text>

        <View  style={{
               marginBottom:"-25%"
              }}>
        <View>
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
                placeholder="Type"
                onValueChange={handleTypeChange}
                selectedValue={selectedType}
                data={typeData?.map((item) => ({
                  label: item.name,
                  value: item.id,
                }))}
              ></SelectComponent>
            </View>
          </View>

        </View>





        <Text style={{ fontSize: 15, fontWeight: "bold", marginTop: "-30%" , alignSelf:'center' }}>Choisissez une zone</Text>

        <View mt={"$1"}>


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
          selectedCenter.map((center, index) => (
            <View
              key={index}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 5,
                padding: 10,
                marginVertical: 10,
                width: "100%",
              }}
            >
              <Text style={{ color: "#0831A3", fontWeight: "600" }}>{center.name}</Text>
              <Text>Type : {center.type || "Indéfini"}</Text>
              <Text>Localisation : {center.location || "Indéfini"}</Text>
              <Text>Téléphone : {center.phone || "Indéfini"}</Text>
              <Text>Prix Novembre blue : {center.price_blue_november ? `${center.price_blue_november} FCFA` : "Indéfini"}</Text>
              <Text>Prix normal : {center.price ? `${center.price} FCFA` : "Indéfini"}</Text>
            </View>
          ))
        ) : (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 5,
              padding: 10,
              marginVertical: 10,
              width: "100%",
              alignItems: "center",
            }}
          >
            <Text>Aucun centre trouvé</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

