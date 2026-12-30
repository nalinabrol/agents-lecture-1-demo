export const definition = {
  type: "function",
  function: {
    name: "text_stats",
    description: "Count words, characters, and sentences in supplied text. Use this when asked for exact text counts.",
    parameters: {
      type: "object",
      properties: {
        text: { type: "string", description: "The text to count" },
      },
      required: ["text"],
    },
  },
};

export function run(input) {
  if (typeof input?.text !== "string") return "Error: text must be a string.";
  const text = input.text;
  const trimmed = text.trim();
  return JSON.stringify({
    words: trimmed ? trimmed.split(/\s+/).length : 0,
    characters: text.length,
    sentences: text.split(/[.!?]+/).filter((part) => part.trim()).length,
  });
}
