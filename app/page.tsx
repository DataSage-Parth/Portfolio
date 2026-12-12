import OceanVoyage from "./ocean-voyage";
import HomeContent from "./home-content";
import ProjectsContent from "./projects/content";
import AboutContent from "./about/content";
import AchievementsContent from "./achievements/content";
import CommunityContent from "./community/content";
import ContactContent from "./contact/content";
import VoyageOverlay from "./voyage-overlay";
import CaseContent from "./projects/[slug]/content";
import ResumeContent from "./resume/content";
import {projects} from "./data";
export default function Home(){
 const views=Object.fromEntries(projects.map(p=>["project:"+p.slug,{label:p.name,content:<CaseContent slug={p.slug}/>}]));
 return <><OceanVoyage><HomeContent journey/><AboutContent journey/><ProjectsContent journey/><CommunityContent journey/><AchievementsContent journey/><ContactContent journey/></OceanVoyage><VoyageOverlay views={{...views,resume:{label:"Résumé",content:<ResumeContent/>}}}/></>}

