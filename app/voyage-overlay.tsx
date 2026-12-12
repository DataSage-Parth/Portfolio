"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
type View={label:string;content:ReactNode};
export default function VoyageOverlay({views}:{views:Record<string,View>}){
 const [active,setActive]=useState<string|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const focus=useRef<HTMLElement|null>(null);
 const current=useRef<string|null>(null);
 useEffect(()=>{
  const valid=(id:unknown):id is string=>typeof id==="string"&&Object.prototype.hasOwnProperty.call(views,id);
  const update=(e:Event)=>{
   const id=(e as CustomEvent<string|null>).detail;
   const next=valid(id)?id:null;
   if(next&&!current.current)focus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
   current.current=next;setActive(next);
  };
  window.addEventListener("voyage:overlay",update);
  const initial=window.history.state?.portfolioOverlay;
  if(valid(initial)){current.current=initial;setActive(initial)}
  return()=>window.removeEventListener("voyage:overlay",update);
 },[views]);
 useEffect(()=>{
  const el=dialog.current;if(!el)return;
  if(active){
   if(!el.open)el.showModal();
   el.scrollTop=0;
   el.querySelector<HTMLElement>(".voyage-overlay-close")?.focus({preventScroll:true});
  }else if(el.open){
   el.close();
   if(focus.current?.isConnected&&focus.current.getClientRects().length)focus.current.focus({preventScroll:true});
   focus.current=null;
  }
 },[active]);
 const close=()=>window.dispatchEvent(new CustomEvent("voyage:close-overlay"));
 const view=active?views[active]:null;
 return <dialog ref={dialog} className="voyage-overlay" data-overlay={active||undefined}
  aria-label={view?.label||"Portfolio details"}
  onCancel={e=>{e.preventDefault();close()}}
  onClick={e=>{if(e.target===dialog.current)close()}}>
  {view&&<div className="voyage-overlay-inner" key={active}>
   <div className="voyage-overlay-bar"><span>{view.label}</span><button type="button" className="voyage-overlay-close" aria-label="Close view" onClick={close}>×</button></div>
   {view.content}
  </div>}
 </dialog>
}
