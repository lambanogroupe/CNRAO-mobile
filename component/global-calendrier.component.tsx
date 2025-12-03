import RNDateTimePicker from "@react-native-community/datetimepicker";
import moment from "moment";
import { useCallback, useEffect, useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { ColorTheme } from "../theme/color.theme";

LocaleConfig.locales["fr"] = {
  monthNames: [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ],
  monthNamesShort: [
    "Janv.", "Févr.", "Mars", "Avril", "Mai", "Juin",
    "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."
  ],
  dayNames: [
    "Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"
  ],
  dayNamesShort: ["Dim.", "Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."],
  today: "Aujourd'hui",
};

LocaleConfig.defaultLocale = "fr";

export default function GlobalCalendrierComponent({
  initialDate,
  handleCalendrierOnClick,
  markedDate,
  onInitialDataChange,
}) {
  const [open, setOpen] = useState(false);
  const [tempDate, setTempDate] = useState(new Date());

  const onDateChange = useCallback((event, selectedDate) => {
    if (Platform.OS === "android") {
      setOpen(false);
      if (event.type === "set") {
        const finalDate = selectedDate || tempDate;
        setTempDate(finalDate);
        onInitialDataChange(finalDate);
      }
    } else {
      if (selectedDate) setTempDate(selectedDate);
    }
  }, [tempDate]);

  const onConfirmIOS = () => {
    onInitialDataChange(tempDate);
    setOpen(false);
  };

  useEffect(() => {
    if (initialDate) {
      setTempDate(new Date(initialDate));
    }
  }, [initialDate]);

  return (
    <View>
      <Calendar
        firstDay={1}
        onDayPress={handleCalendrierOnClick}
        initialDate={
          initialDate
            ? moment(initialDate).format("YYYY-MM-DD")
            : moment().format("YYYY-MM-DD")
        }
        theme={{
          textDayFontFamily: "roboto-slab",
          dayTextColor: ColorTheme.primary[500],
          monthTextColor: ColorTheme.secondary[500],
          textMonthFontFamily: "roboto-slab",
          textMonthFontSize: 23,
          arrowColor: ColorTheme.secondary[500],
          textDisabledColor: "white",
          todayTextColor: ColorTheme.primary[500],
          todayBackgroundColor: ColorTheme.secondary[100],
        }}
        markedDates={markedDate}
        enableSwipeMonths={true}
      />

      <Pressable
        style={{
          position: "absolute",
          alignSelf: "center",
          width: "60%",
          height: 41,
          marginTop: 10,
        }}
        onPress={() => setOpen(true)}
      />

      {open && Platform.OS === "android" && (
        <RNDateTimePicker
          value={tempDate}
          mode="date"
          display="calendar"
          onChange={onDateChange}
          locale="fr"
        />
      )}

      {Platform.OS === "ios" && (
        <Modal visible={open} transparent animationType="slide">
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.4)",
              justifyContent: "flex-end",
            }}
          >
            <View
              style={{
                backgroundColor: "white",
                padding: 20,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
              }}
            >
              <RNDateTimePicker
                value={tempDate}
                mode="date"
                display="spinner"
                onChange={onDateChange}
                locale="fr"
                style={{ width: "100%" }}
              />
              <TouchableOpacity
                onPress={onConfirmIOS}
                style={{
                  marginTop: 10,
                  backgroundColor: ColorTheme.primary[500],
                  padding: 12,
                  borderRadius: 8,
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  Valider
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}
