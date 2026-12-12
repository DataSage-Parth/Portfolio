"use client";
import {useEffect,useRef,type ReactNode} from "react";

export const voyageIds=["home","about","projects","community","achievements","contact"] as const;
const desktopQuery="(min-width: 761px) and (hover: hover) and (pointer: fine)";
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
export default function OceanVoyage({children}:{children:ReactNode}){
 const trackRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const track=trackRef.current;if(!track)return;
  const header=document.querySelector("body > header");
  const panels=Array.from(track.querySelectorAll<HTMLElement>("[data-voyage-chapter]"));
  const media=window.matchMedia(desktopQuery),reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  const base=process.env.NEXT_PUBLIC_BASE_PATH||"";
  let desktop=media.matches,raf=0,lastPosition=0,lastTime=0,active="",initialized=false;
  let travelRaf=0,travelTarget="",lastWheel=0,wheelUsed=false,wheelSum=0,measuredWidth=track.clientWidth;
  const clearWave=()=>{delete track.dataset.voyageWaveCenter;delete track.dataset.voyageWaveStrength;delete track.dataset.voyageWaveDirection;delete track.dataset.voyageTravel};
  const stopTravel=()=>{cancelAnimationFrame(travelRaf);travelRaf=0;travelTarget="";clearWave()};
  const headerHeight=()=>header?.getBoundingClientRect().height??0;
  const measure=()=>{track.style.setProperty("--voyage-header",headerHeight()+"px");track.dataset.voyageDesktop=desktop?"true":"false"};
  const position=()=>desktop?track.scrollLeft:window.scrollY;
  const update=()=>{
   raf=0;const now=performance.now(),pos=position(),dy=pos-lastPosition;
   const dt=lastTime?Math.max(12,now-lastTime):16;
   const velocity=initialized?clamp(dy/dt,-3,3):0;
   initialized=true;lastPosition=pos;lastTime=now;
   const top=headerHeight(),bottom=window.innerHeight;
   let best="",bestArea=-1;
   const viewport=track.getBoundingClientRect();
   for(const panel of panels){
    const rect=panel.getBoundingClientRect(),id=panel.dataset.voyageChapter||"";
    const area=desktop?Math.max(0,Math.min(rect.right,viewport.right)-Math.max(rect.left,viewport.left)):Math.max(0,Math.min(rect.bottom,bottom)-Math.max(rect.top,top));
    if(area>bestArea){bestArea=area;best=id}
    const progress=clamp((bottom-rect.top)/Math.max(1,bottom-top),0,1);
    panel.dataset.voyageFall=!desktop&&id!=="home"&&!reduced.matches&&progress>0&&progress<1?String(progress):"0";
    panel.dataset.voyageVelocity=String(area>0&&!reduced.matches?velocity:0);
    panel.dataset.voyageStamp=String(now);
   }
   if(best&&best!==active){active=best;window.dispatchEvent(new CustomEvent("voyage:chapter",{detail:active}))}
  };
  const schedule=()=>{if(!raf)raf=requestAnimationFrame(update)};
  // One continuous eased journey, with a traveling swell in the actual shared water surface.
  const sailTo=(panel:HTMLElement,instant:boolean)=>{
   stopTravel();
   const from=track.scrollLeft;
   const to=clamp(from+panel.getBoundingClientRect().left-track.getBoundingClientRect().left,0,track.scrollWidth-track.clientWidth);
   if(instant||reduced.matches||Math.abs(to-from)<2){track.scrollTo({left:to,behavior:"instant"});schedule();return}
   travelTarget=panel.id;track.dataset.voyageTravel=panel.id;
   const direction=Math.sign(to-from),distance=Math.abs(to-from)/Math.max(1,track.clientWidth);
   const duration=Math.min(1550,1050+Math.max(0,distance-1)*135);
   const started=performance.now();
   const frame=(now:number)=>{
    const p=clamp((now-started)/duration,0,1);
    const eased=p*p*p*(p*(6*p-15)+10);
    const width=track.clientWidth;
    const left=from+(to-from)*eased;
    const front=direction>0 ? .12+.76*p : .88-.76*p;
    track.dataset.voyageWaveCenter=String(left+width*front);
    track.dataset.voyageWaveStrength=String(Math.pow(Math.sin(Math.PI*p),.85));
    track.dataset.voyageWaveDirection=String(direction);
    track.scrollTo({left,behavior:"instant"});schedule();
    if(p<1)travelRaf=requestAnimationFrame(frame);
    else{travelRaf=0;travelTarget="";clearWave();track.scrollTo({left:to,behavior:"instant"});schedule()}
   };
   travelRaf=requestAnimationFrame(frame);
  };
  const go=(id:string,write=false,instant=false)=>{
   const panel=panels.find(p=>p.id===id);if(!panel)return false;
   if(write&&window.location.hash!=="#"+id)window.history.pushState(window.history.state,"","#"+id);
   const behavior:ScrollBehavior=instant||reduced.matches?"instant":"smooth";
   if(desktop)sailTo(panel,instant);
   else window.scrollTo({top:window.scrollY+panel.getBoundingClientRect().top-headerHeight(),behavior});
   schedule();return true;
  };
  const onNavigate=(e:Event)=>go((e as CustomEvent<string>).detail,true);
  const onLocation=()=>{const id=window.location.hash.slice(1)||"home";go(id,false,true)};
  const resize=()=>{
   const old=desktop;desktop=media.matches;measure();
   if(old!==desktop||Math.abs(measuredWidth-track.clientWidth)>1){const target=travelTarget;stopTravel();measuredWidth=track.clientWidth;if(old===desktop&&desktop&&target)go(target,false,true)}
   if(old!==desktop){const id=active||"home";if(!desktop)track.scrollLeft=0;else window.scrollTo({top:0,behavior:"instant"});go(id,false,true)}
   lastPosition=position();lastTime=0;schedule();
  };
  const click=(e:MouseEvent)=>{
   if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   const a=e.target instanceof Element?e.target.closest<HTMLAnchorElement>("a[href]"):null;
   if(!a||a.hasAttribute("download")||(a.target&&a.target!=="_self"))return;
   if(!track.contains(a)&&!header?.contains(a))return;
   const url=new URL(a.href,window.location.href);
   if(url.origin!==location.origin)return;
   const path=url.pathname.replace(/\/$/,"")||"/",root=base||"/";
   const rel=path===root?"/":base&&path.startsWith(base+"/")?path.slice(base.length):path;
   const id=rel==="/"?url.hash.slice(1)||"home":rel.slice(1);
   if(!panels.some(p=>p.id===id))return;
   e.preventDefault();
   const dialog=a.closest("dialog");if(dialog?.open)dialog.close();
   go(id,true);
  };
  const wheel=(e:WheelEvent)=>{
   if(!desktop||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
   if(e.target instanceof Element&&e.target.closest("dialog,.boat-card,.fisherman-dialogue"))return;
   const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
   if(!delta)return;
   e.preventDefault();
   const now=performance.now(),quiet=now-lastWheel>180;lastWheel=now;
   if(quiet){wheelUsed=false;wheelSum=0}
   // Ignore a trackpad's momentum tail, so a single gesture advances one chapter.
   if(travelRaf){wheelUsed=true;return}
   if(wheelUsed)return;
   const scale=e.deltaMode===1?16:e.deltaMode===2?track.clientWidth:1;
   wheelSum+=delta*scale;
   if(Math.abs(wheelSum)<36)return;
   wheelUsed=true;
   const index=clamp(Math.round(track.scrollLeft/Math.max(1,track.clientWidth)),0,panels.length-1);
   const next=clamp(index+Math.sign(wheelSum),0,panels.length-1);
   wheelSum=0;
   if(next!==index)go(panels[next].id,true);
  };
  const key=(e:KeyboardEvent)=>{
   if(!desktop||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.target!==track)return;
   const i=panels.findIndex(p=>p.id===active);
   const next=e.key==="ArrowRight"||e.key==="PageDown"?i+1:e.key==="ArrowLeft"||e.key==="PageUp"?i-1:e.key==="Home"?0:e.key==="End"?panels.length-1:-1;
   if(next<0||next>=panels.length)return;e.preventDefault();go(panels[next].id,true);
  };
  measure();lastPosition=position();
  const ro=new ResizeObserver(resize);if(header)ro.observe(header);ro.observe(track);
  const onMotionPreference=()=>{const target=travelTarget;if(target&&reduced.matches)go(target,false,true);schedule()};
  media.addEventListener("change",resize);reduced.addEventListener("change",onMotionPreference);
  track.addEventListener("scroll",schedule,{passive:true});window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",resize);window.addEventListener("popstate",onLocation);window.addEventListener("hashchange",onLocation);
  window.addEventListener("voyage:navigate",onNavigate);document.addEventListener("click",click,true);track.addEventListener("wheel",wheel,{passive:false});track.addEventListener("keydown",key);
  if(location.hash&&panels.some(p=>p.id===location.hash.slice(1)))requestAnimationFrame(onLocation);
  schedule();
  return()=>{stopTravel();cancelAnimationFrame(raf);ro.disconnect();media.removeEventListener("change",resize);reduced.removeEventListener("change",onMotionPreference);track.removeEventListener("scroll",schedule);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",resize);window.removeEventListener("popstate",onLocation);window.removeEventListener("hashchange",onLocation);window.removeEventListener("voyage:navigate",onNavigate);document.removeEventListener("click",click,true);track.removeEventListener("wheel",wheel);track.removeEventListener("keydown",key)};
 },[]);
 return <div ref={trackRef} className="ocean-voyage" tabIndex={0} role="region" aria-label="Portfolio ocean journey — scroll to explore">{children}</div>
}
