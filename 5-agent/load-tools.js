// Loads every tool file in tools/. Files whose name starts with _ are skipped:
// those are the template and helpers, not tools.

import { readdirSync } from "node:fs";

const folder = new URL("./tools/", import.meta.url);

export async function loadTools() {
  const files = readdirSync(folder).filter(
    (file) => file.endsWith(".js") && !file.startsWith("_"),
  );
  const tools = [];
  for (const file of files) {
    const tool = await import(new URL(file, folder));
    tools.push({ file, definition: tool.definition, run: tool.run });
  }
  return tools;
}
