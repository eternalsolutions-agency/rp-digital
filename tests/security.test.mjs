import test from "node:test";
import assert from "node:assert/strict";
import { consumeLimit, isSameOrigin, readJson, validateContactPayload, MAX_BODY_BYTES } from "../lib/contact-security.ts";
import { isAdsOfferActive } from "../lib/ads-offer.ts";

const good = { name:"Test Example", email:"test@example.invalid", phone:"+39 000 000 0000", company:"", service:"Sito Web", message:"Richiesta di prova", trap:"", privacyAcknowledged:true };
const request = (body, origin = "https://rpdigital.it", extra = {}) => new Request("https://rpdigital.it/api/contact", {method:"POST", headers:{"content-type":"application/json", origin, ...extra},body});
test("valid contact and RIA requests", () => {
  assert.ok(validateContactPayload(good));
  assert.ok(validateContactPayload({...good,source:"RIA - rpdigital.it",path:["Sito web","E-commerce"]}));
});
test("spam and invalid details are rejected before email delivery", () => {
  for (const change of [{trap:"bot"},{trap:null},{privacyAcknowledged:false},{email:"bad"},{phone:"x"},{name:""},{message:""},{service:""},{service:"Test\nHeader"},{message:"x".repeat(4001)},{source:"RIA - rpdigital.it",path:[42]}]) {
    assert.equal(validateContactPayload({...good,...change}),null);
  }
  assert.equal(validateContactPayload(null),null);
  assert.equal(validateContactPayload([]),null);
});
test("same-origin browser submissions accepted; cross-site rejected", () => {
  assert.equal(isSameOrigin(request("{}")),true);
  assert.equal(isSameOrigin(request("{}","https://invalid.example")),false);
  assert.equal(isSameOrigin(request("{}","https://rpdigital.it",{"sec-fetch-site":"cross-site"})),false);
  assert.equal(isSameOrigin(new Request("https://rpdigital.it/api/contact",{method:"POST",body:"{}"})),false);
  assert.equal(isSameOrigin(new Request("https://rp-preview.vercel.app/api/contact",{method:"POST",headers:{origin:"https://rp-preview.vercel.app"},body:"{}"})),true);
});
test("bounded body and invalid JSON",async()=>{
  assert.deepEqual(await readJson(request(JSON.stringify(good))),good);
  await assert.rejects(readJson(request("not-json")),error=>error.status===400);
  await assert.rejects(readJson(request("x".repeat(MAX_BODY_BYTES+1))),error=>error.status===413);
});
test("fixed-window throttling, retry time and reset",()=>{
  assert.equal(consumeLimit("email","test-bucket",2,1000).allowed,true);
  assert.equal(consumeLimit("email","test-bucket",2,1001).allowed,true);
  const blocked=consumeLimit("email","test-bucket",2,1002);
  assert.equal(blocked.allowed,false);assert.ok(blocked.retryAfter>0);
  assert.equal(consumeLimit("email","test-bucket",2,601001).allowed,true);
});
test("launch expires at midnight Rome time without a new offer",()=>{
  assert.equal(isAdsOfferActive(Date.parse("2026-12-31T23:59:59+01:00")),true);
  assert.equal(isAdsOfferActive(Date.parse("2027-01-01T00:00:00+01:00")),false);
});
