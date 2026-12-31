import path from "node:path";
import { fileURLToPath } from "node:url";

const notesDir = path.resolve(fileURLToPath(new URL("../notes/", import.meta.url)));

export function getNotesFolder() {
  return notesDir;
}

export function getNotePath(fileName) {
  if (typeof fileName !== "string" || !/^[\w-]+\.txt$/.test(fileName)) {
    return null;
  }

  const filePath = path.resolve(notesDir, fileName);

  if (!filePath.startsWith(notesDir + path.sep)) {
    return null;
  }

  return filePath;
}
