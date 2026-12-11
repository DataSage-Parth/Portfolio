"use client";

import Link from "next/link";
import {useEffect,useRef,useState} from "react";

type Step="hello"|"person"|"ocean"|"work"|"future"|"goodbye";
type Choice={label:string;next:Step};
type Dialogue={text:string;choices:Choice[]};
const dialogue:Record<Step,Dialogue>={
 hello:{text:"Ahoy, traveler! Welcome to Parth Sharma’s little corner of the ocean. What would you like to know about him?",choices:[{label:"Who is Parth Sharma?",next:"person"},{label:"Why this ocean UI?",next:"ocean"}]},
 person:{text:"Parth is an IIT Madras BS student at the diploma level. He builds software, loves the beach, and enjoys turning ideas into useful tools. He’s particularly interested in backend and full-stack engineering. Want to hear what he has built?",choices:[{label:"What has he built?",next:"work"},{label:"Why the ocean?",next:"ocean"},{label:"What is he looking for?",next:"future"}]},
 ocean:{text:"He’s a beach person. The waves represent his flow, and the sea represents his calmness when things get rough. The shark is his focus and individuality; the fish represent the world of ideas and opportunities around him. This ocean is his way of making a portfolio feel alive.",choices:[{label:"Tell me about Parth",next:"person"},{label:"What has he built?",next:"work"},{label:"What comes next?",next:"future"}]},
 work:{text:"He built Aftercompile, a local-first code auditing toolkit, and VivaVault, which reached 11K+ reported visitors in 30 days. He also builds full-stack systems and teaches through Datapocalypse. He was runner-up at Cynthia’s Gauntlet and won solo singing at UNWIND 2026.",choices:[{label:"Is he open to internships?",next:"future"},{label:"Why the ocean?",next:"ocean"},{label:"Let’s wrap up",next:"goodbye"}]},
 future:{text:"Absolutely! Parth is open to Summer 2027 internships in software engineering, backend and full-stack development. He wants to contribute to real products, learn from experienced engineers and keep building useful things. Want to connect with him?",choices:[{label:"Tell me more about him",next:"person"},{label:"Say goodbye",next:"goodbye"}]},
 goodbye:{text:"Thanks for stopping by, traveler. Every good voyage begins with a conversation. If you’d like to talk about an internship, a project, or just an idea, send Parth a signal!",choices:[{label:"Start again",next:"hello"}]}
};

export default function Fisherman(){
 const [step,setStep]=useState<Step|null>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{if(step)heading.current?.focus({preventScroll:true})},[step]);
 const close=()=>{setStep(null);trigger.current?.focus({preventScroll:true})};
 return <>
  <div className="about-fisherman">
   <button ref={trigger} className="fisherman-trigger" type="button" aria-expanded={step!==null} aria-controls={step?"fisherman-dialogue":undefined} aria-label="Say hi to the fisherman" onClick={()=>step?close():setStep("hello")}>
    <span className="fisherman-greeting">{step?"Chatting…":"Hi! 👋"}</span>
    <svg className="fisherman-art" viewBox="0 0 360 220" aria-hidden="true" fill="none">
     <defs>
      <linearGradient id="fisher-pier" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8b7960"/><stop offset="1" stopColor="#403b31"/></linearGradient>
      <linearGradient id="fisher-jacket" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a4b5a1"/><stop offset="1" stopColor="#526a62"/></linearGradient>
      <linearGradient id="fisher-rock" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#475755"/><stop offset="1" stopColor="#223a3b"/></linearGradient>
     </defs>
     <path d="M271 150 286 134 313 128 337 117 360 120V220H274L258 194Z" fill="url(#fisher-rock)" opacity=".9"/>
     <path d="m280 185 33-57 12 29 35-13M271 202l43-15 46 15" stroke="#7d9285" strokeOpacity=".3"/>
     <g fill="#425348" stroke="#8c8268" strokeWidth="1"><path d="M194 149h12v69h-12zM304 149h13v69h-13z"/><path d="m194 174 123 32v-9l-123-32z" fill="#4d4c3c"/></g>
     <path d="M174 143h186v12H174z" fill="url(#fisher-pier)" stroke="#aa9576" strokeWidth="1"/>
     <path d="M184 149h176M218 144v10M265 144v10M312 144v10" stroke="#413e35" strokeWidth="1" opacity=".75"/>
     <path d="M251 143v-17h29v17" fill="#5b5544" stroke="#84745a"/>
     <path d="m247 121-38 4-14 32-21 6" stroke="#293c44" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
     <path d="m252 123-28 19-9 30-19 5" stroke="#394e55" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
     <path d="m174 163-15 5 3 6 21-6M196 177l-13 4 3 6 19-5" stroke="#899c8c" strokeWidth="5" strokeLinecap="round"/>
     <path d="M241 75q-11 12-14 29l-3 24q20 10 45-1l-5-33q-4-16-15-19Z" fill="url(#fisher-jacket)" stroke="#c5d1ba" strokeOpacity=".5"/>
     <path d="M242 82q8 14 7 34m10-21 5 26" stroke="#3e564e" strokeOpacity=".6" strokeWidth="1.5"/>
     <path d="M240 73v9l12 2 3-11" fill="#bfa887"/>
     <path d="M230 51q-7 8-4 21l-5 4 6 2q5 8 13 4l13-11 2-17Z" fill="#c9b293" stroke="#a88b6e" strokeWidth=".7"/>
     <path d="M228 72q1 12 12 12l9-8" fill="#53605a" opacity=".85"/>
     <circle cx="231" cy="64" r="1.7" fill="#1d2c2e"/>
     <path d="M222 53q3-23 23-23 17 1 18 21l-4 7-39-2z" fill="#9e9778" stroke="#cabf9c" strokeOpacity=".65"/>
     <path d="M211 54q19-6 50-2l8 5q-30 5-58 0Z" fill="#c4b89a" stroke="#696c5b" strokeWidth="1"/>
     <path d="M252 91q-10 4-15 14l-27-3" stroke="#90a597" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"/>
     <path d="m211 102-9-2m10 4-7 3" stroke="#c9b293" strokeWidth="5" strokeLinecap="round"/>
     <path d="M208 103Q156 64 103 24" stroke="#b3a58b" strokeWidth="2.8" strokeLinecap="round"/>
     <path d="M103 24Q81 17 64 25" stroke="#d7cfb6" strokeWidth="1.3" strokeLinecap="round"/>
     <path d="M64 25Q60 94 65 153" stroke="#cce7e0" strokeOpacity=".58" strokeWidth=".9"/>
     <g className="fisher-bobber"><path d="M65 146v8" stroke="#eee5cc" strokeWidth="1"/><ellipse cx="65" cy="155" rx="3.3" ry="4.2" fill="#dbbb75"/><path d="M62 155h6" stroke="#a86f55" strokeWidth="2"/></g>
     <path d="M300 143v-21h23v21" fill="#566c64" stroke="#96a99a"/><path d="M303 122q0-12 8-12t9 12" stroke="#96a99a" strokeWidth="1.4"/><path d="M299 123h25" stroke="#b5c4b4" strokeWidth="2"/>
     <g stroke="#758f64" strokeLinecap="round" strokeWidth="2.2"><path d="M320 217q-8-17 2-33t2-18M330 218q8-19 4-31M286 219q-8-17-4-28"/></g>
    </svg>
   </button>
  </div>
  {step&&<section className="fisherman-dialogue" id="fisherman-dialogue" aria-labelledby="fisherman-dialogue-title" onKeyDown={e=>{if(e.key==="Escape"){e.stopPropagation();close()}}}>
   <div className="fisher-dialogue-header"><span className="eyebrow">A chat by the shore</span><button type="button" onClick={close} aria-label="Close conversation">×</button></div>
   <h2 ref={heading} tabIndex={-1} id="fisherman-dialogue-title">The fisherman</h2>
   <p className="fisher-dialogue-text">{dialogue[step].text}</p>
   <div className="fisher-dialogue-options" aria-label="Choose your reply">
    {dialogue[step].choices.map(choice=><button key={choice.label} type="button" onClick={()=>setStep(choice.next)}>{choice.label}<span aria-hidden="true">→</span></button>)}
    {step==="work"&&<Link href="/projects">Explore his projects <span aria-hidden="true">↗</span></Link>}
    {step!=="hello"&&<Link className="fisher-connect" href="/contact">Wanna connect? <span aria-hidden="true">→</span></Link>}
   </div>
  </section>}
 </>;
}
