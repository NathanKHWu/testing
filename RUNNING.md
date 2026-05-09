Running the Tic-Tac-Toe app and tests (developer instructions)

What's included:
- public/: single-page app (index.html, style.css, app.js)
- specs/: feature and unit specs
- tests/: Jest-style unit tests

Run locally (requires Node.js and npm):
1. Clone the repo and cd into it.
2. Install deps and Jest:
   npm init -y
   npm install --save-dev jest @babel/core @babel/preset-env babel-jest
3. Add Babel config (babel.config.cjs):
   module.exports = { presets: [['@babel/preset-env', { targets: { node: 'current' } }]] };
4. Add test script to package.json:
   "scripts": { "test": "jest" }
5. Run tests:
   npm test

If Node/npm is not available in your environment, open public/index.html directly in a browser to use the app.

Notes:
- Tests couldn't be run in the current environment due to missing Node/npm. Follow these steps locally to run them.
- The app exposes game logic on window.TTT for interactive testing in the browser console.
