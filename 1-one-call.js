// DEMO 1: an LLM call is just a web request.
// Run: npm run 1

// 1. The settings. They come from the .env file, so the key stays out of our code.
const url = process.env.LLM_URL;
const key = process.env.LLM_API_KEY;
const model = process.env.LLM_MODEL;

// 2. What we want to say to the model.
const messages = [
  { role: "user", content: "Explain what a variable is in one sentence." },
];

// 3. Send the request, and wait for the reply.
const response = await fetch(url, {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + key,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ model: model, messages: messages }), // object -> text
});
const data = await response.json(); // text -> object

// 4. Look at everything that came back.
console.log("--- THE WHOLE REPLY ---");
console.log(JSON.stringify(data, null, 2)); // null, 2 = print it neatly

// 5. Take out the one part we want: the answer.
if (response.ok) {
  const answer = data.choices[0].message.content;
  console.log("\n--- JUST THE ANSWER ---");
  console.log(answer);
} else {
  console.log("\nThe request failed. Look up status " + response.status + " in README.md.");
}

// TRY THIS: change the question in step 2 and run it again.
