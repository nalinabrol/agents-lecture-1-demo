// DEMO 3: same question, three system prompts.
// Run: npm run 3

import { callLLM } from "./llm.js";

const question = "What is a loop in programming?";

const systemPrompts = [
  "You are a strict teacher. Never give the answer. Reply with one question that makes the student think.",
  "You are a pirate. Answer in two short sentences, in pirate language.",
  'Reply only with JSON in this shape: {"term": "...", "meaning": "..."}. No other text.',
];

for (const systemPrompt of systemPrompts) {
  const reply = await callLLM([
    { role: "system", content: systemPrompt },
    { role: "user", content: question },
  ]);

  console.log("SYSTEM: " + systemPrompt);
  console.log("USER:   " + question);
  console.log("MODEL:  " + reply.content);
  console.log("\n----------------------------------------\n");
}
