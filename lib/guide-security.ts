export const GUIDE_FILENAME = "Guida-Reel-RP-Digital.pdf";
export const GUIDE_PRIVACY_VERSION = "2026-12-30";
const textField = (value:unknown,max:number,required=false) => {
  if (typeof value !== "string" || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) return null;
  const text = value.trim();
  return required && !text ? null : text;
};
export function validateGuidePayload(value:unknown){
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const body = value as Record<string,unknown>;
  if (body.trap !== "" || body.privacyAcknowledged !== true || typeof body.requestContact !== "boolean") return null;
  const firstName=textField(body.firstName,80,true),lastName=textField(body.lastName,80,true);
  const email=textField(body.email,180,true),phone=textField(body.phone,40);
  if(!firstName || !lastName || !email || phone===null ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (phone && (!/^[+\d\s().-]+$/.test(phone) || (phone.match(/\d/g)?.length??0)<5))) return null;
  if (body.language !== "it" && body.language !== "en" && body.language !== "es") return null;
  return {firstName,lastName,email,phone,requestContact:body.requestContact,language:body.language};
}
