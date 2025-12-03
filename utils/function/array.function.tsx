export function getMin(array: any[], field?: string) {
  if (!array.length) return null;
  let min = array[0];
  for (let element of array) {
    if (typeof min == "undefined" || min == null) {
      min = element;
    }
    if (field) {
      if (element && element[field]) {
        if (min[field] > element[field] || (!min[field] && element[field])) {
          min = element;
        }
      }
    } else if (element && min > element) {
      min = element;
    }
  }
  return min;
}
