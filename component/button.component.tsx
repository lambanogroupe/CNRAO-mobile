import {
  ActivityIndicator,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ColorTheme } from "../theme/color.theme";
import { useState } from "react";

export default function Button({
  style,
  textStyle,
  onPress,
  isLoading,
  title,
  disabled,
  loadingIndicatorColor,
}) {
  return (
    <TouchableOpacity
      style={{
        marginTop: 20,
        width: 200,
        borderRadius: 75,
        backgroundColor: ColorTheme.secondary[500],
        paddingVertical: 7,
        alignSelf: "center",
        flexDirection: "row",
        justifyContent: "center",
        opacity: isLoading || disabled ? 0.5 : 1,
        ...(style || {}),
      }}
      disabled={disabled || isLoading}
      onPress={onPress}
    >
      {isLoading && (
        <View style={{ marginRight: 15 }}>
          <ActivityIndicator
            color={loadingIndicatorColor || "black"}
          ></ActivityIndicator>
        </View>
      )}
      <Text
        style={{
          color: "white",
          textAlign: "center",
          fontSize: 15,
          fontFamily: "roboto-slab",
          ...(textStyle || {}),
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
