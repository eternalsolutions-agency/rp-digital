"use client";
import {useEffect} from "react";

export default function HomeEffects(){
 useEffect(()=>{
  const home=document.querySelector<HTMLElement>(".home-page");if(!home)return;
  const pointer=matchMedia("(hover:hover) and (pointer:fine)");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const cards=Array.from(home.querySelectorAll<HTMLElement>(".method-grid .studio-tile,.ways .way"));
  const cleanups=cards.map(card=>{
   let raf=0;
   function reset(){cancelAnimationFrame(raf);raf=0;card.style.setProperty("--tilt-x","0deg");card.style.setProperty("--tilt-y","0deg");card.style.setProperty("--tilt-hover","0px");card.classList.remove("tilt-active")}
   function move(event:PointerEvent){
    if(!pointer.matches||reduced.matches||home?.dataset.motion==="paused")return;
    if(raf)cancelAnimationFrame(raf);
    const x=event.clientX,y=event.clientY;
    raf=requestAnimationFrame(()=>{
     const b=card.getBoundingClientRect();const nx=Math.max(-1,Math.min(1,((x-b.left)/b.width-.5)*2)),ny=Math.max(-1,Math.min(1,((y-b.top)/b.height-.5)*2));
     card.style.setProperty("--tilt-x",(-ny*5)+"deg");
     card.style.setProperty("--tilt-y",nx*5+"deg");
     card.style.setProperty("--tilt-hover","-4px");
     card.style.setProperty("--shine-x",((nx+1)*50)+"%");
     card.style.setProperty("--shine-y",((ny+1)*50)+"%");
     card.classList.add("tilt-active");raf=0;
    });
   }
   card.addEventListener("pointermove",move,{passive:true});card.addEventListener("pointerleave",reset);card.addEventListener("pointercancel",reset);
   home?.addEventListener("rp-motion-change",reset);reduced.addEventListener("change",reset);
   return()=>{reset();card.removeEventListener("pointermove",move);card.removeEventListener("pointerleave",reset);card.removeEventListener("pointercancel",reset);home?.removeEventListener("rp-motion-change",reset);reduced.removeEventListener("change",reset)}
  });
  const scene=home.querySelector<HTMLElement>(".method-orbit");
  const observer=new IntersectionObserver(([entry])=>{scene?.classList.toggle("orbit-visible",entry.isIntersecting)},{threshold:.02});if(scene)observer.observe(scene);
  return()=>{cleanups.forEach(fn=>fn());observer.disconnect()};
 },[]);
 return null;
}
