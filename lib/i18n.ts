export const locales = ['it','en','es'] as const;
export type Language = typeof locales[number];
export const routeMap = {
 home: {it:'/',en:'/en',es:'/es'},
 about: {it:'/chi-sono',en:'/en/about',es:'/es/sobre-mi'},
 services: {it:'/servizi',en:'/en/services',es:'/es/servicios'},
 portfolio: {it:'/portfolio',en:'/en/portfolio',es:'/es/portfolio'},
 clients: {it:'/portfolio/clienti',en:'/en/portfolio/clients',es:'/es/portfolio/clientes'},
 partners: {it:'/partner',en:'/en/partners',es:'/es/socios'},
 contact: {it:'/contatti',en:'/en/contact',es:'/es/contacto'},
 ads: {it:'/chatgpt-ads',en:'/en/chatgpt-ads',es:'/es/chatgpt-ads'},
 guide: {it:'/guida-reel',en:'/en/reels-guide',es:'/es/guia-reels'},
} as const;
export type PageKey = keyof typeof routeMap;
export const pageKeys = Object.keys(routeMap) as PageKey[];
export const languageNames = {it:'Italiano',en:'English',es:'Español'} as const;
export function routeKey(path: string): PageKey | undefined {
 const clean = path.split(/[?#]/)[0].replace(/\/$/,'') || '/';
 return pageKeys.find(key=>locales.some(lang=>routeMap[key][lang]===clean));
}
// All business links retain the language of the current URL. The two original
// Italian legal documents and third-party URLs deliberately remain unchanged.
export function localizeHref(href:string, lang:Language):string {
 if(!href.startsWith('/') || href.startsWith('//')) return href;
 const key=routeKey(href);
 if(!key)return href;
 const suffix=href.match(/[?#].*$/)?.[0]??'';
 return routeMap[key][lang]+suffix;
}
export function languageHref(path:string,lang:Language):string {
 const key=routeKey(path)??'home';
 return routeMap[key][lang];
}
export function alternatesFor(key:PageKey){
 return {...routeMap[key], 'x-default':routeMap[key].it};
}
