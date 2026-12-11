"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState,type MouseEvent,type ReactNode} from "react";
import {PANEL_EVENT,gotoPanel,readCurrentPanel,type PanelId} from "./sail/bus";

const links:{id:PanelId;label:string;boat?:boolean}[]=[
  {id:"projects",label:"Projects",boat:true},
  {id:"about",label:"About"},
  {id:"achievements",label:"Achievements"},
  {id:"community",label:"Community"},
  {id:"contact",label:"Contact"},
];

const plainClick=(e:MouseEvent)=>!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey;

// Which sail panel is showing. Only meaningful on the home route, where the
// header links slide the track instead of loading a page.
function useSailPanel(enabled:boolean){
  const [panel,setPanel]=useState<PanelId>("home");
  useEffect(()=>{
    if(!enabled)return;
    setPanel(readCurrentPanel());
    const on=(e:Event)=>setPanel((e as CustomEvent<{id:PanelId}>).detail.id);
    window.addEventListener(PANEL_EVENT,on);
    return()=>window.removeEventListener(PANEL_EVENT,on);
  },[enabled]);
  return panel;
}

export function Brand({children}:{children:ReactNode}){
  const path=(usePathname()||"/").replace(/\/$/,"")||"/";
  const onHome=path==="/";
  return <Link className="brand" href="/" onClick={e=>{if(onHome&&plainClick(e)){e.preventDefault();gotoPanel("home")}}}>{children}</Link>;
}

export default function NavLinks(){
  const path=(usePathname()||"/").replace(/\/$/,"")||"/";
  const onHome=path==="/";
  const panel=useSailPanel(onHome);
  return <div className="navlinks">
    {links.map(l=>{
      const active=onHome?panel===l.id:l.id==="projects"&&path.startsWith("/projects");
      return <Link key={l.id} href={"/#"+l.id} className={(l.boat?"navboat ":"")+(active?"active":"")} aria-current={active?(onHome?"location":"page"):undefined}
        onClick={e=>{if(onHome&&plainClick(e)){e.preventDefault();gotoPanel(l.id)}}}>{l.boat&&<span aria-hidden="true"></span>}{l.label}</Link>;
    })}
    <Link className={"navresume"+(path==="/resume"?" active":"")} href="/resume" aria-current={path==="/resume"?"page":undefined}>Résumé</Link>
  </div>;
}
