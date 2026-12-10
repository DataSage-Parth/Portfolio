"use client";
import {useId,useRef,useState,type ReactNode} from "react";
import WaterScene from "../../water";
type Tab="overview"|"architecture"|"impact";
const icons:Record<Tab|"github"|"live",ReactNode>={
 overview:<><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></>,
 architecture:<><rect x="8" y="3" width="8" height="6" rx="1"/><rect x="2" y="15" width="8" height="6" rx="1"/><rect x="14" y="15" width="8" height="6" rx="1"/><path d="M12 9v3M6 15v-3h12v3"/></>,
 impact:<><path d="M4 20h16M7 16v-5M12 16V4M17 16v-8"/></>,
 github:<path fill="currentColor" stroke="none" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1.64 2.2 3.25 1.43.1-.73.4-1.23.72-1.51-2.49-.29-5.1-1.25-5.1-5.54 0-1.22.44-2.22 1.16-3.01-.12-.29-.51-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.01 0 4.3-2.62 5.25-5.12 5.53.4.35.76 1.03.76 2.08v2.6c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>,
 live:<><path d="M13 5h6v6m0-6-9 9"/><path d="M19 13v6H5V5h6"/></>
};
function Icon({kind}:{kind:keyof typeof icons}){return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[kind]}</svg>}
export default function CaseWater({repo,live,liveLabel="Live",overview,architecture,impact}:{repo:string;live:string;liveLabel?:string;overview:ReactNode;architecture:ReactNode;impact:ReactNode}){
 const [active,setActive]=useState<Tab|null>(null);const id=useId();const panel=useRef<HTMLDivElement>(null);const buttons=useRef<Partial<Record<Tab,HTMLButtonElement|null>>>({});
 const tabs:{id:Tab;label:string}[]=[{id:"overview",label:"About"},{id:"architecture",label:"Architecture"},{id:"impact",label:"Insights"}];
 const open=(tab:Tab)=>{if(active===tab){setActive(null);return}setActive(tab);requestAnimationFrame(()=>{panel.current?.focus({preventScroll:true});panel.current?.scrollIntoView({block:"start",behavior:"auto"})})};
 const close=()=>{if(active)buttons.current[active]?.focus({preventScroll:true});setActive(null)};
 return <><div className="fullbleed open-ocean case-sea"><WaterScene mode="case"><p className="case-sea-hint">Choose a floating card to explore this project.</p><div className="case-floats" aria-label="Project exploration controls">
 {tabs.map(t=><div key={t.id} data-wave-float className="case-float"><button ref={el=>{buttons.current[t.id]=el}} type="button" className="case-float-control" aria-expanded={active===t.id} aria-controls={id} onClick={()=>open(t.id)}><Icon kind={t.id}/><span>{t.label}</span></button></div>)}
 <div data-wave-float className="case-float"><a className="case-float-control" href={repo} target="_blank" rel="noopener noreferrer"><Icon kind="github"/><span>GitHub</span></a></div>
 {live&&<div data-wave-float className="case-float"><a className="case-float-control" href={live} target="_blank" rel="noopener noreferrer"><Icon kind="live"/><span>{liveLabel}</span></a></div>}
 </div></WaterScene></div>
 <div className="case-dock" ref={panel} id={id} tabIndex={-1} onKeyDown={e=>{if(e.key==="Escape"&&active){e.stopPropagation();close()}}}>
 {active?<><div className="case-dock-head"><span className="eyebrow">{tabs.find(t=>t.id===active)?.label}</span><button type="button" onClick={close} aria-label="Close project section">×</button></div>{active==="overview"?overview:active==="architecture"?architecture:impact}</>:<p className="case-dock-empty">Dive into the project overview, inspect its architecture, or explore its results and next steps using the floating cards above.</p>}
 </div></>;
}
