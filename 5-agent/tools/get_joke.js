export const definition = {
  type: "function",
  function: {
    name: "get_joke",
    description: "Get a random joke.",
    parameters: {
      type: "object",
      properties: {},
      required: [],
    },
  },
};
export async function run() {
  const res = await fetch("https://icanhazdadjoke.com/", {
    headers: { "Accept": "application/json", "User-Agent": "AgentLectures (https://github.com/nalinabrol/agents-lecture-1-demo)" }
  });
  if (!res.ok) return "Error: could not fetch a joke.";
  const data = await res.json();
  return data.joke;
}
