import SailRedirect from "../sail/redirect";

export const metadata={title:"Projects",description:"Selected software, open-source and algorithmic projects.",robots:{index:false,follow:true}};

export default function Page(){return <SailRedirect to="projects" label="Projects"/>}
