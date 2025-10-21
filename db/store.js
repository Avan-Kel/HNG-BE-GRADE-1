// db/store.js
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to JSON database file
const file = join(__dirname, "../db.json");
const adapter = new JSONFile(file);
const db = new Low(adapter, { strings: [] });

// Initialize DB
await db.read();
db.data ||= { strings: [] };
await db.write();

// 🔹 CRUD operations

// Get all strings
export async function getAllStrings() {
  await db.read();
  return db.data.strings;
}

// Get string by value
export async function getStringByValue(value) {
  await db.read();
  return db.data.strings.find((s) => s.value === value);
}

// Insert string (throws if it already exists)
export async function insertString(entry) {
  await db.read();
  const exists = db.data.strings.some((s) => s.value === entry.value);
  if (exists) throw new Error("exists");
  db.data.strings.push(entry);
  await db.write();
  return entry;
}

// Delete string by value
export async function deleteStringByValue(value) {
  await db.read();
  const index = db.data.strings.findIndex((s) => s.value === value);
  if (index === -1) return false;
  db.data.strings.splice(index, 1);
  await db.write();
  return true;
}

export default db;
