# Agents, Lecture 1: demo code

Plain JavaScript on Node. Nothing to install with npm.

## 1. Get the code

Check Node first: `node --version` should print v20.6 or newer. Then:

```bash
git clone https://github.com/nalinabrol/agents-lecture-1-demo.git
cd agents-lecture-1-demo
```

## 2. Choose where the model runs

Pick **one**. The code is the same for both. Only the settings in `.env` change.

| | OpenRouter | Ollama |
|---|---|---|
| The model runs on | a server on the internet | your own laptop |
| You need | an account and internet | about 5 GB of free disk space |
| Default model | `google/gemma-4-31b-it:free` | `qwen3:8b` |
| Limit | 20 requests a minute, 50 a day | the speed and memory of your laptop |

Not sure? Start with OpenRouter.

### Option A: OpenRouter

1. Sign up at https://openrouter.ai and create a key at https://openrouter.ai/keys
2. Copy the settings file:
   ```bash
   cp .env.openrouter.example .env
   ```
3. Open `.env` and paste your key after `LLM_API_KEY=`.

The default model is free. Do not send private information to free models: some
providers may store it.

### Option B: Ollama

1. Install Ollama from https://ollama.com/download and open it.
2. Download an open source model. You do this once, and it is about 5 GB:
   ```bash
   ollama pull qwen3:8b
   ```
3. Check that the model is there. You should see `qwen3:8b` in the list:
   ```bash
   ollama list
   ```
4. Copy the settings file. There is no key to add:
   ```bash
   cp .env.ollama.example .env
   ```

**Is your laptop slow or low on memory?** Use a smaller model: run
`ollama pull qwen2.5:3b`, then change the last line of `.env` to
`LLM_MODEL=qwen2.5:3b`.

**To switch later**, copy the other settings file to `.env`. This replaces your
`.env`, so save your OpenRouter key somewhere safe first.

`.env` is in `.gitignore`. Never commit it or show it to anyone.

## 3. Run the demos

| Demo | Command | What it shows |
|---|---|---|
| 1 | `npm run 1` | One LLM call and its raw reply |
| 2 | `npm run 2` | The model forgets; resending the list fixes it |
| 3 | `npm run 3` | One question, three system prompts |
| 4 | `npm run 4` | One tool call in four steps. Press Enter to move on |
| 5 | `npm run 5 -- "your question"` | Starter code for the agent you build in `ISSUES.md`. Check it with `npm run 5-test` |

Read the files in order: each one adds one new idea, and ends with something to try.
Running all four once uses 10 requests.

`llm.js` is demo 1 inside a function, so demos 2 to 4 can reuse it. `pause.js` only
waits for the Enter key; you can skip it.

## If something goes wrong

| You see | Do this |
|---|---|
| `.env: not found` | Copy a settings file to `.env` (part 2), and check you are in the right folder |
| Status 401 | OpenRouter: the key is wrong or missing in `.env` |
| Status 429 | OpenRouter: too many requests. Wait a minute. If you have used all 50 for today, wait until tomorrow or use Ollama |
| Status 404 | OpenRouter: the model was removed, so pick another from https://openrouter.ai/models. Ollama: run `ollama pull` with the model name in `.env` |
| `fetch failed` | OpenRouter: check your internet. Ollama: open the Ollama app |
| Demo 4 says the model did not ask for the tool | Run it again |
| Demo 4 stops with `ENOENT` | The model asked for a folder that does not exist. Run it again |

No model available? `sample-output/` shows what each demo prints. Your wording will
differ, because it was recorded with another model.

Limits and models checked in December 2026.
