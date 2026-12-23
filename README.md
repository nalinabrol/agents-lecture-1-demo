# Agents, Lecture 1: demo code

Plain JavaScript on Node. Nothing to install with npm.

## Set up (once)

1. Check Node: `node --version` should print v20.6 or newer.
2. Get the code:
   ```bash
   git clone https://github.com/nalinabrol/agents-lecture-1-demo.git
   cd agents-lecture-1-demo
   ```
3. Create a key at https://openrouter.ai/keys
4. Copy the settings file: `cp .env.example .env`
5. Open `.env` and paste your key after `LLM_API_KEY=`.

`.env` is in `.gitignore`. Never commit it or show it on the projector.

## Run

| Demo | Command | What it shows |
|---|---|---|
| Opening | see below | A plain chat and a coding agent get the same task |
| 1 | `npm run 1` | One LLM call and its raw reply |
| 2 | `npm run 2` | The model forgets; resending the list fixes it |
| 3 | `npm run 3` | One question, three system prompts |
| 4 | `npm run 4` | One tool call in four steps. Press Enter to move on |

Read the files in order: each one adds one new idea, and ends with something to try.

`llm.js` is demo 1 inside a function, so demos 2 to 4 can reuse it. `pause.js` only
waits for the Enter key; you can skip it.

### Opening demo

`marks-app` has a deliberate bug: the loop in `marks.js` starts at 1, so it skips
the first mark. Work on a copy so the original keeps its bug:

```bash
cp -r marks-app ~/marks-live
cd ~/marks-live
node --test
```

The test should fail: it expects 90 and gets 63.33. Start your coding agent in that
folder and type: "There is a bug in this folder. Fix it." Give a plain chat window
the same sentence.

## If something goes wrong

| You see | Do this |
|---|---|
| `.env: not found` | You skipped step 4, or you are in the wrong folder |
| Status 401 | The key is wrong or missing in `.env` |
| Status 429 | Too many requests. Wait a minute, or change `LLM_MODEL` |
| Status 404 | The model was removed. Pick another from https://openrouter.ai/models |
| Demo 4 says the model did not ask for the tool | Run it again, or use a stronger model |
| Demo 4 stops with `ENOENT` | The model asked for a folder that does not exist. Run it again |
| No network | Show the files in `sample-output/` |

Free models allow 20 requests a minute and 50 a day (checked December 2026). Running
all four demos once uses 10 requests. For demo 4 the model must support tools.

Do not send private information to free models: some providers may store it.

`sample-output/` was recorded with a small local model (qwen2.5:3b), so the live
wording will differ.

## Use a model on your own laptop

With Ollama running and a model downloaded, change only `.env`:

```
LLM_API_KEY=local
LLM_URL=http://localhost:11434/v1/chat/completions
LLM_MODEL=qwen2.5:3b
```
