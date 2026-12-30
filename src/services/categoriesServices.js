import { collection, addDoc, deleteDoc, doc, updateDoc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

const getCategoriesCollection = () => {
  const uid = auth.currentUser.uid;
  return collection(db, "users", uid, "categories");
};

export const subToCategories = (onData, onError) => {
  const unsub = onSnapshot(
    getCategoriesCollection(),
    (snapshot) => {
      const data = snapshot.docs.map((category) => ({
        ...category.data(),
        id: category.id,
      }));
      onData(data);
    },
    onError,
  );
  return unsub;
};

export const addCategory = async (draft) => {
  const add = await addDoc(getCategoriesCollection(), draft);

  return { ...draft, id: add.id };
};

export const updateCategory = async (draft) => {
  const { id, ...data } = draft;
  await updateDoc(doc(getCategoriesCollection(), id), { ...data });
};

export const deleteCategory = async (docid) => {
  await deleteDoc(doc(getCategoriesCollection(), docid));
};
