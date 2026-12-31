# How to work on a task

The 20 agent tasks are listed in [ISSUES.md](ISSUES.md). Each task is also a GitHub issue on this repo, named `Task N: ...`. GitHub's own issue number is different, so go by the Task number.

## Which tasks to do

| Part | Tasks | What | How many |
|---|---|---|---|
| A | 1–7 | Agent concepts: the loop, errors, system prompt, chat | **All 7** |
| B | 8–16 | Tools with no API key | **Pick any 3** |
| C | 17–20 | Tools that call real APIs | **Pick any 2** |

Each issue has a `Part A`, `Part B` or `Part C` label. Click one on the issues page to see only that part.

## Steps for each task

1. **Fork** this repo on GitHub, then clone your fork.
2. **Sync your fork** before every new task (the **Sync fork** button on GitHub), so you start from the latest class code.
3. Make a new branch for the task, named after its number:
   ```bash
   git switch main                # go back to main
   git pull                       # get what Sync fork just brought in
   git switch -c task-<number>    # e.g. git switch -c task-15 for Task 15
   ```
   Do each task on its own branch, never on `main`. Then **Sync fork** keeps working, and each task gets its own PR.
4. Do the work, then run the checks:
   ```bash
   npm run 5-test                        # checks every tool + the agent loop (no model needed)
   npm run 5 -- "your test question"     # asks the real agent (needs your .env, see README.md)
   ```
   💡 An agent makes several model calls per question. On the free OpenRouter model (50 requests a day), use `npm run 5-test` while you code, and the real agent only to check your work. Or use Ollama.
5. Push your branch (`git push -u origin task-<number>`), then open a Pull Request **on this repo**:
   `task-<number>` in your fork → `main` of `nalinabrol/agents-lecture-1-demo`. GitHub picks this by default
   when you click **Compare & pull request**. Title it `Task <number>: <your name>`.
6. On the task's issue page in the **main repo**, comment: `Done: <link to your PR>`.
7. Read a few other students' solutions in the same thread. That's how you learn the most.

> ⚠️ Never write `Closes #...` in your PR. Issues stay open for the whole class.

## Finishing Part A (Tasks 1–7)

Everyone must complete **all 7** tasks, with one PR per task. In your **Task 7 PR**:

1. Link your other 6 PRs (Tasks 1–6) in the description.
2. Add **at least 2 screenshots** of your agent working in the terminal:
   - the chat (`npm run 5`) using the calculator and remembering your name
   - `npm run 5-test` with the Task 1–4 tests passing
3. Tag **@xDarkPhoneix** in a comment once the links and screenshots are added.

Your Task 7 branch must include your code from Tasks 1–6, so the full agent runs.

> ⚠️ Never show your API key or `.env` file in a screenshot.
