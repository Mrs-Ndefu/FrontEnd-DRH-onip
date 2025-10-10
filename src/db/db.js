// db.js
import { openDB } from 'idb';

const DB_NAME = 'employeeDB';
const STORE_NAME = 'files';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    },
  });
};

export const saveFile = async (key, file) => {
  const db = await initDB();
  await db.put(STORE_NAME, file, key);
};

export const getFile = async (key) => {
  const db = await initDB();
  return db.get(STORE_NAME, key);
};

export const deleteFile = async (key) => {
  const db = await initDB();
  await db.delete(STORE_NAME, key);
};
