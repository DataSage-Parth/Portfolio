export type ArchitectureData={problem:string;nodes:{id:string;label:string;description:string;decisions:{why:string;tradeoff:string;rebuild:string}}[];edges:{from:string;to:string;label:string}[];trace:string[];broke:string;rebuild:string;sources:string[]};
type Step={title:string;description:string;technology:string};
type Story={intro:string;steps:Step[];example:string;benefit:string};
const stories:Record<string,Story>={
 aftercompile:{
  intro:"A tool that reviews your application before you publish it. Everything happens on your own computer, without uploading or running your project.",
  steps:[
   {title:"Choose a project",description:"Give Aftercompile a project folder or ZIP file to inspect.",technology:"Python command-line tool"},
   {title:"Read the source code",description:"The tool reads the files and identifies the parts of the application it can check.",technology:"Local file reader"},
   {title:"Find potential problems",description:"Automated checks look for security risks, coding mistakes and deployment issues. Findings are based on evidence in the files.",technology:"Static audit engine"},
   {title:"Get an actionable report",description:"A local report explains what was found and suggests fixes. You can open it in your browser or share the exported files.",technology:"HTML, PDF & JSON"}
  ],
  example:"A developer scans an AI-built website before publishing it. Aftercompile flags a possible exposed secret and shows where to investigate and fix it.",
  benefit:"A practical pre-deployment review that keeps your source code private. It is not a security guarantee."
 },
 wayfinder:{
  intro:"A trekking management system that connects trekkers, staff and administrators. It brings bookings, availability and routine operations into one application.",
  steps:[
   {title:"Explore and request a trek",description:"Trekkers browse available trips and manage reservations. Staff and administrators have their own dashboards.",technology:"Vue.js"},
   {title:"Check the booking rules",description:"The server checks who is making the request, their permissions and the available places before accepting a reservation.",technology:"Flask API"},
   {title:"Keep the records in sync",description:"The database connects users, treks and bookings. Capacity updates help prevent accepting more reservations than a trek can hold.",technology:"SQLite & SQLAlchemy"},
   {title:"Keep daily operations moving",description:"Frequently requested data can be cached for faster access. Background workers handle reminders, reports and CSV exports.",technology:"Redis & Celery"}
  ],
  example:"A trekker requests a place on a trip. The server checks availability and saves the booking; staff and administrators can then manage it through their dashboards.",
  benefit:"One organized workflow for bookings, staff and routine administrative tasks."
 },
 vivavault:{
  intro:"A shared question library where students can prepare for vivas using experiences contributed by other students.",
  steps:[
   {title:"Find the right questions",description:"Students choose a subject, viva level or proctor and search for relevant questions.",technology:"Next.js"},
   {title:"Send the search",description:"The application turns those selections into a filtered database request instead of loading every question at once.",technology:"Supabase client"},
   {title:"Retrieve matching records",description:"The database stores contributed questions and their associated information, then returns the matching records.",technology:"PostgreSQL"},
   {title:"Read and learn",description:"Results appear as readable question cards, so students can browse relevant experiences and prepare for their viva.",technology:"React interface"}
  ],
  example:"A student preparing for MAD 1 Level 2 searches by subject and proctor ID to see relevant questions shared by other students.",
  benefit:"Makes scattered student experiences easier to find, without treating community reports as official exam questions."
 },
 careerdock:{
  intro:"A campus placement portal that connects students looking for jobs, companies hiring candidates and administrators overseeing recruitment.",
  steps:[
   {title:"Browse placement drives",description:"Students see recruitment opportunities, while companies create drives and administrators manage approvals.",technology:"Jinja & Bootstrap"},
   {title:"Validate the application",description:"When a student applies, the server checks their account, the application deadline and whether they have already applied.",technology:"Flask"},
   {title:"Save the application",description:"The application is linked to the correct student and recruitment drive in the database.",technology:"SQLAlchemy & SQLite"},
   {title:"Manage recruitment",description:"Companies review applicants and shortlist candidates. Administrators oversee drives and placement records.",technology:"Role-based dashboards"}
  ],
  example:"A student applies to an approved placement drive. Their application becomes available to the hiring company without creating a duplicate entry.",
  benefit:"Keeps recruitment information and application status in one place for all three roles."
 },
 "cynthia-gauntlet":{
  intro:"A battle decision-making program built for a constrained Pokémon simulation hackathon. It chooses legal actions using estimated outcomes rather than random moves.",
  steps:[
   {title:"Understand the battle",description:"The program reads the current battle situation, the available team members and legal actions.",technology:"Battle state"},
   {title:"Estimate what could happen",description:"It estimates damage, knockout opportunities and the risk of the opponent's response.",technology:"Damage estimation"},
   {title:"Compare the choices",description:"Each legal move or switch receives a score based on its expected benefit and risk to the team.",technology:"Python heuristic scoring"},
   {title:"Choose the best-scoring action",description:"The program returns the highest-scoring legal choice to the simulator and repeats the process on the next turn.",technology:"Action selection"}
  ],
  example:"If attacking could defeat the opponent but expose a valuable team member to too much risk, the program compares that option with a safer switch.",
  benefit:"Turns battle strategy into a repeatable decision process. Practice results are not a guarantee of tournament performance."
 },
 emp:{
  intro:"An examination management portal designed to organize exam slots, student bookings and academic records.",
  steps:[
   {title:"Find an examination slot",description:"Students browse available exams and choose a suitable slot from the portal.",technology:"Web interface"},
   {title:"Check eligibility and availability",description:"The server checks the student's role, booking window, remaining seats and existing bookings.",technology:"Flask"},
   {title:"Record the reservation",description:"The application creates the booking, updates available seats and records the relevant booking history.",technology:"SQLAlchemy & SQLite"},
   {title:"Manage examination records",description:"The stored information supports the examination workflow and allows authorized users to review relevant records.",technology:"Database-backed dashboards"}
  ],
  example:"A student selects an open exam slot. The server checks that the booking is allowed and saves the reservation against the available capacity.",
  benefit:"A central place for exam scheduling and reservations, reducing manual coordination."
 }
};
export default function Architecture({data,slug}:{data:ArchitectureData;slug:string}){
 const story=stories[slug];if(!story)return null;
 return <section className="case-architecture architecture-story" aria-label="How the project works">
  <p className="architecture-intro">{story.intro}</p>
  <h3 className="architecture-section-heading">How it works</h3>
  <ol className="architecture-steps">
   {story.steps.map((step,index)=><li key={step.title}><span className="architecture-number" aria-hidden="true">{String(index+1).padStart(2,"0")}</span><div className="architecture-step-copy"><h4>{step.title}</h4><p>{step.description}</p><span className="architecture-tech">{step.technology}</span></div></li>)}
  </ol>
  <div className="architecture-example"><h3>A real-world example</h3><p>{story.example}</p><h3>Why it matters</h3><p>{story.benefit}</p></div>
  <details className="architecture-technical"><summary>Technical details & source code</summary><div className="architecture-technical-content"><p>For readers who want to explore the implementation:</p><ul>{data.nodes.map(n=><li key={n.id}><strong>{n.label}:</strong> {n.description}</li>)}</ul><div className="architecture-source-links">{data.sources.map((source,index)=><a key={source} href={source} target="_blank" rel="noopener noreferrer">{index===0?"Project README":"Implementation source"} ↗</a>)}</div></div></details>
 </section>
}
