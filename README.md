# SongGPT Hearing-Enabled MCP (`@fliclabs/songgpt-mcp`)

Give **Claude Desktop, Claude Code, Cursor, Windsurf, ChatGPT, and Codex** real DSP ears on AI music plus original full-song generation, Last-30% surgical repair, SHA-256 provenance receipts, Vibe Radio crafting, and Remotion music video blueprints.

- **Hosted Streamable HTTP Endpoint:** `https://be.songgpt.com/mcp`
- **Live Interactive Workbench & Free API Keys:** [`https://songgpt.com/mcp`](https://songgpt.com/mcp)
- **Developer REST API & Pay-As-You-Go Credit Packs (`$19–$799`):** [`https://songgpt.com/developers`](https://songgpt.com/developers)
- **Zero-Dependency Stdio Bridge:** Requires Node.js 18+ (`npm` / `npx` ready, zero third-party packages).

## Quick Start

### Option A: Native Streamable HTTP (Recommended for Claude Code, Cursor, Antigravity)

```bash
claude mcp add --transport http songgpt https://be.songgpt.com/mcp \
  --header "Authorization: Bearer YOUR_SONGGPT_API_KEY"
```

### Option B: Stdio Bridge via `npx` (`mcpServers` JSON)

For clients that launch local stdio MCP processes (Claude Desktop, Cursor, Windsurf, Cline, Zed):

```json
{
  "mcpServers": {
    "songgpt": {
      "command": "npx",
      "args": ["-y", "github:FlicLabs/songgpt-mcp"],
      "env": {
        "SONGGPT_API_KEY": "YOUR_SONGGPT_API_KEY"
      }
    }
  }
}
```

Or run the self-test without an account (reads public radio presets & verifies all 12 tools):

```bash
npx -y github:FlicLabs/songgpt-mcp --self-test
```

## Available MCP Tools (v2.0.0)

| Tool | Auth Required | What It Does |
| :--- | :---: | :--- |
| `analyze_audio_forensics` | No* | Give agents DSP ears on any SongGPT song ID **or external Suno/Udio MP3/WAV URL**: LUFS, true-peak dBTP, 5.5–11 kHz digital sizzle hotspots, late-track decay, abrupt-cutoff detection, BPM/key & 10s energy map. |
| `surgical_repair_track` | Yes | Generate non-destructive Last-30% repair recipes (`desizzle_master`, `clean_fadeout`, `normalize_lufs`, `window_repair`) preserving the 70% that works. |
| `export_sovereign_archive` | Yes | Export zero-lock-in direct audio URLs, verbatim lyrics, prompt lineage JSON, and SHA-256 provenance manifests for up to 50 tracks at once. |
| `get_provenance_receipt` | No | Retrieve deterministic SHA-256 Creator Provenance Audit Bundles for YouTube Content ID & DSP distributor reviews (respecting Private Lyrics visibility). |
| `generate_song` | Yes | Generate 2 studio versions with vocals or instrumental stems (`riffusion`, `mureka`, `suno`) with verbatim lyric lock and BPM/exclusion constraints. |
| `check_song_status` | Yes | Poll `generate_song` or `create_and_craft_radio` for streaming/final audio URLs, cover art, and synced lyrics. |
| `list_radio_presets` | No | Browse Vibe Radio starter recipes. |
| `create_and_craft_radio` | Yes | Launch a bespoke AI Vibe Radio station + starter playlist. |
| `list_my_songs` | Yes | Query your SongGPT library with playable links and certificate IDs. |
| `get_my_account` | Yes | Inspect remaining credits, free daily generations, and AI Artist profiles. |
| `list_ai_artists` | No | Discover public AI Artist personas & voices. |
| `create_music_video_blueprint` | Yes | Generate a 60fps Remotion music-video composition + render command from synced lyrics. |

## Sovereign Browser Studio Companions (Free, 100% Client-Side)

Prefer a visual waveform & instant WAV export in your browser? Open [Track Doctor](https://songgpt.com/track-doctor), [Stems Studio](https://songgpt.com/separate-stems), or any of the [20 Free Audio Tools](https://songgpt.com/tools).

## License

MIT — © FlicLabs / SongGPT
