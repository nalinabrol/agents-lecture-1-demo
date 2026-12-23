// DEMO 2: the model has no memory. Our code does the remembering.
// Run: npm run 2

import { callLLM } from "./llm.js"; // demo 1, inside a function

// ---------- PART A: two separate calls ----------
console.log("=== PART A: two separate calls ===");

const firstList = [{ role: "user", content: "My name is Riya." }];
const replyA1 = await callLLM(firstList);
console.log("Me:    My name is Riya.");
console.log("Model:", replyA1.content);

// This is a new list, so the model never sees the first message.
const secondList = [{ role: "user", content: "What is my name?" }];
const replyA2 = await callLLM(secondList);
console.log("Me:    What is my name?");
console.log("Model:", replyA2.content);

// ---------- PART B: one list that we keep ----------
console.log("\n=== PART B: one list that we keep ===");

const messages = [{ role: "user", content: "My name is Riya." }];
const replyB1 = await callLLM(messages);
console.log("Me:    My name is Riya.");
console.log("Model:", replyB1.content);

// Add the reply and the next question to the SAME list.
messages.push(replyB1);
messages.push({ role: "user", content: "What is my name?" });

// Now we send all three messages, so the model can see the name.
const replyB2 = await callLLM(messages);
console.log("Me:    What is my name?");
console.log("Model:", replyB2.content);

// TRY THIS: change Riya to your own name and run it again.
