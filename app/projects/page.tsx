import {projects} from "../data";
import {ProjectCard,PageHeading} from "../components";
import WaterScene from "../water";
export const metadata={title:"Projects",description:"Selected software, open-source and algorithmic projects — each one a boat in the harbor."};
export default function Page(){return <>
<div className="wrap"><PageHeading title="The Harbor" description="Every project is a boat. Drag one around, toss it into a wave, or click it to see what it is and open it. Your cursor pulls the tide."/></div>
<div className="fullbleed open-ocean projects-open-ocean"><WaterScene mode="harbor" className="projects-free-sea"/></div>
<div className="wrap"><h2 style={{marginTop:48}}>All projects</h2><div className="grid">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div>
</>}
