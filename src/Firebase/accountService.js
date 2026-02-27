import { db } from "./firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

export const fetchAccounts = async (uid) => {
  const accountsRef = collection(db, "users", uid, "accounts");
  const snapshot = await getDocs(accountsRef);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const createAccount = async (uid, accountData) => {
  const accountsRef = collection(db, "users", uid, "accounts");
  const docRef = await addDoc(accountsRef, accountData);
  return docRef.id;
};

export const deleteAccountFirestore = async (uid, accountId) => {
  const docRef = doc(db, "users", uid, "accounts", accountId);
  await deleteDoc(docRef);
};

export const updateAccountFirestore = async (uid, accountId, data) => {
  const docRef = doc(db, "users", uid, "accounts", accountId);
  await updateDoc(docRef, data);
};