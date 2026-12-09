import fs from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
const read=p=>JSON.parse(fs.readFileSync(p,"utf8"));
const d=read("data/profile.json"),s=read("data/profile.schema.json"),ajv=new Ajv2020({allErrors:true});
function check(v,s){const test=ajv.compile(s);if(!test(v))throw Error(JSON.stringify(test.errors))}
check(d,s);
d.updatedAt=new Date().toISOString();
s.properties.updatedAt.pattern=String.raw`^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$`;
check(d,s);
if(new Set(d.projects.map(p=>p.slug)).size!==d.projects.length)throw Error("Duplicate slug");
fs.rmSync("public/api",{recursive:true,force:true});fs.mkdirSync("public/api/projects",{recursive:true});
const schemas={};const write=(p,v)=>fs.writeFileSync("public/api/"+p,JSON.stringify(v,null,2)+"\n");
function emit(p,k,v,shape){const spec={type:"object",required:["version","updatedAt",k],additionalProperties:false,properties:{version:s.properties.version,updatedAt:s.properties.updatedAt,[k]:shape}};const body={version:d.version,updatedAt:d.updatedAt,[k]:v};check(body,spec);write(p,body);schemas[p]=spec}
const p=s.properties;emit("me.json","profile",{...d.profile,skills:d.skills,community:d.community,contact:d.contact},{...p.profile,required:[...p.profile.required,"skills","community","contact"],properties:{...p.profile.properties,skills:p.skills,community:p.community,contact:p.contact}});emit("projects.json","projects",d.projects,p.projects);for(const x of d.projects)emit("projects/"+x.slug+".json","project",x,p.projects.items);emit("achievements.json","achievements",d.achievements,p.achievements);emit("stats.json","stats",d.stats,p.stats);write("resume.json",d);schemas["resume.json"]=s;const schemaSpec={type:"object",required:["version","updatedAt","schemas"],additionalProperties:false,properties:{version:s.properties.version,updatedAt:s.properties.updatedAt,schemas:{type:"object",additionalProperties:{type:"object"}}}};schemas["schema.json"]=schemaSpec;const catalog={version:d.version,updatedAt:d.updatedAt,schemas};check(catalog,schemaSpec);write("schema.json",catalog);console.log("Validated "+Object.keys(schemas).length+" endpoints");
