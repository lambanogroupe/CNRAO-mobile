import { ConfigStateEnum } from "../../enum/config-state.enum";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { BSON } from "realm";
const UserSchema = {
  name: DbSchemaEnum.User,
  properties: {
    _id: { type: "objectId", default: () => new BSON.ObjectId() },
    id: { type: "int", default: -1 },
    firstname: { type: "string", default: "" },
    lastname: { type: "string", default: "" },
    email: { type: "string", default: "" },
    username: { type: "string", default: "" },
    place_residence: { type: "string", default: "" },
    contry: { type: "string", default: "" },
    profil: { type: "string", default: "" },
    password: { type: "string", default: "" },
    phone: { type: "string", default: "" },
    phone_code: { type: "string", default: "" },
    birthday: { type: "string", default: "" },
    sexe: { type: "string", default: "" },
    is_menopausal: { type: "int", default: 0 },
    notif: { type: "int", default: 0 },
    type: { type: "string", default: "" },
  },
};

export { UserSchema };
