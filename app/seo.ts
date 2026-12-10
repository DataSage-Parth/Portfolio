import type {Metadata} from "next";
const site="https://datasage-parth.github.io/Portfolio/";
const image=site+"assets/og.png";
export function pageMetadata(title:string,description:string,path:string):Metadata{
 const fullTitle=title+" | Parth Sharma";
 return {title,description,alternates:{canonical:site+path},openGraph:{type:"website",title:fullTitle,description,url:site+path,images:[{url:image,width:1200,height:630,alt:"Parth Sharma — developer portfolio"}]},twitter:{card:"summary_large_image",title:fullTitle,description,images:[image]}};
}
