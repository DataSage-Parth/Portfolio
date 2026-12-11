"use client";
import {useEffect,useRef} from "react";

type Boat={slug:string;x:number;y:number};
type SceneReader={level:()=>number;selected:()=>string|null;boatTargets:()=>Boat[]};
type TextBounds={el:HTMLElement;x:number;y:number};
const TAU=Math.PI*2;
const clamp=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x));
const turn=(from:number,to:number)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));

export default function HarborLighthouse(){
 const ref=useRef<HTMLCanvasElement>(null);
 const distantRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current,distant=distantRef.current,stage=canvas?.parentElement;
  if(!canvas||!distant||!stage)return;
  const ctx=canvas.getContext("2d"),towerCtx=distant.getContext("2d");
  if(!ctx||!towerCtx)return;
  const scene=stage.querySelector<HTMLElement>(".scene-harbor");
  const heading=stage.querySelector<HTMLElement>(".harbor-heading");
  if(!scene||!heading)return;
  let width=0,height=0,dpr=1,sceneX=0,sceneY=0,sceneHeight=0,raf=0,visible=true,last=0,clock=0,angle=2.8;
  let initialized=false,previousSelected:string|null=null;
  let words:TextBounds[]=[];
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  const measure=()=>{
   const r=stage.getBoundingClientRect(),s=scene.getBoundingClientRect();
   initialized=false;width=r.width;height=r.height;sceneX=s.left-r.left;sceneY=s.top-r.top;sceneHeight=s.height;
   dpr=Math.min(window.devicePixelRatio||1,1.5);
   canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
   distant.width=canvas.width;distant.height=canvas.height;
   words=Array.from(heading.querySelectorAll<HTMLElement>("h1,p")).map(el=>{
    const b=el.getBoundingClientRect();return {el,x:b.left-r.left,y:b.top-r.top};
   });
  };
  const observer=new ResizeObserver(measure);observer.observe(stage);observer.observe(scene);observer.observe(heading);
  const visibility=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;last=0});
  visibility.observe(stage);measure();
  const path=(ctx:CanvasRenderingContext2D,points:number[][])=>{
   ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
  };
  const beam=(x:number,y:number,a:number,spread:number,length:number)=>{
   // Nested, low-opacity light cones soften the beam edges.
   for(const [scale,opacity] of [[1.65,.012],[1.2,.027],[1,.055],[.55,.055]]){
    const half=spread*scale;
    const g=ctx.createRadialGradient(x,y,3,x,y,length);
    g.addColorStop(0,`rgba(255,237,180,${opacity*1.7})`);
    g.addColorStop(.35,`rgba(255,244,212,${opacity})`);
    g.addColorStop(1,`rgba(255,247,222,${opacity*.35})`);
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,length,a-half,a+half);ctx.closePath();ctx.fill();
   }
  };
  const lighthouse=(x:number,y:number,base:number,w:number)=>{
   const ctx=towerCtx;
   const top=y+w*.34,bottom=Math.max(top+w*1.8,base);
   // Dark rocks meet the water, with a softly lit tapered stone tower.
   ctx.save();ctx.globalAlpha=.74;
   const rock=ctx.createLinearGradient(x,bottom-w*.4,x,bottom+w*.35);
   rock.addColorStop(0,"#39494a");rock.addColorStop(1,"#18272a");
   ctx.fillStyle=rock;
   path(ctx,[[x-w*.95,bottom+w*.16],[x-w*.8,bottom-w*.18],[x-w*.37,bottom-w*.28],[x+w*.12,bottom-w*.18],[x+w*.62,bottom-w*.27],[x+w*.92,bottom+w*.16]]);ctx.fill();
   path(ctx,[[x-w*.48,bottom],[x-w*.28,top],[x+w*.28,top],[x+w*.48,bottom]]);
   const stone=ctx.createLinearGradient(x-w*.5,0,x+w*.5,0);
   stone.addColorStop(0,"#677e7f");stone.addColorStop(.36,"#94a7a5");stone.addColorStop(1,"#4d6468");
   ctx.fillStyle=stone;ctx.fill();
   ctx.save();ctx.clip();
   ctx.fillStyle="#435456";
   const bodyH=bottom-top;
   for(const part of [.22,.57])ctx.fillRect(x-w,top+bodyH*part,w*2,bodyH*.16);
   ctx.strokeStyle="rgba(234,243,231,.24)";ctx.lineWidth=1;
   for(let k=1;k<9;k++){const yy=top+bodyH*k/9;ctx.beginPath();ctx.moveTo(x-w*.5,yy);ctx.lineTo(x+w*.5,yy);ctx.stroke()}
   ctx.restore();
   ctx.fillStyle="#19292d";
   ctx.fillRect(x-w*.075,bottom-bodyH*.18,w*.15,bodyH*.18);
   ctx.fillRect(x-w*.055,top+bodyH*.45,w*.11,w*.18);
   // Gallery, glass lantern and roof.
   ctx.fillStyle="#a6b4af";ctx.fillRect(x-w*.52,top-w*.045,w*1.04,w*.12);
   ctx.fillStyle="#34464a";ctx.fillRect(x-w*.43,y-w*.25,w*.86,w*.56);
   const glass=ctx.createLinearGradient(x-w*.42,y,x+w*.42,y);
   glass.addColorStop(0,"#b3a77a");glass.addColorStop(.5,"#fff2c1");glass.addColorStop(1,"#77775e");
   ctx.fillStyle=glass;ctx.fillRect(x-w*.34,y-w*.19,w*.68,w*.39);
   ctx.fillStyle="#253337";
   for(const v of [-.23,0,.23])ctx.fillRect(x+w*v-w*.02,y-w*.21,w*.04,w*.44);
   path(ctx,[[x-w*.56,y-w*.24],[x,y-w*.65],[x+w*.56,y-w*.24]]);ctx.fill();
   ctx.strokeStyle="#72817e";ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y-w*.65);ctx.lineTo(x,y-w*.77);ctx.stroke();
   const glow=ctx.createRadialGradient(x,y,1,x,y,w*.95);
   glow.addColorStop(0,"rgba(255,244,198,.95)");glow.addColorStop(.17,"rgba(255,225,144,.6)");glow.addColorStop(1,"rgba(255,235,175,0)");
   ctx.fillStyle=glow;ctx.fillRect(x-w,y-w,w*2,w*2);
   ctx.restore();
  };
  const frame=(now:number)=>{
   raf=requestAnimationFrame(frame);
   if(!visible||document.hidden||!width||!height){last=0;return}
   if(last&&now-last<32)return;
   const dt=last?Math.min(.09,(now-last)/1000):0;last=now;
   const reduced=preference.matches;
   const reader=(scene as HTMLElement&{__scene?:SceneReader}).__scene;
   const selected=reader?.selected?.()??null;
   if(reduced&&initialized&&selected===previousSelected&&dt>0)return;
   const target=selected?reader?.boatTargets?.().find(b=>b.slug===selected):undefined;
   previousSelected=selected;
   clock+=dt;
   const mobile=width<760,towerW=clamp(width*(mobile ? .095 : .052),30,72);
   // A small island on the distant, undisturbed horizon; foreground waves
   // and boats are rendered over it in their original water canvas.
   const x=width-(mobile?Math.max(29,width*.09):Math.max(65,width*.08));
   const base=sceneY+(reader?.level?.()??sceneHeight*.38)-Math.max(8,towerW*.17);
   const y=base-clamp(towerW*2.85,86,195);
   const idle=3.22+Math.sin(clock*.32)*1.22;
   const desired=target?Math.atan2(sceneY+target.y-y,sceneX+target.x-x):reduced?2.86:idle;
   if(!initialized||reduced){angle=desired;initialized=true}else angle+=turn(angle,desired)*(1-Math.exp(-dt*(target?9:2.6)));
   const spread=target ? .045 : .065,length=Math.hypot(width,height)*1.08;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
   towerCtx.setTransform(dpr,0,0,dpr,0,0);towerCtx.clearRect(0,0,width,height);
   lighthouse(x,y,base,towerW);
   beam(x,y,angle,spread,length);
   if(target){
    const bx=sceneX+target.x,by=sceneY+target.y;
    const strength=clamp(1-Math.abs(turn(angle,desired))/.4,0,1);
    const radius=mobile?30:49;
    const halo=ctx.createRadialGradient(bx,by,1,bx,by,radius);
    halo.addColorStop(0,`rgba(255,245,210,${strength*.12})`);
    halo.addColorStop(.35,`rgba(255,244,209,${strength*.055})`);
    halo.addColorStop(1,"rgba(255,244,209,0)");
    ctx.fillStyle=halo;ctx.fillRect(bx-radius,by-radius,radius*2,radius*2);
   }
   // The same beam angle colors only the glyphs, not their surrounding box.
   const start=((angle-spread*1.25+Math.PI/2)%TAU+TAU)%TAU*180/Math.PI;
   const span=spread*2.5*180/Math.PI;
   for(const {el,x:tx,y:ty} of words){
    el.style.setProperty("--lamp-x",`${x-tx}px`);
    el.style.setProperty("--lamp-y",`${y-ty}px`);
    el.style.setProperty("--lamp-angle",`${start}deg`);
    el.style.setProperty("--lamp-soft",`${span*.23}deg`);
    el.style.setProperty("--lamp-core",`${span*.77}deg`);
    el.style.setProperty("--lamp-end",`${span}deg`);
   }
   heading.classList.add("harbor-lit");
  };
  const reset=()=>{initialized=false;last=0};
  const onResize=()=>{measure();reset()};
  window.addEventListener("resize",onResize);preference.addEventListener("change",reset);
  raf=requestAnimationFrame(frame);
  return()=>{cancelAnimationFrame(raf);observer.disconnect();visibility.disconnect();window.removeEventListener("resize",onResize);preference.removeEventListener("change",reset);heading.classList.remove("harbor-lit")};
 },[]);
 return <><canvas ref={distantRef} className="harbor-lighthouse-distant" aria-hidden="true"/><canvas ref={ref} className="harbor-lighthouse" aria-hidden="true"/></>;
}
