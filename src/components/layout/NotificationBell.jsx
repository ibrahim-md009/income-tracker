import { useState, useEffect, useRef } from "react";
import { useStore } from "@/store/useStore";
import { readNotification, readAll, deleteNotification, deleteAllNotifications } from "@/services/notificationsService";
import { getErrorMsg } from "@/utils/errors";
import { titmeAgo } from "@/utils/dates";
import { DollarSign, Bell, Trash } from "lucide-react";
import { toast } from "sonner";

const handleReadAll = async () => {
  const ids = useStore
    .getState()
    .notifications.filter((n) => !n.isRead)
    .map((n) => n.id);
  if (ids.length === 0) return;

  try {
    await readAll(ids);
  } catch (error) {
    toast.error(getErrorMsg(error));
  }
};
const handleDeleteAll = async () => {
  const ids = useStore.getState().notifications.map((n) => n.id);

  try {
    await deleteAllNotifications(ids);
    toast.success("تم مسح جميع الإشعارات");
  } catch (error) {
    toast.error(getErrorMsg(error));
  }
};

const NotificationBell = () => {
  const notifications = useStore((s) => s.notifications);

  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const unReadCount = notifications.filter((n) => n.isRead === false).length;

  useEffect(() => {
    const handleClick = (e) => {
      if (!wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggleBell = () => {
    setIsOpen((prev) => !prev);
  };

  const sorted = notifications.toSorted((a, b) => b.date - a.date);

  return (
    <div
      ref={wrapperRef}
      className="bg-card rounded-card border-line-strong relative flex items-center justify-center border p-2.5"
    >
      <button className="relative" onClick={() => toggleBell()}>
        <Bell width={20} color="#171A2B" />
        {unReadCount > 0 ? (
          <span className="bg-action absolute -top-2 left-3 flex size-3.5 items-center justify-center rounded-full text-[10px] text-white">
            {unReadCount}
          </span>
        ) : null}
      </button>

      {isOpen && (
        <div className="bg-raised border-line-strong absolute top-full left-0 z-100 flex w-80 flex-col gap-5 rounded-lg border p-3">
          <div className="flex justify-between">
            <h3 className="text-h3 text-fg">الإشعارات</h3>

            <button className="text-action text-body-s" onClick={() => handleReadAll()}>
              تعيين الكل كمقروء
            </button>

            <button className="text-body-s text-red-600" onClick={() => handleDeleteAll()}>
              حذف الكل
            </button>
          </div>

          <div className="flex max-h-72 flex-col gap-3 overflow-y-auto">
            {sorted.map((notification) => {
              return (
                <div key={notification.id} className="flex items-center justify-between">
                  <button
                    onClick={() => readNotification(notification.id)}
                    className={`border-line flex items-center justify-between border-y p-1 ${notification.isRead && "bg-card"}`}
                  >
                    <div className="flex gap-1">
                      <DollarSign />
                      <div className="flex flex-col">
                        <span className="text-fg text-body-s">{notification.title}</span>
                        <small className="text-fg-muted text-caption">{titmeAgo(notification.date)}</small>
                      </div>
                    </div>
                  </button>
                  {!notification.isRead && <span className="bg-action size-2 rounded-full"></span>}
                  <button onClick={() => deleteNotification(notification.id)}>{<Trash />}</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
export default NotificationBell;
