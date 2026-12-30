import { auth, db } from "../firebase/firebase";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { initialSettings } from "../store/settingsSlice";

export const subToSettings = (onData, onError) => {
  const uid = auth.currentUser.uid;
  const unsub = onSnapshot(
    doc(db, "users", uid),
    (docSnap) => {
      if (docSnap.exists()) {
        onData(docSnap.data());
      } else {
        setDoc(doc(db, "users", uid), initialSettings);
      }
    },
    onError,
  );
  return unsub;
};

export const saveSettings = (changes) => {
  const uid = auth.currentUser.uid;
  return setDoc(doc(db, "users", uid), changes, { merge: true });
};
