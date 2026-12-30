"use client";
import Link from "next/link";
import type {ComponentProps} from "react";
import {useLanguage} from "./LanguageProvider";
import {localizeHref} from "@/lib/i18n";
export default function LocaleLink({href,...props}:Omit<ComponentProps<typeof Link>,"href">&{href:string}){
 const {language}=useLanguage();
 return <Link href={localizeHref(href,language)} {...props}/>;
}
