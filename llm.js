// This is demo 1 inside a function, so the other demos can reuse it.
// Give it the list of messages. It gives back the model's reply.
// tools is only used in demo 4. The other demos leave it out.

export async function callLLM(messages, tools) {
  const response = await fetch(process.env.LLM_URL, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.LLM_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL,
      messages: messages,
      tools: tools,
    }),
  });
  const data = await response.json();

  // If there is no reply inside, show what went wrong and stop.
  if (!data.choices) {
    console.log("The request failed. Look up status " + response.status + " in README.md.");
    console.log(data);
    process.exit(1);
  }

  return data.choices[0].message;
}
