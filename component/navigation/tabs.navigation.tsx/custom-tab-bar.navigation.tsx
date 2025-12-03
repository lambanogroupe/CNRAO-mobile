import {
  Feather,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ColorTheme } from "../../../theme/color.theme";
import { ScreenName } from "../../../utils/constant/screen-name.contant";

export default function CustomTabBarNavigation({
  state,
  descriptors,
  navigation,
}) {
  // Mapping entre les routes et leurs labels personnalisés
  const customLabels = {
    [ScreenName.TabHome]: "Accueil",
    [ScreenName.Suivi]: "Données suivi",
    [ScreenName.ArticleConseilHome]: "Astuces et conseils",
    [ScreenName.CalendrierTab]: "Mes RDV",
    [ScreenName.ProfileTab]: "Profil", // tu peux garder ou changer
  };

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const screenName = route.name;
        const label = customLabels[screenName] || screenName;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate({ name: route.name, merge: true });
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        // Icône par screen
        const renderIcon = (color, size) => {
          if (screenName === ScreenName.TabHome) {
            return <Feather name="home" size={size} color={color} />;
          }
          if (screenName === ScreenName.ProfileTab) {
            return <Ionicons name="person" size={size} color={color} />;
          }
          if (screenName === ScreenName.CalendrierTab) {
            return (
              <MaterialCommunityIcons
                name="calendar-range-outline"
                size={size}
                color={color}
              />
            );
          }
          if (screenName === ScreenName.Suivi) {
            return <MaterialIcons name="insights" size={size} color={color} />;
          }
          if (screenName === ScreenName.ArticleConseilHome) {
            return (
              <MaterialCommunityIcons
                name="text-box-outline"
                size={size}
                color={color}
              />
            );
          }
          return null;
        };

        return (
          <Pressable
            key={screenName}
            style={styles.tab}
            onPress={onPress}
            onLongPress={onLongPress}
          >
            <View style={styles.iconContainer}>
              {isFocused ? (
                <View style={styles.focusedOuterCircle}>
                  <View style={styles.focusedInnerCircle}>
                    {renderIcon("white", 22)}
                  </View>
                </View>
              ) : (
                renderIcon(ColorTheme.secondary[500], 26)
              )}
            </View>
            <Text
              style={[
                styles.label,
                {
                  color: "#000", // toujours noir
                  fontWeight: "700", // toujours bold
                },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    elevation: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    width: "100%",
    backgroundColor: "white",
    paddingHorizontal: 10,
    paddingTop: 1, // gardé juste en haut si tu veux un peu d'air
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 0, // supprime la marge interne
  },
  iconContainer: {
    height: 35, // fixe la hauteur pour garder les textes alignés
    justifyContent: "center",
    alignItems: "center",
  },
  focusedOuterCircle: {
    width: 50,
    height: 50,
    borderRadius: 75,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  focusedInnerCircle: {
    width: 40,
    height: 40,
    borderRadius: 75,
    backgroundColor: ColorTheme.secondary[500],
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 10,
    marginTop: 2,
    textAlign: "center",
    includeFontPadding: false,
    paddingBottom: 0,
    marginBottom: 0,
  },
});

