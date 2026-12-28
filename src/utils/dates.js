import { format, parse, subMonths } from "date-fns";
import { arEG } from "date-fns/locale";

const MONTH_KEY = "yyyy-MM";

const stringToDate = (monthKey) => parse(monthKey, MONTH_KEY, new Date());

export const getTodayDate = () => {
  return format(new Date(), "yyyy-MM-dd");
};
export const getCurrentMonthKey = () => {
  return format(new Date(), MONTH_KEY);
};

export const getPreviousMonthKey = (monthKey, monthsBack = 1) => {
  return format(subMonths(stringToDate(monthKey), monthsBack), MONTH_KEY);
};

export const getMonthName = (monthKey) => {
  return format(stringToDate(monthKey), "yy MMMM", { locale: arEG });
};
