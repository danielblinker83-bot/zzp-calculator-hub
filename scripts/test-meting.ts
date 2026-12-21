import assert from "node:assert/strict";
import { registreer } from "../lib/dagtelling";

// Afzonderlijk testproces. Geen netwerk, bezoekers, productiesleutels of echte tellingen.
async function test() {
  let calls = 0;
  let body: string[][] = [];
  let antwoord: unknown = [{result: 8}, {result: 1}];
  globalThis.fetch = async (input, config) => {
    calls++;
    assert.equal(input, "https://voorbeeld.upstash.io/multi-exec");
    assert.equal(config?.redirect, "error");
    body = JSON.parse(String(config?.body));
    return Response.json(antwoord);
  };
  delete process.env.BZZP_DAGTOTALEN;
  assert.equal(await registreer("ritprijs", "open"), "uit");
  process.env.BZZP_DAGTOTALEN = "aan";
  process.env.UPSTASH_REDIS_REST_TOKEN = "alleen-voor-test";
  process.env.UPSTASH_REDIS_REST_URL = "https://voorbeeld.upstash.io.example.com";
  assert.equal(await registreer("ritprijs", "open"), "fout");
  assert.equal(calls, 0);
  process.env.UPSTASH_REDIS_REST_URL = "https://voorbeeld.upstash.io";
  assert.equal(await registreer("ritprijs", "uitkomst"), "opgeslagen");
  assert.match(body[0][1], /^berekenzzp:dag:\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(body, [["HINCRBY", body[0][1], "ritprijs:uitkomst", 1], ["EXPIRE", body[0][1], 89*86400]]);
  antwoord = [{result: 1}, {error: "fout"}];
  assert.equal(await registreer("indexmail", "mailconcept"), "fout");
  assert.equal(calls, 2);
  globalThis.fetch = async () => { throw Error("Tijd verstreken"); };
  assert.equal(await registreer("contact", "mailklik"), "fout");
  console.log("Dagopslag gecontroleerd met gesimuleerde antwoorden.");
}
void test();
