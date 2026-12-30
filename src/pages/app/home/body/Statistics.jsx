import { useEffect } from "react";
import StatCard from "../../../../components/ui/StatCard";
import { useStore } from "../../../../store/useStore";
import { getMonthlyChanges } from "../../../../utils/stats";
import { ArrowDown, ArrowUpLeft } from "lucide-react";
import { getErrorMsg } from "@/utils/errors";
import { addNotification } from "@/services/notificationsService";

const Statistics = () => {
  const transactionsLog = useStore((s) => s.transactionsLog);
  const selectedMonthKey = useStore((s) => s.selectedMonthKey);

  const { expensesMom, incomeMom, currentIncome, currentExpenses } = getMonthlyChanges(
    transactionsLog,
    selectedMonthKey,
  );

  const notify = async (title, key) => {
    const exists = useStore.getState().notifications.some((n) => n.key === key);
    if (exists) return;

    try {
      await addNotification({ title, key, date: Date.now(), isRead: false });
    } catch (error) {
      console.log(getErrorMsg(error));
    }
  };

  useEffect(() => {
    if (currentIncome > 0) {
      const expenseRatio = ((currentExpenses / currentIncome) * 100).toFixed();
      const nots = [50, 70, 100];

      nots.forEach((ratio) => {
        if (Number(expenseRatio) >= ratio) {
          const notificationTitle = `أنفقت ${ratio}% من دخلك`;
          const notificationKey = `expense-${ratio}`;

          notify(notificationTitle, notificationKey);
        }
      });
    }
  }, [currentIncome, currentExpenses]);

  const statistics = [
    {
      title: "المتبقي من دخل الشهر",
      value: currentIncome - currentExpenses,
    },
    {
      title: "إجمالي الدخل",
      value: currentIncome,
      mom: incomeMom,
      higherIsBetter: true,
      icon: ArrowUpLeft,
    },
    {
      title: "إجمالي المصروفات",
      value: currentExpenses,
      mom: expensesMom,
      higherIsBetter: false,
      icon: ArrowDown,
    },
  ];

  return (
    <div className="grid h-[20%] grid-cols-[minmax(0,1fr)_300px_300px] gap-3">
      {statistics.map((statis) => {
        return <StatCard key={statis.title} {...statis} />;
      })}
    </div>
  );
};
export default Statistics;
