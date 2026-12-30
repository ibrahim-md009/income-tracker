import { collection, addDoc, updateDoc, doc, deleteDoc, onSnapshot, query, orderBy } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

const getTransactionsCollection = () => {
  const uid = auth.currentUser.uid;
  return collection(db, "users", uid, "transactionsLog");
};

export const subToTransactionsLog = (onData, onError) => {
  const q = query(getTransactionsCollection(), orderBy("date", "desc"));
  const unsub = onSnapshot(
    q,
    (snapshot) => {
      const data = snapshot.docs.map((transaction) => ({
        id: transaction.id,
        ...transaction.data(),
      }));
      onData(data);
    },
    onError,
  );
  return unsub;
};

export const addTransaction = async (draft) => {
  const add = await addDoc(getTransactionsCollection(), { ...draft });
  return { ...draft, id: add.id };
};

export const updateTransaction = async (draft) => {
  const { id, ...data } = draft;
  await updateDoc(doc(getTransactionsCollection(), id), { ...data });
};

export const deleteTransaction = async (docid) => {
  await deleteDoc(doc(getTransactionsCollection(), docid));
};
