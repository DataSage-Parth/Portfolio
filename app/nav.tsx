"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
const links=[{href:"/projects",label:"Projects",boat:true},{href:"/about",label:"About"},{href:"/achievements",label:"Achievements"},{href:"/community",label:"Community"},{href:"/api",label:"API"},{href:"/contact",label:"Contact"}];
export default function NavLinks(){
  const path=(usePathname()||"/").replace(/\/$/,"")||"/";
  return <div className="navlinks">
    {links.map(l=>{
      const active=path===l.href||path.startsWith(l.href+"/");
      return <Link key={l.href} href={l.href} className={(l.boat?"navboat ":"")+(active?"active":"")} aria-current={active?"page":undefined}>{l.boat&&<span aria-hidden="true">⛵ </span>}{l.label}</Link>;
    })}
    <a className="navresume" href={`${process.env.NEXT_PUBLIC_BASE_PATH||""}/Parth_Sharma_Resume.pdf`} download="Parth_Sharma_Resume.pdf">Résumé ↓</a>
  </div>;
}
