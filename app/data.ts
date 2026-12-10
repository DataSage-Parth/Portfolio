import data from "../data/profile.json";
// Public-facing copy never shows internal "[FILL: …]" placeholders.
const clean=(s:string)=>s.replace(/;?\s*\[FILL:[^\]]*\]/g,"").trim();
export const profile={...data.profile,email:"parthsharma6182@gmail.com"};
export const projects=data.projects.map(p=>({...p,outcome:clean(p.outcome)}));
export const {achievements,skills,stats,community}=data;

// TODO(owner): confirm solo/team role and actual development dates for each project.
// TODO(owner): add measured usage for Wayfinder (bookings/users) and EMP (exams/bookings).
// TODO(owner): optionally add Aftercompile downloads/stars, CareerDock placements/applications and VivaVault analytics evidence.
export const skillGroups=[{label:"Languages",items:["Python","JavaScript","TypeScript","SQL"]},{label:"Backend",items:["Flask","SQLAlchemy"]},{label:"Frontend",items:["Next.js","Vue.js"]},{label:"Data & Infra",items:["SQLite","PostgreSQL","Supabase","Redis","Celery","Git"]}].map(g=>({...g,items:g.items.filter(s=>skills.includes(s))}));
export const projectDate=(p:typeof projects[number])=>new Intl.DateTimeFormat("en",{month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(p.repositoryCreated));
