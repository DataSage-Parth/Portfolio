import LegacySailRedirect from "../legacy-sail-redirect";
import {pageMetadata} from "../seo";
import Link from "next/link";
import {profile,skillGroups} from "../data";
import SharkWindow from "./shark-window";

export const metadata=pageMetadata("About — My ocean","Meet Parth Sharma, an IIT Madras student who connects his love of the ocean with calm, focused software engineering.","about/");

export default function Page(){
 return <article className="wrap ocean-story">
  <LegacySailRedirect stop="about"/>
   <div className="story-intro">
     <p className="eyebrow">01 / Beneath the surface</p>
     <h1>My world moves<br/><span>like water.</span></h1>
     <p className="lead">I'm Parth Sharma. A beach person, a builder, and someone who believes that calmness and ambition can coexist.</p>
   </div>
   <SharkWindow/>
   <section className="story-chapter" id="why-water">
     <p className="eyebrow">02 / The meaning</p>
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
     <p className="eyebrow">03 / What lies deeper</p>
     <h2>I learn by building.</h2>
     <p>{profile.intro}</p>
     <div className="story-symbols story-two">
       <article className="story-glass"><span className="story-number">EDUCATION</span><h3>Indian Institute of Technology Madras</h3><p>BS in Data Science and Applications · Currently studying</p></article>
       <article className="story-glass"><span className="story-number">THE TOOLBOX</span><h3>Things I build with</h3><div>{skillGroups.map(g=><div key={g.label}><h4>{g.label}</h4><div className="tags">{g.items.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></article>
     </div>
   </section>
   <section className="story-chapter story-destination">
     <p className="eyebrow">04 / The next current</p>
     <h2>Still exploring. Still moving.</h2>
     <p>I’m looking for software engineering, backend and full-stack internship opportunities where I can learn from real systems and contribute to meaningful products. I also enjoy sharing what I learn and building tools that help other students.</p>
     <div className="actions"><Link href="/projects" className="button">Explore my projects →</Link><Link href="/contact" className="button secondary">Let's connect</Link></div>
   </section>
 </article>
}
