export const definition = {
  type: "function",
  function: {
    name: "text_stats",
    description: "Count the words, characters, and sentences in the given text.",
    parameters: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "The text to analyze."
        }
      },
      required: ["text"]
    }
  }
};

export function run(input) {
  const text = input.text;

  if (typeof text !== "string") {
    return "Error: text must be a string.";
  }

  const trimmedText = text.trim();

  const words = trimmedText ? trimmedText.split(/\s+/).length : 0;
  const characters = text.length;
  const sentences = trimmedText
    ? trimmedText.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0).length
    : 0;

  return JSON.stringify({
    words,
    characters,
    sentences
  });
}