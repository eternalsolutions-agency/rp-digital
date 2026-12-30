"use client";
import { createContext, useContext } from "react";
import type { Language } from "@/lib/i18n";
export type { Language } from "@/lib/i18n";

// The document URL is the single source of truth for language, including SSR.
// A stored preference must never override the language of a crawlable URL.
const LanguageContext = createContext<{language:Language}>({language:"it"});
export function LanguageProvider({ children, language = "it" }: { children:React.ReactNode; language?:Language }) {
 return <LanguageContext.Provider value={{language}}>{children}</LanguageContext.Provider>;
}
export function useLanguage(){return useContext(LanguageContext);}
