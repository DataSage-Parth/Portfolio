import a0 from "../../../data/architecture/aftercompile.json";
import a1 from "../../../data/architecture/wayfinder.json";
import a2 from "../../../data/architecture/vivavault.json";
import a3 from "../../../data/architecture/careerdock.json";
import a4 from "../../../data/architecture/cynthia-gauntlet.json";
import a5 from "../../../data/architecture/emp.json";
import Architecture,{type ArchitectureData} from "./architecture";
import CaseWater from "./case-water";
const architectures:Record<string,ArchitectureData>={"aftercompile":a0,"wayfinder":a1,"vivavault":a2,"careerdock":a3,"cynthia-gauntlet":a4,"emp":a5};
import {projects,projectDate} from "../../data";import {notFound} from "next/navigation";import Link from "next/link";export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const project=projects.find(x=>x.slug===slug);return {title:project?.name??"Project",description:project?.description,alternates:{canonical:"https://datasage-parth.github.io/Portfolio/projects/"+slug+"/"},openGraph:{title:project?.name??"Project",description:project?.description,url:"https://datasage-parth.github.io/Portfolio/projects/"+slug+"/",images:["https://datasage-parth.github.io/Portfolio/assets/og.png"]},twitter:{card:"summary_large_image",title:project?.name,description:project?.description,images:["https://datasage-parth.github.io/Portfolio/assets/og.png"]}}}export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();const a=architectures[slug];return <article className="case-shell">
 <div className="wrap case-intro"><Link href="/#projects">← All projects</Link><p className="eyebrow">{p.category} · Repo created {projectDate(p)}</p><h1>{p.name}</h1><p className="lead">{p.description}</p>
 <section className="case-essential" aria-labelledby="case-essentials"><h2 id="case-essentials">What I built</h2><p>{a.problem}</p><p>{p.details}</p><p><strong>Role:</strong> {p.role} <small>(solo/team not confirmed)</small></p><h3>Technical stack</h3><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><h3>Result</h3><p>{p.outcome}</p>{p.metrics.length>0&&<ul>{p.metrics.map(m=><li key={m.label}>{m.label}: {m.value} — {m.status}</li>)}</ul>}<div className="actions"><a href={p.repo} className="button" target="_blank" rel="noopener noreferrer">GitHub ↗</a>{p.live&&<a href={p.live} className="button secondary" target="_blank" rel="noopener noreferrer">{p.slug==="aftercompile"?"PyPI":"Live site"} ↗</a>}</div></section></div>
 <CaseWater repo={p.repo} live={p.live} liveLabel={p.slug==="aftercompile"?"PyPI":"Live"}
 overview={<><h2>Project overview</h2><p>{a.problem}</p><h3>What I built</h3><p>{p.details}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></>}
 architecture={<><h2>Architecture</h2><Architecture data={a}/></>}
 impact={<><h2>Results and engineering lessons</h2><p>{p.outcome}</p>{p.metrics.length>0&&<ul>{p.metrics.map(m=><li key={m.label}>{m.label}: {m.value} — {m.status}</li>)}</ul>}<h3>Documented limitations</h3><p>{a.broke}</p><h3>Proposed improvements</h3><p>{a.rebuild}</p></>}/>
 <div className="wrap case-next"><Link href="/#projects">← Return to the harbor</Link><Link href={"/projects/"+projects[(projects.findIndex(x=>x.slug===slug)+1)%projects.length].slug}>Next project →</Link></div>
 </article>}
