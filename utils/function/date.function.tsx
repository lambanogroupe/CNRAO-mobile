import moment from "moment";
moment.locale("fr");
const date = moment();

export const generateWeekDay = (date: Date) => {
  const dates = [];
  const dayIndex = new Date(date).getDay() - 1;
  for (let i = 0; i < dayIndex; i++) {
    dates[i] = moment(date)
      .subtract(dayIndex - i, "day")
      .startOf("day");
  }
  for (let i = dayIndex; i <= 6; i++) {
    dates[i] = moment(date)
      .add(i - dayIndex, "day")
      .startOf("day");
  }
  return dates;
};

export function momentToFrench(params?: any): typeof date {
  return moment(params || new Date());
}
