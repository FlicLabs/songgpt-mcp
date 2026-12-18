import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, symlinkSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { forward, parseOptions, processLine, selfTest } from "../bin/songgpt-mcp.mjs";

const key = "fixture-private-value";
const request = (method, name, id = 1) => ({jsonrpc: "2.0", id, method, params: name ? {name, arguments:{}} : {}});
const call = name => request("tools/call",name);
const ok = (id, result = {}) => ({jsonrpc:"2.0",id,result});
const json = obj => new Response(JSON.stringify(obj), {headers:{"content-type":"application/json"}});

test("Only the fixed endpoint and secret environment variable are accepted",()=>{
  assert.throws(()=>parseOptions([], {SONGGPT_MCP_ENDPOINT:"https://invalid.example/mcp"}));
  assert.throws(()=>parseOptions(["--api-key",key],{}));
  assert.throws(()=>parseOptions(["--endpoint","https://invalid.example/mcp"],{}));
  assert.equal(parseOptions(["--self-test"], {SONGGPT_API_KEY:key}).apiKey,"");
  assert.equal(parseOptions([], {SONGGPT_API_KEY:" "+key+" "}).apiKey,key);
});

test("Account calls alone carry bearer credentials and redirects fail closed", async()=>{
  const seen = [];
  const stub = async (url, opts) => {
    assert.equal(url,"https://be.songgpt.com/mcp");
    assert.equal(opts.redirect,"error");
    assert.equal(opts.method,"POST");
    assert.ok(opts.signal instanceof AbortSignal);
    assert.ok(!opts.body.includes(key));
    seen.push(opts.headers.Authorization);
    return json(ok(1));
  };
  for (const req of [request("initialize"),request("tools/list"),call("get_credit_options"),
    call("list_radio_presets"),call("preview_song"),call("get_my_account")]) {
    assert.deepEqual(await forward(req,key,stub),ok(1));
  }
  assert.deepEqual(seen,[undefined,undefined,undefined,undefined,"Bearer "+key,"Bearer "+key]);
});

test("Notifications, malformed, missing and oversized requests never trigger a generation", async()=>{
  let invoked = 0;
  const stub = async () => {invoked++;return json(ok(1))};
  await assert.rejects(forward({jsonrpc:"2.0",method:"tools/call",params:{name:"generate_song"}},key,stub));
  for(const input of [" ", "{}","null","[{}]", "bad", "x".repeat(65537),
    JSON.stringify({...call("generate_song"),id:undefined})]) {
    await processLine(input,key,stub);
  }
  assert.equal(invoked,0);
});

test("Transport failures and untrusted diagnostics are redacted and never retried",async()=>{
  let invoked = 0;
  for (const reply of [
    ()=>{throw Error(key)}, ()=>new Response(key,{status:503}),
    ()=>new Response(key,{headers:{"content-length":"16777217"}}),
    ()=>new Response(null,{status:204}),()=>json(ok(2)),()=>json({id:1}),
    ()=>new Response("data: "+JSON.stringify(ok(1))+"\n\ndata: "+JSON.stringify(ok(1)),{headers:{"content-type":"text/event-stream"}})
  ]) {
    const got = await processLine(JSON.stringify(call("generate_song")),key,async()=>{invoked++;return reply()});
    assert.equal(got.id,1);
    assert.equal(got.error.code,-32000);
    assert.ok(!JSON.stringify(got).includes(key));
  }
  assert.equal(invoked,7);
});

test("SSE handles progress, the matching result and an end marker", async()=>{
  const expected = ok("seven",{structuredContent:{message:"Música"}});
  const sse = "data: "+JSON.stringify(ok(6))+"\r\n\r\nevent: message\r\ndata: "+JSON.stringify(expected)+"\r\n\r\ndata: [DONE]\r\n";
  assert.deepEqual(await forward(request("tools/list",null,"seven"),key,
    async()=>new Response(sse,{headers:{"content-type":"text/event-stream; charset=utf-8"}})),expected);
});

test("The self-test verifies only the public, non-generating calls and opts out of counters",async()=>{
  const seen = [];
  const stub = async (url,opts)=>{
    const rpc = JSON.parse(opts.body);
    assert.equal(opts.headers.Authorization,undefined);
    assert.equal(opts.headers.DNT,"1");
    seen.push(rpc.params?.name||rpc.method);
    return json(ok(rpc.id,[
      {serverInfo:{version:"2.1.0"}},
      {tools:["get_credit_options","preview_song","generate_song","create_and_craft_radio"].map(name=>({name}))},
      {structuredContent:{presets:[]}}, {structuredContent:{payment_initiated:false}},
    ][rpc.id-1]));
  };
  assert.equal((await selfTest(stub)).ok,true);
  assert.deepEqual(seen,["initialize","tools/list","list_radio_presets","get_credit_options"]);
});

test("The executable works via a symlink without printing rejected values",()=>{
  const root = mkdtempSync(join(tmpdir(),"songgpt-test-"));
  try {
    const link = join(root,"songgpt-mcp");
    symlinkSync(resolve("bin/songgpt-mcp.mjs"),link);
    assert.equal(execFileSync(process.execPath,[link,"--version"],{encoding:"utf8"}).trim(),"2.1.0");
    const result = spawnSync(process.execPath,[link,"--api-key",key],{encoding:"utf8"});
    assert.equal(result.status,1);
    assert.ok(!String(result.stderr+result.stdout).includes(key));
  } finally {rmSync(root,{recursive:true,force:true})}
});
