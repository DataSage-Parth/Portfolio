"use client";
import {useState,useRef} from "react";import {projects} from "../data";
const base=process.env.NEXT_PUBLIC_BASE_PATH||"",origin="https://datasage-parth.github.io/Portfolio";
const endpoints=[["me","/me","Profile, skills and community"],["projects","/projects","Project index"],["project","/projects/{slug}","Individual project"],["achievements","/achievements","Awards"],["stats","/stats","Reported metrics and sources"]];
function Code({value,highlight=false}:{value:string,highlight?:boolean}){const [status,setStatus]=useState("");return <div className="api-code"><button onClick={async()=>{try{await navigator.clipboard.writeText(value);setStatus("Copied")}catch{setStatus("Select text to copy")}}}>Copy</button><span role="status">{status}</span><pre tabIndex={0}>{highlight?value.split(/("(?:\\.|[^"\\])*"|\b(?:true|false|null|\d+)\b)/g).map((v,i)=><span key={i} className={v.startsWith('"')?"api-string":/^(true|false|null|\d)/.test(v)?"api-number":""}>{v}</span>):value}</pre></div>}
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
type ResponseInfo={status:number;ms:number;bytes:number};
export default function Explorer(){
 const [id,setId]=useState("me"),[slug,setSlug]=useState(projects[0].slug),[result,setResult]=useState<unknown>(null),[status,setStatus]=useState(""),[busy,setBusy]=useState(false),[info,setInfo]=useState<ResponseInfo|null>(null),[language,setLanguage]=useState("curl");
 const seq=useRef(0),controller=useRef<AbortController|null>(null);
 const e=endpoints.find(x=>x[0]===id)!;
 const path="/api/"+(id==="project"?"projects/"+slug:id)+".json",url=origin+path;
 function reset(){seq.current++;controller.current?.abort();setResult(null);setInfo(null);setStatus("");setBusy(false)}
 async function run(){
  controller.current?.abort();const abort=new AbortController();controller.current=abort;const n=++seq.current;setBusy(true);setStatus("Loading…");setResult(null);setInfo(null);
  const start=performance.now();
  try{const r=await fetch(base+path,{signal:abort.signal});const raw=await r.text();const elapsed=performance.now()-start;if(n!==seq.current)return;setInfo({status:r.status,ms:Math.round(elapsed),bytes:new TextEncoder().encode(raw).byteLength});if(!r.ok)throw Error("HTTP "+r.status);const d:unknown=JSON.parse(raw);setResult(d);setStatus("JSON received")}
  catch(e){if(n===seq.current)setStatus(e instanceof Error?e.message:"Request failed")}
  finally{if(n===seq.current)setBusy(false)}
 }
 const example=language==="curl"?'curl "'+url+'"':'const response = await fetch("'+url+'");\nif (!response.ok) throw new Error("HTTP " + response.status);\nconst data = await response.json();\nconsole.log(data);';
 return <div className="api-layout"><aside aria-label="Endpoints"><h2>Endpoints</h2>{endpoints.map(x=><button key={x[0]} aria-pressed={id===x[0]} onClick={()=>{reset();setId(x[0])}}><b>GET</b> {x[1]}</button>)}<a href={base+"/api/resume.json"} download="Parth_Sharma_Resume.json">Download résumé JSON ↓</a><a href={base+"/api/schema.json"}>Endpoint schemas ↗</a></aside>
 <section className="api-detail"><div className="api-request-head"><div><h2><span className="api-method">GET</span> {e[1]}</h2><p>{e[2]}</p></div><button type="button" className="button api-run" disabled={busy} onClick={run}>{busy?"Loading…":"Try it ↗"}</button></div>
 {id==="project"&&<label className="api-project-select">Project <select value={slug} onChange={e=>{reset();setSlug(e.target.value)}}>{projects.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>}
 <div className="api-url"><code>{url}</code><a href={base+path}>Raw JSON ↗</a></div>
 <div className="api-example-head"><h3>Request example</h3><div className="api-language" aria-label="Example language">{["curl","fetch"].map(l=><button key={l} type="button" aria-pressed={language===l} onClick={()=>setLanguage(l)}>{l}</button>)}</div></div><Code key={path+language} value={example}/>
 <div className="api-response-meta" role="status" aria-live="polite">{info&&<><span className={info.status>=200&&info.status<300?"api-ok":"api-error"}>HTTP {info.status}</span><span>{info.ms} ms</span><span>{info.bytes.toLocaleString("en-US")} B decoded body</span></>}{status&&<span>{status}</span>}</div>
 {result!==null&&<div className="api-results"><section className="api-response-panel"><h3>JSON response</h3><Code key={path+JSON.stringify(result)} value={JSON.stringify(result,null,2)} highlight/></section><section className="api-response-panel"><h3>Human-readable response</h3><div className="api-human-scroll" tabIndex={0} role="region" aria-label="Human-readable response"><Human v={result}/></div></section></div>}
 </section></div>
}
