---
name: songgpt
description: >-
  Official Hearing-Enabled SongGPT MCP Server v2 over Streamable HTTP: deterministic DSP audio forensics (LUFS, true-peak, 5.5-11kHz digital sizzle, late-track decay, abrupt cutoffs, BPM/key), Last-30% surgical repairs, SHA-256 provenance receipts, Sovereign Archive exports, Vibe Radio, Remotion music video blueprints, and vocal song generation.
license: MIT
compatibility: Streamable HTTP MCP client (https://be.songgpt.com/mcp)
metadata:
  author: FlicLabs / SongGPT
  version: "2.0.0"
  homepage: https://songgpt.com/mcp
  repository: https://github.com/FlicLabs/songgpt-mcp
---

# SongGPT MCP Server (`songgpt-studio-mcp` v2.0.0)

Use this skill whenever the user needs capabilities provided by **SongGPT** via its live Streamable HTTP Model Context Protocol (MCP) server.

## 1. Connect the Remote MCP Server

- **Streamable HTTP Endpoint:** `https://be.songgpt.com/mcp`
- **Website / Docs:** https://songgpt.com/mcp
- **Official MCP Registry ID:** `io.github.FlicLabs/songgpt`

Authentication: Optional for public Vibe Radio presets, external audio_url forensics & provenance receipts; required (Bearer YOUR_SONGGPT_API_KEY from https://songgpt.com/mcp) for song generation, surgical repair, and account library tools.

```bash
# Public / read-only connection
claude mcp add --transport http songgpt https://be.songgpt.com/mcp

# Authenticated connection
claude mcp add --transport http songgpt https://be.songgpt.com/mcp \
  --header "Authorization: Bearer $SONGGPT_API_KEY"
```

## 2. Live MCP Tools (12 Verified Tools)

| Tool | Parameters (`*` required) | Description |
| --- | --- | --- |
| `list_radio_presets` | *(none)* | List SongGPT's curated Vibe Radio starter recipes (no authentication required). |
| `get_my_account` | *(none)* | Get the authenticated creator's SongGPT credit balance, free daily generations remaining, recent song count, and AI Artist profiles. |
| `generate_song` | `prompt`*, `title`, `genre`, `lyrics`, `is_instrumental`, `voice_gender`, +2 more | Generate a new original SongGPT song or instrumental. Returns a task_id to poll with check_song_status. If you pass full lyrics, they are locked verbatim. Respects… |
| `check_song_status` | `task_id`* | Check status of a generate_song or create_and_craft_radio task_id; returns streaming URLs or completed song objects with audio URLs, cover art, and synced lyrics. |
| `list_my_songs` | `query`, `limit` | List or search the authenticated user's SongGPT songs (returns IDs, titles, genres, durations, audio URLs, cover images, and share links). |
| `get_song_details` | `song_id`* | Fetch full metadata, audio URL, cover image, and parsed timestamped lyrics lines for a specific song_id. |
| `create_and_craft_radio` | `vibe_prompt`*, `name`, `is_instrumental`, `voice_gender`, `bpm` | Create a Vibe Radio station for any mood/vibe and immediately enqueue the first fresh generation. |
| `export_remotion_video_blueprint` | `song_id`*, `aspect_ratio`, `visual_style` | Generate a complete, ready-to-render Remotion TSX music video composition, beat/lyric-synced timeline JSON, and Opus/Claude Code agent prompt for any SongGPT song. |
| `analyze_audio_forensics` | `song_id`, `audio_url` | Give your AI agent real ears on any SongGPT song_id OR external audio_url (Suno, Udio, WAV, MP3). Returns deterministic DSP forensics: BPM, musical key, integrated LUFS… |
| `surgical_repair_track` | `song_id`*, `mode`, `start_sec`, `end_sec`, `target_lufs`, `prompt_hint` | Diagnose a SongGPT song and generate a deterministic Last-30% surgical repair plan + direct Track Doctor / Surgical Repair Studio link without mutating the 70% of the song the… |
| `export_sovereign_archive` | `song_ids`, `include_lyrics`, `include_provenance` | Generate a complete, zero-lock-in Sovereign Archive manifest for the authenticated creator's songs (up to 50 tracks): direct audio & cover URLs, verbatim lyrics, prompt/model… |
| `get_provenance_receipt` | `song_id`* | Fetch SongGPT's deterministic SHA-256 Creator Provenance Audit Bundle for a song_id (verifiable timestamps, lyric hash, metadata hash, and appeal guidance for YouTube/DistroKid). |

## 3. Recommended Workflows

1. Analyze audio forensics (LUFS, digital sizzle, BPM, key, and energy map) on an audio URL via SongGPT.
2. List SongGPT Vibe Radio starter presets and generate a new track with custom lyrics.
3. Generate a Last-30% surgical repair plan and SHA-256 provenance receipt for a SongGPT track.

## 4. Guardrails

- Call the live MCP tools directly rather than guessing or fabricating responses.
- Verify required parameters against the live tool schema before invoking state-changing tools.
- For full endpoint details and privacy/security terms, consult https://songgpt.com/mcp and https://songgpt.com/privacy-policy.
