"use client";
import {useEffect} from "react";
import type {Stop} from "./sail-state";
export default function LegacySailRedirect({stop}:{stop:Stop}){
 useEffect(()=>{window.location.replace((process.env.NEXT_PUBLIC_BASE_PATH||"")+"/#"+stop)},[stop]);
 return null;
}
