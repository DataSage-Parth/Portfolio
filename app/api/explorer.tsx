"use client";
import {useState,useRef,useEffect} from "react";
import type {KeyboardEvent,ReactNode} from "react";
import {projects} from "../data";
const base=process.env.NEXT_PUBLIC_BASE_PATH||"",origin="https://datasage-parth.github.io/Portfolio";
type RecordValue=Record<string,unknown>;
function isRecord(v:unknown):v is RecordValue{return v!==null&&typeof v==="object"&&!Array.isArray(v)}
function label(k:string){return k.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/^./,c=>c.toUpperCase())}
function Human({v}:{v:unknown}){
 if(Array.isArray(v)){
  if(!v.length)return <span className="muted">No entries</span>;
  if(v.every(x=>typeof x==="string"))return <div className="api-tags">{v.map((x,i)=><span key={i}>{x}</span>)}</div>;
  if(v.every(x=>isRecord(x)&&typeof x.label==="string"&&typeof x.url==="string"&&x.url.startsWith("https://")))return <div className="api-tags">{v.map((x,i)=><a key={i} href={String(x.url)}>{String(x.label)} ↗</a>)}</div>;
  return <div className="api-human-list">{v.map((x,i)=><div className="api-human-card" key={i}><Human v={x}/></div>)}</div>;
 }
 if(isRecord(v)){const title=typeof v.name==="string"?v.name:typeof v.title==="string"?v.title:undefined;return <div className="api-human-object">{title&&<h4>{title}</h4>}{Object.entries(v).filter(([k])=>!(title&&(k==="name"||k==="title"))).map(([k,x])=><div className="api-field" key={k}><div className="api-field-label">{label(k)}</div><Human v={x}/></div>)}</div>}
 if(typeof v==="string"&&v.startsWith("https://"))return <a href={v}>{v}</a>;
 return <span>{v===""||v===null?"Not available":String(v)}</span>
}

type Shape={type?:string;description?:string;properties?:Record<string,Shape>;items?:Shape};
function fields(s:Shape,p=""): {name:string;type:string;description:string}[]{return Object.entries(s.properties||{}).flatMap(([k,v])=>{const name=p+k;return [{name,type:v.type||"object",description:v.description||label(k)},...fields(v.items||v,name+(v.items?"[].":"."))]})}
function Tabs({id,labels,value,change,children}:{id:string;labels:string[];value:string;change:(v:string)=>void;children:ReactNode}){function key(e:KeyboardEvent<HTMLButtonElement>,i:number){let n=i;if(e.key==="ArrowRight")n=(i+1)%labels.length;else if(e.key==="ArrowLeft")n=(i+labels.length-1)%labels.length;else if(e.key==="Home")n=0;else if(e.key==="End")n=labels.length-1;else return;e.preventDefault();change(labels[n]);document.getElementById(id+"-"+n)?.focus()}return <><div role="tablist" aria-label={id} className="api-language">{labels.map((l,i)=><button type="button" role="tab" id={id+"-"+i} aria-selected={value===l} aria-controls={id+"-panel"} tabIndex={value===l?0:-1} key={l} onKeyDown={e=>key(e,i)} onClick={()=>change(l)}>{l}</button>)}</div><div role="tabpanel" id={id+"-panel"} aria-labelledby={id+"-"+labels.indexOf(value)} tabIndex={0}>{children}</div></>}
function Copy({value}:{value:string}){const [status,setStatus]=useState("");return <><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(value);setStatus("Copied")}catch{setStatus("Copy unavailable; select text")}}}>Copy</button><span role="status">{status}</span></>}
function Tree({v,name,depth=0}:{v:unknown;name?:string;depth?:number}){const key=name!==undefined?<span className="api-key">{JSON.stringify(name)}: </span>:null;if(v!==null&&typeof v==="object"){const a=Array.isArray(v),entries=Object.entries(v);return <details open={depth<2&&entries.length<12}><summary>{key}{a?"[":"{"} {entries.length} entries {a?"]":"}"}</summary><div className="api-tree-indent">{entries.map(([k,x])=><Tree key={k} name={a?undefined:k} v={x} depth={depth+1}/>)}</div></details>}return <div>{key}<span className={typeof v==="string"?"api-string":typeof v==="boolean"?"api-bool":"api-number"}>{JSON.stringify(v)}</span></div>}
type ResponseInfo={status:number;ms:number;bytes:number};
export const endpoints=[["me","/me","Profile, skills and community"],["projects","/projects","Project index"],["projects-slug","/projects/{slug}","Individual project"],["achievements","/achievements","Awards"],["stats","/stats","Reported metrics and sources"]];
function Endpoint({entry,schemas}:{entry:string[];schemas:Record<string,Shape>}){const [id]=entry;const [slug,setSlug]=useState(projects[0].slug),[result,setResult]=useState<unknown>(null),[status,setStatus]=useState(""),[busy,setBusy]=useState(false),[info,setInfo]=useState<ResponseInfo|null>(null),[language,setLanguage]=useState("curl"),[view,setView]=useState("JSON");const seq=useRef(0),controller=useRef<AbortController|null>(null);const path="/api/"+(id==="projects-slug"?"projects/"+slug:id)+".json",url=origin+path;
function reset(){seq.current++;controller.current?.abort();setResult(null);setInfo(null);setStatus("");setBusy(false)}
 async function run(){
  controller.current?.abort();const abort=new AbortController();controller.current=abort;const n=++seq.current;setBusy(true);setStatus("Loading…");setResult(null);setInfo(null);
  const start=performance.now();
  try{const r=await fetch(base+path,{signal:abort.signal});const raw=await r.text();const elapsed=performance.now()-start;if(n!==seq.current)return;setInfo({status:r.status,ms:Math.round(elapsed),bytes:new TextEncoder().encode(raw).byteLength});if(!r.ok)throw Error("HTTP "+r.status);const d:unknown=JSON.parse(raw);setResult(d);setStatus("JSON received")}
  catch(e){if(n===seq.current)setStatus(e instanceof Error?e.message:"Request failed")}
  finally{if(n===seq.current)setBusy(false)}
 }

const example=language==="curl"?'curl "'+url+'"':'const response = await fetch("'+url+'");\nif (!response.ok) throw new Error("HTTP " + response.status);\nconst data = await response.json();';
return <section id={id} className="api-endpoint"><div className="api-request-head"><div><h2><span className="api-method">GET</span> {entry[1]}</h2><p>{entry[2]}</p></div><button className="button api-run" type="button" disabled={busy} onClick={run}>{busy?"Loading…":"Try it"}</button></div>{id==="projects-slug"&&<><label>Project <select value={slug} onChange={e=>{reset();setSlug(e.target.value)}}>{projects.map(p=><option key={p.slug} value={p.slug}>{p.slug}</option>)}</select></label><details><summary>All project JSON links</summary>{projects.map(p=><p key={p.slug}><a href={base+"/api/projects/"+p.slug+".json"}>{p.slug}</a></p>)}</details></>}<div className="api-url"><code>{url}</code><a href={base+path}>Raw JSON ↗</a></div><Tabs id={id+"-request"} labels={["curl","fetch"]} value={language} change={setLanguage}><div className="api-code"><Copy key={example} value={example}/><pre>{example}</pre></div></Tabs><div role="status" aria-live="polite" className="api-response-meta">{info&&<><span>HTTP {info.status}</span><span>{info.ms} ms</span><span>{info.bytes} B decoded</span></>}{status&&<span>{status}</span>}</div>{result!==null&&<Tabs id={id+"-response"} labels={["JSON","Rendered view"]} value={view} change={setView}><div className="api-human-scroll api-response-body" tabIndex={0}>{view==="JSON"?<><Copy value={JSON.stringify(result,null,2)}/><Tree v={result}/></>:<Human v={result}/>}</div></Tabs>}<details className="api-fields" open><summary>Fields</summary><div className="api-table-scroll"><table><thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead><tbody>{fields(schemas[path.slice(5)]||{}).map(f=><tr key={f.name}><td><code>{f.name}</code></td><td>{f.type}</td><td>{f.description}</td></tr>)}</tbody></table></div></details></section>}
export default function Explorer({schemas}:{schemas:Record<string,Shape>}){return <div className="api-layout"><aside aria-label="Endpoints"><h2>Endpoints</h2>{endpoints.map(e=><a key={e[0]} href={"#"+e[0]}><b>GET</b> {e[1]}</a>)}<a href={base+"/api/resume.json"} download>Download résumé JSON</a><a href={base+"/api/schema.json"}>Endpoint schemas</a></aside><div className="api-detail">{endpoints.map(e=><Endpoint key={e[0]} entry={e} schemas={schemas}/>)}</div></div>}
