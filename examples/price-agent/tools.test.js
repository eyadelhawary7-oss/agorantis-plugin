import assert from "node:assert/strict";
import { test } from "node:test";
import { runTool, slim } from "./tools.js";

test("slim keeps proof fields and cuts long store text", () => {
  const long = "x".repeat(5000);
  const r = slim({ offers: [{ shop: "a.example", title: long, price: 10, currency: "USD", checked_at: "2026-12-12T07:00:00Z", receipt_url: "https://api.agorantis.com/p/1", secret: "no" }] });
  assert.equal(r.offers[0].title.length, 200);
  assert.equal(r.offers[0].receipt_url, "https://api.agorantis.com/p/1");
  assert.equal("secret" in r.offers[0], false);
});

test("slim caps the number of offers", () => {
  assert.equal(slim({ offers: Array.from({ length: 50 }, () => ({ price: 1 })) }).offers.length, 10);
});

test("only the two read-only tools run", async () => {
  const fake = { cheapest: async () => ({ offers: [] }), priceAt: async () => ({ offers: [] }), liveCheck: async () => assert.fail("never") };
  await runTool(fake, "cheapest", { product: "p", country: "US" });
  await runTool(fake, "price_at", { product: "p", shop: "s.example" });
  await assert.rejects(runTool(fake, "live_check", {}), /Unknown tool/);
});
