# FR-13 benchmark — 10 compound questions with the real Gemini provider

**Result: 9 / 10 passed** (target of `FR-13` and `SC-4`: at least 8 / 10).

**Run by:** Murat Can Işık · **Date:** 1 December 2026 · **Code:** `dev` @ `27f18ab`

## Conditions

| Item | Value |
| :--- | :--- |
| Provider | Real Google Gemini, default model `gemini-3.5-flash-lite` (`isFake=false` on all 21 provider requests) |
| Entry point | `POST /internal/agent/stream` of the MCP server, run directly with Node. **The gateway and the web client were not involved**, so this is an agent-level test, not an end-to-end test (`AT-04` covers that path with one question) |
| Data | Synthetic mock connectors, `CONNECTOR_MOCK_SEED=481-FALL-2026` |
| Clock | `CONNECTOR_FIXED_NOW=2026-11-24T12:10:00+03:00` (Tuesday, same as `AT-04`) |
| Student | `demo-student-01` |
| Cache | In-memory (no Redis); partly warm from the calls that recorded the expected data |

## Method

- The questions ([`questions.json`](questions.json)) and the scoring rule were fixed before the run. Expected facts come from the tools' own output ([`ground-truth.txt`](ground-truth.txt), recorded without the LLM).
- A question passes only if every expected tool is called **and** every expected fact is stated correctly.
- Each question is asked once. Only a provider or transport error may be retried; none occurred, so all 10 results are first attempts.
- The author of the agent also wrote the questions and scored the answers. The full answers are in [`results.json`](results.json) so that the scoring can be checked.

## Results

| # | Lang | Question (short) | Tools called | Result | Note |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | TR | Last class end, then first dormitory shuttle | timetable, shuttle | **Pass** | 12:20; correctly skipped 12:15 and chose 12:45 |
| 2 | EN | Metro shuttle after a 10-minute walk | timetable, shuttle | **Pass** | 12:40 |
| 3 | TR | Lunch and free seats on the quiet floor | cafeteria, library | **Pass** | 25 free seats |
| 4 | EN | Dinner and overall library occupancy | cafeteria, library | **Pass** | Facts correct, but **answered in Turkish to an English question** |
| 5 | TR | Dinner calories and dormitory departures | cafeteria, shuttle | **Pass** | 650; 12:15, 12:45, 13:15 |
| 6 | EN | Vegetarian lunch and main ring departures | cafeteria, shuttle | **Pass** | |
| 7 | TR | Thursday classes and today's lunch | timetable, cafeteria | **Pass** | |
| 8 | EN | Today's classes and the floor with most free seats | timetable, library | **Pass** | `FLOOR_2`, 38 |
| 9 | TR | **Tomorrow's** first class and library occupancy | timetable (**error**), library | **Fail** | The model sent `day=TOMORROW`, which the timetable tool rejected, and the answer wrongly called tomorrow "Salı" (Tuesday; it is Wednesday). Library figures were correct |
| 10 | EN | Next main ring after last class, lunch, free seats | all four | **Pass** | 12:30; 96 free seats |

Agent response time per question (full stream, measured by the script): 1.2 – 2.0 s.

## Defects observed (not fixed)

1. **Relative days (question 9):** the system instruction does not tell the model today's date or the allowed `day` values, so "yarın" cannot be resolved reliably, and the model invented a weekday when the tool failed.
2. **Answer language (question 4):** the instruction asks for the language of the question, but one English question was answered in Turkish.

## Limits

One run of 10 questions with one student, one fixed clock and synthetic data. LLM output is not deterministic, so another run can give different results.

## Files

| File | Content |
| :--- | :--- |
| [`questions.json`](questions.json) | Questions, expected tools and expected facts |
| [`results.json`](results.json) | Every attempt: tool events, full answer, duration |
| [`agent-tool-log.txt`](agent-tool-log.txt) | One line per tool the agent executed, with arguments and status |
| [`ground-truth.txt`](ground-truth.txt) | Tool outputs used as the expected data |
| [`run-benchmark.mjs`](run-benchmark.mjs) | Runner; start the MCP server with the conditions above, then `node run-benchmark.mjs questions.json results.json` |
