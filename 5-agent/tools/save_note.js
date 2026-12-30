// Saves text as a new .txt note in 5-agent/notes/ without overwriting existing files.

import { mkdirSync, writeFileSync } from "node:fs";
import { NOTES_DIR, safeNotePath } from "./_notes-folder.js";

// Half 1: the menu card. This is the only part the model sees,
// so say clearly WHAT the tool does and WHEN to use it.
export const definition = {
  type: "function",
  function: {
    name: "save_note",
    description:
      "Save text as a new .txt note inside the user's notes folder without overwriting any existing note. Use this whenever the user asks to save, write, or create a note.",
    parameters: {
      type: "object",
      properties: {
        fileName: {
          type: "string",
          description:
            'Plain .txt filename inside the notes folder, e.g. "shopping.txt".',
        },
        text: {
          type: "string",
          description: "The text content to save inside the note.",
        },
      },
      required: ["fileName", "text"],
    },
  },
};

// Half 2: the code our program runs. It always gives back a string.
export function run(input = {}) {
  const rawName = input?.fileName;
  const text = input?.text;

  if (typeof rawName !== "string") {
    return 'Error: fileName must be a string, e.g. "shopping.txt".';
  }
  if (typeof text !== "string" || text.trim() === "") {
    return "Error: text must be a non-empty string.";
  }

  const fileName = rawName.trim();
  const { fullPath, error } = safeNotePath(fileName);
  if (error) return error;

  try {
    mkdirSync(NOTES_DIR, { recursive: true });
    writeFileSync(fullPath, text, { flag: "wx", encoding: "utf8" });
    return `Saved note "${fileName}".`;
  } catch (err) {
    if (err?.code === "EEXIST") {
      return `Error: note "${fileName}" already exists and will not be overwritten.`;
    }
    return `Error: could not save "${fileName}": ${err?.message ?? String(err)}`;
  }
}
