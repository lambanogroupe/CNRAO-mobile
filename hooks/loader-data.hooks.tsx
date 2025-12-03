import { useCallback } from "react";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import { GET_RESOURCE_REQUEST } from "../Store/reducers/action";

export const useLoaderData = () => {
  const { fetchData } = useRequest();
  const fetchRequest = useCallback(async (uri: string, query?: object) => {
    const { error, data } = await fetchData({
      type: GET_RESOURCE_REQUEST,
      uri: uri,
      payload: { query },
    });
    if (error.code == -1) return data;
  }, []);
  const getData = useCallback(async () => {
    
  }, []);
  return { getData };
};
