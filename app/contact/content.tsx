import VoyageChapter from "../voyage-chapter";
import Link from "next/link";
import type {ReactNode} from "react";
import {profile} from "../data";
import WaterScene from "../water";

export const metadata={title:"Contact — Send a signal",description:"Connect with Parth Sharma for internships, collaborations and software engineering conversations."};

const icons:Record<string,ReactNode>={
 Email:<><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
 GitHub:<path fill="currentColor" stroke="none" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1.64 2.2 3.25 1.43.1-.73.4-1.23.72-1.51-2.49-.29-5.1-1.25-5.1-5.54 0-1.22.44-2.22 1.16-3.01-.12-.29-.51-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.01 0 4.3-2.62 5.25-5.12 5.53.4.35.76 1.03.76 2.08v2.6c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>,
 LinkedIn:<><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
 YouTube:<><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/></>,
 LeetCode:<><path d="m12 3-8 8a4 4 0 0 0 0 6l3 3a4 4 0 0 0 6 0l3-3M9 13h11"/><path d="m12 3 3 3"/></>,
 resume:<><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/></>,
 external:<><path d="M13 5h6v6m0-6-9 9M19 13v6H5V5h6"/></>
};
function Icon({name}:{name:string}){return <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[name]||icons.external}</svg>}

export default function ContactContent({journey=false}:{journey?:boolean}={}){
 const links=[{label:"Email",url:"mailto:"+profile.email},...profile.links];
  const scene=<><div className="fullbleed open-ocean contact-open-ocean">
     <WaterScene mode="case" className="contact-sea">
    <div className="wrap story-intro contact-intro ocean-hero-copy">
     <p className="eyebrow">Beyond the harbor / Contact</p>
     <h1>Every wave starts<br/>with a <span>connection.</span></h1>
     <p className="lead">Open to software engineering internships, collaborations and conversations about technology. Send a signal and let's see where the current takes us.</p>
     <p className="ocean-hero-hint">Tap a floating signal to reach me.</p>
  </div>
       <div className="case-floats contact-floats" aria-label="Contact links">
         {links.map(l=><div key={l.label} className="case-float" data-wave-float><a className="case-float-control" href={l.url} target={l.label==="Email"?undefined:"_blank"} rel={l.label==="Email"?undefined:"noopener noreferrer"} aria-label={l.label==="Email"?"Email Parth":l.label}><Icon name={l.label}/><span>{l.label}</span></a></div>)}
       </div>
       <Link href="/resume" className="resume-rock" aria-label="Read my résumé">
         <svg aria-hidden="true" className="resume-rock-art" viewBox="0 0 240 112" preserveAspectRatio="none">
           <defs>
             <linearGradient id="contact-rock" x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#849496"/><stop offset=".42" stopColor="#455b60"/><stop offset="1" stopColor="#1d2d32"/></linearGradient>
             <linearGradient id="contact-rock-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#637f80"/><stop offset="1" stopColor="#263c40"/></linearGradient>
           </defs>
           <path d="M6 100 13 72 39 47 63 15 102 7 153 11 189 29 225 58 234 92 216 105 27 109Z" fill="url(#contact-rock)" stroke="#9bb3b1" strokeOpacity=".65" strokeWidth="1.5"/>
           <path d="m39 47 40 4 23-44-39 8Z M153 11l-14 35 50-17Z M189 29l-24 50 60-21Z" fill="#a3b7b6" opacity=".18"/>
           <path d="M39 47 79 51 102 7 139 46 153 11 189 29 165 79 225 58 234 92 216 105 27 109 13 72Z" fill="url(#contact-rock-face)" opacity=".62"/>
           <path d="m13 72 26-25 40 4m60-5 26 33 60-21M79 51 67 94m98-15 25 26" stroke="#c0dad4" strokeOpacity=".17" fill="none"/>
           <path d="M21 92Q35 86 48 91M190 99Q206 90 220 96" stroke="#8bb58d" strokeOpacity=".65" strokeWidth="4" strokeLinecap="round"/>
         </svg>
         <span className="resume-rock-copy"><Icon name="resume"/><strong>Résumé</strong><small>Tap to explore ↗</small></span>
       </Link>
       <span className="contact-depth-label">THE SEABED / RESUME FOUND</span>
     </WaterScene>
   </div></>;
 const details=<><div className="wrap contact-story ocean-content-below">
  <div className="contact-docks">
     <section className="story-glass contact-dock">
       <span className="story-number">01 / SEND A SIGNAL</span>
       <h2>Drop me a line.</h2>
       <a className="contact-address" href={"mailto:"+profile.email}>{profile.email}</a>
       <div className="actions"><a className="button" href={"mailto:"+profile.email}>Email me <span aria-hidden="true">↗</span></a></div>
     </section>
     <section className="story-glass contact-dock">
       <span className="story-number">02 / FROM THE SEABED</span>
       <h2>Take my résumé with you.</h2>
       <p>Education, projects, technical skills and achievements, in one place.</p>
       <div className="actions"><Link className="button" href="/resume">Preview &amp; download résumé →</Link></div>
     </section>
   </div>
   <p className="contact-signoff">Until our currents cross. <span>— Parth</span></p>
   </div></>;
 return journey?<VoyageChapter id="contact" label="Contact & résumé" className="unified-ocean-page contact-ocean-page" details={details}>{scene}</VoyageChapter>:<article className="unified-ocean-page contact-ocean-page">{scene}{details}</article>;
}
