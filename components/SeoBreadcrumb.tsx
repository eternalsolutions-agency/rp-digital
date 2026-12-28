import { breadcrumb, jsonLd } from "@/lib/seo";
export default function SeoBreadcrumb({name,path,parent}:{name:string;path:string;parent?:{name:string;path:string}}){
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(breadcrumb(name,path,parent))}}/>;
}
