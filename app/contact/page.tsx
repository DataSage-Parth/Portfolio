import SailRedirect from "../sail/redirect";

export const metadata={title:"Contact",description:"Connect with Parth Sharma for internships, collaborations and software engineering conversations.",robots:{index:false,follow:true}};

export default function Page(){return <SailRedirect to="contact" label="Contact"/>}
