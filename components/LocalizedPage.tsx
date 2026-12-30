import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import HomeEffects from "@/components/HomeEffects";
import { GuidePromo, GuideLanding } from "@/components/GuideDownload";
import About from "@/components/About";
import AuthorBook from "@/components/AuthorBook";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import PartnerPage from "@/components/PartnerPage";
import Contact from "@/components/Contact";
import ChatGPTAdsContent from "@/components/ChatGPTAdsContent";
import { isAdsOfferActive } from "@/lib/ads-offer";
import { jsonLd,SITE_URL,PERSON_ID,BUSINESS_ID,WEBSITE_ID } from "@/lib/seo";
import { routeMap,type Language,type PageKey } from "@/lib/i18n";
import { pageNames } from "@/lib/localized-seo";
import { portfolio } from "@/data/portfolio";

export default function LocalizedPage({language,page}:{language:Exclude<Language,'it'>;page:PageKey}){
 const path=routeMap[page][language];const names=pageNames[language];
 const items=[{name:names.home,path:routeMap.home[language]},...(page==='clients'?[{name:names.portfolio,path:routeMap.portfolio[language]}]:[]),...(page==='home'?[]:[{name:names[page],path}])];
 const crumbs=page==='home'?null:<script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((i,n)=>({'@type':'ListItem',position:n+1,name:i.name,item:SITE_URL+i.path}))})}}/>;
 if(page==='partners')return <>{crumbs}<PartnerPage/></>;
 if(page==='ads')return <>{crumbs}<Header/><ChatGPTAdsContent initialOfferActive={isAdsOfferActive()}/><Footer/></>;
 if(page==='guide')return <>{crumbs}<Header/><main id="main-content" tabIndex={-1}><GuideLanding/></main><Footer/></>;
 if(page==='home')return <><link rel="preload" as="image" href="/images/restyling/hero.webp" fetchPriority="high"/><Header/><main id="main-content" tabIndex={-1} className="home-page"><Hero/><Process/><GuidePromo/><PortfolioShowcase/><HomeEffects/></main><Footer/></>;
 const profile={'@context':'https://schema.org','@graph':[{'@type':'ProfilePage','@id':SITE_URL+path+'#profile',url:SITE_URL+path,inLanguage:language,mainEntity:{'@id':PERSON_ID},isPartOf:{'@id':WEBSITE_ID}},{'@type':'Book','@id':SITE_URL+'/chi-sono#coesistere',name:'COESISTERE — Usare l’AI non significa saper usare l’AI.',image:SITE_URL+'/images/coesistere.jpg',isbn:'9798166086389',url:'https://www.amazon.it/dp/B0HQ2PX2FJ',inLanguage:'it',author:{'@id':PERSON_ID}}]};
 const projectList={'@context':'https://schema.org','@type':'ItemList',name:names.clients,itemListElement:portfolio.map((p,index)=>({'@type':'ListItem',position:index+1,item:{'@type':'CreativeWork',name:p.title,description:p.translations?.[language]?.description??p.description,image:SITE_URL+p.image,creator:{'@id':BUSINESS_ID},...(p.publishing?{}:{url:p.url})}}))};
 return <>{crumbs}<Header/><main id="main-content" tabIndex={-1}>{page==='about'?<><About/><AuthorBook/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(profile)}}/></>:page==='services'?<Services/>:page==='contact'?<Contact/>:<Portfolio initialView={page==='clients'?'clients':'world'}/>} {page==='clients'&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(projectList)}}/>}</main><Footer/></>;
}
