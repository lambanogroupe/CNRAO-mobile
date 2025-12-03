import CalendrierComponent from "./calendrier.component";
import { useState } from "react";
import moment from "moment";
import { Entypo } from "@expo/vector-icons";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";
import { Pressable, Text, View } from "react-native";
import { ColorTheme } from "../theme/color.theme";

export default function PlageComponent({ data, handleOnClick }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View
      style={{
        overflow: "hidden",
        width: "85%",
        borderRadius: 15,
        backgroundColor: "white",
        alignSelf: "center",
        marginVertical: 5,
      }}
    >
      <Pressable
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingVertical: 5,
        }}
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text
          style={{
            marginVertical: 5,
            fontSize: 12,
            marginLeft: 10,
            fontFamily: "roboto-slab",
          }}
        >
          {moment(data.date).format("dddd LL")}
        </Text>
        <Entypo
          name={!isOpen ? "chevron-small-down" : "chevron-small-up"}
          size={30}
          style={{ marginRight: 15 }}
          color="black"
        />
      </Pressable>
      {isOpen && (
        <Animated.View entering={FadeInUp} exiting={FadeInDown}>
          <View
            style={{
              backgroundColor: "#f4f4f5",
              width: "100%",
              alignSelf: "center",
              flexWrap: "wrap",
              flexDirection: "row",
            }}
          >
            {data.timeSlots?.map((item) =>
              item?.available ? (
                <Pressable
                  style={{
                    margin: 10,
                    width: "25%",
                    height: 41,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: ColorTheme.secondary[500],
                  }}
                  onPress={() => handleOnClick(item)}
                  key={item.code?.toString()}
                >
                  <Text
                    style={{
                      color: "white",
                      textAlign: "center",
                      fontFamily: "roboto-slab",
                    }}
                  >
                    {item.time_start_convert}
                  </Text>
                </Pressable>
              ) : (
                <View></View>
              )
            )}
          </View>
        </Animated.View>
      )}
    </View>
  );
}
