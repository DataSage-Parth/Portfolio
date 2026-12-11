import Link from "next/link";
import WaterScene from "../water";

export default function SharkWindow(){
 return <>
   <div className="fullbleed open-ocean about-open-ocean">
     <WaterScene mode="case" className="about-free-sea">
       <div className="shark-window-label"><span aria-hidden="true"/> THE OCEAN WITHIN <span className="shark-window-index">01 / IDENTITY</span></div>
       <p className="open-sea-hint">Finding my own direction in a sea of possibilities.</p>
       <div className="free-shark-track" aria-hidden="true">
         <svg className="free-shark" viewBox="0 0 460 260" aria-hidden="true">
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
     </svg>
       </div>
     </WaterScene>
   </div>
   <article className="shark-card independent-story-card">
     <span className="eyebrow">About me / Finding my own current</span>
     <h2>Parth Sharma.</h2>
     <p>Developer. Student. Beach person.</p>
     <p>Calm in the current, focused on what matters. The shark is my metaphor for moving through a crowded field with my own direction.</p>
     <Link href="#why-water">Discover why water ↓</Link>
   </article>
 </>
}
