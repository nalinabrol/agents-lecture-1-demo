// DEMO 1: an LLM call is just a web request.
// Run: npm run 1

const response = await fetch(process.env.LLM_URL, {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + process.env.LLM_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: process.env.LLM_MODEL,
    messages: [
      { role: "user", content: "Explain what a variable is in one sentence." },
    ],
  }),
});

const data = await response.json();

console.log("--- THE RAW REPLY ---");
console.log(JSON.stringify(data, null, 2));

if (!response.ok) {
  console.log("\nThe request failed with status " + response.status + ". See README.md.");
  process.exit(1);
}

console.log("\n--- JUST THE TEXT ---");
console.log(data.choices[0].message.content);
