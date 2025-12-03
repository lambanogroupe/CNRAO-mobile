import { useRealm } from "@realm/react";
import { useCallback } from "react";
import { RemoveToDatabaseInterface } from "../interface/remove-to-data-base.interface";

export function useDatabase() {
  const realm = useRealm();
  const saveToDatabase = useCallback(
    (resourceName: string, data: Object | Array<any>) => {
      realm.write(() => {
        realm.create(resourceName, data);
      });
    },
    [realm]
  );
  const updateToDatabase = useCallback(
    (
      resourceName: string,
      oldData: Object | Array<any>,
      data: Object | Array<any>
    ) => {
      realm.write(() => {
        let { _id, ...oldDataDetails } = oldData as any;
        if (typeof oldData == "object") {
          realm.create(resourceName, { ...oldDataDetails, ...data });
        } else {
          if (typeof data == "object") {
            realm.create(resourceName, [...oldData, data]);
          } else {
            realm.create(resourceName, [...oldData, ...data]);
          }
        }
      });
    },
    [realm]
  );
  const removeToDatabase = useCallback(
    ({ resource, id, resourceName }: RemoveToDatabaseInterface) => {
      if (id) {
        const elements = realm.objects(resourceName);
        const element = elements.filtered("_id=$0", [
          new Realm.BSON.ObjectId(id),
        ]);
        if (element.length) {
          realm.write(() => {
            realm.delete(element);
          });
        }
        return true;
      } else if (resource) {
        realm.write(() => {
          realm.delete(resource);
        });
        return true;
      }
      return false;
    },
    [realm]
  );

  const removeAllToDatabase = useCallback(() => {
    realm.write(() => {
      realm.deleteAll();
    });
  }, [realm]);

  const findAllToDatabase = useCallback(
    (resourceName: string) => {
      return realm?.objects(resourceName);
    },
    [realm]
  );

  return {
    saveToDatabase,
    updateToDatabase,
    removeToDatabase,
    removeAllToDatabase,
    findAllToDatabase,
  };
}
