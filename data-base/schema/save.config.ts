import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { BSON } from "realm";
const SaveSchema = {
  name: DbSchemaEnum.save,
  properties: {
    _id: { type: "objectId", default: () => new BSON.ObjectId() },
    id: { type: "int", default: -1 },
    isSave: { type: "mixed", default: "0" },
  },
};

export { SaveSchema };
