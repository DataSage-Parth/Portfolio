"use client";
import Link from "next/link";
import {useEffect} from "react";
import {useRouter} from "next/navigation";
import type {PanelId} from "./bus";

// The old per-section routes now live inside the horizontal track on the home page.
// Old links and bookmarks land here and slide straight to the matching panel.
export default function SailRedirect({to,label}:{to:PanelId;label:string}){
  const router=useRouter();
  useEffect(()=>{router.replace("/#"+to)},[router,to]);
  return <div className="wrap sail-redirect">
    <p className="eyebrow">Moved</p>
    <h1>{label} has set sail.</h1>
    <p>This section now lives on the home page. <Link href={"/#"+to}>Take me to {label} →</Link></p>
  </div>;
}
