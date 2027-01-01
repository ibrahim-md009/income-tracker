import { doc, addDoc, collection, onSnapshot, updateDoc, writeBatch, deleteDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

const getNotificationsCollection = () => {
  const uid = auth.currentUser.uid;
  return collection(db, "users", uid, "notifications");
};

export const subToNotifications = (onData, onError) => {
  const unsub = onSnapshot(
    getNotificationsCollection(),
    (snapshot) => {
      const data = snapshot.docs.map((n) => ({
        ...n.data(),
        id: n.id,
      }));
      onData(data);
    },
    onError,
  );
  return unsub;
};

export const addNotification = async (o) => {
  const add = await addDoc(getNotificationsCollection(), o);
  return { ...o, id: add.id };
};

export const readNotification = async (id) => {
  await updateDoc(doc(getNotificationsCollection(), id), { isRead: true });
};

export const deleteNotification = async (id) => {
  deleteDoc(doc(getNotificationsCollection(), id));
};

export const readAll = async (ids) => {
  const batch = writeBatch(db);
  ids.forEach((id) => batch.update(doc(getNotificationsCollection(), id), { isRead: true }));
  await batch.commit();
};

export const deleteAllNotifications = async (ids) => {
  const batch = writeBatch(db);
  ids.forEach((id) => batch.delete(doc(getNotificationsCollection(), id)));
  await batch.commit();
};
