import { Events } from "../utils/constant/event-label.constant";
import { Can } from "../context/ability.context";
import { Action } from "../enum/actions.enum";
import { FontAwesome } from "@expo/vector-icons";
import { eventStyle } from "../utils/constant/event-style.constant";
import { Text, View } from "react-native";
import { ColorTheme } from "../theme/color.theme";

export default function Indicator() {
  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {Events.map((item) => (
        <Can key={item.label} I={Action.Read} a={item.label}>
          {Object.values(item.event).map((item) => {
            const bg = eventStyle[item.type].backgroundColor.split(".");
            return (
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {item.subject ? (
                  <Can I={Action.Read} a={item.subject}>
                    <View style={{ flexDirection: "row", marginHorizontal: 5 }}>
                      <FontAwesome
                        name="circle"
                        size={24}
                        color={
                          bg.length == 1 ? bg[0] : ColorTheme[bg[0]][bg[1]]
                        }
                      />
                      <Text style={{ marginLeft: 8 }}>{item.label}</Text>
                    </View>
                  </Can>
                ) : (
                  <View style={{ flexDirection: "row", marginHorizontal: 5 }}>
                    <FontAwesome
                      name="circle"
                      size={24}
                      color={bg.length == 1 ? bg[0] : ColorTheme[bg[0]][bg[1]]}
                    />
                    <Text style={{ marginLeft: 8 }}>{item.text}</Text>
                  </View>
                )}
              </View>
            );
          })}
        </Can>
      ))}
    </View>
  );
}
