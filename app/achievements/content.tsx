import VoyageChapter from "../voyage-chapter";
import Link from "next/link";
import {achievements} from "../data";
import WaterScene from "../water";
import {DocumentPreview,documentUrl,hasDocument,previewPages} from "../document-previews";

export const metadata={title:"Achievements",description:"Milestones in software engineering and music."};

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
export default function AchievementsContent({journey=false}:{journey?:boolean}={}){
 const certificatePresent=hasDocument(singingCertificate);
 const certificatePages=previewPages("singing");
 const hackathonPages=previewPages("hackathon");
  const scene=<><div className="fullbleed open-ocean achievements-open-ocean">
   <WaterScene mode="case" className="achievements-sea">
    <div className="wrap story-intro achievements-intro ocean-hero-copy">
   <p className="eyebrow">03 / Achievements</p>
   <h1>Every tide leaves<br/><span>a mark.</span></h1>
   <p className="lead">Some milestones come from solving problems, others from stepping onto a stage. These are moments from my journey in technology and beyond.</p>
    <p className="ocean-hero-hint">Tap a floating medal to discover the story behind it.</p>
  </div>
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
    <div className="medal-goal-sign">
     <svg className="medal-goal-wood" viewBox="0 0 340 142" preserveAspectRatio="none" aria-hidden="true">
      <defs>
       <linearGradient id="medal-post-wood" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#27352f"/><stop offset=".45" stopColor="#77664b"/><stop offset="1" stopColor="#3a4034"/></linearGradient>
       <linearGradient id="medal-board-wood" x1="0" x2=".16" y1="0" y2="1"><stop stopColor="#74664d"/><stop offset=".5" stopColor="#504c39"/><stop offset="1" stopColor="#373d32"/></linearGradient>
      </defs>
      <ellipse cx="170" cy="137" rx="113" ry="5" fill="#172b27" opacity=".5"/>
      <path d="M65 87h15l-2 51-15 1ZM260 88h15l2 50-15 1Z" fill="url(#medal-post-wood)" stroke="#293a32"/>
      <path d="m12 10 44-3 96 3 90-4 86 5-3 32 4 29-5 29-95 3-70-3-87 3-61-4 3-28-4-30Z" fill="url(#medal-board-wood)" stroke="#a99b76" strokeOpacity=".65" strokeWidth="1.4"/>
      <path d="M13 42 110 44 218 41 325 43M14 72 110 70 216 73 329 72" stroke="#222f29" strokeWidth="1.5" opacity=".75"/>
      <g stroke="#c2b18a" strokeWidth="1" opacity=".16" fill="none"><path d="M22 21Q85 17 144 22T311 20M19 35Q58 29 100 35M205 31Q252 27 319 34M19 56Q95 48 170 56T321 53M24 86Q100 81 161 87T319 84M70 95Q145 90 233 96"/><ellipse cx="45" cy="29" rx="10" ry="3"/><ellipse cx="294" cy="84" rx="12" ry="4"/></g>
      <g fill="#292f29" stroke="#b4a684" strokeWidth=".7"><circle cx="72" cy="17" r="2.7"/><circle cx="268" cy="17" r="2.7"/><circle cx="72" cy="91" r="2.7"/><circle cx="268" cy="91" r="2.7"/></g>
      <g fill="#6d8654" opacity=".73">
       <path d="M12 10q8 1 12-2l12 1 8 5-10 4-7-3-8 6-7-4zM12 86l10 5 8-4 8 7 12-2 14 6-6 6-23-2-11 4-12-5zM302 8l15 1 11 3-1 18-8-5-4-9-13-2zM305 87l9 4 9-5 6 6-4 9-14 2-12-3-10 3-7-5z"/>
       <path d="M65 111q8 4 15-1l-1 10-5 2-9-4zM261 125l8-5 6 3 1 8-8 4-6-2z"/>
      </g>
      <g fill="#a4ad72" opacity=".45"><circle cx="18" cy="14" r="2"/><circle cx="33" cy="13" r="2.5"/><circle cx="23" cy="97" r="2"/><circle cx="42" cy="99" r="2"/><circle cx="315" cy="17" r="2.5"/><circle cx="319" cy="96" r="2"/><circle cx="298" cy="99" r="2.8"/></g>
      <g className="medal-sign-kelp medal-sign-kelp-left" fill="#557d58" stroke="#87a16c" strokeWidth=".65">
       <path d="M61 141C51 124 43 119 36 105S24 84 29 63C14 75 18 96 28 111S48 132 61 141Z"/>
       <path d="M60 141C49 128 32 128 18 113S8 92 10 83C-1 100 5 117 20 127S48 134 60 141Z"/>
       <path d="M61 141C64 126 56 112 50 101S46 82 50 74C37 86 41 104 49 115S59 130 61 141Z" fill="#78965e"/>
       <path d="M61 141C55 126 73 116 67 99S60 85 63 78C51 89 60 102 59 112S54 133 61 141Z" fill="#496c4b"/>
      </g>
      <g className="medal-sign-kelp medal-sign-kelp-right" fill="#557d58" stroke="#87a16c" strokeWidth=".65">
       <path d="M279 141C291 126 310 115 313 97S310 70 321 58C304 64 301 81 304 96S291 129 279 141Z" fill="#6b925f"/>
       <path d="M279 141C288 126 281 117 275 106S274 87 278 79C264 88 264 104 272 116S283 132 279 141Z"/>
       <path d="M279 141C296 132 320 130 330 117S340 91 336 82C334 100 324 109 316 117S289 132 279 141Z" fill="#83a06a"/>
       <path d="M279 141C271 126 253 128 247 115S245 98 248 92C234 104 239 119 251 127S270 135 279 141Z" fill="#496f4d"/>
      </g>
      <g fill="#40554b" stroke="#79907d" strokeOpacity=".45" strokeWidth=".8"><path d="m35 141 7-8 12-3 11 5 4 6zM261 141l9-9 11-2 8 6 2 5zM294 141l8-5 11 5z"/></g>
     </svg>
     <div className="medal-goal-inscription"><span>ONE GOAL</span><p>Fill this ocean with medals.</p></div>
    </div>
   </WaterScene>
  </div></>;
 const details=<><div className="wrap achievements-story ocean-content-below">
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
      </div>:<>{a.title.includes("Cynthia")&&<><div className="achievement-certificate">
       <p className="certificate-description">First Runner-up · Cynthia’s Gauntlet · Team DATA_CULT · 2026.</p>
       {hasDocument("Parth.pdf")&&<details className="certificate-disclosure"><summary>View certificate</summary>
        {hackathonPages.length>0?<DocumentPreview pages={hackathonPages} label="Cynthia’s Gauntlet first runner-up certificate"/>:<p><a href={documentUrl("Parth.pdf")} target="_blank" rel="noopener noreferrer">Open certificate PDF ↗</a></p>}
        <div className="actions"><a className="button secondary" href={documentUrl("Parth.pdf")} download="Parth_Cynthia_Gauntlet_Certificate.pdf">Download certificate ↓</a></div>
       </details>}
      </div><Link className="button secondary" href="/projects/cynthia-gauntlet">Explore the hackathon project →</Link></>}</>}
     </div>
    </article>
   })}
  </section>
   </div></>;
 return journey?<VoyageChapter id="achievements" label="Milestones & certificates" className="unified-ocean-page achievements-ocean-page" details={details}>{scene}</VoyageChapter>:<article className="unified-ocean-page achievements-ocean-page">{scene}{details}</article>;
}
