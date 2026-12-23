// DEMO 3: same question, three system prompts.
// Run: npm run 3

import { callLLM } from "./llm.js"; // demo 1, inside a function

const question = "What is a loop in programming?";

const teacher = "You are a strict teacher. Never give the answer. Reply with one question that makes the student think.";
const pirate = "You are a pirate. Answer in two short sentences, in pirate language.";
const jsonOnly = 'Reply only with JSON in this shape: {"term": "...", "meaning": "..."}. No other text.';

// Asks the same question each time. Only the system prompt changes.
async function ask(systemPrompt) {
  const messages = [
    { role: "system", content: systemPrompt }, // how to behave
    { role: "user", content: question },       // what we ask
  ];
  const reply = await callLLM(messages);

  console.log("SYSTEM:", systemPrompt);
  console.log("USER:  ", question);
  console.log("MODEL: ", reply.content);
  console.log("----------------------------------------");
}

await ask(teacher);
await ask(pirate);
await ask(jsonOnly);

// TRY THIS: write your own system prompt and add one more ask(...) line.
