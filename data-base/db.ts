import { ObjectSchema } from "realm";
import { configSchema } from "./schema/config.schema";
import { UserSchema } from "./schema/user.schema";
import { RegleSchema } from "./schema/regle.schema";
import { PalpationSchema } from "./schema/palpation.schema";
import { DepistageSchema } from "./schema/depistage.schema";
import { UserQuizzesSchema } from "./schema/userquizzes.schema";
import { SaveSchema } from "./schema/save.config";

export const schema: ObjectSchema[] = [
  configSchema,
  UserSchema,
  RegleSchema,
  PalpationSchema,
  DepistageSchema,
  UserQuizzesSchema,
  SaveSchema,
  // schemaVersion: 9,
];
