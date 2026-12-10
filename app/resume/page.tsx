import {pageMetadata} from "../seo";
import {projects} from "../data";
import PrintButton from "./print";
import {DocumentPreview,previewPages} from "../document-previews";
export const metadata=pageMetadata("Résumé","Preview and download Parth Sharma's original résumé, with education, skills, software projects and achievements.","resume/");
export default function Resume(){
 const pages=previewPages("resume");
 return <div className="wrap resume-preview-shell">
  <div className="resume-preview-heading"><div><p className="eyebrow">From the seabed / Résumé</p><h1>My résumé.</h1><p>Preview my résumé below. Download the original PDF whenever you're ready.</p></div><div className="actions resume-actions"><PrintButton/></div></div>
  {pages.length>0&&<DocumentPreview pages={pages} label="Parth Sharma résumé"/>}
  <article className={"resume-paper"+(pages.length?" resume-text-accessible":"")}><h1>PARTH SHARMA</h1><p>Bareilly, Uttar Pradesh, India | parthsharma6182@gmail.com</p><p>github.com/DataSage-Parth | linkedin.com/in/parth-sharma-ds1605</p><h2>EDUCATION</h2><p><strong>Indian Institute of Technology Madras</strong></p><p>BS in Data Science and Applications | 2024–2028 (expected) | Diploma level</p><h2>TECHNICAL SKILLS</h2><p>Python, SQL, JavaScript, TypeScript, Flask, Vue.js, Next.js, SQLAlchemy, Bootstrap, SQLite, PostgreSQL, Supabase, Redis, Celery, Git, REST APIs, JWT, static analysis</p><h2>PROJECTS</h2>{projects.slice(0,4).map(p=><div key={p.slug}><h3>{p.name} | {p.stack.join(", ")}</h3><p>{p.description}</p><p>{p.details}</p></div>)}<h2>HACKATHON &amp; ACHIEVEMENTS</h2><p>Runner-up, Cynthia’s Gauntlet Hackathon, Custodia, IIT Madras (2026): Python heuristic battle policy; 98.6% win rate across 2,000 practice simulations, not tournament results.</p><h2>COMMUNITY &amp; OTHER</h2><p>Datapocalypse: 100K+ YouTube views and approximately 1.4K subscribers.</p><p>First place, UNWIND 2026 Solo Singing, IIT Madras.</p></article></div>}
