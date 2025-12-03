import { formatData } from "./regle.schema";

import { DbSchemaEnum } from "../../enum/data-base-name.enum";

const DepistageSchema = {
  name: DbSchemaEnum.Depistage,
  properties: {
    ...formatData,
  },
};

export { DepistageSchema };
