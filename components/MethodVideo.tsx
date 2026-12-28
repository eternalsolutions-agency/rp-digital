"use client";
import {useEffect,useRef} from "react";

/** Decorative, silent AI loop. Play only while onscreen and motion is allowed. */
export default function MethodVideo(){
 const ref=useRef<HTMLVideoElement>(null);
 useEffect(()=>{
  const clip=ref.current;if(!clip)return;
  const home=clip.closest<HTMLElement>(".home-page");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible=false;
  function sync(){
   if(!clip)return;
   if(visible&&!document.hidden&&!reduced.matches&&home?.dataset.motion!=="paused") {
    clip.play().catch(()=>{ /* The poster remains available when playback is blocked. */ });
   } else {clip.pause()}
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.08});
  observer.observe(clip);
  reduced.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  home?.addEventListener("rp-motion-change",sync);
  return()=>{observer.disconnect();reduced.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);home?.removeEventListener("rp-motion-change",sync);clip.pause()};
 },[]);
 return <div className="method-video" aria-hidden="true">
  <video ref={ref} muted loop playsInline preload="none" poster="/images/restyling/ai-method-poster.webp" aria-hidden="true" tabIndex={-1}>
   <source src="/images/restyling/ai-method-loop.mp4" type="video/mp4"/>
  </video>
 </div>;
}
