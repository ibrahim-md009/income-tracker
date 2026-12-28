import { useEffect } from "react";
import { subToTransactionsLog } from "../services/transactionsServices";
import { subToCategories } from "../services/categoriesServices";
import { subToSettings } from "../services/settingsServices";
import { subToNotifications } from "../services/notificationsService";
import { useStore } from "../store/useStore";
import { getErrorMsg } from "../utils/errors";

export const useUserData = (uid) => {
  const setTransactionsLog = useStore((s) => s.setTransactionsLog);
  const setCategories = useStore((s) => s.setCategories);
  const replaceSettings = useStore((s) => s.replaceSettings);
  const setNotifications = useStore((s) => s.setNotifications);

  useEffect(() => {
    if (!uid) return;

    const onError = (error) => console.log(getErrorMsg(error));
    const unsubs = [
      subToCategories(uid, setCategories, onError),
      subToTransactionsLog(uid, setTransactionsLog, onError),
      subToSettings(uid, replaceSettings, onError),
      subToNotifications(uid, setNotifications, onError),
    ];

    return () => unsubs.forEach((unsub) => unsub());
  }, [uid,setTransactionsLog,setCategories,setNotifications,replaceSettings]);
};
