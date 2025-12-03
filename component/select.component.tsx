import AntDesign from "@expo/vector-icons/AntDesign";
import { useRef, useState } from "react";
import {
  Platform,
  Pressable,
  View
} from "react-native";
import RNPickerSelect from "react-native-picker-select";

export default function SelectComponent({
  data,
  placeholder,
  selectedValue,
  onValueChange,
  style,
}) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const selectRef = useRef(null);

  const handleLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    setDimensions({ width, height });
  };

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        ...(style || {}),
      }}
      onLayout={handleLayout}
    >
      <RNPickerSelect
        ref={selectRef}
        onValueChange={(e) => {
          if (e === undefined) {
            onValueChange({ target: { value: "" } });
          } else {
            onValueChange(e);
          }
        }}
        placeholder={{ label: placeholder, value: null }}
        items={data}
        value={selectedValue}
        useNativeAndroidPickerStyle={false}
        style={{
          inputIOS: {
            fontSize: 16,
            paddingHorizontal: 10,
            paddingVertical: 8,
            color: "black",
            width: dimensions.width - 28,
            flexWrap: "wrap",         // ✅ casser la ligne
          },
          inputAndroid: {
            fontSize: 16,
            paddingHorizontal: 10,
            paddingVertical: 8,
            color: "black",
            width: dimensions.width - 28,
            flexWrap: "wrap",         // ✅ casser la ligne
          },
          placeholder: {
            color: "gray",
          },
        }}
      />
      <Pressable
        style={{ marginRight: 10 }}
        onPress={() => {
          if (Platform.OS === "ios" && selectRef.current?.togglePicker) {
            selectRef.current.togglePicker(true);
          }
        }}
      >
        <AntDesign name="down" size={18} color="black" />
      </Pressable>
    </View>
  );
}
