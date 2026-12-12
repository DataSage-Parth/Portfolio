"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
const links=[{href:"/projects",label:"Projects",boat:true},{href:"/about",label:"About"},{href:"/achievements",label:"Achievements"},{href:"/community",label:"Community"},{href:"/contact",label:"Contact"}];
export default function NavLinks(){
  const path=(usePathname()||"/").replace(/\/$/,"")||"/";
  const [chapter,setChapter]=useState("home");
  useEffect(()=>{const onChapter=(e:Event)=>setChapter((e as CustomEvent<string>).detail);window.addEventListener("voyage:chapter",onChapter);return()=>window.removeEventListener("voyage:chapter",onChapter)},[]);
  return <div className="navlinks">
    {links.map(l=>{
      const active=path==="/"?chapter===l.href.slice(1):path===l.href||path.startsWith(l.href+"/");
      return <Link key={l.href} href={"/#"+l.href.slice(1)} scroll={false} className={(l.boat?"navboat ":"")+(active?"active":"")} aria-current={active?(path==="/"?"location":"page"):undefined}>{l.boat&&<span aria-hidden="true"></span>}{l.label}</Link>;
    })}
    <Link className={"navresume"+(path==="/resume"?" active":"")} href="/resume" aria-current={path==="/resume"?"page":undefined}>Résumé</Link>
  </div>;
}
