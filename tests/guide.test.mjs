import test from "node:test";
import assert from "node:assert/strict";
import {validateGuidePayload, GUIDE_FILENAME} from "../lib/guide-security.ts";
import {createHash,createCipheriv,randomBytes} from "node:crypto";
import {decryptGuide} from "../lib/guide-file.ts";
import {readFile} from "node:fs/promises";
import {alternatesFor,languageHref} from "../lib/i18n.ts";
const valid={firstName:"Mario",lastName:"Rossi",email:"mario@example.invalid",phone:"",privacyAcknowledged:true,requestContact:false,trap:"",language:"it"};
test("required identity and email, optional telephone and separate consultation request",()=>{
 assert.ok(validateGuidePayload(valid));
 assert.ok(validateGuidePayload({...valid,phone:"+39 000 1234567",requestContact:true}));
 for(const change of [{firstName:""},{lastName:""},{email:"invalid"},{phone:"abc"},{privacyAcknowledged:false},{trap:"spam"},{requestContact:"true"},{firstName:"Hello\nWorld"},{language:"xx"},{firstName:"a".repeat(81)}]) assert.equal(validateGuidePayload({...valid,...change}),null);
});
test("each language has an independent guide URL",()=>{
 assert.equal(languageHref("/guida-reel","en"),"/en/reels-guide");assert.equal(languageHref("/en/reels-guide","es"),"/es/guia-reels");
 assert.deepEqual(alternatesFor("guide"),{it:"/guida-reel",en:"/en/reels-guide",es:"/es/guia-reels","x-default":"/guida-reel"});
});
test("PDF encryption rejects wrong keys and tampering",()=>{
 const key=randomBytes(32),nonce=randomBytes(12),plain=Buffer.from("%PDF-1.7 fake test file");
 const cipher=createCipheriv("aes-256-gcm",key,nonce),encrypted=Buffer.concat([cipher.update(plain),cipher.final()]);
 const blob=Buffer.concat([nonce,cipher.getAuthTag(),encrypted]);
 assert.deepEqual(decryptGuide(blob,key.toString("hex")),plain);
 assert.throws(()=>decryptGuide(blob,randomBytes(32).toString("hex")));
 blob[blob.length-1]^=1;assert.throws(()=>decryptGuide(blob,key.toString("hex")));
});
test("encrypted guide exists and only decrypts with a valid key",async()=>{
 const ciphertext=await readFile(new URL("../assets/guides/reels-guide.enc",import.meta.url));
 assert.notEqual(ciphertext.subarray(0,5).toString(),"%PDF-");
 assert.throws(()=>decryptGuide(ciphertext,"a".repeat(64)));
 if(process.env.GUIDE_PDF_KEY){
  const pdf=decryptGuide(ciphertext,process.env.GUIDE_PDF_KEY);
  assert.equal(createHash("sha256").update(pdf).digest("hex"),"e7e6418b30c1660172660ccfb8f5898187ed4fc7a1e563f54041149ab8e59cbc");
 }
});
