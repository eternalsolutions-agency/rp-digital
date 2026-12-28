"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export default function RestyleEffects(){
 const pathname=usePathname();
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const root=document.documentElement;
  const elements=Array.from(document.querySelectorAll<HTMLElement>(".rp-design .reveal"));
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-view");observer.unobserve(e.target)}}),{threshold:.035,rootMargin:"0px 0px -15px 0px"});
  for(const el of elements){if(el.getBoundingClientRect().top<innerHeight-15)el.classList.add("in-view");else observer.observe(el)}
  root.classList.add("js-effects");
  let tick=false;
  const hero=document.querySelector<HTMLElement>(".multi-hero");
  function scroll(){if(!hero||tick)return;tick=true;requestAnimationFrame(()=>{hero?.style.setProperty("--hero-shift",Math.max(0,Math.min(scrollY,700))*.065+"px");tick=false})}
  function pointer(e:PointerEvent){const el=(e.target as Element|null)?.closest<HTMLElement>(".studio-tile");if(!el)return;const b=el.getBoundingClientRect();el.style.setProperty("--px",Math.round((e.clientX-b.left)/b.width*100)+"%");el.style.setProperty("--py",Math.round((e.clientY-b.top)/b.height*100)+"%")}
  if(matchMedia("(pointer:fine)").matches){window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("pointermove",pointer,{passive:true})}
  return()=>{observer.disconnect();window.removeEventListener("scroll",scroll);window.removeEventListener("pointermove",pointer);root.classList.remove("js-effects")};
 },[pathname]);
 return null;
}
