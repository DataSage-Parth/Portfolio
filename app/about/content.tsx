import VoyageChapter from "../voyage-chapter";
import Link from "next/link";
import {skills} from "../data";
import SharkWindow from "./shark-window";

export const metadata={title:"About — My ocean",description:"Meet Parth Sharma, IIT Madras BS student, developer and open-source builder seeking software engineering internships."};

export default function AboutContent({journey=false}:{journey?:boolean}={}){
 const scene=<><SharkWindow/></>;
 const details=<><div className="wrap ocean-story about-story-below">
   <section className="story-chapter">
     <p className="eyebrow">02 / The developer</p>
     <h2>Who is Parth Sharma?</h2>
     <p>I’m pursuing the BS in Data Science and Applications at IIT Madras, currently at the diploma level. My focus is software engineering: building practical applications, backend systems and tools that solve real problems.</p><p>I built Aftercompile, a local-first auditing toolkit, and VivaVault, a community-driven viva preparation platform that reached 11K+ reported visitors in a 30-day period in 2026. I also built full-stack applications such as Wayfinder and CareerDock, and share programming lessons through Datapocalypse.</p><p>Beyond software, I was runner-up at Cynthia’s Gauntlet and won first place in solo singing at UNWIND 2026. I like learning through building, competing and sharing what I discover.</p>
     <div className="story-symbols story-two">
       <article className="story-glass"><span className="story-number">EDUCATION</span><h3>Indian Institute of Technology Madras</h3><p>BS in Data Science and Applications · Currently studying</p></article>
       <article className="story-glass"><span className="story-number">THE TOOLBOX</span><h3>Things I build with</h3><div className="tags">{skills.map(s=><span key={s}>{s}</span>)}</div></article>
     </div>
   </section>
   <section className="story-chapter" id="why-water">
     <p className="eyebrow">03 / The meaning</p>
     <h2>Why an ocean?</h2>
     <p className="story-quote">“The waves represent my flow. The water represents how I stay calm, even when things around me get rough.”</p>
     <p>I love the beach. There is something about the way the sea keeps moving without needing to rush. I wanted this portfolio to feel like that: alive, curious, and always adapting. The waves respond to you, just as I try to adapt to unfamiliar problems instead of fighting every change.</p>
     <div className="story-symbols">
       <article className="story-glass"><span className="story-number">01</span><h3>The waves</h3><p>My flow — learning, experimenting and moving forward, one problem at a time.</p></article>
       <article className="story-glass"><span className="story-number">02</span><h3>The shark</h3><p>My focus — finding my own direction in a sea of possibilities, quietly and with purpose.</p></article>
       <article className="story-glass"><span className="story-number">03</span><h3>The school of fish</h3><p>The field around me — people, ideas, competition and opportunities. Every encounter is a chance to learn.</p></article>
     </div>
   </section>
   <section className="story-chapter story-destination">
     <p className="eyebrow">04 / The next current</p>
     <h2>Still exploring. Still moving.</h2>
     <p>I’m looking for Summer 2027 software engineering, backend and full-stack internship opportunities where I can learn from real systems and contribute to meaningful products. I also enjoy sharing what I learn and building tools that help other students.</p>
     <div className="actions"><Link href="/projects" className="button">Explore my projects →</Link><Link href="/contact" className="button secondary">Let's connect</Link></div>
   </section>
   </div></>;
 return journey?<VoyageChapter id="about" label="About me & skills" className="about-ocean-page" details={details}>{scene}</VoyageChapter>:<article className="about-ocean-page">{scene}{details}</article>;
}
