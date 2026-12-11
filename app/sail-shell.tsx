"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import {stops,stopNames,hashIndex,panelIndex,type SailState} from "./sail-state";
import "./sail.css";
import dynamic from "next/dynamic";
const WaterScene=dynamic(()=>import("./water"),{ssr:false});

export default function SailShell({panels,decorations}:{panels:ReactNode[];decorations?:Partial<Record<typeof stops[number],ReactNode>>}){
 const track=useRef<HTMLDivElement>(null),home=useRef<HTMLElement>(null),drag=useRef<HTMLDivElement>(null);
 const motion=useRef<SailState>({track,home,drag,offset:0,active:0}).current;
 const [ready,setReady]=useState(false),[active,setActive]=useState(0);
 const go=useRef<(index:number,focus?:boolean)=>void>(()=>{});
 useEffect(()=>{
  const el=track.current;if(!el)return;
  try{if(!document.createElement("canvas").getContext("2d")){delete document.documentElement.dataset.sailEnabled;return}}catch{delete document.documentElement.dataset.sailEnabled;return}
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let settle=0,frame=0,focusFrame=0,requested:number|null=null,focusAfter=false,resizeWidth=0,wheelTime=0,initialized=false,requestedAt=0;
  const initialIndex=hashIndex(location.hash);
  const panels=Array.from(el.children) as HTMLElement[];
  const url=(i:number)=>location.pathname+location.search+(i===0?"#home":"#"+stops[i]);
  const announce=(i:number)=>{motion.active=i;setActive(i)};
  const setHash=(i:number,push:boolean)=>{
   if(location.hash==="#"+stops[i]||(!location.hash&&i===0&&!push))return;
   if(push)history.pushState(history.state,"",url(i));else history.replaceState(history.state,"",url(i));
   window.dispatchEvent(new Event("sail:change"));
  };
  const move=(i:number,focus=false,push=true,instant=false)=>{
   i=Math.max(0,Math.min(stops.length-1,i));
   requested=i;requestedAt=performance.now();focusAfter=focus;cancelAnimationFrame(focusFrame);
   if(push)setHash(i,true);
   el.scrollTo({left:panels[i].offsetLeft,behavior:instant||media.matches?"auto":"smooth"});
   if(Math.abs(el.scrollLeft-panels[i].offsetLeft)<2)finish();
  };
  const finish=()=>{
   clearTimeout(settle);
   const i=panelIndex(el.scrollLeft,el.clientWidth);
   if(requested!==null&&Math.abs(el.scrollLeft-panels[requested].offsetLeft)>4&&performance.now()-requestedAt<1600){settle=window.setTimeout(finish,100);return}
   motion.offset=el.scrollLeft;announce(i);setHash(i,false);
   if(focusAfter&&requested===i){cancelAnimationFrame(focusFrame);let attempts=0;const focusHeading=()=>{if(motion.active!==i)return;const heading=panels[i].querySelector<HTMLElement>("[data-sail-heading]");if(heading&&!panels[i].inert)heading.focus({preventScroll:true});if(document.activeElement!==heading&&++attempts<24)focusFrame=requestAnimationFrame(focusHeading)};focusFrame=requestAnimationFrame(focusHeading)}
   requested=null;focusAfter=false;
  };
  go.current=(i,focus=true)=>move(i,focus);
  const scroll=()=>{
   motion.offset=el.scrollLeft;
   if(!frame)frame=requestAnimationFrame(()=>{frame=0;announce(panelIndex(el.scrollLeft,el.clientWidth))});
   clearTimeout(settle);settle=window.setTimeout(finish,160);
  };
  const fromHistory=()=>{if(location.hash&&!stops.includes(location.hash.slice(1) as typeof stops[number]))return;move(hashIndex(location.hash),false,false,true)};
  const nav=(e:MouseEvent)=>{
   const local=(e.target as Element|null)?.closest<HTMLAnchorElement>("a[data-sail-local-target]");
   if(local&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){const destination=panels[motion.active].querySelector<HTMLElement>("#"+local.dataset.sailLocalTarget);if(destination){e.preventDefault();destination.scrollIntoView({block:"nearest",inline:"nearest",behavior:media.matches?"auto":"smooth"});destination.focus({preventScroll:true});return}}
   const a=(e.target as Element|null)?.closest<HTMLAnchorElement>("a[data-sail-target]");
   if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   const i=stops.indexOf(a.dataset.sailTarget as typeof stops[number]);if(i<0)return;
   e.preventDefault();move(i,true);
  };
  const keys=(e:KeyboardEvent)=>{if(!el.closest(".sail-shell[data-ready=true]"))return;
   const target=e.target as HTMLElement|null;
   if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||target?.closest("input,textarea,select,[contenteditable=true],[data-sail-local-keys]"))return;
   if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
    e.preventDefault();move((requested??motion.active)+(e.key==="ArrowRight"?1:-1),true);
   }
  };
  const wheel=(e:WheelEvent)=>{
   if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||Math.abs(e.deltaY)<5||window.matchMedia("(pointer: coarse)").matches)return;
   const pane=panels[motion.active].querySelector<HTMLElement>(".sail-panel-scroll");
   const down=e.deltaY>0;
   if(pane&&/^(auto|scroll)$/.test(getComputedStyle(pane).overflowY)&&(down?pane.scrollTop+pane.clientHeight<pane.scrollHeight-2:pane.scrollTop>2))return;
   if(requested!==null&&Math.abs(el.scrollLeft-panels[requested].offsetLeft)<4)finish();
   if(requested!==null||performance.now()-wheelTime<450){e.preventDefault();return}
   const next=motion.active+(down?1:-1);if(next<0||next>=stops.length)return;
   e.preventDefault();wheelTime=performance.now();move(next,false);
  };
  const resize=()=>{if(!initialized||el.clientWidth===resizeWidth)return;resizeWidth=el.clientWidth;move(requested??motion.active,false,false,true)};
  el.addEventListener("scroll",scroll,{passive:true});el.addEventListener("scrollend",finish);el.addEventListener("wheel",wheel,{passive:false});
  document.addEventListener("click",nav);document.addEventListener("keydown",keys);
  window.addEventListener("popstate",fromHistory);window.addEventListener("hashchange",fromHistory);
  const ro=new ResizeObserver(resize);ro.observe(el);
  const header=document.querySelector("body > header");const shell=el.parentElement;
  const measureHeader=()=>{if(header&&shell)shell.style.setProperty("--sail-nav",Math.ceil(header.getBoundingClientRect().height)+"px")};
  const headerObserver=new ResizeObserver(measureHeader);if(header)headerObserver.observe(header);measureHeader();
  announce(initialIndex);setReady(true);
  const initial=requestAnimationFrame(()=>{resizeWidth=el.clientWidth;initialized=true;window.scrollTo({top:0,behavior:"instant"});move(initialIndex,false,false,true)});
  return()=>{cancelAnimationFrame(initial);cancelAnimationFrame(frame);cancelAnimationFrame(focusFrame);clearTimeout(settle);ro.disconnect();headerObserver.disconnect();go.current=()=>{};el.removeEventListener("scroll",scroll);el.removeEventListener("scrollend",finish);delete document.documentElement.dataset.sailEnabled;el.removeEventListener("wheel",wheel);document.removeEventListener("click",nav);document.removeEventListener("keydown",keys);window.removeEventListener("popstate",fromHistory);window.removeEventListener("hashchange",fromHistory)};
 },[motion]);
 return <div className="sail-shell" data-ready={ready?"true":undefined}>
  {ready&&<WaterScene mode="hero" title="Parth Sharma" className="sail-water" sail={motion}/>}
  <div ref={track} className="sail-track" aria-label="Portfolio sections">
   {stops.map((s,i)=><section ref={i===0?home:undefined} key={s} id={s} className={"sail-panel sail-"+s} aria-label={stopNames[i]} inert={ready&&active!==i}><div className="sail-panel-scroll" tabIndex={0} aria-label={stopNames[i]+" content"}>{panels[i]}</div>{decorations?.[s]&&<div className="sail-decoration">{decorations[s]}</div>}{i===0&&<div ref={drag} className="sail-home-drag" aria-hidden="true"/>}{i===1&&<div className="sail-harbor-drag" aria-hidden="true"/>}</section>)}
  </div>
  {ready&&<div className="sail-controls" aria-label="Sail navigation">
   <button type="button" className="sail-arrow" onClick={()=>go.current(active-1)} disabled={active===0} aria-label="Previous section">←</button>
   <div className="sail-progress" aria-label="Section progress">{stops.map((s,i)=><button key={s} type="button" onClick={()=>go.current(i)} aria-label={"Go to "+stopNames[i]} aria-current={active===i?"step":undefined}><span/></button>)}</div>
   <span className="sail-counter" aria-hidden="true">{String(active+1).padStart(2,"0")} / 06</span>
   <button type="button" className="sail-arrow" onClick={()=>go.current(active===stops.length-1?0:active+1)} aria-label={active===stops.length-1?"Return to Home":"Next section"}>{active===stops.length-1?"↺":"→"}</button>
  </div>}
  <p className="sr-only" aria-live="polite" aria-atomic="true">{stopNames[active]}, section {active+1} of {stops.length}</p>
 </div>
}
