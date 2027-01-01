import { format, formatDistanceToNowStrict, parse, subMonths } from "date-fns";
import { ar } from "date-fns/locale";

const MONTH_KEY = "yyyy-MM";
const stringToDate = (monthKey) => parse(monthKey, MONTH_KEY, new Date());

export const getTodayDate = () => {
  return format(new Date(), "yyyy-MM-dd");
};

export const getCurrentMonthKey = () => {
  return format(new Date(), MONTH_KEY);
};

export const getMonthKey = (monthKey, offset) => {
  return format(subMonths(stringToDate(monthKey), offset), MONTH_KEY);
};

export const getMonthName = (monthKey) => {
  return format(stringToDate(monthKey), "MMMM yy", { locale: ar });
};

export const titmeAgo = (date) =>
  formatDistanceToNowStrict(date, { addSuffix: true, locale: ar, roundingMethod: "floor" });
