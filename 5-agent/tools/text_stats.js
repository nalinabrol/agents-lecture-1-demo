// Tool: text_stats — counts exact words, characters, and sentences in a string.

// Half 1: the menu card the model reads.
export const definition = {
  type: "function",
  function: {
    name: "text_stats",
    description:
      "Count the exact number of words, characters, and sentences in a text. Always use this tool whenever the user asks to count words, characters, letters, or sentences instead of counting by hand.",
    parameters: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "The text to analyze",
        },
      },
      required: ["text"],
    },
  },
};

// Half 2: the code our program runs. Always returns a string and never crashes on bad input.
export function run(input) {
  if (!input || typeof input.text !== "string") {
    return "Error: text must be a string.";
  }

  const text = input.text;
  const trimmed = text.trim();
  const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  const characters = text.length;
  const sentences =
    trimmed === ""
      ? 0
      : trimmed.split(/[.!?]+/).filter((part) => part.trim().length > 0).length;

  return JSON.stringify({ words, characters, sentences });
}
