export const definition = {
  type: "function",
  function: {
    name: "wiki_summary",
    description: "Returns a short Wikipedia summary of a topic.",
    parameters: {
      type: "object",
      properties: {
        topic: { type: "string", description: "The topic to search for" },
      },
      required: ["topic"],
    },
  },
};

export async function run(input) {
  const { topic } = input;
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`;
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "ClaudeCode-Agent-Demo (https://github.com/PatelAditya0221/agents-lecture-1-demo)",
      },
    });
    if (response.status === 404) {
      return `Error: Topic "${topic}" not found on Wikipedia.`;
    }
    if (!response.ok) {
      return `Error: API returned ${response.status}`;
    }
    const data = await response.json();
    return `${data.title}: ${data.extract}`;
  } catch (error) {
    return `Error: Failed to fetch from Wikipedia: ${error.message}`;
  }
}
