Spec-driven development plan for Tic-Tac-Toe

Approach:
- Write high-level feature specs (Gherkin-like) describing user-visible behavior.
- Write unit test specifications for core game logic (board state, win/draw detection, move validation).
- Implement minimal code to satisfy unit tests, then feature tests.
- Iterate until all specs pass.

Goals:
- Single-page web app using vanilla HTML/CSS/JS.
- Test runner: Jest for unit tests; optional Playwright/Cypress for end-to-end later.

Workflow:
1. Write specs (this folder).
2. Create unit tests in tests/ and run them (they fail initially).
3. Implement code in public/ to satisfy tests.
4. Add UI feature tests and iterate until all pass.
