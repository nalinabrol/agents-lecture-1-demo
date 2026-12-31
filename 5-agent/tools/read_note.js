import fs from "node:fs/promises";
import { getNotesFolder, getNotePath } from "./_notes-folder.js";

export const definition = {
  type: "function",
  function: {
    name: "read_note",
    description: "Read a text note from the notes folder. If no filename is provided, list available notes.",
    parameters: {
      type: "object",
      properties: {
        fileName: {
          type: "string",
          description: "The name of the note to read, for example welcome.txt."
        }
      },
      required: []
    }
  }
};

export async function run(input = {}) {
  const fileName = input.fileName;

  if (!fileName) {
    try {
      const files = await fs.readdir(getNotesFolder());
      const notes = files.filter(file => file.endsWith(".txt"));

      return notes.length
        ? `Available notes: ${notes.join(", ")}`
        : "No notes available.";
    } catch {
      return "Error: Could not list notes.";
    }
  }

  const filePath = getNotePath(fileName);

  if (!filePath) {
    return "Error: Invalid note filename.";
  }

  try {
    return await fs.readFile(filePath, "utf8");
  } catch {
    return "Error: Could not read the requested note.";
  }
}
