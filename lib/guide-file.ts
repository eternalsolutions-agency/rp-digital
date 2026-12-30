import {createDecipheriv} from "node:crypto";
export function decryptGuide(ciphertext:Buffer,hexKey:string):Buffer {
 if(!/^[a-f0-9]{64}$/i.test(hexKey)||ciphertext.length<29)throw new Error("Guide file configuration invalid");
 const decipher=createDecipheriv("aes-256-gcm",Buffer.from(hexKey,"hex"),ciphertext.subarray(0,12));
 decipher.setAuthTag(ciphertext.subarray(12,28));
 const pdf=Buffer.concat([decipher.update(ciphertext.subarray(28)),decipher.final()]);
 if(pdf.subarray(0,5).toString()!=="%PDF-")throw new Error("Guide file invalid");
 return pdf;
}
