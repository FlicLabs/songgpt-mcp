# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in SongGPT (`https://be.songgpt.com/mcp`) or this repository's plugin/skill manifests, please report it responsibly instead of opening a public issue:

- **Email:** [hello@songgpt.com](mailto:hello@songgpt.com) (subject line: `[SECURITY] songgpt-mcp`)
- **GitHub Security Advisories:** Use the private vulnerability reporting flow in this repository's Security tab (`https://github.com/FlicLabs/songgpt-mcp/security/advisories`).

Please include reproduction steps, affected endpoint or file path, and potential impact. We acknowledge reports within 48 hours and coordinate disclosure once a fix is verified.

## Security Architecture

- **Declarative remote MCP manifests:** This repository publishes declarative manifests (`server.json`, `.mcp.json`, `mcp.json`, plugin manifests, and Markdown Agent Skills) pointing to `https://be.songgpt.com/mcp`.
- **Scoped Bearer credentials:** Optional for public Vibe Radio presets, external audio_url forensics & provenance receipts; required (Bearer YOUR_SONGGPT_API_KEY from https://songgpt.com/mcp) for song generation, surgical repair, and account library tools.
- **Privacy Policy:** [https://songgpt.com/privacy-policy](https://songgpt.com/privacy-policy)
