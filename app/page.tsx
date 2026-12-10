import {pageMetadata} from "./seo";
import SailShell from "./sail-shell";
import {SailShark,SailAwards,SailCommunity,SailResumeRock} from "./sail-decorations";
import {HomePanel,ProjectsPanel,AboutPanel,AchievementsPanel,CommunityPanel,ContactPanel} from "./sail-panels";
export const metadata=pageMetadata("Developer Portfolio","IIT Madras student building developer tools, full-stack software and learning platforms; open to software engineering internships.","");
export default function Home(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:"Parth Sharma",url:"https://datasage-parth.github.io/Portfolio/",affiliation:{"@type":"CollegeOrUniversity",name:"Indian Institute of Technology Madras"},sameAs:["https://github.com/DataSage-Parth","https://www.linkedin.com/in/parth-sharma-ds1605/","https://www.youtube.com/@Datapocalypse-01"]})}}/>

<script dangerouslySetInnerHTML={{__html:'try{if(CSS.supports("scroll-snap-type","x mandatory")&&document.createElement("canvas").getContext("2d")){document.documentElement.dataset.sailEnabled="true";setTimeout(function(){if(!document.querySelector(".sail-shell[data-ready=true]"))delete document.documentElement.dataset.sailEnabled},5000)}}catch(e){}'}}/>
<SailShell decorations={{about:<SailShark/>,achievements:<SailAwards/>,community:<SailCommunity/>,contact:<SailResumeRock/>}} panels={[<HomePanel key="home"/>,<ProjectsPanel key="projects"/>,<AboutPanel key="about"/>,<AchievementsPanel key="achievements"/>,<CommunityPanel key="community"/>,<ContactPanel key="contact"/>]}/>
</>}
