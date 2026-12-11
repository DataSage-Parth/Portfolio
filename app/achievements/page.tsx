import SailRedirect from "../sail/redirect";

export const metadata={title:"Achievements",description:"Milestones in software engineering and music.",robots:{index:false,follow:true}};

export default function Page(){return <SailRedirect to="achievements" label="Achievements"/>}
