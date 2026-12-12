import VoyageChapter from "../voyage-chapter";
import {projects} from "../data";
import {ProjectCard,PageHeading} from "../components";
import WaterScene from "../water";
import HarborLighthouse from "./harbor-lighthouse";
export const metadata={title:"Projects",description:"Selected software, open-source and algorithmic projects — each one a boat in the harbor."};
export default function ProjectsContent({journey=false}:{journey?:boolean}={}){
 const scene=<><section className="harbor-stage"><HarborLighthouse/><div className="wrap harbor-heading"><PageHeading title="The Harbor" description="Every project is a boat. Drag one around, toss it into a wave, or click it to see what it is and open it. Your cursor pulls the tide."/></div>
<div className="fullbleed open-ocean projects-open-ocean"><WaterScene mode="harbor" className="projects-free-sea"/></div></section></>;
 const details=<><div className="wrap"><h2 style={{marginTop:48}}>All projects</h2><div className="grid">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></>;
 return journey?<VoyageChapter id="projects" label="All projects" className="" details={details}>{scene}</VoyageChapter>:<>{scene}{details}</>;
}
