// Reads a .txt note from 5-agent/notes/, or lists notes when no fileName is given.

import { mkdir, readdir, readFile } from "node:fs/promises";
import { NOTES_DIR, resolveNotePath } from "./_notes-folder.js";

// Half 1: the menu card. This is the only part the model sees,
// so say clearly WHAT the tool does and WHEN to use it.
export const definition = {
  type: "function",
  function: {
    name: "read_note",
    description:
      "Read a .txt note from the user's notes folder, or list all available notes when fileName is omitted. Use this whenever the user asks to read, view, or list their notes.",
    parameters: {
      type: "object",
      properties: {
        fileName: {
          type: "string",
          description:
            'Optional .txt note filename inside the notes folder, e.g. "welcome.txt". Omit to list all notes.',
        },
      },
      required: [],
    },
  },
};

// Half 2: the code our program runs. It always gives back a string.
export async function run(input = {}) {
  const rawName = input?.fileName;

  if (
    rawName === undefined ||
    rawName === null ||
    (typeof rawName === "string" && rawName.trim() === "")
  ) {
    try {
      await mkdir(NOTES_DIR, { recursive: true });
      const entries = await readdir(NOTES_DIR);
      const notes = entries.filter((name) => name.endsWith(".txt")).sort();
      if (notes.length === 0) return "No notes found.";
      return `Available notes: ${notes.join(", ")}`;
    } catch (err) {
      return `Error: could not list notes: ${err?.message ?? String(err)}`;
    }
  }

  if (typeof rawName !== "string") {
    return 'Error: fileName must be a string, e.g. "welcome.txt".';
  }

  const fileName = rawName.trim();
  const { fullPath, error } = resolveNotePath(fileName);
  if (error) return error;

  try {
    return await readFile(fullPath, "utf8");
  } catch (err) {
    if (err?.code === "ENOENT") {
      return `Error: note "${fileName}" does not exist.`;
    }
    return `Error: could not read "${fileName}": ${err?.message ?? String(err)}`;
  }
}
