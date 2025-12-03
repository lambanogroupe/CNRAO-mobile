import { subject } from "@casl/ability";
import { EventTypeEnum } from "../../enum/event-type.enum";
import { ReducerEnum } from "../../enum/reducer.enum";
import { SubjectEnum } from "../../enum/subject.enum";
import { eventStyle } from "./event-style.constant";

export const eventLabel = {
  [EventTypeEnum.Depistage]: "Consultation",
  [EventTypeEnum.Mammographie]: "Mammographie",
  [EventTypeEnum.Palpation]: "Auto-palpation",
  [EventTypeEnum.PSA]: "PSA",
  [EventTypeEnum.Echoggraphie]: "Echographie",
  [EventTypeEnum.Urologie]: "Consultation",
  [EventTypeEnum.AutoHPV]: "Auto-test HPV",
  [EventTypeEnum.InspectionVisuelle]: "Inspection visuelle",
  [EventTypeEnum.Frottis]: "Frottis",
  [EventTypeEnum.Regle]: "Règle",
};

export const CanserProstate = {
  [EventTypeEnum.PSA]: {
    label: "PSA",
    uri: "v1/web/cancer-prostate/psa",
    type: EventTypeEnum.PSA,
    text: "PSA",
    reducer: ReducerEnum.PasProstate,
  },
  [EventTypeEnum.Urologie]: {
    label: "Consultation",
    uri: "v1/web/cancer-prostate/consultations",
    type: EventTypeEnum.Urologie,
    text: "Consultation",
  },
  [EventTypeEnum.Echoggraphie]: {
    label: "Echographie",
    uri: "v1/web/cancer-prostate/ultrasounds",
    type: EventTypeEnum.Echoggraphie,
    text: "Echographie",
  },
};
export const CanserSeinEvent = {
  [EventTypeEnum.Palpation]: {
    label: "Auto-palpation",
    subject: SubjectEnum.Palpation,
    uri: "v1/web/cancer/palpations",
    type: EventTypeEnum.Palpation,
    text: "Auto-palpation effectuée",
  },
  [EventTypeEnum.Regle]: {
    label: "Règles",
    subject: SubjectEnum.Regle,
    uri: "v1/web/cancer/menstruations",
    type: EventTypeEnum.Regle,
    text: "Début de règles",
  },
  [EventTypeEnum.Depistage]: {
    label: "Consultation",
    subject: SubjectEnum.Depistage,
    uri: "v1/web/cancer/screening",
    type: EventTypeEnum.Depistage,
    text: "Consultation effectuée",
  },
  [EventTypeEnum.Mammographie]: {
    label: "Mammographie",
    subject: SubjectEnum.Mammogaphie,
    uri: "v1/web/cancer/screening",
    type: EventTypeEnum.Mammographie,
    text: "Mammographie effectuée",
    reducer: ReducerEnum.Depistage,
  },
};

export const CancerColUterusEvent = {
  [EventTypeEnum.AutoHPV]: {
    label: eventLabel[EventTypeEnum.AutoHPV],
    // subject: SubjectEnum.AutoHPV,
    uri: "v1/web/cervical-cancer/auto-test-hpvs",
    type: EventTypeEnum.AutoHPV,
    text: eventLabel[EventTypeEnum.AutoHPV],
    color: "gray.500",
  },
  [EventTypeEnum.InspectionVisuelle]: {
    label: eventLabel[EventTypeEnum.InspectionVisuelle],
    // subject: SubjectEnum.InspectionVisuelle,
    uri: "v1/web/cervical-cancer/inspection-visuelles",
    type: EventTypeEnum.InspectionVisuelle,
    text: eventLabel[EventTypeEnum.InspectionVisuelle],
    color: "gray.500",
  },
  [EventTypeEnum.Frottis]: {
    label: eventLabel[EventTypeEnum.Frottis],
    // subject: SubjectEnum.Frottis,
    uri: "v1/web/cervical-cancer/frottis",
    type: EventTypeEnum.Frottis,
    text: eventLabel[EventTypeEnum.Frottis],
    color: "gray.500",
  },
};

export const CancerRectumEvent = {
  [EventTypeEnum.Depistage]: {
    label: "Consultation",
    subject: SubjectEnum.Depistage,
    uri: "v1/web/cancer-colorectals/colorectals",
    type: EventTypeEnum.Depistage,
    text: "Consultation",
  },
};

export const Events = [
  {
    label: SubjectEnum.CancerProstate,
    event: CanserProstate,
  },
  {
    label: SubjectEnum.CancerSein,
    event: CanserSeinEvent,
  },
  {
    label: SubjectEnum.CancerRectum,
    event: CancerRectumEvent,
  },
  {
    label: SubjectEnum.CancerColUlterus,
    event: CancerColUterusEvent,
  },
];
