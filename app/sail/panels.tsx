import Link from "next/link";
import type {ReactNode} from "react";
import {achievements,profile,projects,skills} from "../data";
import {ProjectCard} from "../components";
import {DocumentPreview,documentUrl,hasDocument,previewPages} from "../document-previews";
import type {PanelId} from "./bus";

// Panels are plain server-rendered content. Nothing in here reaches into another panel, and
// none of them draws water: the single sea behind the track belongs to the Sail component.

function Goto({id,className,children}:{id:PanelId;className?:string;children:ReactNode}){
  return <a href={"#"+id} data-goto={id} className={className}>{children}</a>;
}

export function HomePanel(){
  return <div className="hero-copy">
    <p className="hero-prompt"><span aria-hidden="true"></span>Ahoy! Dive in and meet the developer behind these projects</p>
    <h1 className="sr-only">Parth Sharma</h1>
    <div className="hero-sub">
      <p>IIT Madras data science student building developer tools, learning platforms and community products.</p>
      <p className="hint"><span className="hint-mouse">Move your cursor over the water to pull the tide · grab a logo to set sail, click it to open</span><span className="hint-touch">Tap a logo to open it · touch the water to make waves</span></p>
    </div>
    <div className="hero-cta">
      <Goto id="projects" className="button">Explore the harbor →</Goto>
      <Link className="button secondary" href="/resume">Résumé ↓</Link>
    </div>
  </div>;
}

export function ProjectsPanel(){
  return <article className="wrap sail-page">
    <div className="story-intro">
      <p className="eyebrow">01 / The harbor</p>
      <h1>Every project<br/><span>is a boat.</span></h1>
      <p className="lead">Selected software, open-source and algorithmic projects. Open any case file to see how it was built.</p>
    </div>
    <div className="grid">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div>
  </article>;
}

function SharkLane(){
  return <div className="free-shark-track" aria-hidden="true">
    <svg className="free-shark" viewBox="0 0 460 260" aria-hidden="true">
      <defs>
        <linearGradient id="shark-body" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#739da3"/><stop offset=".36" stopColor="#365963"/><stop offset=".67" stopColor="#25414b"/><stop offset="1" stopColor="#a5c4c7"/></linearGradient>
        <linearGradient id="shark-fin" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#648a94"/><stop offset="1" stopColor="#1b3641"/></linearGradient>
      </defs>
      <g className="shark-tail" fill="url(#shark-fin)" stroke="#a2c8c9" strokeOpacity=".35"><path d="M101 125Q64 105 23 36Q13 78 55 127Q30 154 17 198Q67 181 102 144Z"/></g>
      <path d="M177 91Q200 52 226 23Q234 62 269 88Z" fill="url(#shark-fin)" stroke="#a2c8c9" strokeOpacity=".4"/>
      <path d="M104 117C157 85 218 75 283 85C345 94 400 111 426 130Q436 137 426 146C391 166 320 181 251 177C190 173 135 156 99 141Q88 130 104 117Z" fill="url(#shark-body)" stroke="#a9d3d1" strokeOpacity=".5"/>
      <path d="M126 145Q203 153 264 150T425 141Q392 165 321 176Q213 187 126 145Z" fill="#b1d1d0" opacity=".8"/>
      <path d="M246 152Q236 190 204 225Q267 215 303 165Z" fill="url(#shark-fin)" stroke="#a4c7c9" strokeOpacity=".5"/>
      <path d="M153 151Q143 172 128 180Q160 183 179 158" fill="#294852"/>
      <path d="M345 117Q348 130 342 142M355 118Q358 131 352 143M365 120Q368 133 362 144" stroke="#142e38" strokeWidth="2.4" strokeLinecap="round"/>
      <circle cx="399" cy="126" r="4.7" fill="#09171d"/><circle cx="400" cy="124.5" r="1.3" fill="#efffff"/>
      <path d="M386 145Q409 151 426 143" stroke="#142b35" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <path d="M117 115Q237 73 360 105" stroke="#c9f4ed" strokeOpacity=".4" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  </div>;
}

export function AboutPanel(){
  return <>
    <SharkLane/>
    <article className="wrap ocean-story sail-page">
      <div className="story-intro">
        <p className="eyebrow">02 / Beneath the surface</p>
        <h1>My world moves<br/><span>like water.</span></h1>
        <p className="lead">I'm Parth Sharma. A beach person, a builder, and someone who believes that calmness and ambition can coexist.</p>
      </div>
      <article className="shark-card independent-story-card">
        <span className="eyebrow">About me / Finding my own current</span>
        <h2>Parth Sharma.</h2>
        <p>Developer. Student. Beach person.</p>
        <p>Calm in the current, focused on what matters. The shark is my metaphor for moving through a crowded field with my own direction.</p>
        <a href="#why-water">Discover why water ↓</a>
      </article>
      <section className="story-chapter" id="why-water">
        <p className="eyebrow">The meaning</p>
        <h2>Why an ocean?</h2>
        <p className="story-quote">“The waves represent my flow. The water represents how I stay calm, even when things around me get rough.”</p>
        <p>I love the beach. There is something about the way the sea keeps moving without needing to rush. I wanted this portfolio to feel like that: alive, curious, and always adapting. The waves respond to you, just as I try to adapt to unfamiliar problems instead of fighting every change.</p>
        <div className="story-symbols">
          <article className="story-glass"><span className="story-number">01</span><h3>The waves</h3><p>My flow — learning, experimenting and moving forward, one problem at a time.</p></article>
          <article className="story-glass"><span className="story-number">02</span><h3>The shark</h3><p>My focus — finding my own direction in a sea of possibilities, quietly and with purpose.</p></article>
          <article className="story-glass"><span className="story-number">03</span><h3>The school of fish</h3><p>The field around me — people, ideas, competition and opportunities. Every encounter is a chance to learn.</p></article>
        </div>
      </section>
      <section className="story-chapter">
        <p className="eyebrow">What lies deeper</p>
        <h2>I learn by building.</h2>
        <p>{profile.intro}</p>
        <div className="story-symbols story-two">
          <article className="story-glass"><span className="story-number">EDUCATION</span><h3>Indian Institute of Technology Madras</h3><p>BS in Data Science and Applications · Currently studying</p></article>
          <article className="story-glass"><span className="story-number">THE TOOLBOX</span><h3>Things I build with</h3><div className="tags">{skills.map(s=><span key={s}>{s}</span>)}</div></article>
        </div>
      </section>
      <section className="story-chapter story-destination">
        <p className="eyebrow">The next current</p>
        <h2>Still exploring. Still moving.</h2>
        <p>I’m looking for software engineering, backend and full-stack internship opportunities where I can learn from real systems and contribute to meaningful products. I also enjoy sharing what I learn and building tools that help other students.</p>
        <div className="actions"><Goto id="projects" className="button">Explore my projects →</Goto><Goto id="contact" className="button secondary">Let's connect</Goto></div>
      </section>
    </article>
  </>;
}

function AwardMark({singing}:{singing:boolean}){
  return <svg viewBox="0 0 80 80" width="74" height="74" fill="none" aria-hidden="true">
    <path d="m22 42-7 32 15-7 10 8 4-27M58 42l7 32-15-7-10 8-4-27" fill="currentColor" opacity=".48"/>
    <circle cx="40" cy="32" r="27" fill="currentColor" opacity=".19"/>
    <circle cx="40" cy="32" r="24" stroke="currentColor" strokeWidth="2"/>
    <circle cx="40" cy="32" r="19" stroke="currentColor" strokeOpacity=".5"/>
    {singing?<g stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"><rect x="35" y="17" width="10" height="20" rx="5"/><path d="M30 31v2a10 10 0 0 0 20 0v-2M40 43v6m-6 0h12"/></g>:<g stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M32 21h16v8a8 8 0 0 1-16 0zM32 24h-5v3a7 7 0 0 0 7 7m14-10h5v3a7 7 0 0 1-7 7M40 37v7m-7 1h14"/></g>}
  </svg>;
}
const singingCertificate="PRDX26P-W-0062.pdf";

export function AchievementsPanel(){
  const certificatePresent=hasDocument(singingCertificate);
  const certificatePages=previewPages("singing");
  return <article className="wrap achievements-story sail-page">
    <div className="story-intro achievements-intro">
      <p className="eyebrow">03 / Achievements</p>
      <h1>Every tide leaves<br/><span>a mark.</span></h1>
      <p className="lead">Some milestones come from solving problems, others from stepping onto a stage. These are moments from my journey in technology and beyond.</p>
    </div>
    <section className="achievement-log" aria-labelledby="achievement-log-title">
      <p className="eyebrow">The voyage so far</p>
      <h2 id="achievement-log-title">Moments worth remembering.</h2>
      {achievements.map((a,i)=>{
        const singing=a.title.toLowerCase().includes("singing");
        return <article className="achievement-entry" key={a.title} id={"milestone-"+(i+1)}>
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
        </article>;
      })}
    </section>
  </article>;
}

const channels=[
  {name:"Datapocalypse",category:"Educational YouTube channel",description:"Programming, viva preparation and technical concepts, shared to make learning a little easier for other students.",url:"https://www.youtube.com/@Datapocalypse-01",action:"Explore the channel",metrics:[{value:"1,364",label:"Subscribers"},{value:"100K+",label:"Views"}]},
  {name:"VivaVault",category:"Community learning platform",description:"A community-driven viva preparation platform where students can learn from shared experiences.",url:"https://vivavault.vercel.app/",action:"Visit VivaVault",metrics:[{value:"11K+",label:"Visitors in 30 days"}]},
];

export function CommunityPanel(){
  return <article className="wrap community-story sail-page">
    <div className="story-intro community-intro">
      <p className="eyebrow">04 / Community &amp; education</p>
      <h1>Knowledge moves<br/><span>like waves.</span></h1>
      <p className="lead">What I learn shouldn't stop with me. I build tools and share educational content to make technical learning more accessible to other students.</p>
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
      <p className="community-footnote">Owner-reported statistics as of December 2026.</p>
    </section>
  </article>;
}

const icons:Record<string,ReactNode>={
  Email:<><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
  GitHub:<path fill="currentColor" stroke="none" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1.64 2.2 3.25 1.43.1-.73.4-1.23.72-1.51-2.49-.29-5.1-1.25-5.1-5.54 0-1.22.44-2.22 1.16-3.01-.12-.29-.51-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.01 0 4.3-2.62 5.25-5.12 5.53.4.35.76 1.03.76 2.08v2.6c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>,
  LinkedIn:<><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
  YouTube:<><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/></>,
  LeetCode:<><path d="m12 3-8 8a4 4 0 0 0 0 6l3 3a4 4 0 0 0 6 0l3-3M9 13h11"/><path d="m12 3 3 3"/></>,
  external:<><path d="M13 5h6v6m0-6-9 9M19 13v6H5V5h6"/></>,
};
function Icon({name}:{name:string}){
  return <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[name]||icons.external}</svg>;
}

export function ContactPanel(){
  const links=[{label:"Email",url:"mailto:"+profile.email},...profile.links];
  return <article className="wrap contact-story sail-page">
    <div className="story-intro contact-intro">
      <p className="eyebrow">05 / Contact</p>
      <h1>Every wave starts<br/>with a <span>connection.</span></h1>
      <p className="lead">Open to software engineering internships, collaborations and conversations about technology. Send a signal and let's see where the current takes us.</p>
    </div>
    <ul className="sail-signals" aria-label="Contact links">
      {links.map(l=><li key={l.label}><a href={l.url} target={l.label==="Email"?undefined:"_blank"} rel={l.label==="Email"?undefined:"noopener noreferrer"} aria-label={l.label==="Email"?"Email Parth":l.label+" (opens in a new tab)"}><Icon name={l.label}/><span>{l.label}</span></a></li>)}
    </ul>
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
  </article>;
}
