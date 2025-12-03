import { AntDesign } from "@expo/vector-icons";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import moment, { Moment } from "moment";
import "moment/locale/fr";
import React, { useCallback, useMemo, useState } from "react";
import { ActivityIndicator, Modal, Platform, Pressable, Text, View } from "react-native";
import Animated, { FadeInRight } from "react-native-reanimated";
import { objectIsEmpty } from "../Rethinktecture/functions/object.function";
import { CalendrierInterface } from "../interface/calendrier.interface";
import { ColorTheme } from "../theme/color.theme";
import { NumberWeekGenerate } from "../utils/constant/number-week-geenrate";
import { generateWeekDay } from "../utils/function/date.function";
import { SetFirstLatterToUpper } from "../utils/function/string.function";

moment.locale("fr");

export default function CalendrierComponent({
  handleDateClick,
  dateItemStyle,
  initialDate,
}: CalendrierInterface) {
  const [index, setIndex] = useState(NumberWeekGenerate - 1);
  const [firstDate, setFirstDate] = useState(initialDate);
  const [open, setOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const dates = useMemo(() => {
    const date = [];
    for (let i = 1; i < NumberWeekGenerate; i++) {
      date.push(
        generateWeekDay(
          moment(firstDate || new Date())
            .subtract(NumberWeekGenerate - i, "weeks")
            .toDate()
        )
      );
    }
    date.push(generateWeekDay(firstDate || new Date()));
    for (let i = 1; i < NumberWeekGenerate; i++) {
      date.push(
        generateWeekDay(
          moment(firstDate || new Date())
            .add(i, "week")
            .toDate()
        )
      );
    }
    return date;
  }, [firstDate]);

  const currentMonth = useMemo(() => {
    const currentDates = dates?.[index];
    if (!currentDates || objectIsEmpty(currentDates)) return;

    const monthData = currentDates.map((item) => moment(item).startOf("month"));
    const monthObject: { [key: string]: number } = {};

    for (const element of monthData) {
      const key = element.toISOString();
      monthObject[key] = (monthObject[key] || 0) + 1;
    }

    const keys = Object.keys(monthObject);
    if (!keys.length) return;

    return moment(new Date(
      monthObject[keys[0]] >= (monthObject[keys[1]] || 0)
        ? keys[0]
        : keys[1]
    ));
  }, [index, dates]);

  const nextWeek = useCallback(() => {
    if (isNavigating || !Array.isArray(dates)) return;
    setIsNavigating(true);

    if (index + 1 >= dates.length) {
      setIsNavigating(false);
      return;
    }

    if (index + 1 > dates.length - 3) {
      const newFirstDate = dates[index + 1]?.[0];
      if (newFirstDate) {
        setFirstDate(newFirstDate);
        setIndex(NumberWeekGenerate - 1);
      }
    } else {
      setIndex((prev) => prev + 1);
    }

    setTimeout(() => setIsNavigating(false), 300);
  }, [index, dates, isNavigating]);

  const prevWeek = useCallback(() => {
    if (isNavigating || !Array.isArray(dates)) return;
    setIsNavigating(true);

    if (index - 1 < 0) {
      setIsNavigating(false);
      return;
    }

    if (index - 1 < 2) {
      const newFirstDate = dates[index - 1]?.[0];
      if (newFirstDate) {
        setFirstDate(newFirstDate);
        setIndex(NumberWeekGenerate - 1);
      }
    } else {
      setIndex((prev) => prev - 1);
    }

    setTimeout(() => setIsNavigating(false), 300);
  }, [index, dates, isNavigating]);

  const generateDateItemProps = useCallback(
    (date: Moment) => {
      let props = {};
      const formatted = date.format("YYYY-MM-DD");

      if (
        formatted === moment(initialDate || new Date()).format("YYYY-MM-DD") &&
        !(dateItemStyle && dateItemStyle[formatted])
      ) {
        props = { ...props, borderWidth: 2, borderColor: "primary.500" };
      }

      if (dateItemStyle && dateItemStyle[formatted]) {
        const data = { ...dateItemStyle[formatted] };
        delete data.text;
        props = { ...props, ...data };
      }

      return props;
    },
    [dateItemStyle, initialDate]
  );

  const generateDateItemTextProps = useCallback(
    (date: Moment) => {
      const formatted = date.format("YYYY-MM-DD");
      return dateItemStyle?.[formatted]?.text || {};
    },
    [dateItemStyle]
  );

  const dateOnClick = useCallback(
    (date: Moment) => {
      if (isNavigating) return; // bloque clics rapides sur dates
      handleDateClick?.(date.toDate());
    },
    [handleDateClick, isNavigating]
  );

  const dateTextOnClick = useCallback(() => {
    setOpen(true);
  }, []);

  const datePickerOnChange = useCallback((e: any) => {
    setOpen(false);
    if (e.type !== "set") return;
    setFirstDate(new Date(+e.nativeEvent.timestamp));
  }, []);

  return (
    <View
      style={{
        alignSelf: "center",
        width: "100%",
        borderRadius: 10,
        backgroundColor: "white",
        height: 121,
      }}
    >
      <View
        style={{
          marginVertical: 5,
          width: "90%",
          alignSelf: "center",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Pressable onPress={prevWeek} disabled={isNavigating}>
          <AntDesign name="left" size={24} color={isNavigating ? "lightgray" : "gray"} />
        </Pressable>

        {isNavigating ? (
          <ActivityIndicator size="small" color={ColorTheme.secondary[500]} style={{ marginHorizontal: 15 }} />
        ) : (
          ((Platform.OS === "ios" && !open) || Platform.OS === "android") && (
            <Pressable onPress={dateTextOnClick}>
              <Text
                style={{
                  fontSize: 20,
                  color: ColorTheme.secondary[500],
                  marginHorizontal: 15,
                  fontFamily: "roboto-slab",
                }}
              >
                {SetFirstLatterToUpper(currentMonth?.format("MMMM YYYY") || "")}
              </Text>
            </Pressable>
          )
        )}
        {open && (
          Platform.OS === "ios" ? (
            <Modal visible={open} transparent animationType="slide">
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  backgroundColor: "rgba(0,0,0,0.5)",
                }}
              >
                <View
                  style={{
                    backgroundColor: "white",
                    marginHorizontal: 20,
                    borderRadius: 10,
                    padding: 20,
                  }}
                >
                  <RNDateTimePicker
                    value={currentMonth?.toDate?.() ?? new Date()}
                    mode="date"
                    display="spinner"
                    onChange={datePickerOnChange}
                    locale="fr"
                  />
                  <Pressable onPress={() => setOpen(false)} style={{ marginTop: 10 }}>
                    <Text style={{ textAlign: "center", color: "blue" }}>Fermer</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>
          ) : (
            <RNDateTimePicker
              value={currentMonth?.toDate?.() ?? new Date()}
              mode="date"
              display="calendar"
              onChange={datePickerOnChange}
              locale="fr"
            />
          )
        )}


        <Pressable onPress={nextWeek} disabled={isNavigating}>
          <AntDesign name="right" size={24} color={isNavigating ? "lightgray" : "gray"} />
        </Pressable>
      </View>

      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
        }}
      >
        {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((d) => (
          <Text
            key={d}
            style={{
              flex: 1,
              color: "#5CA234",
              textAlign: "center",
              fontFamily: "roboto-slab",
              fontWeight: "bold",
            }}
          >
            {d}
          </Text>
        ))}
      </View>

      <View style={{ flex: 1, flexDirection: "row" }}>
        {Array.isArray(dates?.[index]) &&
          dates[index].map((date) => (
            <Animated.View
              style={{ flex: 1 }}
              key={date.toString()}
              entering={FadeInRight}
            >
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Pressable
                  style={{
                    width: 31,
                    height: 31,
                    borderRadius: 75,
                    justifyContent: "center",
                    marginHorizontal: 5,
                    alignItems: "center",
                    ...generateDateItemProps(date),
                  }}
                  onPress={() => dateOnClick(date)}
                  disabled={isNavigating}
                >
                  <Text
                    style={{
                      color:
                        date.format("YYYY-MM") === currentMonth?.format("YYYY-MM")
                          ? ColorTheme.primary[500]
                          : "gray",
                      fontSize: 15,
                      textAlign: "center",
                      fontFamily: "roboto-slab",
                      ...generateDateItemTextProps(date),
                    }}
                  >
                    {date.format("DD")}
                  </Text>
                </Pressable>
              </View>
            </Animated.View>
          ))}
      </View>
    </View>
  );
}
