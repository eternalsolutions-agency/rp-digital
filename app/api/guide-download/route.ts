import { readFile } from "node:fs/promises";
import path from "node:path";
import { clientIdentifier, consumeLimit, isSameOrigin, readJson, RequestBodyError } from "@/lib/contact-security";
import { decryptGuide } from "@/lib/guide-file";
import { GUIDE_FILENAME, GUIDE_PRIVACY_VERSION, validateGuidePayload } from "@/lib/guide-security";

export const runtime = "nodejs";
const errorResponse = (status:number, error:string, retryAfter?:number) => Response.json(
  {ok:false,error},{status,headers:{"Cache-Control":"no-store",...(retryAfter?{"Retry-After":String(retryAfter)}:{})}}
);
const escapeHtml = (value:string) => value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]||char));

export async function POST(request:Request){
  if(!isSameOrigin(request)) return errorResponse(403,"Request origin not allowed");
  if(request.headers.get("content-type")?.split(";")[0].trim().toLowerCase()!=="application/json") return errorResponse(415,"Unsupported request format");
  const ip=clientIdentifier(request);
  const limit=consumeLimit("ip","guide:"+ip,ip==="unavailable"?40:20);
  if(!limit.allowed) return errorResponse(429,"Too many requests",limit.retryAfter);
  try{
    const lead=validateGuidePayload(await readJson(request));
    if(!lead) return errorResponse(400,"Invalid guide request");
    const emailLimit=consumeLimit("email","guide:"+lead.email.toLowerCase(),3);
    if(!emailLimit.allowed) return errorResponse(429,"Too many requests",emailLimit.retryAfter);
    const apiKey=process.env.RESEND_API_KEY?.trim();
    const guideKey=process.env.GUIDE_PDF_KEY?.trim();
    if(!apiKey||!guideKey) return errorResponse(503,"Download service unavailable");
    // The repository is public: only authenticated ciphertext is committed.
    // Decrypt server-side; never expose the key or plaintext in source or logs.
    const pdf=decryptGuide(await readFile(path.join(process.cwd(),"assets","guides","reels-guide.enc")),guideKey);
    const details=[
      ["Nome",lead.firstName],["Cognome",lead.lastName],["Email",lead.email],
      ["Telefono",lead.phone||"Non fornito"],["Richiesta di ricontatto",lead.requestContact?"Sì — consulenza sui Reel":"No — solo richiesta della guida"],
      ["Lingua pagina",lead.language.toUpperCase()],
      ["Informativa presa in visione",GUIDE_PRIVACY_VERSION],["Data richiesta",new Date().toISOString()]
    ];
    const htmlRows=details.map(([label,value])=>`<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:700">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`).join("");
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json"},
      signal:AbortSignal.timeout(10000),
      body:JSON.stringify({
        from:"RP Digital <contatti@rpdigital.it>",to:["info@rpdigital.it"],reply_to:lead.email,
        subject:"Nuova richiesta — Guida Reel gratuita | RP Digital",
        html:`<div style="font-family:Arial,sans-serif;color:#111;max-width:680px;margin:auto"><h2>Nuova richiesta della guida Reel</h2><p>Un visitatore ha richiesto il PDF gratuito dal sito RP Digital.</p><table style="width:100%;border-collapse:collapse">${htmlRows}</table><p>${lead.requestContact?"La persona ha chiesto di essere ricontattata per una consulenza sui Reel.":"Non è stato richiesto un ricontatto commerciale. Non iscrivere a newsletter o campagne."}</p><p style="color:#777;font-size:12px">Messaggio automatico da rpdigital.it.</p></div>`
      })
    });
    if(!response.ok){console.error("Guide notification failed",response.status);return errorResponse(502,"Email delivery failed");}
    return new Response(new Uint8Array(pdf),{headers:{
      "Content-Type":"application/pdf","Content-Disposition":`attachment; filename="${GUIDE_FILENAME}"`,
      "Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff"
    }});
  }catch(error){
    if(error instanceof RequestBodyError) return errorResponse(error.status,"Invalid request body");
    console.error("Guide request failed");
    return errorResponse(502,"Guide download failed");
  }
}
