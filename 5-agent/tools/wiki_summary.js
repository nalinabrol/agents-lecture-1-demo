// Tool: wiki_summary — fetches a concise Wikipedia summary for a topic.

const WIKI_API_BASE = "https://en.wikipedia.org/api/rest_v1/page/summary/";
const USER_AGENT = "agents-lecture-1-demo/1.0 (https://github.com/nalinabrol/agents-lecture-1-demo)";

// Half 1: the menu card the model reads.
export const definition = {
  type: "function",
  function: {
    name: "wiki_summary",
    description:
      "Fetch a short factual summary of a topic from Wikipedia. Always use this tool when the user asks to look up a topic on Wikipedia or wants fresh encyclopedia facts instead of relying on memory.",
    parameters: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "The topic or article title to look up (e.g. Taj Mahal)",
        },
      },
      required: ["topic"],
    },
  },
};

// Half 2: the code our program runs. Always returns a string and never crashes on bad input.
export async function run(input) {
  if (!input || typeof input.topic !== "string" || input.topic.trim() === "") {
    return "Error: topic must be a non-empty string.";
  }

  const topic = input.topic.trim();
  const slug = encodeURIComponent(topic.replace(/\s+/g, "_"));
  const url = WIKI_API_BASE + slug;

  let response;
  try {
    response = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "application/json",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return "Error: could not reach Wikipedia API: " + message;
  }

  if (response.status === 404) {
    return 'Topic "' + topic + '" not found on Wikipedia.';
  }

  if (!response.ok) {
    return "Error: Wikipedia API returned status " + response.status + ".";
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return "Error: could not parse Wikipedia API response: " + message;
  }

  if (!data || !data.extract) {
    return 'Topic "' + topic + '" not found on Wikipedia.';
  }

  return JSON.stringify({
    title: data.title || topic,
    extract: data.extract,
  });
}
