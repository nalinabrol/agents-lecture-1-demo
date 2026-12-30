// Fetches a random joke from the icanhazdadjoke.com API.

const JOKE_API_URL = "https://icanhazdadjoke.com/";
const USER_AGENT =
  "agents-lecture-1-demo (https://github.com/nalinabrol/agents-lecture-1-demo)";

// Half 1: the menu card. This is the only part the model sees,
// so say clearly WHAT the tool does and WHEN to use it.
export const definition = {
  type: "function",
  function: {
    name: "get_joke",
    description:
      "Fetch a random joke from icanhazdadjoke.com. Use this whenever the user asks you to tell a joke or asks for something funny.",
    parameters: {
      type: "object",
      properties: {},
      required: [],
    },
  },
};

// Half 2: the code our program runs. It always gives back a string.
export async function run() {
  try {
    const response = await fetch(JOKE_API_URL, {
      headers: {
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
    });

    if (!response.ok) {
      return `Error: joke API returned status ${response.status}.`;
    }

    const data = await response.json();
    if (!data || typeof data.joke !== "string" || data.joke.trim() === "") {
      return "Error: joke API returned an unexpected response.";
    }

    return data.joke;
  } catch (err) {
    return `Error: failed to fetch a joke: ${err?.message ?? String(err)}`;
  }
}
