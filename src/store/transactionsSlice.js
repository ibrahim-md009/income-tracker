import { getCurrentMonthKey } from "../utils/dates";

export const createTransactionsSlice = (set) => ({
  transactionsLog: [],
  setTransactionsLog: (value) => set(() => ({ transactionsLog: value })),

  selectedMonthKey: getCurrentMonthKey(),
  editingId: "",

  tranKind: "",
  tranCat: "",
  tranDate: "",
  tranSearch: "",
  underFiltering: false,

  //filtering
  changeFilter: (tran, e) =>
    set(() => ({
      [tran]: e,
      underFiltering: true,
    })),
  clearFiltering: () =>
    set(() => ({
      tranSearch: "",
      tranDate: "",
      tranCat: "",
      tranKind: "",
      underFiltering: false,
    })),
});
