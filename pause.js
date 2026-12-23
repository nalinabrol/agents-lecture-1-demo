// A small helper for demo 4: wait until someone presses Enter.
// You do not need to understand this file to follow the demo.

import { createInterface } from "node:readline/promises";

export async function pause() {
  // Only wait when a person is at the keyboard.
  if (process.stdin.isTTY) {
    const keyboard = createInterface({ input: process.stdin, output: process.stdout });
    await keyboard.question("\n[Press Enter]");
    keyboard.close();
  }
  console.log("\n========================================\n");
}
