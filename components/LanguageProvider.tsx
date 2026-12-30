"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/lib/i18n";
export type { Language } from "@/lib/i18n";

// The document URL is the single source of truth for language, including SSR.
// A stored preference must never override the language of a crawlable URL.
const LanguageContext = createContext<{language:Language}>({language:"it"});
export function LanguageProvider({ children, language = "it", errorPage=false }: { children:React.ReactNode; language?:Language; errorPage?:boolean }) {
 const [errorLanguage,setErrorLanguage]=useState<Language>(language);
 useEffect(()=>{if(!errorPage)return;const prefix=window.location.pathname.split("/")[1];const lang=prefix==="en"||prefix==="es"?prefix:"it";setErrorLanguage(lang);document.documentElement.lang=lang;},[errorPage]);
 return <LanguageContext.Provider value={{language:errorPage?errorLanguage:language}}>{children}</LanguageContext.Provider>;
}
export function useLanguage(){return useContext(LanguageContext);}
