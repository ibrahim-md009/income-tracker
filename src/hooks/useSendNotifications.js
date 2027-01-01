import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import { addNotification } from "@/services/notificationsService";
import { getErrorMsg } from "@/utils/errors";
import { getMonthlyChanges } from "@/utils/stats";
import { getCurrentMonthKey, getTodayDate } from "@/utils/dates";
import { format } from "date-fns";

const notify = async (title, key) => {
  const exists = useStore.getState().notifications.some((n) => n.key === key);
  if (exists) return;

  try {
    await addNotification({ title, key, date: Date.now(), isRead: false });
  } catch (error) {
    console.log(getErrorMsg(error));
  }
};

export const useSendNotification = () => {
  const transactionsLog = useStore((s) => s.transactionsLog);
  const reminderTime = useStore((s) => s.settings.notifications.reminderTime);
  const dailyReminder = useStore((s) => s.settings.notifications.dailyReminder);
  const notificationsLoaded = useStore((s) => s.notificationsLoaded);

  const { currentIncome, currentExpenses } = getMonthlyChanges(transactionsLog, getCurrentMonthKey());

  useEffect(() => {
    if (!notificationsLoaded || !dailyReminder || !reminderTime) return;

    const check = () => {
      const today = getTodayDate();
      const passed = format(new Date(), "HH:mm") >= reminderTime;

      if (!passed || localStorage.getItem("lastReminder") === today) return;

      localStorage.setItem("lastReminder", today);
      notify("صباح الخير لا تنسى أن تلقي نظرة على  معاملاتك هذا اليوم", `${today}-remind`);
    };
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, [dailyReminder, notificationsLoaded, reminderTime]);

  useEffect(() => {
    if (!notificationsLoaded || currentIncome <= 0) return;
    const expenseRatio = ((currentExpenses / currentIncome) * 100).toFixed();
    const nots = [50, 70, 100];

    nots.forEach((ratio) => {
      if (Number(expenseRatio) >= ratio) {
        const notificationTitle = `أنفقت ${ratio}% من دخلك`;
        const notificationKey = `${getCurrentMonthKey()}-expense-${ratio}`;

        notify(notificationTitle, notificationKey);
      }
    });
  }, [notificationsLoaded, currentIncome, currentExpenses]);
};
