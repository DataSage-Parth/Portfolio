import data from "../data/profile.json";
// Public-facing copy never shows internal "[FILL: …]" placeholders.
const clean=(s:string)=>s.replace(/;?\s*\[FILL:[^\]]*\]/g,"").trim();
export const profile={...data.profile,email:"parthsharma6182@gmail.com"};
export const projects=data.projects.map(p=>({...p,outcome:clean(p.outcome)}));
export const {achievements,skills,stats,community}=data;

// Project ownership and repository-date convention confirmed by the owner on Dec 11, 2026.
// TODO(owner): add production usage for Wayfinder, EMP and CareerDock only after deployment.
// TODO(owner): optionally add Aftercompile download counts or reproducible audit test results.
export const vivaMetrics=projects.find(p=>p.slug==="vivavault")!.metrics;
export const skillGroups=[{label:"Languages",items:["Python","JavaScript","TypeScript","SQL"]},{label:"Backend",items:["Flask","SQLAlchemy"]},{label:"Frontend",items:["Next.js","Vue.js"]},{label:"Data & Infra",items:["SQLite","PostgreSQL","Supabase","Redis","Celery","Git"]}].map(g=>({...g,items:g.items.filter(s=>skills.includes(s))}));
export const projectDate=(p:typeof projects[number])=>new Intl.DateTimeFormat("en",{month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(p.repositoryCreated));
