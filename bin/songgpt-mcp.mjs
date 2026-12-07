#!/usr/bin/env node
/**
 * SongGPT Hearing-Enabled MCP Stdio-to-Streamable-HTTP Bridge.
 * Zero external dependencies (requires Node.js >= 18).
 */

import readline from "node:readline";

const DEFAULT_ENDPOINT = "https://be.songgpt.com/mcp";
const PKG_VERSION = "2.0.0";

function parseCliArgs(argv) {
  const opts = {
    endpoint: process.env.SONGGPT_MCP_ENDPOINT || DEFAULT_ENDPOINT,
    apiKey: process.env.SONGGPT_API_KEY || "",
    selfTest: false,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--version" || arg === "-v") {
      opts.version = true;
    } else if (arg === "--self-test") {
      opts.selfTest = true;
    } else if (arg === "--api-key" && i + 1 < argv.length) {
      opts.apiKey = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--api-key=")) {
      opts.apiKey = arg.slice("--api-key=".length);
    } else if (arg === "--endpoint" && i + 1 < argv.length) {
      opts.endpoint = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--endpoint=")) {
      opts.endpoint = arg.slice("--endpoint=".length);
    }
  }
  return opts;
}

function writeJsonLine(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

function parseSsePayloads(rawText) {
  const frames = [];
  for (const chunk of rawText.split(/\r?\n\r?\n/)) {
    const dataLines = [];
    for (const line of chunk.split(/\r?\n/)) {
      if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (dataLines.length === 0) continue;
    const joined = dataLines.join("\n").trim();
    if (!joined || joined === "[DONE]") continue;
    try {
      frames.push(JSON.parse(joined));
    } catch {
      // Ignore non-JSON heartbeat/comment SSE payloads
    }
  }
  return frames;
}

async function forwardJsonRpc(endpoint, apiKey, payload) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": `songgpt-mcp/${PKG_VERSION}`,
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  if (!res.ok && !text.trim()) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }

  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  if (contentType.includes("text/event-stream")) {
    const frames = parseSsePayloads(text);
    if (frames.length === 0) {
      throw new Error(`Empty SSE stream from ${endpoint} (HTTP ${res.status})`);
    }
    return frames;
  }

  try {
    return [JSON.parse(text)];
  } catch {
    throw new Error(
      `Invalid JSON-RPC response from ${endpoint} (HTTP ${res.status}): ${text.slice(0, 200)}`
    );
  }
}

async function runSelfTest(opts) {
  const initFrames = await forwardJsonRpc(opts.endpoint, opts.apiKey, {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-03-26",
      clientInfo: { name: "songgpt-mcp-selftest", version: PKG_VERSION },
    },
  });
  const listFrames = await forwardJsonRpc(opts.endpoint, opts.apiKey, {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/list",
    params: {},
  });
  const presetFrames = await forwardJsonRpc(opts.endpoint, opts.apiKey, {
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "list_radio_presets", arguments: {} },
  });
  const toolsCount = listFrames[0]?.result?.tools?.length || 0;
  const serverInfo = initFrames[0]?.result?.serverInfo || {};
  const hasPresets = Boolean(presetFrames[0]?.result);
  console.log(
    JSON.stringify(
      {
        ok: toolsCount > 0 && hasPresets,
        endpoint: opts.endpoint,
        server: serverInfo.name || "songgpt-studio-mcp",
        version: serverInfo.version || PKG_VERSION,
        toolsCount,
        hasPresets,
      },
      null,
      2
    )
  );
  process.exit(toolsCount > 0 && hasPresets ? 0 : 1);
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));

  if (opts.version) {
    console.log(PKG_VERSION);
    return;
  }

  if (opts.help) {
    console.log(
      [
        `songgpt-mcp v${PKG_VERSION} — SongGPT Hearing-Enabled MCP stdio bridge`,
        "",
        "Usage:",
        "  npx -y github:FlicLabs/songgpt-mcp [--api-key <key>] [--endpoint <url>]",
        "",
        "Options:",
        `  --api-key <key>     Personal SongGPT API key (or set SONGGPT_API_KEY)`,
        `  --endpoint <url>    MCP Streamable HTTP URL (default: ${DEFAULT_ENDPOINT})`,
        "  --self-test         Verify initialize, tools/list, and public preset call",
        "  --version, -v       Print bridge version",
        "  --help, -h          Show this help",
      ].join("\n")
    );
    return;
  }

  if (opts.selfTest) {
    await runSelfTest(opts);
    return;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  const inFlight = new Set();

  const handleLine = async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    let reqObj;
    try {
      reqObj = JSON.parse(trimmed);
    } catch (err) {
      writeJsonLine({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: `Parse error: ${err.message}` },
      });
      return;
    }

    const isNotification =
      typeof reqObj === "object" &&
      reqObj !== null &&
      !Array.isArray(reqObj) &&
      !Object.prototype.hasOwnProperty.call(reqObj, "id");

    // Local fast-path for standard MCP initialized notification
    if (isNotification && reqObj.method === "notifications/initialized") {
      return;
    }

    try {
      const responses = await forwardJsonRpc(opts.endpoint, opts.apiKey, reqObj);
      if (isNotification) return;
      for (const frame of responses) {
        writeJsonLine(frame);
      }
    } catch (err) {
      if (isNotification) return;
      writeJsonLine({
        jsonrpc: "2.0",
        id: reqObj?.id ?? null,
        error: {
          code: -32000,
          message: err instanceof Error ? err.message : String(err),
        },
      });
    }
  };

  rl.on("line", (line) => {
    const task = handleLine(line).finally(() => inFlight.delete(task));
    inFlight.add(task);
  });

  rl.on("close", async () => {
    if (inFlight.size > 0) {
      await Promise.allSettled(Array.from(inFlight));
    }
    process.exit(0);
  });
}

main().catch((err) => {
  process.stderr.write(`[songgpt-mcp] fatal: ${err?.message || err}\n`);
  process.exit(1);
});
