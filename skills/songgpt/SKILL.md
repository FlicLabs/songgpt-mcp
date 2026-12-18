---
name: songgpt
description: >-
  View prices and radio presets without a key. With a SongGPT API key, preview settings, analyze audio and plan fixes for free. Generating songs requires a key and may use credits. You can cap credits per song.
license: MIT
compatibility: Streamable HTTP MCP client (https://be.songgpt.com/mcp)
metadata:
  author: FlicLabs / SongGPT
  version: "2.1.0"
  homepage: https://songgpt.com/mcp
  repository: https://github.com/FlicLabs/songgpt-mcp
---

# SongGPT MCP Server (`songgpt-studio-mcp` v2.1.0)

Use this skill whenever the user needs capabilities provided by **SongGPT** via its live Streamable HTTP Model Context Protocol (MCP) server.

## 1. Connect to SongGPT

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

## 2. Live MCP tools (14)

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

## 3. Recommended Workflows

1. Analyze audio forensics (LUFS, digital sizzle, BPM, key, and energy map) on an audio URL via SongGPT.
2. List SongGPT Vibe Radio starter presets and generate a new track with custom lyrics.
3. Generate a Last-30% surgical repair plan and SHA-256 provenance receipt for a SongGPT track.

## 4. Guardrails

- Call the live MCP tools directly rather than guessing or fabricating responses.
- Verify required parameters against the live tool schema before invoking state-changing tools.
- For full endpoint details and privacy/security terms, consult https://songgpt.com/mcp and https://songgpt.com/privacy-policy.
