"use client";
import {useRef,type ReactNode} from "react";

export default function VoyageChapter({id,label,className,details,children}:{id:string;label:string;className:string;details:ReactNode;children:ReactNode}){
 const dialog=useRef<HTMLDialogElement>(null);
 const returnFocus=useRef<HTMLElement|null>(null);
 const open=(target?:string)=>{
  const el=dialog.current;
  if(!el)return;
  returnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
  if(!el.open)el.showModal();
  if(target)requestAnimationFrame(()=>{
   const item=document.getElementById(target);
   if(item&&el.contains(item)){item.scrollIntoView({block:"start",behavior:"instant"});item.focus({preventScroll:true})}
  });
  else el.scrollTop=0;
 };
 return <section id={id} data-voyage-chapter={id} aria-label={id==="home"?"Introduction":id[0].toUpperCase()+id.slice(1)} className={"voyage-chapter "+className} onClickCapture={e=>{
  const target=e.target instanceof Element?e.target.closest("a[href^='#']"):null;
  if(!target||dialog.current?.contains(target))return;
  const hash=target.getAttribute("href")?.slice(1);
  if(hash&&dialog.current?.contains(document.getElementById(hash))){e.preventDefault();open(hash)}
 }}>
 {children}
 <button type="button" className="voyage-details-trigger" onClick={()=>open()}>{label}<span aria-hidden="true"> ↗</span></button>
 <dialog className="voyage-details" ref={dialog} aria-label={label} onClose={()=>returnFocus.current?.focus({preventScroll:true})} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
  <div className="voyage-details-bar"><strong>{label}</strong><button type="button" onClick={()=>dialog.current?.close()} aria-label="Close details">×</button></div>
  <div className="voyage-details-content">{details}</div>
 </dialog>
 </section>
}
