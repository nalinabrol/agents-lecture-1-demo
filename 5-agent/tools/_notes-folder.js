// Shared safety helper for tools that read or write inside 5-agent/notes/.

import path from "node:path";
import { fileURLToPath } from "node:url";

export const NOTES_DIR = path.resolve(
  fileURLToPath(new URL("../notes", import.meta.url)),
);

const SAFE_NOTE_NAME = /^[\w-]+\.txt$/;

/**
 * Validates a note filename and resolves it inside NOTES_DIR.
 * Returns { fullPath } on success or { error } starting with "Error:" on refusal.
 */
export function resolveNotePath(fileName) {
  if (typeof fileName !== "string" || !SAFE_NOTE_NAME.test(fileName)) {
    return {
      error: `Error: invalid note name "${String(fileName)}". Only plain .txt names (letters, numbers, _, -) like "welcome.txt" are allowed.`,
    };
  }

  const fullPath = path.resolve(NOTES_DIR, fileName);
  const rel = path.relative(NOTES_DIR, fullPath);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) {
    return {
      error: `Error: "${fileName}" is outside the notes folder.`,
    };
  }

  return { fullPath };
}
