import Sail from "./sail/sail";
import {HomePanel,ProjectsPanel,AboutPanel,AchievementsPanel,CommunityPanel,ContactPanel} from "./sail/panels";

export default function Home(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:"Parth Sharma",url:"https://datasage-parth.github.io/Portfolio/",affiliation:{"@type":"CollegeOrUniversity",name:"Indian Institute of Technology Madras"},sameAs:["https://github.com/DataSage-Parth","https://www.linkedin.com/in/parth-sharma-ds1605/","https://www.youtube.com/@Datapocalypse-01"]})}}/>
<Sail panels={{home:<HomePanel/>,projects:<ProjectsPanel/>,about:<AboutPanel/>,achievements:<AchievementsPanel/>,community:<CommunityPanel/>,contact:<ContactPanel/>}}/>
</>}
