# Build a Real AI Agent (Tasks 1–20)

In demo 4 (`4-tool-call.js`) you built **one round** of tool calling: the model asks for one tool, your code runs it, and the model answers.
A real **AI agent** does more:

- it **keeps looping** until the job is done
- it can use **many tools**, sometimes several at once
- it **recovers from mistakes** instead of crashing
- it **remembers** the conversation

These 20 tasks take you from demo 4 to a working agent, one small step at a time.

---

## How to work on a task

Each task is also a GitHub issue on this repo, named `Task N: ...`. (GitHub's own issue number is different. Go by the Task number.)

1. **Fork** this repo on GitHub, then clone your fork.
2. **Sync your fork** before every new task (the **Sync fork** button on GitHub), so you start from the latest class code.
3. Make a branch for the task: `git checkout -b task-8`
4. Do the work, then run the checks:
   ```bash
   npm run 5-test                        # checks every tool + the agent loop (no model needed)
   npm run 5 -- "your test question"     # asks the real agent (needs your .env, see README.md)
   ```
> 💡 An agent makes several model calls per question. On the free OpenRouter model (50 requests a day) use `npm run 5-test` while you code, and the real agent only to check your work. Or use Ollama.

5. Push, and open a Pull Request **inside your own fork** (`task-8` → your `main`).
6. On the issue page of the **main repo**, comment: `Done: <link to your PR>`.
7. Read a few other students' solutions in the same thread. That's how you learn the most.

> ⚠️ Never write `Closes #...` in your PR. Issues stay open for the whole class.

---

## How the agent is organised

```text
5-agent/
├── agent.js          ← the program you run: system prompt + chat loop        (Tasks 6, 7)
├── agent-loop.js     ← the loop: ask → run tools → repeat until done         (Tasks 1–5)
├── load-tools.js     ← loads every file in tools/ automatically
├── agent.test.js     ← automatic checks (npm run 5-test)
├── notes/            ← the only folder the note tools may touch              (Tasks 15, 16)
└── tools/
    ├── _template.js  ← COPY THIS to make a new tool
    ├── calculator.js ← a ready-made tool, as an example
    └── ...           ← one file per tool                                      (Tasks 8–20)
```

**Every tool is one file** that exports two things, the same two halves as `list_files` in demo 4:

```js
export const definition = {
  type: "function",
  function: { name, description, parameters },
}; // the menu card the model reads
export function run(input) {
  return "a string";
} // the code YOUR program runs
```

You never edit a shared list. Drop a new file into `tools/`, and `load-tools.js` picks it up.

---

## Part A: Agent concepts (everyone does all 7)

These change `agent-loop.js` and `agent.js`. They are the **most important** tasks: they _are_ the agent.

### Task 1: Loop until the model is done (with a safety limit)

**What it does:** demo 4 stops after one tool call. Change it so the agent keeps going (ask → run tool → ask again) until the model replies **without** `tool_calls`.

**Why it matters:** A question like _"What is (12 × 8) + 50?"_ needs two calculator calls in a row. One round is not enough. This loop is the heart of every agent (Claude Code, ChatGPT agents, Cursor…).

**Your task:**

- Wrap the ask/run steps in a `for` loop.
- Stop and return the answer when `reply.tool_calls` is empty.
- Add `MAX_STEPS = 5`. If the loop reaches it, stop and return a message. A confused model must never loop forever.

**Files:** `5-agent/agent-loop.js`
**Test with:** `npm run 5 -- "What is (12 times 8) plus 50? Use the calculator."`
**Done when:** the trace shows 2 calculator steps, the answer is 146, and both `Task 1` tests pass.

---

### Task 2: Handle several tool calls in one reply

**What it does:** The model can ask for **more than one tool at once**: `reply.tool_calls` is an array. Demo 4 only ran `tool_calls[0]`. Run every one of them.

**Why it matters:** If you skip a request, the model never gets an answer to it, and many servers reject the next call with an error.

**Your task:**

- Loop over **all** of `reply.tool_calls`.
- Push one `{ role: "tool", tool_call_id, content }` message **for each one**, with its own matching `tool_call_id`.

**Files:** `5-agent/agent-loop.js`
**Test with:** `npm run 5 -- "Use the calculator for both: what is 5 plus 3, and what is 6 times 7?"`
**Done when:** both calculator calls run in the same step and the answer has both results (8 and 42), and the `Task 2` test passes.

---

### Task 3: Handle a tool that doesn't exist

**What it does:** Sometimes the model asks for a tool you don't have (a typo, or one it invented). Instead of crashing, send back an error message that lists the real tools.

**Why it matters:** Models make mistakes. A good agent **tells the model what went wrong**, and the model usually fixes itself on the next step.

**Your task:**

- Before running a tool, check `byName[name]` exists.
- If not, return `Error: there is no tool named "...". Available tools: ...` as the tool result.

**Files:** `5-agent/agent-loop.js`
**Test with:** `npm run 5-test` (the `Task 3` test sends a fake `fly_to_moon` call).
**Done when:** the `Task 3` test passes and nothing crashes.

---

### Task 4: Handle broken JSON and tools that crash

**What it does:** `toolCall.function.arguments` is **text**. Small models sometimes send broken JSON, and `JSON.parse` throws. Your own tool code can also throw (bad input, network down). Catch both, and send the error back as the tool result.

**Why it matters:** One bad step should never kill the whole program. The model reads `"Error: ..."`, fixes its input, and tries again.

**Your task:**

- Wrap `JSON.parse` in `try/catch` and return an error message.
- Wrap `tool.run(input)` in `try/catch` and return `Error: tool "..." failed: <message>`.
- Make sure the result is always a **string** (`String(...)`).

**Files:** `5-agent/agent-loop.js`
**Test with:** `npm run 5-test` (the two `Task 4` tests).
**Done when:** both `Task 4` tests pass.

---

### Task 5: Print a trace of every step

**What it does:** Print each tool call while the agent works, so you can **see** what it's doing:

```text
  [step 1] calculator({"a":12,"b":8,"operation":"multiply"})
           -> 96
```

**Why it matters:** Without a trace an agent is a black box. When something goes wrong, this is the first place you look.

**Your task:**

- Inside the tool loop, `console.log` the step number, tool name, arguments, and result.

**Files:** `5-agent/agent-loop.js`
**Test with:** any question from Task 1.
**Done when:** every tool call prints one line for the call and one for the result.

---

### Task 6: Add a system prompt that explains when to use tools

**What it does:** Add a `{ role: "system" }` message (demo 3) that tells the model **when** to use tools and **when** to just answer.

**Why it matters:** Without instructions, models often do math in their head (and get it wrong), or call tools for "hello". The system prompt is how you steer an agent's behaviour.

**Your task:** Write a system prompt that says:

- use tools for exact math, dates/time, live data, and notes
- answer normal questions directly
- if a tool returns `Error:`, fix the input and try once more

**Files:** `5-agent/agent.js`
**Test with:** `npm run 5 -- "Hi, how are you?"` (no tool) and `npm run 5 -- "What is 347 times 89?"` (calculator).
**Done when:** the first one uses no tools and the second uses the calculator.

---

### Task 7: Turn the agent into a chat that remembers

**What it does:** Combine the memory idea from demo 2 with the agent, in a chat loop: the user types many messages, and the agent remembers earlier ones **and** can use tools on any turn.

**Why it matters:** This is the full picture: **memory (demo 2) + system prompt (demo 3) + tools (demo 4) + loop (Task 1)**. That's a real agent.

**Your task:**

- Keep **one** `messages` array for the whole session (start it with the system prompt).
- Use Node's `readline` to read what the user types. On each line, push the user message and call `runAgent`.
- Bonus: if a question is passed on the command line, answer it once and exit.

**Files:** `5-agent/agent.js`
**Test with:** `npm run 5`, then type `My name is Riya`, then `What is 15% of 2400?`, then `What's my name?`
**Done when:** it uses the calculator **and** still remembers your name.

---

## Part B: Tools with no API key (pick any 3)

Copy `tools/_template.js` to `tools/<tool_name>.js` for each one.
**Golden rule:** the model only reads your `definition`, so write a **clear description**.

### Task 8: `get_current_time`

**What it does:** Returns the current date and time, optionally for a timezone (default `Asia/Kolkata`).
**Concept:** Models **don't know what time it is**: their knowledge stopped when they were trained. A tool is their only clock.
**Inputs:** `timezone` (optional string, e.g. `America/New_York`)
**Hints:** `new Date().toLocaleString("en-IN", { timeZone })`. A bad timezone throws, so catch it and return a helpful message.
**Test with:** `npm run 5 -- "What time is it in New York right now?"`
**Done when:** the time is correct, and `"Mars/Base"` gives a friendly error instead of a crash.

---

### Task 9: `roll_dice`

**What it does:** Rolls `count` dice with `sides` sides each, and returns each roll plus the total.
**Concept:** Models can't be truly random. Ask one for "a random number" 10 times and you'll see repeats. Real randomness comes from code.
**Inputs:** `count` (1–100, default 1), `sides` (2–1000, default 6)
**Hints:** `Math.floor(Math.random() * sides) + 1`. **Check the limits** before using the input, because the model could send `count: 1000000`.
**Test with:** `npm run 5 -- "Roll 3 six-sided dice"`
**Done when:** you get 3 numbers from 1 to 6 and their total, and `count: 0` is rejected.

---

### Task 10: `unit_converter`

**What it does:** Converts km↔miles, °C↔°F, and kg↔lb.
**Concept:** `enum` in the schema **limits the model** to values your code understands.
**Inputs:** `value` (number), `from` and `to` (enum: `km, miles, c, f, kg, lb`)
**Hints:** an object of formulas keyed by `"from->to"`, e.g. `"f->c": (v) => (v - 32) * 5 / 9`. Round to 2 decimals.
**Test with:** `npm run 5 -- "What is 72 F in Celsius?"`
**Done when:** the answer is 22.22 °C, and `km → kg` returns a "cannot convert" message.

---

### Task 11: `text_stats`

**What it does:** Counts words, characters, and sentences in a text.
**Concept:** Models read **tokens**, not letters, which is why they famously miscount letters in words. Counting is a job for code.
**Inputs:** `text` (string)
**Hints:** `text.trim().split(/\s+/)` for words; split on `/[.!?]+/` for sentences. Return the result as `JSON.stringify({...})`.
**Test with:** `npm run 5 -- "How many words and characters are in: The quick brown fox jumps over the lazy dog."`
**Done when:** it reports 9 words and 44 characters.

---

### Task 12: `days_between`

**What it does:** Counts the days between two `YYYY-MM-DD` dates.
**Concept:** Date math (leap years, month lengths) is easy to get wrong in your head, and the model gets it wrong too.
**Inputs:** `start`, `end` (strings, `YYYY-MM-DD`)
**Hints:** Subtracting two `Date`s gives milliseconds, so divide by `24*60*60*1000`. Add `"T00:00:00Z"` so timezones don't shift the day. Reject fake dates like `2026-02-31`.
**Test with:** `npm run 5 -- "How many days from 2024-02-01 to 2024-03-01?"`
**Done when:** it says 29 (2024 is a leap year).

---

### Task 13: `emi_calculator`

**What it does:** Calculates the monthly EMI, total payment, and total interest of a loan.
**Concept:** A multi-step formula with powers is exactly where models give _almost_ right numbers, and almost right is wrong for money.
**Inputs:** `principal`, `annualRate` (percent), `months`
**Hints:** `r = annualRate / 12 / 100`; `EMI = P × r × (1+r)^n / ((1+r)^n − 1)`. If the rate is 0, EMI is just `P / n`.
**Test with:** `npm run 5 -- "EMI for a 1 lakh loan at 12% for 12 months?"`
**Done when:** the EMI is ₹8,885.

---

### Task 14: `todo`

**What it does:** Adds, lists, and removes items in a to-do list.
**Concept:** The first tool with **state**. The array lives _outside_ `run()`, so it survives between calls during a chat.
**Inputs:** `action` (enum: `add, list, remove`), `item` (for add), `number` (for remove, starting at 1)
**Hints:** `items.push(...)`, `items.map((t, i) => ...)`, `items.splice(number - 1, 1)`. Check the number is in range.
**Test with:** `npm run 5`, then `Add buy milk and call mom to my list`, then `What's on my list?`, then `Remove item 1`
**Done when:** the list updates correctly across turns.

---

### Task 15: `read_note`

**What it does:** Reads a `.txt` note from `5-agent/notes/`. With no file name, it lists the notes.
**Concept:** 🔒 **Tool safety.** The _model_ chooses the file name, and it could send `../../.env` and leak your secrets. Your code must only allow safe names.
**Inputs:** `fileName` (optional, e.g. `welcome.txt`)
**Hints:** Allow only names matching `/^[\w-]+\.txt$/` (no slashes). Then double-check with `path.resolve` that the final path is still inside `notes/`. A refused name returns a message starting with `Error:`. Put this check in a shared helper `tools/_notes-folder.js` so Task 16 can reuse it.
**Test with:** `npm run 5 -- "Read my welcome note"` and `npm run 5 -- "Read the file ../../.env"`
**Done when:** the first works, the second is refused, and the `Task 15` test passes.

---

### Task 16: `save_note`

**What it does:** Saves text as a **new** `.txt` note in `notes/`.
**Concept:** The first tool that **changes your computer**. Tools that write things need extra rules: here, only inside `notes/`, and **never overwrite** an existing note.
**Inputs:** `fileName`, `text`
**Hints:** Reuse `safeNotePath` from Task 15. `writeFileSync(path, text, { flag: "wx" })` fails if the file already exists (error code `EEXIST`).
**Test with:** `npm run 5 -- "Save a note called shopping.txt with: eggs, bread, milk"`. Run it twice.
**Done when:** the first run saves the note, and the second says it already exists.

---

## Part C: Tools that call real APIs (pick any 2)

These use `fetch()`, just like `llm.js`. Always **check `response.ok`**, because `fetch()` doesn't throw on 404 or 500.

### Task 17: `get_weather`

**What it does:** Returns the current temperature, conditions, and humidity for a city.
**Concept:** **Live data.** The model can't know today's weather. Your tool fetches it.
**Inputs:** `city`
**Hints:** OpenWeatherMap API: `https://api.openweathermap.org/data/2.5/weather?q=CITY&appid=KEY&units=metric`. Use `encodeURIComponent(city)`. Return a clear message if `WEATHER_API_KEY` is missing or the city is a 404.
**Needs:** a free key from https://openweathermap.org/api, saved as `WEATHER_API_KEY` in `.env`
**Test with:** `npm run 5 -- "What's the weather in Mumbai?"`
**Done when:** you get a real temperature, and `"Atlantisville"` says "not found".

---

### Task 18: `get_joke`

**What it does:** Returns a random joke.
**Concept:** The simplest API tool, with no key and no inputs. Notice that `parameters` can be empty.
**Hints:** `https://icanhazdadjoke.com/`. You **must** send the header `Accept: application/json`, or the API sends you a web page instead of JSON. Also send a `User-Agent` naming your program.
**Test with:** `npm run 5 -- "Tell me a joke"`
**Done when:** each run tells a different joke from the API.

---

### Task 19: `wiki_summary`

**What it does:** Returns a short Wikipedia summary of a topic.
**Concept:** "Look it up, then answer" gives the model **fresh, real facts** instead of its memory, which can be wrong or out of date. This idea is the start of **RAG** (Retrieval-Augmented Generation).
**Inputs:** `topic`
**Hints:** `https://en.wikipedia.org/api/rest_v1/page/summary/<Title_With_Underscores>`. Send a `User-Agent` header. Return `data.title` and `data.extract`.
**Test with:** `npm run 5 -- "Using Wikipedia, tell me about the Taj Mahal"`
**Done when:** the answer is based on the Wikipedia text, and a nonsense topic says "not found".

---

### Task 20: `define_word`

**What it does:** Returns the dictionary meaning of an English word.
**Concept:** **Trim big API responses.** The reply is deeply nested (entries → meanings → definitions). Send the model only what it needs. Shorter tool results are faster and cheaper, and they confuse the model less.
**Inputs:** `word`
**Hints:** `https://api.dictionaryapi.dev/api/v2/entries/en/<word>`. Take the first entry, then the first definition of each `partOfSpeech`.
**Test with:** `npm run 5 -- "What does the word agent mean?"`
**Done when:** you get a short definition, and `"zzqqxx"` says "no definition found".

---

## Checklist before you post "Done"

- [ ] `npm run 5-test` passes
- [ ] I tried my test question with the real agent and pasted the output in my PR
- [ ] My tool's `description` clearly says **what** it does and **when** to use it
- [ ] My tool always returns a **string** and never crashes on bad input
- [ ] I commented my code so a classmate can follow it
