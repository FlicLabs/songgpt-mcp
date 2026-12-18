# SongGPT — Hearing-Enabled AI Music & Audio Forensics MCP

[![FlicLabs/songgpt-mcp MCP server](https://glama.ai/mcp/servers/FlicLabs/songgpt-mcp/badges/score.svg)](https://glama.ai/mcp/servers/FlicLabs/songgpt-mcp) [![skills.sh](https://img.shields.io/badge/skills.sh-songgpt--mcp-111827)](https://skills.sh/fliclabs/songgpt-mcp) [![MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.FlicLabs%2Fsonggpt-2563eb)](https://registry.modelcontextprotocol.io/v0/servers?search=songgpt) [![Validate Manifests & Skills](https://github.com/FlicLabs/songgpt-mcp/actions/workflows/validate.yml/badge.svg)](https://github.com/FlicLabs/songgpt-mcp/actions/workflows/validate.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

View prices and radio presets without a key. With a SongGPT API key, preview settings, analyze audio and plan fixes for free. Generating songs requires a key and may use credits. You can cap credits per song.

- **Remote MCP Endpoint:** `https://be.songgpt.com/mcp`
- **Live Server Info:** `songgpt-studio-mcp` `v2.1.0` (14 verified live tools)
- **Official MCP Registry:** `io.github.FlicLabs/songgpt`
- **Website & Documentation:** [https://songgpt.com/mcp](https://songgpt.com/mcp)
- **Privacy & Security:** [https://songgpt.com/privacy-policy](https://songgpt.com/privacy-policy) · [SECURITY.md](./SECURITY.md)

---

## Install as a Plugin or Agent Skill

### Claude Code Plugin Marketplace (MCP Server + Skill)
```text
/plugin install songgpt --marketplace FlicLabs/songgpt-mcp
```
Or add the marketplace first:
```text
/plugin marketplace add FlicLabs/songgpt-mcp
/plugin install songgpt@songgpt
```

### Universal Agent Skills CLI (`npx skills`)
Works across Claude Code, Codex, Cursor, Windsurf, OpenClaw, OpenCode, Antigravity, and other Agent Skills clients:
```bash
npx skills add FlicLabs/songgpt-mcp
```

### Validated Multi-Client Manifests Included
- **Official MCP Registry & Glama:** `server.json` (`io.github.FlicLabs/songgpt`) + `glama.json`
- **Claude Code:** `.claude-plugin/marketplace.json` + `.claude-plugin/plugin.json` + `.mcp.json`
- **OpenAI Codex:** `.codex-plugin/plugin.json` + `.mcp.json`
- **Cursor:** `.cursor-plugin/marketplace.json` + `.cursor-plugin/plugin.json` + `mcp.json`
- **Open Agent Plugins 1.0.0:** `plugin.json` + `mcp.json` + `skills/songgpt/SKILL.md`

---

## Connect to SongGPT

Only `list_radio_presets` and `get_credit_options` work without a key. For other tools, create an API key at `https://songgpt.com/labs/mcp`.

### Remote connection

Connect to `https://be.songgpt.com/mcp` over Streamable HTTP. Store the key in your client’s secret settings for the `Authorization: Bearer <key>` header.

### Local stdio bridge

Configure your stdio client to launch `node bin/songgpt-mcp.mjs` from the repository root. Supply `SONGGPT_API_KEY` through your secret manager. The bridge rejects custom endpoints and command-line keys. Add `--self-test` to check the public connection without sending or testing your key.

### Privacy

Get the creator’s approval before generating music, spending credits or sending files to SongGPT. Keep private lyrics, audio links and exports out of shared chats. `surgical_repair_track` offers a repair plan and leaves the recording unchanged.

### Credits and limits

`preview_song` checks settings and estimates credits for free without creating audio. `generate_song` and `create_and_craft_radio` each start one generation. If you have enough credits, SongGPT uses them. Otherwise, the default model can use an available daily free slot.

Set `max_credits` per generation. If the charge exceeds it, nothing starts. `0` blocks charges but won’t force a free slot. Give each generation a new `request_id` and reuse it for unchanged retries within 24 hours to avoid duplicate charges. Store API keys in your client’s secret settings, never in chat.

`get_credit_options` shows $4.99 per 100-credit pack or Creator Pro with 250 credits for $9.99/month (USD). It can’t charge you. Review current prices and pay on SongGPT.

Audio analysis uses no credits. Use a song ID or a public HTTPS audio file you have permission to share. SongGPT downloads up to 35 MiB and analyzes up to 10 minutes. Each account can start six analyses per minute.

## Client examples

### Claude Code
```bash
claude mcp add --transport http songgpt https://be.songgpt.com/mcp
```

### Claude Desktop
1. Open **Settings → Connectors → Add custom connector** and enter `https://be.songgpt.com/mcp`.
2. Or add via `mcp-remote` in `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "songgpt": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://be.songgpt.com/mcp"]
    }
  }
}
```

### OpenAI Codex
```bash
codex mcp add songgpt --url https://be.songgpt.com/mcp
```
Or add to `~/.codex/config.toml`:
```toml
[mcp_servers.songgpt]
url = "https://be.songgpt.com/mcp"
```

### Cursor
[![Install in Cursor](https://img.shields.io/badge/Cursor-Install%20SongGPT%20MCP-111827)](https://cursor.com/en/install-mcp?name=songgpt&config=eyJ1cmwiOiAiaHR0cHM6Ly9iZS5zb25nZ3B0LmNvbS9tY3AifQ%3D%3D)

Or add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):
```json
{
  "mcpServers": {
    "songgpt": {
      "url": "https://be.songgpt.com/mcp"
    }
  }
}
```

### Windsurf
Add to `~/.codeium/windsurf/mcp_config.json`:
```json
{
  "mcpServers": {
    "songgpt": {
      "serverUrl": "https://be.songgpt.com/mcp"
    }
  }
}
```

### Cline
Add to `cline_mcp_settings.json`:
```json
{
  "mcpServers": {
    "songgpt": {
      "type": "streamableHttp",
      "url": "https://be.songgpt.com/mcp",
      "disabled": false
    }
  }
}
```

### Roo Code
Add to `.roo/mcp.json` or `mcp_settings.json`:
```json
{
  "mcpServers": {
    "songgpt": {
      "type": "streamable-http",
      "url": "https://be.songgpt.com/mcp"
    }
  }
}
```

### OpenCode
Add to `opencode.json`:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "songgpt": {
      "type": "remote",
      "url": "https://be.songgpt.com/mcp",
      "enabled": true
    }
  }
}
```

### OpenClaw
Add to `~/.openclaw/openclaw.json`:
```json
{
  "mcp": {
    "servers": {
      "songgpt": {
        "url": "https://be.songgpt.com/mcp",
        "transport": "streamable-http"
      }
    }
  }
}
```

### VS Code (GitHub Copilot)
[![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install%20SongGPT%20MCP-007ACC)](https://vscode.dev/redirect/mcp/install?name=songgpt&config=%7B%22name%22%3A%20%22songgpt%22%2C%20%22type%22%3A%20%22http%22%2C%20%22url%22%3A%20%22https%3A//be.songgpt.com/mcp%22%7D)

Or add to `.vscode/mcp.json`:
```json
{
  "servers": {
    "songgpt": {
      "type": "http",
      "url": "https://be.songgpt.com/mcp"
    }
  }
}
```

### Zed
Add to Zed `settings.json`:
```json
{
  "context_servers": {
    "songgpt": {
      "url": "https://be.songgpt.com/mcp"
    }
  }
}
```

### Antigravity
Add to `~/.gemini/config/mcp_config.json`:
```json
{
  "mcpServers": {
    "songgpt": {
      "url": "https://be.songgpt.com/mcp"
    }
  }
}
```

## Live MCP tools (14)

| Tool | Parameters (`*` required) | Description |
| --- | --- | --- |
| `get_credit_options` | — | View prices without a key. |
| `list_radio_presets` | — | List SongGPT's curated Vibe Radio starter recipes (no authentication required). |
| `get_my_account` | — | Check your credit balance and remaining daily free slots. |
| `generate_song` | `prompt`*, `title`, `genre`, `lyrics`, `is_instrumental`, `voice_gender`, `bpm`, `model`, `max_credits`, `request_id` | Generate a new original SongGPT song or instrumental. |
| `check_song_status` | `task_id`* | Check status of a generate_song or create_and_craft_radio task_id. |
| `list_my_songs` | `query`, `limit` | List or search your songs. |
| `get_song_details` | `song_id`* | Fetch song metadata, audio URL, cover image, and available timestamped lyrics. |
| `create_and_craft_radio` | `vibe_prompt`*, `name`, `is_instrumental`, `voice_gender`, `bpm`, `max_credits`, `request_id` | Create a Vibe Radio station for any mood/vibe and immediately enqueue the first fresh generation. |
| `export_remotion_video_blueprint` | `song_id`*, `aspect_ratio`, `visual_style` | Get a Remotion composition and timeline for a song. |
| `analyze_audio_forensics` | `song_id`, `audio_url` | Use a song ID or a public HTTPS audio file you have permission to share. |
| `surgical_repair_track` | `song_id`*, `mode`, `start_sec`, `end_sec`, `target_lufs`, `prompt_hint` | Get a repair plan for a song in your library. The recording stays unchanged. |
| `export_sovereign_archive` | `song_ids`, `include_lyrics`, `include_provenance` | Create an archive manifest for up to 50 of your songs. |
| `get_provenance_receipt` | `song_id`* | Fetch a SHA-256 provenance receipt for a song. |
| `preview_song` | `prompt`*, `title`, `genre`, `lyrics`, `is_instrumental`, `voice_gender`, `bpm`, `model` | Check how SongGPT reads your prompt, musical settings, lyric mode and estimated cost. |

---

## Machine Discovery Endpoints

| Standard | Live URL |
| --- | --- |
| Streamable HTTP MCP Endpoint | [`https://be.songgpt.com/mcp`](https://be.songgpt.com/mcp) |
| MCP Discovery Manifest | [`https://songgpt.com/.well-known/mcp.json`](https://songgpt.com/.well-known/mcp.json) |
| LLM Documentation | [`https://songgpt.com/llms.txt`](https://songgpt.com/llms.txt) |

---

## Security, Privacy & License

- **Security:** See [SECURITY.md](./SECURITY.md) for responsible disclosure and architecture details.
- **Privacy:** [https://songgpt.com/privacy-policy](https://songgpt.com/privacy-policy)
- **Changelog:** See [CHANGELOG.md](./CHANGELOG.md)
- **License:** [MIT](./LICENSE)
