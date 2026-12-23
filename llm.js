// The same fetch as demo 1, wrapped in a function so we can reuse it.
// It takes the list of messages and returns the model's reply message.

export async function callLLM(messages, tools) {
  const response = await fetch(process.env.LLM_URL, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.LLM_API_KEY,
      "Content-Type": "application/json",
    },
    // If tools is undefined, JSON.stringify leaves it out.
    body: JSON.stringify({ model: process.env.LLM_MODEL, messages, tools }),
  });

  const data = await response.json();

  if (!response.ok || !data.choices) {
    console.log("The request failed with status " + response.status + ":");
    console.log(JSON.stringify(data.error ?? data, null, 2));
    if (response.status === 401) console.log("Check LLM_API_KEY in your .env file.");
    if (response.status === 429) console.log("Too many requests. Wait a minute, or change LLM_MODEL in .env.");
    process.exit(1);
  }

  return data.choices[0].message;
}
