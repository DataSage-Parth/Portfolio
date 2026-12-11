import Link from "next/link";
import {projects,projectDate} from "./data";
export function ProjectCard({project:p}:{project:typeof projects[number]}){return <article className="project"><p className="eyebrow">{p.category} · Repo created {projectDate(p)}</p><h3><Link href={"/projects/"+p.slug}>{p.name}</Link></h3><p className="eyebrow">{p.collaboration} project · {p.deploymentStatus}</p><p>{p.description}</p><p className="outcome">{p.outcome}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><Link className="arrow" href={"/projects/"+p.slug}>View project →</Link></article>}
export function PageHeading({title,description}:{title:string,description:string}){return <div className="pageheading"><h1>{title}</h1><p>{description}</p></div>}
