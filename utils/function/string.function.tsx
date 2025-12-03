export function SetFirstLatterToUpper(text: string) {
  if (!text?.length) return "";
  const data = text?.split("");
  data[0] = data[0]?.toUpperCase();
  return data.join("");
}
