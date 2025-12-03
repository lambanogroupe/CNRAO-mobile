// import { RemoveToDatabaseInterface } from "../interface/remove-to-data-base.interface";
// import { realm } from "./db";
// export function saveToDatabase(
//   resourceName: string,
//   data: Object | Array<any>
// ) {
//   realm.write(() => {
//     realm.create(resourceName, data);
//   });
// }

// export function updateToDatabase(
//   resourceName: string,
//   oldData: Object | Array<any>,
//   data: Object | Array<any>
// ) {
//   realm.write(() => {
//     if (typeof oldData == "object") {
//       realm.create(resourceName, { ...oldData, ...data });
//     } else {
//       if (typeof data == "object") {
//         realm.create(resourceName, [...oldData, data]);
//       } else {
//         realm.create(resourceName, [...oldData, ...data]);
//       }
//     }
//   });
// }
// export function removeToDatabase({
//   resource,
//   id,
//   resourceName,
// }: RemoveToDatabaseInterface) {
//   if (id) {
//     const elements = realm.objects(resourceName);
//     const element = elements.filtered("id=$0", [id]);
//     if (element.length) {
//       realm.write(() => {
//         realm.delete(element);
//       });
//     }
//     return true;
//   } else if (resource) {
//     realm.write(() => {
//       realm.delete(resource);
//     });
//     return true;
//   }
//   return false;
// }

// export function removeAllToDatabase() {
//   realm.write(() => {
//     realm.deleteAll();
//   });
// }

// export function findAllToDatabase(resourceName: string) {
//   console.log(realm);
//   return realm?.objects(resourceName);
// }
