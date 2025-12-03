import { useCallback, useEffect } from "react";
import { DbSchemaEnum } from "../../enum/data-base-name.enum";
import { objectIsEmpty } from "../../Rethinktecture/functions/object.function";
import { useDispatch } from "react-redux";
import {
  GET_RESOURCE_REQUEST,
  addResource,
  updateResource,
} from "../../Store/reducers/action";
import { ReducerEnum } from "../../enum/reducer.enum";
import { useRequest } from "../../Rethinktecture/hook/fetch-data.hook";
import moment from "moment";
import { useDatabase } from "../../hooks/use-data-base.hook";

export default function LoaderComponent({ setIsLoad }) {
  const dispatch = useDispatch();
  //chargement des données dans la base locale
  const { findAllToDatabase } = useDatabase();
  useEffect(() => {
    const config = findAllToDatabase(DbSchemaEnum.Config);
    const configData = config?.toJSON()?.at(-1);
    if (!objectIsEmpty(configData)) {
      dispatch(addResource(ReducerEnum.Config, configData));
      dispatch(
        updateResource(ReducerEnum.RequestConfig, { token: configData.token })
      );
    }
    const user = findAllToDatabase(DbSchemaEnum.User);
    const userData = user?.toJSON()?.at(-1);
    if (!objectIsEmpty(userData)) {
      const age = moment().diff(userData?.birthday, "years");
      const isOlder = age >= 45;
      dispatch(
        addResource(ReducerEnum.User, {
          ...userData,
          sex: userData?.sexe,
          age,
          isOlder,
        })
      );
      setIsLoad(1);
    } else setIsLoad(-1);
  }, []);
  return null;
}
