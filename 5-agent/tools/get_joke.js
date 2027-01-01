
export const definition = {
  type: "function",
  function: {
    name: "get_joke",
    description: "Get a random joke.",
    parameters: {
      type: "object",
      properties: {},
      required: []
    }
  }
};

export async function run() {
  try {
    const response = await fetch("https://icanhazdadjoke.com/", {
      headers: {
        Accept: "application/json",
        "User-Agent": "agents-lecture-1-demo"
      }
    });

    if (!response.ok) {
      return `Error: API returned status ${response.status}`;
    }

    const data = await response.json();

    return data.joke || "Error: No joke found.";
  } catch (error) {
    return `Error: ${error.message}`;
  }
}
