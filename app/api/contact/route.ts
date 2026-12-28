import { clientIdentifier, consumeLimit, isSameOrigin, readJson, RequestBodyError, validateContactPayload } from "@/lib/contact-security";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DESTINATION_EMAIL = "info@rpdigital.it";
const response = (status: number, error: string, retryAfter?: number) =>
  Response.json({ ok: false, error }, {
    status,
    headers: { "Cache-Control": "no-store", ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}) },
  });

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char] || char);

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return response(403, "Request origin not allowed");
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return response(415, "Unsupported request format");
  const ip = clientIdentifier(request);
  const attempt = consumeLimit("ip", ip, ip === "unavailable" ? 40 : 20);
  if (!attempt.allowed) return response(429, "Too many requests", attempt.retryAfter);

  try {
    const payload = await readJson(request);
    const contact = validateContactPayload(payload);
    if (!contact) return response(400, "Invalid contact request");

    const emailAttempt = consumeLimit("email", contact.email.toLowerCase(), 3);
    if (!emailAttempt.allowed) return response(429, "Too many requests", emailAttempt.retryAfter);
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) return response(503, "Email service unavailable");

    const { name, email, phone, company, service, message, source, path } = contact;
    const rows = [
      ["Nome", name], ["Email", email], ["Telefono", phone], ["Azienda", company],
      ["Servizio", service], ["Provenienza", source], ["Percorso RIA", path.join(" → ")],
      ["Messaggio", message],
    ].filter(([, value]) => value);
    const htmlRows = rows.map(([label, value]) =>
      `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:700;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`
    ).join("");
    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: "RP Digital <contatti@rpdigital.it>",
        to: [DESTINATION_EMAIL],
        reply_to: email,
        subject: `Nuovo lead RP Digital - ${service}`,
        html: `<div style="font-family:Arial,sans-serif;color:#111;max-width:680px;margin:auto"><h2 style="margin-bottom:8px">Nuovo contatto RP Digital</h2><p style="color:#555">È arrivata una nuova richiesta dal sito.</p><table style="width:100%;border-collapse:collapse">${htmlRows}</table><p style="margin-top:20px;color:#777;font-size:12px">Messaggio generato automaticamente da rpdigital.it.</p></div>`,
      }),
    });
    if (!resendResponse.ok) {
      // Avoid recording customer data or provider response bodies in logs.
      console.error("Resend delivery failed", resendResponse.status);
      return response(502, "Email delivery failed");
    }
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof RequestBodyError) return response(error.status, "Invalid request body");
    console.error("Contact delivery failed");
    return response(502, "Email delivery failed");
  }
}
