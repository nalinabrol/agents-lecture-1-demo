export const definition = {
  type: "function",
  function: {
    name: "text_stats",
    description: "Counts words, characters, and sentences in a text.",
    parameters: {
      type: "object",
      properties: {
        text: { type: "string", description: "The text to analyze" },
      },
      required: ["text"],
    },
  },
};

export function run(input) {
  const { text } = input;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const chars = text.length;
  const sentences = text.split(/[.!?]+/).filter(Boolean).length;
  return JSON.stringify({ words, characters: chars, sentences });
}
