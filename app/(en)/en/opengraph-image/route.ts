import { makeSocialCard } from "@/lib/social-card";
export const runtime = "nodejs";
export const dynamic = "force-static";
export async function GET(){return makeSocialCard("en");}
