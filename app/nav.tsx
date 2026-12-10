"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState} from "react";
import {stops,stopNames,hashIndex} from "./sail-state";
const base=process.env.NEXT_PUBLIC_BASE_PATH||"";
export default function NavLinks(){
 const path=(usePathname()||"/").replace(/\/$/,"")||"/";
 const [current,setCurrent]=useState(0);
 useEffect(()=>{const sync=()=>setCurrent(hashIndex(location.hash));sync();window.addEventListener("hashchange",sync);window.addEventListener("popstate",sync);window.addEventListener("sail:change",sync);return()=>{window.removeEventListener("hashchange",sync);window.removeEventListener("popstate",sync);window.removeEventListener("sail:change",sync)}},[path]);
 return <div className="navlinks">{stops.slice(1).map((s,i)=>{const active=path==="/"?current===i+1:path==="/"+s||path.startsWith("/"+s+"/");return <a key={s} href={base+"/#"+s} data-sail-target={s} className={(s==="projects"?"navboat ":"")+(active?"active":"")} aria-current={active?"page":undefined}>{stopNames[i+1]}</a>})}<Link prefetch={false} className={"navresume"+(path==="/resume"?" active":"")} href="/resume" aria-current={path==="/resume"?"page":undefined}>Résumé</Link></div>
}
