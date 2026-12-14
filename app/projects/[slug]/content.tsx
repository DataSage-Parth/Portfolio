import a0 from "../../../data/architecture/aftercompile.json";
import a1 from "../../../data/architecture/wayfinder.json";
import a2 from "../../../data/architecture/vivavault.json";
import a3 from "../../../data/architecture/careerdock.json";
import a4 from "../../../data/architecture/cynthia-gauntlet.json";
import a5 from "../../../data/architecture/emp.json";
import Architecture,{type ArchitectureData} from "./architecture";
import CaseWater from "./case-water";
const architectures:Record<string,ArchitectureData>={"aftercompile":a0,"wayfinder":a1,"vivavault":a2,"careerdock":a3,"cynthia-gauntlet":a4,"emp":a5};
import {projects} from "../../data";import Link from "next/link";export default function CaseContent({slug}:{slug:string}){const p=projects.find(x=>x.slug===slug);if(!p)return null;const a=architectures[slug];return <article className="case-shell">
 <div className="wrap case-intro"><Link href="/projects">← All projects</Link><p className="eyebrow">{p.category}</p><h1>{p.name}</h1><p className="lead">{p.description}</p></div>
 <CaseWater repo={p.repo} live={p.live}
 overview={<><h2>Project overview</h2><p>{a.problem}</p><h3>What I built</h3><p>{p.details}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></>}
 architecture={<><h2>Architecture</h2><Architecture data={a} slug={slug}/></>}
 impact={<><h2>Results and engineering lessons</h2><p>{p.outcome}</p>{p.metrics.length>0&&<ul>{p.metrics.map(m=><li key={m.label}>{m.label}: {m.value} — {m.status}</li>)}</ul>}<h3>Documented limitations</h3><p>{a.broke}</p><h3>Proposed improvements</h3><p>{a.rebuild}</p></>}/>
 <div className="wrap case-next"><Link href="/projects">← Return to the harbor</Link><Link href={"/projects/"+projects[(projects.findIndex(x=>x.slug===slug)+1)%projects.length].slug}>Next project →</Link></div>
 </article>}
