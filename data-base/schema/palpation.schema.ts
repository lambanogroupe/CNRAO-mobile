import { formatData } from "./regle.schema";

import { DbSchemaEnum } from "../../enum/data-base-name.enum";

const PalpationSchema = {
  name: DbSchemaEnum.Palpation,
  properties: {
    ...formatData,
  },
};

export { PalpationSchema };
