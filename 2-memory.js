// DEMO 2: the model has no memory. Our code does the remembering.
// Run: npm run 2

import { callLLM } from "./llm.js";

console.log("=== PART A: two separate calls ===\n");

const helloA = [{ role: "user", content: "My name is Riya." }];
console.log("Me:    My name is Riya.");
console.log("Model: " + (await callLLM(helloA)).content);

const questionA = [{ role: "user", content: "What is my name?" }];
console.log("\nMe:    What is my name?");
console.log("Model: " + (await callLLM(questionA)).content);

console.log("\n=== PART B: one list that we keep and resend ===\n");

const messages = [];

messages.push({ role: "user", content: "My name is Riya." });
console.log("Me:    My name is Riya.");
const first = await callLLM(messages);
messages.push(first); // remember what the model said
console.log("Model: " + first.content);

messages.push({ role: "user", content: "What is my name?" });
console.log("\nMe:    What is my name?");
const second = await callLLM(messages); // sends the WHOLE list
messages.push(second);
console.log("Model: " + second.content);

console.log("\nMessages in the list now: " + messages.length);
