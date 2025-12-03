import { EventTypeEnum } from "../../enum/event-type.enum";
import { ColorTheme } from "../../theme/color.theme";

export const eventStyle = {
  [EventTypeEnum.Regle]: {
    text: {
      color: "white",
    },
    backgroundColor: ColorTheme.secondary[500],
  },
  [EventTypeEnum.Depistage]: {
    text: {
      color: "white",
    },
    backgroundColor: "gray",
  },
  [EventTypeEnum.Rapport]: {
    text: {
      color: "white",
    },
    backgroundColor: ColorTheme.primary[500],
  },
  [EventTypeEnum.Mammographie]: {
    text: {
      color: "white",
    },
    backgroundColor: "#ec4899",
  },
  [EventTypeEnum.Palpation]: {
    text: {
      color: "white",
    },
    backgroundColor: ColorTheme.primary[500],
  },
  [EventTypeEnum.PSA]: {
    text: { color: "white" },
    backgroundColor: ColorTheme.primary[500],
  },
  [EventTypeEnum.Echoggraphie]: {
    text: { color: "white" },
    backgroundColor: ColorTheme.secondary[500],
  },
  [EventTypeEnum.Urologie]: {
    backgroundColor: "#00AAFF",
    text: { color: "white" },
  },
  [EventTypeEnum.AutoHPV]: {
    backgroundColor: "#00AAFF",
    text: { color: "white" },
  },
  [EventTypeEnum.InspectionVisuelle]: {
    text: { color: "white" },
    backgroundColor: ColorTheme.secondary[500],
  },
  [EventTypeEnum.Frottis]: {
    text: { color: "white" },
    backgroundColor: ColorTheme.primary[500],
  },
};
