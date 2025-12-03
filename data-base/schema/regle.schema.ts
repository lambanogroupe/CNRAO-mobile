import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { BSON } from "realm";
export const formatData = {
  _id: { type: "objectId", default: () => new BSON.ObjectId() },
  date: "date",
  next_date: "date",
  id: "int",
};

const RegleSchema = {
  name: DbSchemaEnum.Regle,
  properties: {
    date_palpation_start: "date",
    ...formatData,
  },
};

export { RegleSchema };
