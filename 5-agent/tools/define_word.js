
export const definition = {
  type: "function",
  function: {
    name: "define_word",
    description: "Get the dictionary meaning of an English word.",
    parameters: {
      type: "object",
      properties: {
        word: {
          type: "string",
          description: "The English word to define."
        }
      },
      required: ["word"]
    }
  }
};

export async function run(input) {
  const word = input.word?.trim().toLowerCase();

  if (!word) {
    return "Error: Please provide a word.";
  }

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
    );

    if (!response.ok) {
      return `No definition found for "${word}".`;
    }

    const data = await response.json();
    const entry = data[0];

    if (!entry?.meanings?.length) {
      return `No definition found for "${word}".`;
    }

    const definitions = entry.meanings
      .map(meaning => {
        const definition = meaning.definitions?.[0]?.definition;

        return definition
          ? `${meaning.partOfSpeech}: ${definition}`
          : null;
      })
      .filter(Boolean);

    return definitions.length
      ? `${word}: ${definitions.join("; ")}`
      : `No definition found for "${word}".`;

  } catch (error) {
    return `Error: ${error.message}`;
  }
}
