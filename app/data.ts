import data from "../data/profile.json";
// Public-facing copy never shows internal "[FILL: …]" placeholders (they stay in the JSON API source).
const clean=(s:string)=>s.replace(/;?\s*\[FILL:[^\]]*\]/g,"").trim();
export const profile={...data.profile,email:"parthsharma6182@gmail.com"};
export const projects=data.projects.map(p=>({...p,outcome:clean(p.outcome)}));
export const {achievements,skills,stats,community}=data;
