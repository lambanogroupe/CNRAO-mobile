import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { BSON } from "realm";

const UserQuizzesSchema = {
  name: DbSchemaEnum.Quizzes,
  properties: {
    _id: { type: "objectId", default: () => new BSON.ObjectId() },
    id: { type: "int", default: -1 },
    mamo_deja_effectue: { type: "string", default: "" },
    mamo_date: { type: "string", default: "" },

    depist_deja_effectue: { type: "string", default: "" },
    depist_je_suis_positive: { type: "string", default: "" },
    depist_date: { type: "string", default: "" },
    depist_phase_cancer: { type: "string", default: "" },
    depist_je_suis_suvis: { type: "string", default: "" },
    depist_nom_centre: { type: "string", default: "" },
    depist_nom_medecin: { type: "string", default: "" },

    palp_deja_effectue: { type: "string", default: "" },
    palp_date: { type: "string", default: "" },
    palp_date_derniere_regles: { type: "string", default: "" },
    palp_presence_anomalie: { type: "string", default: "" },
  },
};

export { UserQuizzesSchema };
