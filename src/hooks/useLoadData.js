import { useEffect } from "react";
import { useAuth } from "@/store/useAuth";
import { useStore } from "@/store/useStore";
import { getErrorMsg } from "@/utils/errors";

import { subToTransactionsLog } from "../services/transactionsServices";
import { subToCategories } from "../services/categoriesServices";
import { subToSettings } from "../services/settingsServices";
import { subToNotifications } from "../services/notificationsService";

const onError = (error) => {
  console.log(getErrorMsg(error));
};

export const useLoadData = () => {
  const uid = useAuth((a) => a.user?.uid);
  const setTransactionsLog = useStore((s) => s.setTransactionsLog);
  const setCategories = useStore((s) => s.setCategories);
  const replaceSettings = useStore((s) => s.replaceSettings);
  const setNotifications = useStore((s) => s.setNotifications);

  useEffect(() => {
    if (!uid) return;

    const unsubs = [
      subToCategories(setCategories, onError),
      subToTransactionsLog(setTransactionsLog, onError),
      subToSettings(replaceSettings, onError),
      subToNotifications(setNotifications, onError),
    ];

    return () => unsubs.forEach((u) => u());
  }, [uid, replaceSettings, setCategories, setNotifications, setTransactionsLog]);
};
