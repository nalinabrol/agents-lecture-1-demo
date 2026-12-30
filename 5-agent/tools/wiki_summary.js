// Fetches a short Wikipedia summary for a topic using the Wikipedia REST API.

const WIKI_SUMMARY_BASE = "https://en.wikipedia.org/api/rest_v1/page/summary/";
const USER_AGENT =
  "agents-lecture-1-demo (https://github.com/nalinabrol/agents-lecture-1-demo)";

// Half 1: the menu card. This is the only part the model sees,
// so say clearly WHAT the tool does and WHEN to use it.
export const definition = {
  type: "function",
  function: {
    name: "wiki_summary",
    description:
      "Fetch a short summary of a topic from Wikipedia. Use this whenever the user asks about a person, place, event, or concept using Wikipedia or needs factual reference info.",
    parameters: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description:
            'The topic or Wikipedia page title to look up, e.g. "Taj Mahal" or "Alan Turing".',
        },
      },
      required: ["topic"],
    },
  },
};

// Half 2: the code our program runs. It always gives back a string.
export async function run(input = {}) {
  const rawTopic = input?.topic;
  if (typeof rawTopic !== "string" || rawTopic.trim() === "") {
    return 'Error: topic must be a non-empty string, e.g. "Taj Mahal".';
  }

  const topic = rawTopic.trim();
  const slug = encodeURIComponent(topic.replace(/\s+/g, "_"));

  try {
    const response = await fetch(`${WIKI_SUMMARY_BASE}${slug}`, {
      headers: {
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
    });

    if (response.status === 404) {
      return `Error: Wikipedia page for "${topic}" was not found.`;
    }
    if (!response.ok) {
      return `Error: Wikipedia API returned status ${response.status}.`;
    }

    const data = await response.json();
    if (!data || typeof data.extract !== "string" || data.extract.trim() === "") {
      return `Error: no summary available for "${topic}".`;
    }

    const title = typeof data.title === "string" ? data.title : topic;
    return `${title}: ${data.extract}`;
  } catch (err) {
    return `Error: failed to fetch Wikipedia summary: ${err?.message ?? String(err)}`;
  }
}
