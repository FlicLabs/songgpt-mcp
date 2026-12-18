#!/usr/bin/env node
/** Node 18+ stdio bridge for the official SongGPT Streamable HTTP server. */
import {realpathSync} from "node:fs";
import readline from "node:readline";
import {pathToFileURL} from "node:url";

const endpoint = "https://be.songgpt.com/mcp";
const version = "2.1.0";
const publicTools = new Set(["list_radio_presets", "get_credit_options"]);
const maxRequest = 64 * 1024;

export function parseOptions(args, env) {
  if (env.SONGGPT_MCP_ENDPOINT && env.SONGGPT_MCP_ENDPOINT !== endpoint) {
    throw new Error("Custom endpoints are disabled.");
  }
  const options = new Set(["-h", "--help", "--version", "-v", "--self-test"]);
  if (args.some(arg => !options.has(arg))) throw new Error("Invalid bridge option.");
  return {
    selfTest: args.includes("--self-test"),
    help: args.includes("-h") || args.includes("--help"),
    version: args.includes("-v") || args.includes("--version"),
    apiKey: args.includes("--self-test") ? "" : (env.SONGGPT_API_KEY || "").trim(),
  };
}

function reply(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

async function readResponse(res) {
  const max = 16 * 1024 * 1024;
  if (!res.ok || !res.body || Number(res.headers.get("content-length")) > max) {
    await res.body?.cancel();
    throw new Error("SongGPT request failed.");
  }
  const pieces = [];
  let n = 0;
  for await (const part of res.body) {
    n += part.byteLength;
    if (n > max) throw new Error("SongGPT response too large.");
    pieces.push(Buffer.from(part));
  }
  return Buffer.concat(pieces).toString("utf8");
}

function parseFrames(raw, sse) {
  if (!sse) return [JSON.parse(raw)];
  return raw.split(/\r?\n\r?\n/).map(frame =>
    frame.split(/\r?\n/).filter(line => line.startsWith("data:"))
      .map(line => line.slice(5).trimStart()).join("\n")
  ).filter(s => s && s !== "[DONE]").map(s => JSON.parse(s));
}

export async function forward(payload, apiKey = "", fetchImpl = fetch, probe = false) {
  const raw = JSON.stringify(payload);
  if (Buffer.byteLength(raw) > maxRequest || !payload || Array.isArray(payload)
      || payload.jsonrpc !== "2.0" || typeof payload.method !== "string") {
    throw new Error("Invalid request.");
  }
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "songgpt-mcp/" + version,
  };
  const tool = payload.method === "tools/call";
  if (tool && !Object.hasOwn(payload, "id")) throw new Error("Missing request ID.");
  if (probe) headers.DNT = "1";
  if (!probe && tool && !publicTools.has(payload.params?.name) && apiKey) {
    headers.Authorization = "Bearer " + apiKey;
  }
  const res = await fetchImpl(endpoint, {
    method: "POST", headers, body: raw, redirect: "error",
    signal: AbortSignal.timeout(tool ? 125000 : 20000),
  });
  const text = await readResponse(res);
  const sse = (res.headers.get("content-type") || "").toLowerCase().includes("text/event-stream");
  const frames = parseFrames(text, sse).filter(v =>
    v?.jsonrpc === "2.0" && v.id === payload.id && ("result" in v || "error" in v)
  );
  if (frames.length !== 1) throw new Error("Unexpected SongGPT response.");
  return frames[0];
}

export async function selfTest(fetchImpl = fetch) {
  const rpc = (id, method, params) => forward({jsonrpc:"2.0", id, method, params}, "", fetchImpl, true);
  const info = await rpc(1, "initialize", {
    protocolVersion: "2025-03-26", capabilities: {},
    clientInfo: {name: "songgpt-mcp-selftest", version},
  });
  const list = await rpc(2, "tools/list", {});
  const presets = await rpc(3, "tools/call", {name:"list_radio_presets", arguments:{}});
  const prices = await rpc(4, "tools/call", {name:"get_credit_options", arguments:{}});
  const tools = list.result?.tools || [];
  const ready = !presets.result?.isError && !prices.result?.isError &&
    Array.isArray(presets.result?.structuredContent?.presets) &&
    prices.result?.structuredContent?.payment_initiated === false &&
    ["get_credit_options", "preview_song", "generate_song", "create_and_craft_radio"].every(
      name => tools.some(t => t.name === name)
    );
  return {ok:ready, endpoint, version:info.result?.serverInfo?.version, toolsCount:tools.length};
}

export async function processLine(line, key, fetchImpl = fetch) {
  if (!line.trim()) return null;
  let request;
  try {
    if (Buffer.byteLength(line) > maxRequest) throw new Error();
    request = JSON.parse(line);
  } catch {
    return {jsonrpc:"2.0", id:null, error:{code:-32700, message:"Invalid or oversized JSON request."}};
  }
  if (!request || Array.isArray(request) || typeof request !== "object") {
    return {jsonrpc:"2.0",id:null,error:{code:-32600,message:"Use one JSON-RPC request."}};
  }
  if (!Object.hasOwn(request, "id")) return null;
  const id = ["number","string"].includes(typeof request.id) ? request.id : null;
  try {
    return await forward(request, key, fetchImpl);
  } catch {
    return {jsonrpc:"2.0", id, error:{code:-32000,
      message:"SongGPT did not confirm the request. Check your library and credits before retrying."}};
  }
}

async function main() {
  const opts = parseOptions(process.argv.slice(2), process.env);
  delete process.env.SONGGPT_API_KEY;
  if (opts.version) return console.log(version);
  if (opts.help) return console.log([
    "node bin/songgpt-mcp.mjs [--self-test | --version | --help]",
    "Supply SONGGPT_API_KEY through your secret manager.",
    "The self-test checks the public connection without sending or testing your key.",
  ].join("\n"));
  if (opts.selfTest) {
    const report = await selfTest();
    reply(report);
    if (!report.ok) process.exitCode = 1;
    return;
  }
  const lines = readline.createInterface({input:process.stdin, crlfDelay:Infinity});
  const running = new Set();
  for await (const line of lines) {
    if (running.size >= 6) await Promise.race(running);
    const flight = processLine(line, opts.apiKey).then(obj => { if (obj) reply(obj); })
      .finally(() => running.delete(flight));
    running.add(flight);
  }
  await Promise.allSettled(running);
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
  main().catch(() => {
    process.stderr.write("Bridge stopped. Check the connection and options. Use SONGGPT_API_KEY and the official endpoint.\n");
    process.exitCode = 1;
  });
}
