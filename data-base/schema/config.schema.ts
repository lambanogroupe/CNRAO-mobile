import { boolean } from "yup";
import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { BSON } from "realm";

const configSchema = {
  name: DbSchemaEnum.Config,
  properties: {
    state: { type: "string", default: ConfigStateEnum.Setup },
    _id: { type: "objectId", default: () => new BSON.ObjectId() },
    token: { type: "string", default: "" },
    isfirst: { type: "string" , default: "0" },
    date: { type: "string" , default: "" },
  },
};

export { configSchema };
