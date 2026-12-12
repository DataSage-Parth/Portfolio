"use client";

import {useEffect,useRef} from "react";

export default function NavbarWater(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current,header=canvas?.parentElement;
  if(!canvas||!header)return;
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let w=0,h=0,dpr=1,raf=0,last=0,t=0,disposed=false;
  let pointerX=0,targetLift=0,lift=0;
  const fish=Array.from({length:7},(_,i)=>({
   phase:(i*.173+.06)%1,depth:.26+(i%3)*.24,direction:i%2?1:-1,
   speed:14+(i%4)*5,size:3.8+(i%3)*.8
  }));
  const surface=(x:number)=>h*.5+Math.sin(x*.015-t*1.8)*1.9+Math.sin(x*.036+t*1.1)*.8-lift*Math.exp(-(((x-pointerX)/70)**2));
  const trace=(offset:number)=>{
   ctx.beginPath();ctx.moveTo(0,surface(0)+offset);
   for(let x=6;x<w;x+=6)ctx.lineTo(x,surface(x)+offset);
   ctx.lineTo(w,surface(w)+offset);
  };
  const draw=()=>{
   if(!w||!h)return;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   // The dim rear layer and bright crest match the liquid title.
   trace(-2.5);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle="rgba(112,191,184,.14)";ctx.fill();
   trace(0);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();
   const gradient=ctx.createLinearGradient(0,h*.42,0,h);
   gradient.addColorStop(0,"rgba(99,179,173,.29)");gradient.addColorStop(1,"rgba(15,59,63,.66)");
   ctx.fillStyle=gradient;ctx.fill();
   // Clip the fish to the submerged part of the navbar.
   ctx.save();ctx.clip();
   for(const f of (w<760?fish.slice(0,5):fish)){
    const progress=((f.phase+(reduced.matches?0:t*f.speed/Math.max(1,w)))%1+1)%1;
    const x=f.direction>0?progress*(w+32)-16:w+16-progress*(w+32);
    const top=surface(x),depth=Math.max(0,h-top-9);
    const y=top+5+depth*f.depth+Math.sin(t*1.25+f.phase*10)*.8;
    const r=f.size;
    ctx.save();ctx.translate(x,y);ctx.scale(f.direction,1);
    ctx.fillStyle="rgba(191,232,229,.52)";
    ctx.beginPath();ctx.ellipse(0,0,r*1.35,r*.65,0,0,Math.PI*2);ctx.fill();
    const flick=reduced.matches?0:Math.sin(t*5+f.phase*20)*r*.17;
    ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(-r*2.05,-r*.68+flick);ctx.lineTo(-r*2.05,r*.68-flick);ctx.closePath();ctx.fill();
    ctx.fillStyle="rgba(13,47,50,.85)";ctx.beginPath();ctx.arc(r*.72,-r*.1,.65,0,Math.PI*2);ctx.fill();
    ctx.restore();
   }
   ctx.restore();
   trace(0);ctx.strokeStyle="rgba(201,251,244,.57)";ctx.lineWidth=1.1;ctx.stroke();
   trace(2);ctx.strokeStyle="rgba(151,225,217,.10)";ctx.lineWidth=2;ctx.stroke();
  };
  const loop=(now:number)=>{
   raf=0;
   if(disposed||reduced.matches||document.hidden)return;
   if(!last||now-last>=32){
    const dt=last?Math.min(.08,(now-last)/1000):.033;last=now;t+=dt;
    lift+=(targetLift-lift)*(1-Math.exp(-dt*8));draw();
   }
   raf=requestAnimationFrame(loop);
  };
  const stop=()=>{cancelAnimationFrame(raf);raf=0;last=0};
  const sync=()=>{
   stop();if(disposed)return;
   const r=header.getBoundingClientRect();w=r.width;h=r.height;
   if(!w||!h)return;
   dpr=Math.min(window.devicePixelRatio||1,1.5);
   canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
   if(reduced.matches){targetLift=lift=t=0}
   draw();
   if(!reduced.matches&&!document.hidden)raf=requestAnimationFrame(loop);
  };
  const move=(e:PointerEvent)=>{
   if(reduced.matches)return;
   const r=header.getBoundingClientRect();
   pointerX=e.clientX-r.left;targetLift=Math.min(5,Math.max(1,(h*.5-(e.clientY-r.top))*.16+2));
  };
  const leave=()=>{targetLift=0};
  const resize=new ResizeObserver(sync);resize.observe(header);
  reduced.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  header.addEventListener("pointermove",move,{passive:true});header.addEventListener("pointerdown",move,{passive:true});header.addEventListener("pointerleave",leave);header.addEventListener("pointerup",leave);header.addEventListener("pointercancel",leave);
  sync();
  return()=>{disposed=true;stop();resize.disconnect();reduced.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);header.removeEventListener("pointermove",move);header.removeEventListener("pointerdown",move);header.removeEventListener("pointerleave",leave);header.removeEventListener("pointerup",leave);header.removeEventListener("pointercancel",leave)};
 },[]);
 return <canvas className="navbar-water" ref={ref} aria-hidden="true"/>;
}
