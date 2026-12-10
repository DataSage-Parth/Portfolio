import Link from "next/link";
function AwardMark({singing}:{singing:boolean}){
 return <svg viewBox="0 0 80 80" width="74" height="74" fill="none" aria-hidden="true">
  <path d="m22 42-7 32 15-7 10 8 4-27M58 42l7 32-15-7-10 8-4-27" fill="currentColor" opacity=".48"/>
  <circle cx="40" cy="32" r="27" fill="currentColor" opacity=".19"/>
  <circle cx="40" cy="32" r="24" stroke="currentColor" strokeWidth="2"/>
  <circle cx="40" cy="32" r="19" stroke="currentColor" strokeOpacity=".5"/>
  {singing?<g stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"><rect x="35" y="17" width="10" height="20" rx="5"/><path d="M30 31v2a10 10 0 0 0 20 0v-2M40 43v6m-6 0h12"/></g>:<g stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M32 21h16v8a8 8 0 0 1-16 0zM32 24h-5v3a7 7 0 0 0 7 7m14-10h5v3a7 7 0 0 1-7 7M40 37v7m-7 1h14"/></g>}
 </svg>
}

export function SailShark(){return <div className="free-shark-track sail-shark" aria-hidden="true"><svg className="free-shark" viewBox="0 0 460 260" aria-hidden="true">
       <defs>
         <linearGradient id="shark-body" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#739da3"/><stop offset=".36" stopColor="#365963"/><stop offset=".67" stopColor="#25414b"/><stop offset="1" stopColor="#a5c4c7"/></linearGradient>
         <linearGradient id="shark-fin" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#648a94"/><stop offset="1" stopColor="#1b3641"/></linearGradient>
       </defs>
       <g className="shark-tail" fill="url(#shark-fin)" stroke="#a2c8c9" strokeOpacity=".35"><path d="M101 125Q64 105 23 36Q13 78 55 127Q30 154 17 198Q67 181 102 144Z"/></g>
       <path d="M177 91Q200 52 226 23Q234 62 269 88Z" fill="url(#shark-fin)" stroke="#a2c8c9" strokeOpacity=".4"/>
       <path d="M104 117C157 85 218 75 283 85C345 94 400 111 426 130Q436 137 426 146C391 166 320 181 251 177C190 173 135 156 99 141Q88 130 104 117Z" fill="url(#shark-body)" stroke="#a9d3d1" strokeOpacity=".5"/>
       <path d="M126 145Q203 153 264 150T425 141Q392 165 321 176Q213 187 126 145Z" fill="#b1d1d0" opacity=".8"/>
       <path d="M246 152Q236 190 204 225Q267 215 303 165Z" fill="url(#shark-fin)" stroke="#a4c7c9" strokeOpacity=".5"/>
       <path d="M153 151Q143 172 128 180Q160 183 179 158" fill="#294852"/>
       <path d="M345 117Q348 130 342 142M355 118Q358 131 352 143M365 120Q368 133 362 144" stroke="#142e38" strokeWidth="2.4" strokeLinecap="round"/>
       <circle cx="399" cy="126" r="4.7" fill="#09171d"/><circle cx="400" cy="124.5" r="1.3" fill="#efffff"/>
       <path d="M386 145Q409 151 426 143" stroke="#142b35" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
       <path d="M117 115Q237 73 360 105" stroke="#c9f4ed" strokeOpacity=".4" strokeWidth="2" fill="none" strokeLinecap="round"/>
     </svg></div>}
export function SailAwards(){return <div className="case-floats sail-awards" aria-label="Floating awards">{[false,true].map(singing=><div className="case-float" key={String(singing)} data-sail-float><a className={"case-float-control achievement-buoy "+(singing?"achievement-gold":"achievement-silver")} href={singing?"#sail-singing-result":"#sail-hackathon-result"} data-sail-local-target={singing?"sail-singing-result":"sail-hackathon-result"}><AwardMark singing={singing}/><strong>{singing?"First place":"Runner-up"}</strong><small>{singing?"Solo singing":"Hackathon"}</small></a></div>)}</div>}
export function SailCommunity(){return <div className="case-floats community-floats sail-community-floats" aria-label="Floating community links">{[{name:"Datapocalypse",url:"https://www.youtube.com/@Datapocalypse-01",mark:"▶"},{name:"VivaVault",url:"https://vivavault.vercel.app/",mark:"◇"}].map(c=><div className="case-float" key={c.name} data-sail-float><a href={c.url} className="case-float-control community-buoy"><span aria-hidden="true" className="sail-buoy-mark">{c.mark}</span><strong>{c.name}</strong><small>Explore ↗</small></a></div>)}</div>}
export function SailResumeRock(){return <Link prefetch={false} href="/resume" className="resume-rock sail-resume-rock" aria-label="Read my résumé"><svg aria-hidden="true" className="resume-rock-art" viewBox="0 0 240 112" preserveAspectRatio="none">
           <defs>
             <linearGradient id="contact-rock" x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#849496"/><stop offset=".42" stopColor="#455b60"/><stop offset="1" stopColor="#1d2d32"/></linearGradient>
             <linearGradient id="contact-rock-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#637f80"/><stop offset="1" stopColor="#263c40"/></linearGradient>
           </defs>
           <path d="M6 100 13 72 39 47 63 15 102 7 153 11 189 29 225 58 234 92 216 105 27 109Z" fill="url(#contact-rock)" stroke="#9bb3b1" strokeOpacity=".65" strokeWidth="1.5"/>
           <path d="m39 47 40 4 23-44-39 8Z M153 11l-14 35 50-17Z M189 29l-24 50 60-21Z" fill="#a3b7b6" opacity=".18"/>
           <path d="M39 47 79 51 102 7 139 46 153 11 189 29 165 79 225 58 234 92 216 105 27 109 13 72Z" fill="url(#contact-rock-face)" opacity=".62"/>
           <path d="m13 72 26-25 40 4m60-5 26 33 60-21M79 51 67 94m98-15 25 26" stroke="#c0dad4" strokeOpacity=".17" fill="none"/>
           <path d="M21 92Q35 86 48 91M190 99Q206 90 220 96" stroke="#8bb58d" strokeOpacity=".65" strokeWidth="4" strokeLinecap="round"/>
         </svg><span className="resume-rock-copy"><strong>Résumé</strong><small>Preview ↗</small></span></Link>}
