import { makeSocialCard } from "@/lib/social-card";
export const alt="RP Digital — Sitios web, apps, IA y marketing digital";
export const size={width:1200,height:630};
export const contentType="image/png";
export const runtime="nodejs";
export default async function OpenGraphImage(){return makeSocialCard("es");}
