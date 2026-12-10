import LegacySailRedirect from "../legacy-sail-redirect";
import {pageMetadata} from "../seo";
import Link from "next/link";
import {achievements} from "../data";
import WaterScene from "../water";
import {DocumentPreview,documentUrl,hasDocument,previewPages} from "../document-previews";

export const metadata=pageMetadata("Achievements","Cynthia's Gauntlet hackathon runner-up and Paradox Unwind solo singing winner, IIT Madras, 2026.","achievements/");

function AwardMark({singing}:{singing:boolean}){
 return <svg viewBox="0 0 80 80" width="74" height="74" fill="none" aria-hidden="true">
  <path d="m22 42-7 32 15-7 10 8 4-27M58 42l7 32-15-7-10 8-4-27" fill="currentColor" opacity=".48"/>
  <circle cx="40" cy="32" r="27" fill="currentColor" opacity=".19"/>
  <circle cx="40" cy="32" r="24" stroke="currentColor" strokeWidth="2"/>
  <circle cx="40" cy="32" r="19" stroke="currentColor" strokeOpacity=".5"/>
  {singing?<g stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"><rect x="35" y="17" width="10" height="20" rx="5"/><path d="M30 31v2a10 10 0 0 0 20 0v-2M40 43v6m-6 0h12"/></g>:<g stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M32 21h16v8a8 8 0 0 1-16 0zM32 24h-5v3a7 7 0 0 0 7 7m14-10h5v3a7 7 0 0 1-7 7M40 37v7m-7 1h14"/></g>}
 </svg>
}
const milestoneId=(i:number)=>"milestone-"+(i+1);
const singingCertificate="PRDX26P-W-0062.pdf";
export default function Page(){
 const certificatePresent=hasDocument(singingCertificate);
 const certificatePages=previewPages("singing");
 return <article className="wrap achievements-story">
  <LegacySailRedirect stop="achievements"/>
  <div className="story-intro achievements-intro">
   <p className="eyebrow">03 / Achievements</p>
   <h1>Every tide leaves<br/><span>a mark.</span></h1>
   <p className="lead">Some milestones come from solving problems, others from stepping onto a stage. These are moments from my journey in technology and beyond.</p>
  </div>
  <div className="fullbleed open-ocean achievements-open-ocean">
   <WaterScene mode="case" className="achievements-sea">
    <div className="contact-window-label"><span aria-hidden="true"/> MILESTONES AFLOAT <small>03 / ACHIEVEMENTS</small></div>
    <p className="achievements-sea-hint">Tap a floating medal to discover the story behind it.</p>
    <div className="case-floats achievement-floats" aria-label="Achievement milestones">
     {achievements.map((a,i)=>{
      const singing=a.title.toLowerCase().includes("singing");
      return <div key={a.title} className="case-float" data-wave-float>
       <a className={"case-float-control achievement-buoy "+(singing?"achievement-gold":"achievement-silver")} href={"#"+milestoneId(i)} aria-label={"Read about "+a.title}>
        <AwardMark singing={singing}/><strong>{a.title.split(" — ")[0]}</strong><small>{singing?"Solo singing":"Hackathon"} ↓</small>
       </a>
      </div>
     })}
    </div>
    <span className="achievements-sea-caption">Two milestones. One journey still in motion.</span>
   </WaterScene>
  </div>
  <section className="achievement-log" aria-labelledby="achievement-log-title">
   <p className="eyebrow">The voyage so far</p>
   <h2 id="achievement-log-title">Moments worth remembering.</h2>
   {achievements.map((a,i)=>{
    const singing=a.title.toLowerCase().includes("singing");
    return <article className="achievement-entry" key={a.title} id={milestoneId(i)} tabIndex={-1}>
     <div className={"achievement-emblem "+(singing?"achievement-gold":"achievement-silver")}><AwardMark singing={singing}/></div>
     <div className="achievement-entry-content">
      <p className="eyebrow">{singing?"Music & performance":"Technology & problem-solving"} / 2026</p>
      <h3>{a.title}</h3><p>{a.detail}</p>
      {singing?<div className="achievement-certificate">
       <p className="certificate-description">Winner · Paradox Unwind — The Showdown 4.0 — Solo Singing. Certificate of achievement issued by IITM BS Degree Program, Student Affairs.</p>
       {certificatePresent?<details className="certificate-disclosure"><summary>View certificate</summary>
        {certificatePages.length>0?<DocumentPreview pages={certificatePages} label="Solo Singing winner certificate"/>:<p><a href={documentUrl(singingCertificate)} target="_blank" rel="noopener noreferrer">Open certificate PDF ↗</a></p>}
        <div className="actions"><a className="button secondary" href={documentUrl(singingCertificate)} download="Parth_Solo_Singing_Certificate.pdf">Download certificate ↓</a></div>
       </details>:<p className="certificate-status">Certificate received · PDF upload pending</p>}
      </div>:<><p className="certificate-status">Certificate awaited</p>{a.title.includes("Cynthia")&&<Link className="button secondary" href="/projects/cynthia-gauntlet">Explore the hackathon project →</Link>}</>}
     </div>
    </article>
   })}
  </section>
 </article>
}
