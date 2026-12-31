export const definition = {
  type: "function",
  function: {
    name: "get_joke",
    description: "Returns a random dad joke.",
    parameters: {
      type: "object",
      properties: {},
      required: [],
    },
  },
};

export async function run(input) {
  try {
    const response = await fetch("https://icanhazdadjoke.com/", {
      headers: {
        Accept: "application/json",
        "User-Agent": "ClaudeCode-Agent-Demo (https://github.com/PatelAditya0221/agents-lecture-1-demo)",
      },
    });
    if (!response.ok) {
      return `Error: API returned ${response.status}`;
    }
    const data = await response.json();
    return data.joke;
  } catch (error) {
    return `Error: Failed to fetch joke: ${error.message}`;
  }
}
