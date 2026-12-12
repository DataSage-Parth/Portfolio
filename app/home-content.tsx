import VoyageChapter from "./voyage-chapter";
import Link from "next/link";
import WaterScene from "./water";
import {projects,achievements,stats,skills} from "./data";
export default function HomeContent({journey=false}:{journey?:boolean}={}){
 const scene=<><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:"Parth Sharma",url:"https://datasage-parth.github.io/Portfolio/",affiliation:{"@type":"CollegeOrUniversity",name:"Indian Institute of Technology Madras"},sameAs:["https://github.com/DataSage-Parth","https://www.linkedin.com/in/parth-sharma-ds1605/","https://www.youtube.com/@Datapocalypse-01"]})}}/>
<div className="fullbleed">
 <WaterScene mode="hero" title="Parth Sharma">
  <div className="hero-copy">
   <p className="hero-prompt"><span aria-hidden="true"></span>Ahoy! Dive in and meet the developer behind these projects</p>
   <h1 className="sr-only">Parth Sharma</h1>
   <div className="hero-sub">
    <p>IIT Madras data science student building developer tools, learning platforms and community products.</p>
    <p className="hint"><span className="hint-mouse">Move your cursor over the water to pull the tide · grab a buoy to set sail, click it to explore</span><span className="hint-touch">Tap a buoy to explore · touch the water to make waves</span></p>
   </div>
   <div className="hero-cta">
    <Link className="button" href="/projects">Explore the harbor →</Link>
    <Link className="button secondary" href="/resume">View résumé →</Link>
   </div>
  </div>
 </WaterScene>
</div></>;
 const details=<><div className="wrap home-below">
<section className="metrics" aria-label="Community impact">{stats.map(s=><div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}<small>Reported figures · Nov–Dec 2026</small></section>
<section className="work-index"><div className="sectionhead"><h2>Everything afloat</h2><Link href="/projects">Open the harbor →</Link></div>{projects.map((p,i)=><Link className="index-row" key={p.slug} href={"/projects/"+p.slug}><small>0{i+1}</small><div className="index-name"><strong>{p.name}</strong><small className="outcome">{p.outcome}</small></div><span>{p.category}</span><b>↗</b></Link>)}</section>
<section><h2>Toolbox</h2><div className="tags">{skills.map(s=><span key={s}>{s}</span>)}</div></section>
<section><h2>Beyond the code</h2>{achievements.map(a=><p key={a.title}>{a.title} — {a.detail}</p>)}</section>
</div></>;
 return journey?<VoyageChapter id="home" label="Portfolio details" className="" details={details}>{scene}</VoyageChapter>:<>{scene}{details}</>;
}
