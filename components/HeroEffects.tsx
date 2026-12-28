"use client";

import {useEffect,useRef,useState} from "react";
import {Pause,Play} from "lucide-react";

type Point = [number,number];
type Route = {points:Point[]; time:number; phase:number; width:number; alpha:number};
const curves = [
 {p:[[.21,1.08],[.48,.93],[.51,.21],[1.10,.035]],time:8.2,phase:.16,width:2.4,alpha:1},
 {p:[[.36,1.10],[.55,.76],[.64,.42],[1.10,.38]],time:7.1,phase:.47,width:2.1,alpha:.96},
 {p:[[.45,.99],[.70,.96],[.82,.77],[1.09,.49]],time:6.4,phase:.8,width:1.75,alpha:.9},
 {p:[[.39,.14],[.60,.04],[.84,.26],[1.08,.14]],time:8.7,phase:.04,width:1.2,alpha:.68},
 {p:[[.62,1.12],[.81,.89],[.97,.70],[1.12,.66]],time:5.7,phase:.62,width:1.5,alpha:.8},
 {p:[[.30,.98],[.49,.74],[.60,.70],[1.10,.76]],time:9.1,phase:.39,width:1.35,alpha:.65}
];
function sampleRoute(p:number[][],width:number,height:number):Point[]{
 return Array.from({length:121},(_,i)=>{
  const t=i/120,s=1-t;
  return [(s*s*s*p[0][0]+3*s*s*t*p[1][0]+3*s*t*t*p[2][0]+t*t*t*p[3][0])*width,
          (s*s*s*p[0][1]+3*s*s*t*p[1][1]+3*s*t*t*p[2][1]+t*t*t*p[3][1])*height];
 });
}

export default function HeroEffects({pauseLabel,playLabel}:{pauseLabel:string;playLabel:string}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const [paused,setPaused]=useState(false);
 const stopped=useRef(false);
 useEffect(()=>{
  const el=canvas.current; if(!el)return;
  const hero=el.closest<HTMLElement>(".multi-hero");
  const home=el.closest<HTMLElement>(".home-page");
  if(!hero||!home)return;
  const ctx=el.getContext("2d",{alpha:true}); if(!ctx)return;
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer=window.matchMedia("(hover: hover) and (pointer: fine)");
  let width=0,height=0,routes:Route[]=[],frame=0,last=0,elapsed=0,visible=true;
  const motionState=()=>stopped.current||preference.matches;
  function paint(time:number){
   if(!ctx||!width||!height)return;
   ctx.clearRect(0,0,width,height);
   ctx.lineCap="round";ctx.lineJoin="round";
   ctx.globalCompositeOperation="source-over";
   for(const r of routes){
    const points=r.points;
    const compact=width<720;
    const bright=r.alpha*(compact ? .72 : 1);
    // Faint red filament remains visible even when the movement is disabled.
    ctx.beginPath();ctx.moveTo(...points[0]);points.forEach(p=>ctx.lineTo(...p));
    ctx.lineWidth=.85;ctx.strokeStyle="rgba(255,43,64,"+(bright*.18)+")";ctx.stroke();
    // Luminous tails move independently along each curved track.
    const tip=((time/r.time+r.phase)%1)*1.48-.12;
    const start=Math.max(0,Math.floor((tip-.3)*120));
    const end=Math.min(120,Math.floor(tip*120));
    if(end<=start||start>120)continue;
    const a=points[start], b=points[end];
    const gradient=ctx.createLinearGradient(a[0],a[1],b[0]+.01,b[1]+.01);
    gradient.addColorStop(0,"rgba(255,0,24,0)");
    gradient.addColorStop(.35,"rgba(255,12,43,"+bright*.30+")");
    gradient.addColorStop(.78,"rgba(255,24,49,"+bright*.85+")");
    gradient.addColorStop(1,"rgba(255,117,127,"+bright+")");
    ctx.beginPath();ctx.moveTo(...a);for(let i=start+1;i<=end;i++)ctx.lineTo(...points[i]);
    ctx.strokeStyle=gradient;
    ctx.globalCompositeOperation="screen";
    ctx.lineWidth=r.width*6.5;ctx.globalAlpha=.19;ctx.stroke();
    ctx.lineWidth=r.width*3.1;ctx.globalAlpha=.38;ctx.stroke();
    ctx.lineWidth=r.width;ctx.globalAlpha=.98;ctx.stroke();
    ctx.lineWidth=.7;ctx.globalAlpha=.65;ctx.stroke();
    ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
    if(tip>=0&&tip<=1){
      const glow=ctx.createRadialGradient(b[0],b[1],0,b[0],b[1],r.width*5.2);
      glow.addColorStop(0,"rgba(255,202,205,"+bright*.85+")");
      glow.addColorStop(.22,"rgba(255,33,55,"+bright*.68+")");
      glow.addColorStop(1,"rgba(255,0,20,0)");
      ctx.fillStyle=glow;ctx.fillRect(b[0]-r.width*5.2,b[1]-r.width*5.2,r.width*10.4,r.width*10.4);
    }
   }
  }
  function size(){
   if(!el||!ctx)return;
   const box=el.getBoundingClientRect();width=Math.round(box.width);height=Math.round(box.height);
   const ratio=Math.min(window.devicePixelRatio||1,width<720?1.35:1.5);
   el.width=Math.max(1,Math.round(width*ratio));el.height=Math.max(1,Math.round(height*ratio));
   ctx.setTransform(ratio,0,0,ratio,0,0);routes=curves.map(c=>({points:sampleRoute(c.p,width,height),time:c.time,phase:c.phase,width:c.width,alpha:c.alpha}));
   paint(elapsed);
  }
  function loop(now:number){
   frame=0;if(!visible||document.hidden||motionState())return;
   if(!last||now-last>=30){elapsed+=last?Math.min(now-last,80)/1000:0;last=now;paint(elapsed)}
   frame=requestAnimationFrame(loop);
  }
  function sync(){
   if(frame){cancelAnimationFrame(frame);frame=0}
   last=0;
   if(visible&&!document.hidden&&!motionState())frame=requestAnimationFrame(loop);
   else paint(elapsed);
  }
  function pauseChange(){sync()}
  function onPointer(e:PointerEvent){
   if(!hero||!finePointer.matches||motionState())return;
   const rect=hero.getBoundingClientRect();
   hero.style.setProperty("--hero-x",((e.clientX-rect.left)/rect.width-.5)*-17+"px");
   hero.style.setProperty("--hero-y",((e.clientY-rect.top)/rect.height-.5)*-10+"px");
  }
  function resetPointer(){hero?.style.setProperty("--hero-x","0px");hero?.style.setProperty("--hero-y","0px")}
  const resize=new ResizeObserver(size);resize.observe(el);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.01});observer.observe(hero);
  document.addEventListener("visibilitychange",sync);preference.addEventListener("change",sync);
  home.addEventListener("rp-motion-change",pauseChange);
  hero.addEventListener("pointermove",onPointer,{passive:true});hero.addEventListener("pointerleave",resetPointer);
  size();sync();
  return()=>{cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();document.removeEventListener("visibilitychange",sync);preference.removeEventListener("change",sync);home.removeEventListener("rp-motion-change",pauseChange);hero.removeEventListener("pointermove",onPointer);hero.removeEventListener("pointerleave",resetPointer);delete home.dataset.motion};
 },[]);
 function toggle(){
  const next=!stopped.current;stopped.current=next;setPaused(next);
  const home=canvas.current?.closest<HTMLElement>(".home-page");if(home){home.dataset.motion=next?"paused":"playing";home.dispatchEvent(new Event("rp-motion-change"))}
 }
 return <>
  <canvas ref={canvas} className="hero-light-trails" aria-hidden="true"/>
  <button type="button" className="hero-motion-control" aria-label={paused?playLabel:pauseLabel} title={paused?playLabel:pauseLabel} onClick={toggle}>
   {paused?<Play size={14} aria-hidden="true"/>:<Pause size={14} aria-hidden="true"/>}
   <span>{paused?playLabel:pauseLabel}</span>
  </button>
 </>;
}
