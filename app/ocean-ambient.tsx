"use client";
import {useEffect,useState,type CSSProperties} from "react";
type Jelly={id:number;side:"left"|"right";edge:number;size:number;duration:number;delay:number;drift:number;phase:number};
function makeJellies():Jelly[]{
 return Array.from({length:4},(_,id)=>({id,side:id%2===0?"left":"right",edge:Math.random()*4,size:34+Math.random()*34,duration:17+Math.random()*13,delay:Math.random()*8,drift:(Math.random()-.5)*36,phase:Math.random()*4}));
}
export default function OceanAmbient(){
 const [jellies,setJellies]=useState<Jelly[]>([]);
 useEffect(()=>{
   const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
   const refresh=()=>setJellies(motion.matches?[]:makeJellies());
   refresh();motion.addEventListener("change",refresh);
   return()=>motion.removeEventListener("change",refresh);
 },[]);
 return <div className="ocean-ambient" aria-hidden="true">{jellies.map(j=><div key={j.id} className="ambient-jelly" style={{[j.side]:j.edge+"%","--jelly-size":j.size+"px","--jelly-time":j.duration+"s","--jelly-delay":j.delay+"s","--jelly-drift":j.drift+"px","--jelly-phase":j.phase+"s"} as CSSProperties} onAnimationIteration={()=>setJellies(old=>old.map(x=>x.id===j.id?{...x,edge:Math.random()*4,drift:(Math.random()-.5)*36}:x))}>
   <svg viewBox="0 0 72 104" fill="none"><path d="M7 40C8 8 26 2 36 2S64 8 65 40Q36 58 7 40Z" fill="#8edbd3" fillOpacity=".28" stroke="#b0f1e7" strokeOpacity=".65" strokeWidth="1.5"/><path d="M15 43Q26 28 36 43Q47 28 57 43" stroke="#b5efe3" strokeOpacity=".5"/><g className="jelly-lantern"><circle cx="36" cy="29" r="12" fill="#f6cf65" opacity=".2"/><circle cx="36" cy="29" r="5" fill="#ffe68b"/></g><g className="jelly-tentacles" stroke="#c1e9de" strokeOpacity=".65" strokeWidth="1.3" strokeLinecap="round"><path d="M15 46Q4 64 17 79T13 99"/><path d="M25 48Q36 64 24 77T28 103"/><path d="M36 48Q27 66 39 83T36 100"/><path d="M47 48Q58 67 45 81T50 100"/><path d="M58 44Q48 60 59 77T58 92"/></g></svg>
 </div>)}</div>
}
