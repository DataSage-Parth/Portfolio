import {existsSync,readFileSync} from "node:fs";
import {join} from "node:path";
import Image from "next/image";

type DocumentKey="resume"|"singing";
type PreviewPage={file:string;width:number;height:number};
type PreviewManifest=Partial<Record<DocumentKey,PreviewPage[]>>;
const base=process.env.NEXT_PUBLIC_BASE_PATH||"";
export function documentUrl(filename:string){return base+"/"+encodeURIComponent(filename)}
export function hasDocument(filename:string){return existsSync(join(process.cwd(),"public",filename))}
export function previewPages(key:DocumentKey):PreviewPage[]{
 try{
  const manifest=JSON.parse(readFileSync(join(process.cwd(),"public","document-previews","manifest.json"),"utf8")) as PreviewManifest;
  return manifest[key]??[];
 }catch{return []}
}
export function DocumentPreview({pages,label,eager=true}:{pages:PreviewPage[];label:string;eager?:boolean}){
 return <div className="document-preview-pages">{pages.map((p,i)=><Image key={p.file} src={base+"/document-previews/"+p.file} alt={label+" — page "+(i+1)+" of "+pages.length} width={p.width} height={p.height} unoptimized loading={eager&&i===0?"eager":"lazy"} className="document-preview-image"/>)}</div>
}
