import Link from "next/link";

export default function SharkWindow(){
 return <div className="shark-window">
   <div className="shark-window-label"><span/> THE OCEAN WITHIN <span className="shark-window-index">01 / IDENTITY</span></div>
   <div className="shark-water-art" aria-hidden="true">
     <svg className="shark-ocean-svg" viewBox="0 0 900 480" preserveAspectRatio="xMidYMid slice" fill="none">
       <defs>
         <linearGradient id="depth" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#23494b"/><stop offset=".55" stopColor="#102c30"/><stop offset="1" stopColor="#07181d"/></linearGradient>
         <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c8fff2" stopOpacity=".22"/><stop offset="1" stopColor="#a0fff0" stopOpacity="0"/></linearGradient>
         <radialGradient id="ocean-light"><stop stopColor="#8fe2d4" stopOpacity=".23"/><stop offset="1" stopColor="#8fe2d4" stopOpacity="0"/></radialGradient>
       </defs>
       <rect width="900" height="480" fill="url(#depth)"/>
       <ellipse cx="400" cy="45" rx="430" ry="230" fill="url(#ocean-light)"/>
       <g className="story-rays"><path d="M100 0h55l180 480H165Z" fill="url(#ray)"/><path d="M285 0h34l30 480H205Z" fill="url(#ray)"/><path d="M540 0h60L510 480H340Z" fill="url(#ray)"/></g>
       <g stroke="#a7ece4" strokeOpacity=".2"><path d="M0 45Q160 17 320 42T640 38T960 35"/><path d="M0 58Q170 31 350 55T660 48T960 52"/></g>
       <g fill="#b4ece5" opacity=".34">{Array.from({length:30},(_,i)=><circle key={i} cx={(i*113+27)%900} cy={(i*67+43)%480} r={i%4===0?2:1}/>)}</g>
       <path d="M0 460Q85 425 160 458T320 451T485 464T680 449T900 458V480H0Z" fill="#07171b"/>
     </svg>
     <svg className="shark-swimmer" viewBox="0 0 460 260" aria-hidden="true">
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
     {[0,1,2,3,4].map(i=><svg key={i} className={"story-fish story-fish-"+i} viewBox="0 0 60 32"><path d="M16 16 1 4 1 28Z" fill="#638b93"/><ellipse cx="34" cy="16" rx="19" ry="9" fill="#a3c9ce"/><circle cx="46" cy="14" r="1.8" fill="#102a31"/></svg>)}
   </div>
   <div className="shark-cargo">
     <div className="shark-tether" aria-hidden="true"/>
     <article className="shark-card">
       <span className="eyebrow">The shark carries a story</span>
       <h2>Parth Sharma.</h2>
       <p>Developer. Student. Beach person.</p>
       <p>Calm in the current, focused on what matters. This shark is my metaphor for moving through a crowded field with my own direction.</p>
       <Link href="#why-water">Discover why water ↓</Link>
     </article>
   </div>
   <span className="shark-window-footer">A little ocean. A lot of meaning.</span>
 </div>
}
