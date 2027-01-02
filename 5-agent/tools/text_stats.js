export const definition = {
  type: "function",
  function: {
    name: "text_stats",
    description: "Count words, characters, and sentences in a text.",
    parameters: {
      type: "object",
      properties: {
        text: { type: "string" }
      },
      required: ["text"],
    },
  },
};
export function run(input) {
  const text = input.text || "";
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const sentences = text.trim() ? text.trim().split(/[.!?]+/).filter(Boolean).length : 0;
  return JSON.stringify({ words, chars, sentences });
}
