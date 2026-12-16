# SongGPT — Hearing-Enabled AI Music & Audio Forensics MCP

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-fliclabs-songgpt-mcp-ddc6a01c/badge.svg)](https://www.tensorblock.co/mcp/servers/github-fliclabs-songgpt-mcp-ddc6a01c)

[![FlicLabs/songgpt-mcp MCP server](https://glama.ai/mcp/servers/FlicLabs/songgpt-mcp/badges/score.svg)](https://glama.ai/mcp/servers/FlicLabs/songgpt-mcp) [![skills.sh](https://img.shields.io/badge/skills.sh-songgpt--mcp-111827)](https://skills.sh/fliclabs/songgpt-mcp) [![MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.FlicLabs%2Fsonggpt-2563eb)](https://registry.modelcontextprotocol.io/v0/servers?search=songgpt) [![Validate Manifests & Skills](https://github.com/FlicLabs/songgpt-mcp/actions/workflows/validate.yml/badge.svg)](https://github.com/FlicLabs/songgpt-mcp/actions/workflows/validate.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

Official Hearing-Enabled SongGPT MCP Server v2 over Streamable HTTP: deterministic DSP audio forensics (LUFS, true-peak, 5.5-11kHz digital sizzle, late-track decay, abrupt cutoffs, BPM/key), Last-30% surgical repairs, SHA-256 provenance receipts, Sovereign Archive exports, Vibe Radio, Remotion music video blueprints, and vocal song generation.

- **Remote MCP Endpoint:** `https://be.songgpt.com/mcp`
- **Live Server Info:** `songgpt-studio-mcp` `v2.0.0` (12 verified live tools)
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

## Connect the Remote MCP Server (All Clients)

> **Authentication:** Optional for public Vibe Radio presets, external audio_url forensics & provenance receipts; required (Bearer YOUR_SONGGPT_API_KEY from https://songgpt.com/mcp) for song generation, surgical repair, and account library tools.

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

### Local Stdio Bridge (`npx`, Node >= 18)
```json
{
  "mcpServers": {
    "songgpt": {
      "command": "npx",
      "args": ["-y", "github:FlicLabs/songgpt-mcp"]
    }
  }
}
```


---

## Verified Live MCP Tools (12 Tools)

Documented directly from live `POST https://be.songgpt.com/mcp` JSON-RPC `tools/list` (`songgpt-studio-mcp` v2.0.0):

| Tool | Parameters (`*` required) | Description |
| --- | --- | --- |
| `list_radio_presets` | *(none)* | List SongGPT's curated Vibe Radio starter recipes (no authentication required). |
| `get_my_account` | *(none)* | Get the authenticated creator's SongGPT credit balance, free daily generations remaining, recent song count, and AI Artist profiles. |
| `generate_song` | `prompt`*, `title`, `genre`, `lyrics`, `is_instrumental`, `voice_gender`, +2 more | Generate a new original SongGPT song or instrumental. Returns a task_id to poll with check_song_status. If you pass full lyrics, they are locked verbatim. Respects is_instrumental… |
| `check_song_status` | `task_id`* | Check status of a generate_song or create_and_craft_radio task_id; returns streaming URLs or completed song objects with audio URLs, cover art, and synced lyrics. |
| `list_my_songs` | `query`, `limit` | List or search the authenticated user's SongGPT songs (returns IDs, titles, genres, durations, audio URLs, cover images, and share links). |
| `get_song_details` | `song_id`* | Fetch full metadata, audio URL, cover image, and parsed timestamped lyrics lines for a specific song_id. |
| `create_and_craft_radio` | `vibe_prompt`*, `name`, `is_instrumental`, `voice_gender`, `bpm` | Create a Vibe Radio station for any mood/vibe and immediately enqueue the first fresh generation. |
| `export_remotion_video_blueprint` | `song_id`*, `aspect_ratio`, `visual_style` | Generate a complete, ready-to-render Remotion TSX music video composition, beat/lyric-synced timeline JSON, and Opus/Claude Code agent prompt for any SongGPT song. |
| `analyze_audio_forensics` | `song_id`, `audio_url` | Give your AI agent real ears on any SongGPT song_id OR external audio_url (Suno, Udio, WAV, MP3). Returns deterministic DSP forensics: BPM, musical key, integrated LUFS, true-peak dBTP… |
| `surgical_repair_track` | `song_id`*, `mode`, `start_sec`, `end_sec`, `target_lufs`, `prompt_hint` | Diagnose a SongGPT song and generate a deterministic Last-30% surgical repair plan + direct Track Doctor / Surgical Repair Studio link without mutating the 70% of the song the creator… |
| `export_sovereign_archive` | `song_ids`, `include_lyrics`, `include_provenance` | Generate a complete, zero-lock-in Sovereign Archive manifest for the authenticated creator's songs (up to 50 tracks): direct audio & cover URLs, verbatim lyrics, prompt/model lineage JSON… |
| `get_provenance_receipt` | `song_id`* | Fetch SongGPT's deterministic SHA-256 Creator Provenance Audit Bundle for a song_id (verifiable timestamps, lyric hash, metadata hash, and appeal guidance for YouTube/DistroKid). |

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
