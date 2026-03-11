import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";

const menuCollectionRef = collection(db, "menuItems");
const ordersCollectionRef = collection(db, "orders");

export const subscribeToMenuItems = (callback) => {
  const q = query(menuCollectionRef);

  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    items.sort((a, b) => (a.name || "").localeCompare(b.name || "", "tr"));

    callback(items);
  });
};

export const subscribeToOrders = (callback) => {
  return onSnapshot(ordersCollectionRef, (snapshot) => {
    const items = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    items.sort((a, b) => {
      const aSec = a.createdAt?.seconds || 0;
      const bSec = b.createdAt?.seconds || 0;
      return bSec - aSec;
    });

    callback(items);
  });
};

export const addMenuItem = async (itemData) => {
  await addDoc(menuCollectionRef, {
    name: itemData.name.trim(),
    price: Number(itemData.price),
    category: itemData.category.trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

export const updateMenuItem = async (id, itemData) => {
  const itemRef = doc(db, "menuItems", id);

  await updateDoc(itemRef, {
    name: itemData.name.trim(),
    price: Number(itemData.price),
    category: itemData.category.trim(),
    updatedAt: serverTimestamp(),
  });
};

export const removeMenuItem = async (id) => {
  const itemRef = doc(db, "menuItems", id);
  await deleteDoc(itemRef);
};

export const createOrder = async ({ cart, totalAmount, totalItemCount }) => {
  await addDoc(ordersCollectionRef, {
    items: cart.map((item) => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      lineTotal: item.price * item.quantity,
    })),
    totalAmount,
    totalItemCount,
    status: "paid",
    paymentMethod: "cash",
    createdAt: serverTimestamp(),
  });
};