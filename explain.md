# How GitHub Copilot CLI Works

This document gives a short overview and a diagram showing the main components and how they interact.

```mermaid
flowchart LR
  User[User Terminal / Developer] --> CLI[Copilot CLI]
  CLI --> Core[Core Agent & CLI Runtime]
  Core --> ModelAPI[Model API (gpt-5-mini / Claude Sonnet)]
  Core --> LocalTools[Local Tools: git, bash, editor, shell]
  Core --> Subagents[Sub-agents (explore, task, general-purpose, code-review)]
  Subagents --> Files[Workspace Files & File System]
  Core --> MCP[MCP Server / Plugins / Extensions]
  Core --> Docs[fetch_copilot_cli_documentation]
  LocalTools --> OS[Operating System / WSL / Windows / macOS]
  ModelAPI --> Remote[GitHub / Cloud Backend]
  CLI -.-> UI[Interactive UI / Slash Commands]
  UI --> Core

  classDef ext fill:#f9f,stroke:#333,stroke-width:1px;
  class MCP,ModelAPI,Remote ext;
```

Key components (brief):

- Copilot CLI: interactive terminal app providing slash commands, modes, and an AI-driven timeline.
- Core Agent & CLI Runtime: coordinates prompts, executes allowed actions, calls sub-agents, and mediates file/OS access.
- Model API: remote large model (e.g., gpt-5-mini, Claude Sonnet) that provides reasoning and code synthesis.
- Sub-agents: specialized agents (explore, task, general-purpose, code-review) for targeted actions like searching code, running tests, or applying patches.
- Local Tools & OS: git, shell, editor, WSL integration — used for running commands and opening files/URLs.
- MCP Server & Plugins: optional extension point for custom servers and plugins.
- fetch_copilot_cli_documentation: authoritative docs the CLI can fetch for help and self-documentation.

Notes:
- The CLI always asks for confirmation before making changes that affect files or remote state.
- Background agents and long-running tasks are supported; their status can be inspected with `/tasks`.

(Generated with reference to the official Copilot CLI documentation.)
