// Tool: define_word — fetches concise dictionary definitions for an English word.

const API_BASE = "https://api.dictionaryapi.dev/api/v2/entries/en/";

// Half 1: the menu card the model reads.
export const definition = {
  type: "function",
  function: {
    name: "define_word",
    description:
      "Look up the dictionary definition of an English word and return a short summary (first definition per part of speech). Always use this tool when the user asks what a word means or asks for a dictionary definition.",
    parameters: {
      type: "object",
      properties: {
        word: {
          type: "string",
          description: "The English word to define (e.g. agent)",
        },
      },
      required: ["word"],
    },
  },
};

// Half 2: the code our program runs. Always returns a string and never crashes on bad input.
export async function run(input) {
  if (!input || typeof input.word !== "string" || input.word.trim() === "") {
    return "Error: word must be a non-empty string.";
  }

  const word = input.word.trim();
  const url = API_BASE + encodeURIComponent(word);

  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return "Error: could not reach dictionary API: " + message;
  }

  if (response.status === 404) {
    return 'No definition found for "' + word + '".';
  }

  if (!response.ok) {
    return "Error: dictionary API returned status " + response.status + ".";
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return "Error: could not parse dictionary API response: " + message;
  }

  // Trim the deeply nested response: keep the first entry and first definition per partOfSpeech.
  const entry = Array.isArray(data) ? data[0] : null;
  if (!entry || !Array.isArray(entry.meanings)) {
    return 'No definition found for "' + word + '".';
  }

  const seenParts = new Set();
  const definitions = [];

  for (const meaning of entry.meanings) {
    const partOfSpeech = meaning.partOfSpeech;
    if (!partOfSpeech || seenParts.has(partOfSpeech)) continue;

    const firstDefinition =
      Array.isArray(meaning.definitions) && meaning.definitions[0]
        ? meaning.definitions[0].definition
        : null;
    if (!firstDefinition) continue;

    seenParts.add(partOfSpeech);
    definitions.push({ partOfSpeech, definition: firstDefinition });
  }

  if (definitions.length === 0) {
    return 'No definition found for "' + word + '".';
  }

  return JSON.stringify({
    word: entry.word || word,
    definitions,
  });
}
