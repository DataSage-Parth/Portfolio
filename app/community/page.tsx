import LegacySailRedirect from "../legacy-sail-redirect";
import {pageMetadata} from "../seo";
import WaterScene from "../water";
import {vivaMetrics} from "../data";

export const metadata=pageMetadata("Community","Datapocalypse and VivaVault: educational content and student-driven technical learning platforms.","community/");

const channels=[
 {name:"Datapocalypse",kind:"youtube",category:"Educational YouTube channel",description:"Programming, viva preparation and technical concepts, shared to make learning a little easier for other students.",url:"https://www.youtube.com/@Datapocalypse-01",action:"Explore the channel",metrics:[{value:"1,364",label:"Subscribers"},{value:"100K+",label:"Views"}]},
 {name:"VivaVault",kind:"vault",category:"Community learning platform",description:"A community-driven viva preparation platform where students can learn from shared experiences.",url:"https://vivavault.vercel.app/",action:"Visit VivaVault",metrics:vivaMetrics.map(m=>({value:m.value,label:m.label}))}
];

function CommunityMark({kind}:{kind:string}){
 return <svg width="38" height="38" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 {kind==="youtube"?<><rect x="3" y="7" width="26" height="18" rx="5"/><path d="m13 11 8 5-8 5Z" fill="currentColor" stroke="none"/></>:<><path d="M16 4 27 9v7c0 6-5 10-11 13C10 26 5 22 5 16V9Z"/><path d="M10 13c2-1 4-1 6 1 2-2 4-2 6-1v8c-2-1-4-1-6 1-2-2-4-2-6-1Zm6 1v8"/></>}
 </svg>
}

export default function Page(){
 return <article className="wrap community-story">
  <LegacySailRedirect stop="community"/>
  <div className="story-intro community-intro">
   <p className="eyebrow">04 / Community &amp; education</p>
   <h1>Knowledge moves<br/><span>like waves.</span></h1>
   <p className="lead">What I learn shouldn't stop with me. I build tools and share educational content to make technical learning more accessible to other students.</p>
  </div>
  <div className="fullbleed open-ocean community-open-ocean">
   <WaterScene mode="case" className="community-sea">
    <div className="contact-window-label"><span aria-hidden="true"/> THE LEARNING CURRENT <small>04 / COMMUNITY</small></div>
    <p className="community-sea-hint">Two ways to learn, one shared current. Tap a floating platform to explore.</p>
    <div className="case-floats community-floats" aria-label="Community platforms">
     {channels.map(c=><div key={c.name} className="case-float" data-wave-float>
      <a className="case-float-control community-buoy" href={c.url} target="_blank" rel="noopener noreferrer" aria-label={c.action+" (opens in a new tab)"}>
       <CommunityMark kind={c.kind}/><strong>{c.name}</strong><small>{c.kind==="youtube"?"YouTube":"Learning platform"} ↗</small>
      </a>
     </div>)}
    </div>
    <span className="community-sea-caption" aria-hidden="true">Ideas travel further when shared.</span>
   </WaterScene>
  </div>
  <section className="community-impact" aria-labelledby="community-impact-title">
   <p className="eyebrow">The ripple effect</p>
   <h2 id="community-impact-title">Small efforts. Shared impact.</h2>
   <div className="community-streams">
    {channels.map(c=><article key={c.name} className="community-stream">
     <p className="eyebrow">{c.category}</p>
     <h3>{c.name}</h3>
     <p>{c.description}</p>
     <div className="community-metrics">{c.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>
     <a className="button secondary" href={c.url} target="_blank" rel="noopener noreferrer">{c.action} ↗</a>
    </article>)}
   </div>
   <p className="community-footnote">VivaVault: owner-provided production Vercel Analytics screenshot, last 30 days as of December 11, 2026. YouTube: owner-reported figures as of December 2026.</p>
  </section>
 </article>
}
