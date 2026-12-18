# Changelog

All notable changes to `FlicLabs/songgpt-mcp` are documented in this file.

## [2.1.0] - 2026-12-18

Only `list_radio_presets` and `get_credit_options` work without a key. For other tools, create an API key at `https://songgpt.com/labs/mcp`.

Set `max_credits` per generation. If the charge exceeds it, nothing starts. `0` blocks charges but won’t force a free slot. Give each generation a new `request_id` and reuse it for unchanged retries within 24 hours to avoid duplicate charges. Store API keys in your client’s secret settings, never in chat.

The bridge rejects custom endpoints and command-line keys. Add `--self-test` to check the public connection without sending or testing your key.

## [2.0.0] - 2026-12-12

### Added
- Official MCP Registry `server.json` (`2025-12-11` schema) with `io.github.FlicLabs/songgpt`, `<=100`-char description, PNG/SVG icons, and Streamable HTTP remote `https://be.songgpt.com/mcp`.
- Multi-client plugin manifests for Claude Code (`.claude-plugin/`), Cursor (`.cursor-plugin/`), OpenAI Codex (`.codex-plugin/`), and Open Agent Plugins 1.0.0 (`plugin.json`, `mcp.json`, `.mcp.json`).
- `glama.json` ownership manifest, `skills/songgpt/SKILL.md` documenting all 12 live verified tools, `assets/icon.png` + `assets/icon.svg`, and `SECURITY.md`.
- GitHub Actions CI (`validate.yml`) and Official MCP Registry OIDC publishing workflow (`publish-mcp-registry.yml`).
