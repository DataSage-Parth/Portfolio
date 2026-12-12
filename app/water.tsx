"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import Link from "next/link";
import Matter from "matter-js";
import {projects} from "./data";
import {sectionBuoys,drawSectionMark} from "./section-buoys";
import {marks,accents,shortNames,realLogos} from "./marks";
import {tiltGravity,accelerometerGravity,waterRest,windowMotion,type WindowSample} from "./ocean-motion";
import {beginSeamFrame,chapterOrder,joinSurface,publishEdges,seamAmbient,seamDisplacement} from "./ocean-seams";

/**
 * WaterScene — a self-contained 2D water world.
 *  - Water surface: row of spring columns (wave equation) + ambient swell
 *  - Cursor attraction: hovering above the water pulls a mound of water (and droplets) toward the pointer
 *  - Projects: physics bodies (Matter.js) with buoyancy. "hero" = floating logo buoys, "harbor" = sailboats
 *  - Title: letters of the name are drawn as glass, filled with live water that reacts to the same waves
 *  - Grab / throw anything, click to open details
 */

type Mode="hero"|"harbor"|"case";
type Item={slug:string;label:string;body:Matter.Body;w:number;h:number;r:number;sail:number;accent:string;img:HTMLImageElement|null;hover:number;prevFrac:number};
type Particle={x:number;y:number;vx:number;vy:number;life:number;r:number};

const FONT='"Inter","Segoe UI",system-ui,-apple-system,Arial,sans-serif';
const clamp=(v:number,a:number,b:number)=>v<a?a:v>b?b:v;
const NAVY="#101114";
const BASE=process.env.NEXT_PUBLIC_BASE_PATH||"";
// Ask at most once per loaded site session on browsers requiring a gesture.
let motionPermissionRequested=false;

export default function WaterScene({mode,title,children,className=""}:{mode:Mode;title?:string;children?:ReactNode;className?:string}){
  const wrap=useRef<HTMLDivElement>(null);
  const cv=useRef<HTMLCanvasElement>(null);
  const [sel,setSel]=useState<string|null>(null);
  const selRef=useRef<string|null>(null);
  selRef.current=sel;
  const selected=mode==="harbor"?projects.find(p=>p.slug===sel)||null:null;

  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setSel(null)};
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  },[]);

  useEffect(()=>{
    const wrapEl=wrap.current,canvas=cv.current;
    if(!wrapEl||!canvas)return;
    const ctx=canvas.getContext("2d");
    if(!ctx)return;
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero=mode==="hero",caseScene=mode==="case";
    const voyage=wrapEl.closest<HTMLElement>(".ocean-voyage");
    const chapter=wrapEl.closest<HTMLElement>("[data-voyage-chapter]");
    const chapterIndex=chapterOrder.indexOf(chapter?.dataset.voyageChapter||"");
    let horizontalVoyage=false,frameTime=0,fall=0,scrollCurrent=0,seamLeft=0,seamRight=0,edgeLeft=0,edgeRight=0;
    const {Engine,Bodies,Body,Composite}=Matter;
    const engine=Engine.create({gravity:{x:0,y:1,scale:0.001}});

    const STEP=6;
    let W=0,H=0,dpr=1,level=0,N=0,t=0,acc=0,last=performance.now(),raf=0,visible=true,disposed=false;
    let hg=new Float32Array(0),vl=new Float32Array(0),ld=new Float32Array(0),rd=new Float32Array(0);
    const ptr={x:-9999,y:-9999,vx:0,vy:0,active:false,touch:false};
    let items:Item[]=[];
    let walls:Matter.Body[]=[];
    const parts:Particle[]=[];
    let drag:{it:Item;ox:number;oy:number;sx:number;sy:number;t0:number;moved:number}|null=null;
    let hover:Item|null=null;
    let clickedBuoy="",clickedUntil=0,resumeTimer=0;
    let waveCenter=0,waveStrength=0,waveDirection=1;

    // Motion is local to this browser; no sensor samples leave the page.
    let phoneTilt=0,gravityX=0,windowX=0,windowY=0,caseDrift=0;
    let lastWindow:WindowSample|null=null;
    let tiltEnabled=false,hasOrientation=false;
    let lastMotion=0;
    let motionSource:"none"|"orientation"|"accelerometer"="none";
    const mobile=navigator.maxTouchPoints>0||window.matchMedia("(any-pointer: coarse)").matches;
    type PermissionConstructor={requestPermission?:()=>Promise<string>};
    const orientationCtor=window.DeviceOrientationEvent as (typeof DeviceOrientationEvent & PermissionConstructor)|undefined;
    const motionCtor=window.DeviceMotionEvent as (typeof DeviceMotionEvent & PermissionConstructor)|undefined;
    const sensorAvailable=!!orientationCtor||!!motionCtor;
    const screenAngle=()=>window.screen.orientation?.angle??(typeof window.orientation==="number"?window.orientation:0);
    const receiveTilt=(value:number,source:"orientation"|"accelerometer")=>{
      if(!tiltEnabled||disposed||!Number.isFinite(value))return;
      // Accelerometer data is direct gravity input; orientation is a fallback.
      phoneTilt=hasOrientation?phoneTilt*.72+value*.28:value;
      motionSource=source;
      hasOrientation=true;
    };
    const onOrientation=(e:DeviceOrientationEvent)=>{
      if(!tiltEnabled||disposed||e.beta===null||e.gamma===null||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
      if(lastMotion&&performance.now()-lastMotion<900)return;
      receiveTilt(tiltGravity(e.beta,e.gamma,screenAngle()),"orientation");
    };
    const onMotion=(e:DeviceMotionEvent)=>{
      if(!tiltEnabled||disposed)return;
      const v=e.accelerationIncludingGravity;
      if(!v||v.x===null||v.y===null||v.z===null)return;
      const g=accelerometerGravity(v.x,v.y,v.z,screenAngle());
      if(g===null)return;
      lastMotion=performance.now();
      receiveTilt(g,"accelerometer");
    };
    const stopTilt=()=>{
      tiltEnabled=false;phoneTilt=0;hasOrientation=false;lastMotion=0;motionSource="none";
      window.removeEventListener("deviceorientation",onOrientation);
      window.removeEventListener("deviceorientationabsolute",onOrientation);
      window.removeEventListener("devicemotion",onMotion);
    };
    const startTilt=()=>{
      if(tiltEnabled)return;
      tiltEnabled=true;
      window.addEventListener("deviceorientation",onOrientation,{passive:true});
      window.addEventListener("deviceorientationabsolute",onOrientation,{passive:true});
      window.addEventListener("devicemotion",onMotion,{passive:true});
    };
    const needsPermission=typeof orientationCtor?.requestPermission==="function"||typeof motionCtor?.requestPermission==="function";
    const requestMotionOnInteraction=()=>{
      if(disposed||hasOrientation||motionPermissionRequested||!needsPermission)return;
      motionPermissionRequested=true;
      // Permission-gated browsers require an actual user gesture. Keep the
      // page free of controls; the native prompt can appear on first interaction.
      const requests:Promise<string>[]=[];
      try{
        if(orientationCtor?.requestPermission)requests.push(orientationCtor.requestPermission());
        if(motionCtor?.requestPermission)requests.push(motionCtor.requestPermission());
      }catch{return}
      void Promise.allSettled(requests).then(results=>{
        if(!disposed&&results.some(r=>r.status==="fulfilled"&&r.value==="granted"))startTilt();
      });
    };
    if(mobile&&!reduce&&sensorAvailable){
      startTilt();
      if(needsPermission)wrapEl.addEventListener("click",requestMotionOnInteraction,{once:true});
    }
    const onVisibility=()=>{
      lastWindow=null;windowX=0;windowY=0;
      if(!document.hidden){last=performance.now();acc=0}
    };
    document.addEventListener("visibilitychange",onVisibility);

    const bubbles=Array.from({length:reduce?6:24},()=>({x:Math.random(),y:Math.random(),s:.25+Math.random()*.8,r:1+Math.random()*2.6,p:Math.random()*6}));
    const fish=Array.from({length:reduce?4:hero?9:13},(_,i)=>({nx:Math.random(),d:.12+Math.random()*.78,dir:Math.random()<.5?-1:1,sp:.35+Math.random()*.75,size:7+Math.random()*9,hue:i%3,p:Math.random()*6,vx:0}));
    const weeds=[.05,.11,.2,.36,.52,.66,.8,.9,.96].map((x,i)=>({x,h:50+((i*37)%60),p:i*1.7}));
    const FISH_COL=["#a7d3e5","#e0e9e5","#8db9cc"];

    // ── water helpers
    const surfH=(x:number)=>{const f=clamp(x/STEP,0,N-1.001);const i=f|0,a=f-i;return hg[i]*(1-a)+hg[i+1]*a};
    const amb=(x:number)=>Math.sin(x*.011+t*1.3)*3+Math.sin(x*.027-t*.8)*1.8;
    const surf=(x:number)=>{
      const local=surfH(x)+amb(x);
      if(!voyage||!horizontalVoyage||chapterIndex<0)return level+local;
      // One world-space swell crosses both sides of every canvas seam.
      const joined=joinSurface(x,W,chapterIndex,local,seamLeft,seamRight);
      if(waveStrength<=0)return level+joined;
      const distance=(chapterIndex*W+clamp(x,0,W)-waveCenter)/Math.max(1,W);
      const crest=Math.exp(-((distance/.18)**2));
      const trough=Math.exp(-(((distance+waveDirection*.26)/.23)**2));
      return level+joined+H*waveStrength*(-.27*crest+.065*trough);

    };
    const disturb=(x:number,amount:number,half:number)=>{
      const i0=Math.max(1,Math.floor((x-half)/STEP)),i1=Math.min(N-2,Math.ceil((x+half)/STEP));
      for(let i=i0;i<=i1;i++){const d=(i*STEP-x)/half;vl[i]+=amount*Math.max(0,1-d*d)}
    };
    const spawn=(x:number,y:number,vx:number,vy:number,n:number)=>{
      if(reduce)return;
      for(let k=0;k<n&&parts.length<320;k++)parts.push({x:x+(Math.random()-.5)*10,y,vx:vx+(Math.random()-.5)*3,vy:vy*(.5+Math.random()*.7),life:120+Math.random()*80,r:1+Math.random()*2.4});
    };

    // ── title (water-filled letters)
    // Paint a live wave texture into the actual glyphs using CanvasPattern.
    // No SVG fragment URLs or alpha-mask compositing are required.
    const texture=document.createElement("canvas");
    const T={lines:[title||""],size:0,lh:0,w:0,h:0,cx:0,cy:0,texture,tc:texture.getContext("2d")};
    const heroPrompt=hero?wrapEl.querySelector<HTMLElement>(".hero-prompt"):null;
    const heroSub=hero?wrapEl.querySelector<HTMLElement>(".hero-sub"):null;
    const layoutTitle=()=>{
      if(!title)return;
      const narrow=W<720;
      T.lines=narrow?title.split(" "):[title];
      ctx.font=`900 100px ${FONT}`;
      const wmax=Math.max(...T.lines.map(l=>ctx.measureText(l).width))/100;
      const rowRatio=narrow?.96:1;
      const heightRatio=rowRatio*T.lines.length+.3;
      const promptHeight=heroPrompt?.offsetHeight??0;
      const minTop=heroPrompt?18+promptHeight+16:0;
      wrapEl.style.setProperty("--hero-prompt-height",promptHeight+"px");
      // Reserve the measured banner space, including its wrapped mobile text.
      // On narrow screens also keep the description above the floating buoys.
      const buoyRadius=clamp(W/(W<520?17:19),22,52);
      const reserveBuoySpace=(narrow||horizontalVoyage)&&heroSub;
      const available=reserveBuoySpace&&heroSub
        ?Math.max(40*heightRatio,level-buoyRadius-(horizontalVoyage?10:38)-heroSub.offsetHeight-12-minTop)
        :Infinity;
      T.size=Math.max(40,Math.min((W*.9)/wmax,H*(narrow?.18:.27),210,available/heightRatio));
      T.lh=T.size*rowRatio;
      T.w=Math.ceil(wmax*T.size)+20;
      T.h=Math.ceil(T.lh*T.lines.length+T.size*.3);
      T.cx=W/2;
      T.cy=Math.max(H*(narrow?.25:.325),minTop+T.h/2);
      if(reserveBuoySpace&&heroSub){
        const maxCenter=level-buoyRadius-(horizontalVoyage?10:38)-heroSub.offsetHeight-12-T.h/2;
        T.cy=Math.max(minTop+T.h/2,Math.min(T.cy,maxCenter));
      }
      texture.width=Math.ceil(T.w*dpr);
      texture.height=Math.ceil(T.h*dpr);
      wrapEl.style.setProperty("--name-top",(T.cy-T.h/2)+"px");
      wrapEl.style.setProperty("--name-bottom",(T.cy+T.h/2)+"px");
      wrapEl.style.setProperty("--water-line",level+"px");
    };

    // ── build physics world
    const buildWorld=(first:boolean,previousW=W,previousH=H)=>{
      const prev=items.map(it=>({slug:it.slug,rx:it.body.position.x/(previousW||1),ry:it.body.position.y/(previousH||1)}));
      Composite.clear(engine.world,false);
      walls=[
        Bodies.rectangle(W/2,H+30,W*3,60,{isStatic:true}),
        Bodies.rectangle(-30,H/2,60,H*8,{isStatic:true}),
        Bodies.rectangle(W+30,H/2,60,H*8,{isStatic:true}),
        Bodies.rectangle(W/2,-2200,W*3,60,{isStatic:true}),
      ];
      const sceneProjects=caseScene?[]:hero?sectionBuoys:projects;
      const n=sceneProjects.length;
      const r=clamp(W/(W<520?17:19),22,52);
      const bw=clamp(W/7.4,W<520?58:94,152);
      const old=new Map(items.map(i=>[i.slug,i]));
      items=sceneProjects.map((p,i)=>{
        const pr=prev.find(q=>q.slug===p.slug);
        let x=(i+.5)/n*W+(Math.random()-.5)*20,y=hero?(reduce?level-r:-100-i*95):level-60;
        if(!first&&pr){x=pr.rx*W;y=pr.ry*H}
        if(first&&!hero&&!reduce)y=-80-i*70;
        const common={restitution:.22,friction:.05,frictionAir:.02,label:p.slug};
        const body=hero
          ?Bodies.circle(x,y,r,{...common,density:.0009})
          :Bodies.rectangle(x,y,bw,bw*.3,{...common,density:.001,chamfer:{radius:bw*.08}});
        const img=old.get(p.slug)?.img??null;
        return {slug:p.slug,label:hero?p.name:shortNames[p.slug]||p.name,body,w:hero?r*2:bw,h:hero?r*2:bw*.3,r,sail:bw*.66,accent:accents[p.slug]||"#ffffff",img,hover:0,prevFrac:0};
      });
      Composite.add(engine.world,[...walls,...items.map(i=>i.body)]);
    };
    const loadLogos=()=>{
      items.forEach(it=>{
        if(hero||it.img||!realLogos.includes(it.slug))return;
        const im=new Image();
        im.onload=()=>{it.img=im};
        im.src=`${BASE}/logos/${it.slug}.png`;
      });
    };

    const resize=()=>{
      const r=wrapEl.getBoundingClientRect();
      const nw=Math.max(300,r.width),nh=Math.max(280,r.height);
      const first=W===0,previousW=W,previousH=H;
      const nextHorizontal=!!voyage&&window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)").matches;
      const nextDpr=Math.min(2,window.devicePixelRatio||1,voyage?Math.sqrt(2800000/(nw*nh)):Infinity);
      if(!first&&Math.abs(nw-W)<.5&&Math.abs(nh-H)<.5&&nextDpr===dpr&&nextHorizontal===horizontalVoyage)return;
      horizontalVoyage=nextHorizontal;
      W=nw;H=nh;dpr=nextDpr;
      canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);
      level=H*(horizontalVoyage ? .66 : caseScene ? .56 : hero ? (W<720 ? .73 : .71) : voyage ? .56 : .38);
      wrapEl.style.setProperty("--water-line",level+"px");
      const nn=Math.ceil(W/STEP)+2;
      if(nn!==N){
        const oldH=hg,oldV=vl,oldN=N;
        N=nn;hg=new Float32Array(N);vl=new Float32Array(N);ld=new Float32Array(N);rd=new Float32Array(N);
        if(oldN>1)for(let i=0;i<N;i++){
          const p=i/(N-1)*(oldN-1),a=Math.floor(p),b=Math.min(oldN-1,a+1),q=p-a;
          hg[i]=oldH[a]*(1-q)+oldH[b]*q;vl[i]=oldV[a]*(1-q)+oldV[b]*q;
        }
      }
      layoutTitle();
      buildWorld(first,previousW,previousH);
      if(first)loadLogos();
    };

    // ── physics step (fixed 60Hz)
    const K=.02,D=.018,S=.22;
    const stepPhysics=()=>{
      t+=1/60;
      ptr.vx*=.85;ptr.vy*=.85;
      // Gravity tilts the resting water surface and acts on the same Matter bodies.
      const sensor=hasOrientation?phoneTilt:0;
      const target=clamp(sensor*1.5+windowX+(horizontalVoyage?-scrollCurrent*.055:0),-.95,.95);
      gravityX+=(target-gravityX)*.075;
      engine.gravity.x=gravityX*.85;
      caseDrift+=(gravityX-caseDrift)*.045;
      // cursor ⇄ water
      if(ptr.active){
        const R=hero?170:150;
        const above=level-ptr.y;
        const i0=Math.max(1,Math.floor((ptr.x-R*2)/STEP)),i1=Math.min(N-2,Math.ceil((ptr.x+R*2)/STEP));
        for(let i=i0;i<=i1;i++){
          const dx=(i*STEP-ptr.x)/R,g=Math.exp(-dx*dx);
          if(above>0&&above<460){
            const want=-Math.min(above*.6,150)*g;
            vl[i]+=(want-hg[i])*.035*g;
          }else if(above<=0){
            vl[i]+=clamp(ptr.vx*.012+ptr.vy*.03,-3,3)*g;
          }
        }
        if(above>10&&above<340&&Math.random()<.55){
          const x=ptr.x+(Math.random()-.5)*90;
          spawn(x,surf(x),(ptr.x-x)*.018,-(3.2+Math.random()*3),1);
        }
      }
      // waves
      for(let i=0;i<N;i++){
        const x=Math.min(W,i*STEP);
        let rest=waterRest(x,W,H,level,gravityX);
        if(voyage&&horizontalVoyage&&chapterIndex>=0){
          rest=joinSurface(x,W,chapterIndex,rest,edgeLeft,edgeRight);
        }
        const verticalImpulse=windowY*.55*Math.cos(x/W*Math.PI*2)+(voyage&&!horizontalVoyage&&fall>.35&&fall<.9?Math.max(0,scrollCurrent)*.055*Math.sin(x/W*Math.PI*3):0);
        vl[i]+=K*(rest-hg[i])-D*vl[i]+verticalImpulse;
        vl[i]=clamp(vl[i],-30,30);
        hg[i]=clamp(hg[i]+vl[i],-H*.4,H*.4);
      }
      for(let p=0;p<4;p++){
        for(let i=1;i<N;i++)ld[i]=S*(hg[i]-hg[i-1]);
        for(let i=0;i<N-1;i++)rd[i]=S*(hg[i]-hg[i+1]);
        for(let i=1;i<N;i++){vl[i-1]+=ld[i];hg[i-1]+=ld[i]}
        for(let i=0;i<N-1;i++){vl[i+1]+=rd[i];hg[i+1]+=rd[i]}
      }
      // dragging
      if(drag){
        const b=drag.it.body;
        Body.setVelocity(b,{x:clamp((ptr.x-drag.ox-b.position.x)*.28,-38,38),y:clamp((ptr.y-drag.oy-b.position.y)*.28,-38,38)});
        Body.setAngularVelocity(b,b.angularVelocity*.8);
      }
      // buoyancy
      for(const it of items){
        const b=it.body,x=b.position.x,y=b.position.y;
        const hh=it.h/2;
        let frac=0;
        if(hero){frac=clamp((y+hh-surf(x))/it.h,0,1)}
        else{
          let s=0;
          for(let k=-2;k<=2;k++)s+=clamp((y+hh-surf(x+k*it.w*.22))/it.h,0,1);
          frac=s/5;
        }
        const dragged=drag&&drag.it===it;
        if(!dragged){
          Body.applyForce(b,b.position,{x:0,y:-b.mass*.001*(hero?2.05:3.1)*frac});
          const a=Math.atan2(Math.sin(b.angle),Math.cos(b.angle));
          if(hero)Body.setAngularVelocity(b,b.angularVelocity*.97);
          else{
            const slope=clamp(Math.atan2(surf(x+16)-surf(x-16),32),-.5,.5);
            const target=frac>.04?slope*.9:0;
            Body.setAngularVelocity(b,b.angularVelocity*.93+(target-a)*.02*(.3+frac));
          }
          if(ptr.active&&frac>.05&&!ptr.touch){
            const dx=clamp((ptr.x-x)/260,-1,1);
            Body.applyForce(b,b.position,{x:b.mass*.00004*dx*frac,y:0});
          }
        }
        b.frictionAir=.012+.09*frac;
        const vy=b.velocity.y;
        if(it.prevFrac<.03&&frac>=.03&&vy>1.2){
          const imp=Math.min(vy,14);
          disturb(x,imp*1.1,it.w*.9);
          spawn(x,surf(x),b.velocity.x*.3,-imp*.55,Math.round(imp*2.2));
        }else if(frac>.03&&frac<.97){
          disturb(x,vy*.05,it.w*.6);
        }else if(it.prevFrac>.9&&frac<=.9&&vy<-2){
          spawn(x,surf(x),0,vy*.4,Math.round(Math.min(-vy,12)));
        }
        it.prevFrac=frac;
      }
      Engine.update(engine,1000/60);
      // particles
      for(let i=parts.length-1;i>=0;i--){
        const p=parts[i];
        if(ptr.active&&ptr.y<level-10){
          p.vx+=clamp((ptr.x-p.x)*.0011,-.06,.06);
          p.vy+=clamp((ptr.y-p.y)*.0009,-.06,.06);
        }
        p.vx+=gravityX*.075;p.vy+=.14;p.x+=p.vx;p.y+=p.vy;p.life--;
        if(p.life<=0||(p.vy>0&&p.y>surf(p.x)+2)||p.x<-20||p.x>W+20){
          if(p.life>0&&p.vy>1)disturb(p.x,p.vy*.18,12);
          parts.splice(i,1);
        }
      }
      // fish
      for(const f of fish){
        let px=f.nx*W;
        let want=f.dir*f.sp*.7;
        if(ptr.active&&ptr.y>level+10&&!ptr.touch){const d=ptr.x-px;if(Math.abs(d)<W*.5)want=clamp(d*.02,-1.8,1.8)}
        const v=want+gravityX*.24;
        px+=v;
        if(px<20){px=20;f.dir=1}
        if(px>W-20){px=W-20;f.dir=-1}
        f.nx=px/W;
        f.vx=v;
      }
    };

    // ── drawing
    const wavePath=(fn:(x:number)=>number,bottom:number)=>{
      ctx.beginPath();ctx.moveTo(0,bottom);
      for(let x=0;x<W;x+=STEP)ctx.lineTo(x,fn(x));
      ctx.lineTo(W,fn(W));ctx.lineTo(W,bottom);ctx.closePath();
    };

    const drawTitle=()=>{
      if(!title||!T.size)return;
      const left=T.cx-T.w/2,top=T.cy-T.h/2;
      const near=ptr.active?clamp(1-Math.abs(ptr.y-T.cy)/420,0,1):0;
      const o=T.tc,L=T.lines.length;
      if(o){
        o.setTransform(dpr,0,0,dpr,0,0);
        o.clearRect(0,0,T.w,T.h);
        for(let j=0;j<L;j++){
          const cy=T.h/2+(j-(L-1)/2)*T.lh;
          const rowTop=j===0?0:cy-T.lh/2,rowBottom=j===L-1?T.h:cy+T.lh/2;
          const waveAt=(x:number,off:number,phase:number)=>{
            const gx=left+x;
            const raw=surfH(gx);
            const wave=Number.isFinite(raw)?clamp(raw*.5,-T.size*.18,T.size*.18):0;
            const bump=near*T.size*.24*Math.exp(-(((gx-ptr.x)/(T.size*1.3))**2));
            return cy-T.size*.1+off+wave+Math.sin(gx*.035+t*2.1+phase)*T.size*.035+Math.sin(gx*.08-t*1.7)*T.size*.013-bump;
          };
          o.save();o.beginPath();o.rect(0,rowTop,T.w,rowBottom-rowTop);o.clip();
          for(const [off,phase,c0,c1] of [[-T.size*.045,1.6,"#b3ebe2","#579b9b"],[0,0,"#f3fffc","#91c8c4"]] as const){
            const g=o.createLinearGradient(0,cy-T.size*.16,0,rowBottom);
            g.addColorStop(0,c0);g.addColorStop(1,c1);
            o.fillStyle=g;o.beginPath();o.moveTo(0,rowBottom);
            for(let x=0;x<=T.w+4;x+=4)o.lineTo(x,waveAt(x,off,phase));
            o.lineTo(T.w+4,rowBottom);o.closePath();o.fill();
          }
          o.strokeStyle="#ffffff";o.lineWidth=Math.max(1,T.size*.012);o.beginPath();
          for(let x=0;x<=T.w+4;x+=4){const y=waveAt(x,0,0);x?o.lineTo(x,y):o.moveTo(x,y)}
          o.stroke();o.restore();
        }
      }
      ctx.save();
      ctx.font=`900 ${T.size}px ${FONT}`;ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.strokeStyle="rgba(207,247,240,.68)";ctx.lineWidth=Math.max(1.5,T.size*.012);ctx.lineJoin="round";
      ctx.shadowColor="rgba(164,242,232,.35)";ctx.shadowBlur=18;
      for(let j=0;j<L;j++){
        const cy=T.cy+(j-(L-1)/2)*T.lh;
        ctx.fillStyle="rgba(255,255,255,.07)";
        ctx.fillText(T.lines[j],T.cx,cy);ctx.strokeText(T.lines[j],T.cx,cy);
      }
      ctx.shadowBlur=0;
      // Glyphs are filled directly with the moving water texture. A solid
      // lower-half gradient is a safe fallback if pattern creation is unavailable.
      let pattern:CanvasPattern|null=null;
      if(o&&typeof DOMMatrix!=="undefined"){
        try{
          pattern=ctx.createPattern(texture,"no-repeat");
          if(pattern)pattern.setTransform(new DOMMatrix([1/dpr,0,0,1/dpr,left,top]));
        }catch{pattern=null}
      }
      for(let j=0;j<L;j++){
        const cy=T.cy+(j-(L-1)/2)*T.lh;
        if(pattern){ctx.fillStyle=pattern}
        else{
          const g=ctx.createLinearGradient(0,cy-T.size*.5,0,cy+T.size*.5);
          const edge=clamp(.40+Math.sin(t*2)*.025,.28,.58);
          g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(edge,"rgba(255,255,255,0)");
          g.addColorStop(Math.min(1,edge+.015),"#effffb");g.addColorStop(1,"#91c8c4");ctx.fillStyle=g;
        }
        ctx.fillText(T.lines[j],T.cx,cy);
      }
      ctx.restore();
    };

    const drawBoat=(it:Item)=>{
      const w=it.w,h=it.h,s=it.sail,c=it.accent;
      // hull
      const hg2=ctx.createLinearGradient(0,-h/2,0,h/2);
      hg2.addColorStop(0,"#f8f8f8");hg2.addColorStop(1,"#bcbcbc");
      ctx.fillStyle=hg2;
      ctx.beginPath();
      ctx.moveTo(-w/2,-h/2);ctx.lineTo(w/2,-h/2);
      ctx.quadraticCurveTo(w*.46,h*.55,w*.2,h/2);ctx.lineTo(-w*.22,h/2);
      ctx.quadraticCurveTo(-w*.46,h*.55,-w/2,-h/2);ctx.closePath();ctx.fill();
      ctx.fillStyle=c;ctx.globalAlpha=.95;
      ctx.beginPath();ctx.moveTo(-w*.485,-h*.12);ctx.lineTo(w*.485,-h*.12);ctx.lineTo(w*.45,h*.14);ctx.lineTo(-w*.45,h*.14);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
      // mast + sails
      ctx.strokeStyle="#ececec";ctx.lineWidth=Math.max(2,w*.02);ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(0,-h/2);ctx.lineTo(0,-h/2-s-6);ctx.stroke();
      ctx.fillStyle=c;ctx.globalAlpha=.75;
      ctx.beginPath();ctx.moveTo(-3,-h/2-s*.8);ctx.lineTo(-3,-h/2-4);ctx.lineTo(-w*.34,-h/2-4);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
      const sg=ctx.createLinearGradient(0,-h/2-s,w*.4,-h/2);
      sg.addColorStop(0,"#ffffff");sg.addColorStop(1,"#d0d0d0");
      ctx.fillStyle=sg;
      ctx.beginPath();ctx.moveTo(4,-h/2-s);ctx.quadraticCurveTo(w*.46,-h/2-s*.38,w*.44,-h/2-4);ctx.lineTo(4,-h/2-4);ctx.closePath();ctx.fill();
      // flag
      ctx.fillStyle=c;
      ctx.beginPath();ctx.moveTo(0,-h/2-s-6);ctx.lineTo(w*.17,-h/2-s-1);ctx.lineTo(0,-h/2-s+4);ctx.closePath();ctx.fill();
      // logo on sail
      const lr=s*.27,lx=w*.2,ly=-h/2-s*.45;
      ctx.save();ctx.translate(lx,ly);
      if(it.img){ctx.save();ctx.beginPath();ctx.arc(0,0,lr,0,Math.PI*2);ctx.clip();ctx.drawImage(it.img,-lr,-lr,lr*2,lr*2);ctx.restore()}
      else marks[it.slug]?.(ctx,lr,NAVY);
      ctx.restore();
      // name on hull
      ctx.fillStyle=NAVY;ctx.font=`800 ${Math.max(W<520?8.5:10,h*.36)}px ${FONT}`;ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText(it.label,0,-h*.22);
    };

    const drawBuoy=(it:Item)=>{
      const r=it.r;
      ctx.shadowColor="rgba(0,0,0,.35)";ctx.shadowBlur=14;ctx.shadowOffsetY=4;
      const g=ctx.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r);
      g.addColorStop(0,"#ffffff");g.addColorStop(.55,"#e9e9e9");g.addColorStop(1,"#b9b9b9");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();
      ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
      ctx.strokeStyle=it.accent;ctx.lineWidth=r*.13;
      ctx.beginPath();ctx.arc(0,0,r*.93,0,Math.PI*2);ctx.stroke();
      if(it.img){ctx.save();ctx.beginPath();ctx.arc(0,0,r*.74,0,Math.PI*2);ctx.clip();ctx.drawImage(it.img,-r*.74,-r*.74,r*1.48,r*1.48);ctx.restore()}
      else drawSectionMark(ctx,it.slug,r*.72,NAVY);
      ctx.fillStyle="rgba(255,255,255,.65)";
      ctx.beginPath();ctx.ellipse(-r*.38,-r*.5,r*.26,r*.12,-.6,0,Math.PI*2);ctx.fill();
    };

    const floating=()=>Array.from(wrapEl.querySelectorAll<HTMLElement>("[data-wave-float]"));
    let caseFloats:HTMLElement[]=[];
    let caseFloatsDropped=false;
    let caseWidths:number[]=[];
    let caseMeasureW=0;
    const drawCascade=()=>{
      if(!voyage||horizontalVoyage||reduce||fall<=0||fall>=1)return;
      // The outgoing sea spills into the next chapter as it enters view.
      const p=clamp(fall,0,1),depth=level*Math.min(1,p*1.65),opacity=Math.min(1,p*9)*Math.max(0,1-Math.max(0,p-.62)/.38);
      if(depth<2||opacity<.01)return;
      const edge=(x:number)=>Math.min(depth+Math.sin(x*.023+frameTime*.004)*Math.min(13,depth*.12)+Math.cos(x*.052-frameTime*.002)*Math.min(6,depth*.08),surf(x));
      ctx.save();ctx.globalAlpha=opacity;
      const g=ctx.createLinearGradient(0,0,0,Math.max(3,depth));g.addColorStop(0,"rgba(38,96,96,.52)");g.addColorStop(.6,"rgba(71,143,140,.24)");g.addColorStop(1,"rgba(139,223,210,.16)");
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);for(let x=W;x>=0;x-=4)ctx.lineTo(x,edge(x));ctx.lineTo(0,edge(0));ctx.closePath();ctx.fill();
      ctx.strokeStyle="rgba(202,250,240,.48)";ctx.lineWidth=1.8;ctx.beginPath();for(let x=0;x<W;x+=4)x?ctx.lineTo(x,edge(x)):ctx.moveTo(x,edge(x));ctx.lineTo(W,edge(W));ctx.stroke();
      for(let i=0;i<12;i++){const x=(i+.5)*W/12,y=edge(x)+((i*19+frameTime*.038)%24);if(y<surf(x)){ctx.fillStyle="rgba(197,243,232,.38)";ctx.beginPath();ctx.arc(x,y,1+i%3*.4,0,Math.PI*2);ctx.fill()}}
      ctx.restore();
    };
    const draw=()=>{
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,W,H);
      drawCascade();
      drawTitle();
      if(caseScene){
        if(!caseFloats.length)caseFloats=floating();
        if(caseMeasureW!==W||caseWidths.length!==caseFloats.length){
          caseWidths=caseFloats.map(el=>(el.firstElementChild as HTMLElement|null)?.offsetWidth??0);caseMeasureW=W;
        }
        caseFloats.forEach((el,i)=>{
          const slot=W/caseFloats.length,center=(i+.5)*slot;
          // Keep accessible link targets in their lanes while they ride the current.
          const gap=Math.max(0,slot-(caseWidths[i]||slot));
          const dx=reduce?0:caseDrift*Math.min(24,gap*.42);
          const x=center+dx;
          const drop=reduce?0:Math.max(0,1-t*2+i*.08);
          el.style.setProperty("--wave-x",dx+"px");
          el.style.setProperty("--wave-y",`${surf(x)-level-drop*drop*70}px`);
          el.style.setProperty("--wave-angle",`${reduce?0:clamp(Math.atan2(surf(x+12)-surf(x-12),24)*57.3,-12,12)}deg`);
        });
        if(!reduce&&!caseFloatsDropped&&t>.75){caseFloatsDropped=true;caseFloats.forEach((_,i)=>disturb((i+.5)/caseFloats.length*W,2.8,22));}
      }

      // back water
      const bg=ctx.createLinearGradient(0,level-30,0,H);
      bg.addColorStop(0,"rgba(76,155,151,.32)");bg.addColorStop(1,"rgba(8,40,43,.83)");
      ctx.fillStyle=bg;
      wavePath(x=>horizontalVoyage?level-9+(surf(x)-level)*.8:level-9+(surf(x-40)-level)*.8+Math.sin(x*.02+t*1.1)*2,H);ctx.fill();

      // sea floor
      const fl=ctx.createLinearGradient(0,H-70,0,H);
      fl.addColorStop(0,"rgba(176,169,132,0)");fl.addColorStop(1,"rgba(176,169,132,.65)");
      ctx.fillStyle=fl;ctx.fillRect(0,H-70,W,70);
      // seaweed
      ctx.lineCap="round";
      for(const w of weeds){
        const x=w.x*W,hh=w.h*(H/700>1?1.2:1);
        ctx.strokeStyle="rgba(105,145,75,.75)";ctx.lineWidth=5;
        ctx.beginPath();ctx.moveTo(x,H+2);
        ctx.bezierCurveTo(x+Math.sin(t*1.2+w.p)*14,H-hh*.35,x-Math.sin(t*1.1+w.p)*16,H-hh*.7,x+Math.sin(t*1.3+w.p)*18,H-hh);
        ctx.stroke();
      }
      // caustics
      ctx.fillStyle="rgba(255,255,255,.08)";
      for(let k=0;k<16;k++){
        const x=((k*W/16+t*(k%2?14:-10))%W+W)%W,y=level+40+((k*53)%Math.max(60,H*.28));
        ctx.beginPath();ctx.ellipse(x,y,26+(k%4)*10,3,0,0,Math.PI*2);ctx.fill();
      }
      // bubbles
      ctx.fillStyle="rgba(155,232,222,.35)";
      for(const b of bubbles){
        b.y-=b.s*.0016;if(b.y<0)b.y=1;
        const x=b.x*W+Math.sin(t*1.3+b.p)*8,y=level+8+b.y*(H-level-10);
        if(y<surf(x)+4)continue;
        ctx.beginPath();ctx.arc(x,y,b.r,0,Math.PI*2);ctx.fill();
      }
      // fish
      for(const f of fish){
        const x=f.nx*W,vx=f.vx||f.dir;
        const dirn=vx>=0?1:-1;
        const y=Math.max(surf(x)+22,level+30+f.d*(H-level-80)+Math.sin(t*1.4+f.p)*8);
        ctx.save();ctx.translate(x,y);ctx.scale(dirn,1);
        ctx.fillStyle=FISH_COL[f.hue];ctx.globalAlpha=.9;
        const s=f.size,wag=Math.sin(t*9+f.p)*s*.3;
        ctx.beginPath();ctx.ellipse(0,0,s,s*.48,0,0,Math.PI*2);ctx.fill();
        ctx.beginPath();ctx.moveTo(-s*.8,0);ctx.lineTo(-s*1.6,-s*.5+wag);ctx.lineTo(-s*1.6,s*.5+wag);ctx.closePath();ctx.fill();
        ctx.fillStyle="#101114";ctx.globalAlpha=1;
        ctx.beginPath();ctx.arc(s*.5,-s*.1,s*.09,0,Math.PI*2);ctx.fill();
        ctx.restore();
      }

      // items
      for(const it of items){
        const b=it.body;
        const target=(hover===it||selRef.current===it.slug||(drag&&drag.it===it))?1:0;
        it.hover+=(target-it.hover)*.2;
        ctx.save();
        ctx.translate(b.position.x,b.position.y);
        const sc=1+it.hover*.08;ctx.scale(sc,sc);
        if(it.hover>.02){
          ctx.shadowColor="rgba(255,255,255,.8)";ctx.shadowBlur=26*it.hover;
        }
        if(hero)drawBuoy(it);
        else{ctx.rotate(b.angle);drawBoat(it)}
        ctx.restore();
      }

      // front water
      const fg=ctx.createLinearGradient(0,level-20,0,H);
      fg.addColorStop(0,"rgba(105,200,190,.28)");fg.addColorStop(.35,"rgba(23,90,92,.30)");fg.addColorStop(1,"rgba(5,25,29,.40)");
      ctx.fillStyle=fg;wavePath(surf,H);ctx.fill();
      ctx.save();wavePath(surf,H);ctx.clip();
      for(let k=0;k<12;k++){const x=W*(k+.5)/12;const y=surf(x);const g=ctx.createRadialGradient(x,y+8,0,x,y+8,Math.max(35,W/9));g.addColorStop(0,"rgba(173,255,237,.17)");g.addColorStop(1,"rgba(173,255,237,0)");ctx.fillStyle=g;ctx.fillRect(x-W/9,y,W*2/9,H-y)}ctx.restore();
      ctx.save();ctx.shadowColor="rgba(147,245,226,.8)";ctx.shadowBlur=13;ctx.strokeStyle="rgba(221,255,248,.95)";ctx.lineWidth=2.4;ctx.lineJoin="round";
      ctx.beginPath();for(let x=0;x<W;x+=STEP){const y=surf(x);x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.lineTo(W,surf(W));ctx.stroke();
      ctx.restore();ctx.strokeStyle="rgba(155,232,222,.35)";ctx.lineWidth=6;
      ctx.beginPath();for(let x=0;x<W;x+=STEP){const y=surf(x)+4;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.lineTo(W,surf(W)+4);ctx.stroke();

      // labels (hero buoys)
      if(hero){
        const narrowW=W<520;
        ctx.font=`700 ${narrowW?(W<365?9:10):13}px ${FONT}`;ctx.textAlign="center";ctx.textBaseline="middle";
        for(const it of items){
          if(horizontalVoyage&&(clickedBuoy!==it.slug||frameTime>=clickedUntil))continue;
          const b=it.body,tw=ctx.measureText(it.label).width+(narrowW?10:18),lx=clamp(b.position.x,tw/2+2,W-tw/2-2),ly=b.position.y-it.r-16;
          ctx.fillStyle=it.hover>.3?"rgba(255,255,255,.95)":"rgba(8,8,10,.86)";
          ctx.beginPath();ctx.roundRect(lx-tw/2,ly-11,tw,22,11);ctx.fill();
          ctx.fillStyle=it.hover>.3?NAVY:"#ffffff";ctx.fillText(it.label,lx,ly+.5);
        }
      }
      // selection ring
      if(selRef.current){
        const it=items.find(i=>i.slug===selRef.current);
        if(it){
          const b=it.body;ctx.save();ctx.translate(b.position.x,b.position.y);
          ctx.strokeStyle=it.accent;ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.lineDashOffset=-t*24;
          ctx.beginPath();ctx.arc(0,hero?0:-it.sail*.35,(hero?it.r:it.w*.62)+10,0,Math.PI*2);ctx.stroke();ctx.restore();
        }
      }
      // droplets
      ctx.fillStyle="rgba(255,255,255,.85)";
      for(const p of parts){ctx.globalAlpha=Math.min(1,p.life/40);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}
      ctx.globalAlpha=1;
    };

    // ── input
    const hit=(px:number,py:number):Item|null=>{
      for(let i=items.length-1;i>=0;i--){
        const it=items[i],b=it.body,dx=px-b.position.x,dy=py-b.position.y;
        if(hero){if(dx*dx+dy*dy<=(it.r*1.12)**2)return it}
        else{
          const c=Math.cos(-b.angle),s=Math.sin(-b.angle),lx=dx*c-dy*s,ly=dx*s+dy*c;
          if(Math.abs(lx)<=it.w/2+6&&ly>=-(it.h/2+it.sail+10)&&ly<=it.h/2+6)return it;
        }
      }
      return null;
    };
    const rel=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
    const onMove=(e:PointerEvent)=>{
      const p=rel(e);
      if(ptr.x>-999){ptr.vx=p.x-ptr.x;ptr.vy=p.y-ptr.y}
      ptr.x=p.x;ptr.y=p.y;ptr.touch=e.pointerType==="touch";
      if(!ptr.touch||drag)ptr.active=true;
      if(drag)drag.moved=Math.max(drag.moved,Math.hypot(p.x-drag.sx,p.y-drag.sy));
      else{hover=hit(p.x,p.y);canvas.style.cursor=hover?"pointer":"default"}
    };
    const onDown=(e:PointerEvent)=>{
      const p=rel(e);ptr.x=p.x;ptr.y=p.y;ptr.touch=e.pointerType==="touch";ptr.active=true;
      const it=hit(p.x,p.y);
      if(it){
        drag={it,ox:p.x-it.body.position.x,oy:p.y-it.body.position.y,sx:p.x,sy:p.y,t0:performance.now(),moved:0};
        canvas.setPointerCapture(e.pointerId);canvas.style.cursor="grabbing";
      }
    };
    const onUp=(e:PointerEvent)=>{
      if(drag){
        const d=drag;drag=null;
        if(d.moved<9&&performance.now()-d.t0<600){
          if(hero){
            const destination=sectionBuoys.find(b=>b.slug===d.it.slug);
            if(destination){
              if(horizontalVoyage){clickedBuoy=d.it.slug;clickedUntil=performance.now()+1200;if(reduce&&!raf)raf=requestAnimationFrame(loop)}
              if(voyage&&destination.slug!=="resume")window.dispatchEvent(new CustomEvent("voyage:navigate",{detail:destination.slug}));
              else if(horizontalVoyage){window.clearTimeout(resumeTimer);resumeTimer=window.setTimeout(()=>window.location.assign(BASE+destination.href),250)}
              else window.location.assign(BASE+destination.href);
            }
          }else setSel(prev=>prev===d.it.slug?null:d.it.slug);
        }
        try{canvas.releasePointerCapture(e.pointerId)}catch{}
      }
      if(e.pointerType==="touch")ptr.active=false;
      canvas.style.cursor=hover?"pointer":"default";
    };
    const onLeave=()=>{ptr.active=false;hover=null;ptr.x=-9999};
    canvas.addEventListener("pointermove",onMove);
    canvas.addEventListener("pointerdown",onDown);
    canvas.addEventListener("pointerup",onUp);
    const onCancel=()=>{drag=null;ptr.active=false;hover=null;canvas.style.cursor="default"};
    canvas.addEventListener("pointercancel",onCancel);
    canvas.addEventListener("pointerleave",onLeave);

    const ro=new ResizeObserver(()=>{resize();if(reduce&&!raf)raf=requestAnimationFrame(loop)});
    ro.observe(wrapEl);
    const io=new IntersectionObserver(es=>{visible=es[0]?.isIntersecting??true});
    io.observe(wrapEl);
    resize();

    // test hook (harmless in production): lets automated checks read scene state
    (wrapEl as unknown as {__scene?:unknown}).__scene={clickedBuoy:()=>frameTime<clickedUntil?clickedBuoy:null,items:()=>items.map(i=>({slug:i.slug,x:i.body.position.x,y:i.body.position.y,frac:i.prevFrac})),level:()=>level,selected:()=>selRef.current,boatTargets:()=>items.map(i=>({slug:i.slug,x:i.body.position.x,y:i.body.position.y-i.sail*.35})),motion:()=>({gravityX,phoneTilt,motionSource,hasOrientation,windowX,windowY,left:surf(0),right:surf(W)}),title:()=>({w:T.w,h:T.h,size:T.size,lh:T.lh,cy:T.cy,lines:T.lines,cw:T.texture.width,ch:T.texture.height,png:T.texture.toDataURL()}),peak:()=>{let m=0;for(let i=0;i<N;i++)m=Math.min(m,hg[i]);return m}};

    const loop=(now:number)=>{
      if(disposed)return;
      raf=requestAnimationFrame(loop);
      const elapsed=now-last,dt=Math.min(100,elapsed);last=now;frameTime=now;
      if(chapter){fall=Number(chapter.dataset.voyageFall)||0;const stamp=Number(chapter.dataset.voyageStamp)||0;scrollCurrent=(Number(chapter.dataset.voyageVelocity)||0)*Math.exp(-Math.max(0,performance.now()-stamp)/130)}
      if(!visible||document.hidden){lastWindow=null;windowX=0;windowY=0;return}
      waveStrength=horizontalVoyage&&!reduce?Number(voyage?.dataset.voyageWaveStrength)||0:0;
      waveCenter=Number(voyage?.dataset.voyageWaveCenter)||0;
      waveDirection=Number(voyage?.dataset.voyageWaveDirection)||1;
      if(voyage&&horizontalVoyage&&chapterIndex>=0){
        beginSeamFrame(voyage,now);
        edgeLeft=seamDisplacement(voyage,chapterIndex,now);edgeRight=seamDisplacement(voyage,chapterIndex+1,now);
        seamLeft=edgeLeft+seamAmbient(chapterIndex,reduce?0:now/1000);seamRight=edgeRight+seamAmbient(chapterIndex+1,reduce?0:now/1000);
      }
      if(!reduce){
        // A restored desktop browser window exposes its screen coordinates.
        // Movement of a tab within an otherwise stationary window is not exposed.
        const sample=windowMotion(lastWindow,window.screenX,window.screenY,elapsed);
        lastWindow=sample.sample;
        const blend=1-Math.exp(-Math.max(0,dt)/85);
        windowX+=(sample.horizontal-windowX)*blend;
        windowY+=(sample.vertical-windowY)*blend;
      }
      acc+=reduce?0:dt;let n=0;
      while(acc>=16.667&&n<3){stepPhysics();acc-=16.667;n++}
      if(acc>50)acc=0;
      if(voyage&&horizontalVoyage&&chapterIndex>=0&&N>1)publishEdges(voyage,chapterIndex,now,surfH(0),surfH(W));
      draw();
      if(reduce){cancelAnimationFrame(raf);raf=0;}
    };
    raf=requestAnimationFrame(loop);

    // A font load or a wrapped banner can change its height without resizing
    // the scene. Relayout only the title, not the existing physics bodies.
    const refreshTitle=()=>{
      if(disposed||!W||!title)return;
      layoutTitle();
      if(reduce&&!raf)raf=requestAnimationFrame(loop);
    };
    const titleObserver=heroPrompt?new ResizeObserver(refreshTitle):null;
    if(heroPrompt)titleObserver?.observe(heroPrompt);
    if(heroSub)titleObserver?.observe(heroSub);
    if(title)void document.fonts?.ready.then(refreshTitle);

    return()=>{
      disposed=true;window.clearTimeout(resumeTimer);titleObserver?.disconnect();stopTilt();wrapEl.removeEventListener("click",requestMotionOnInteraction);document.removeEventListener("visibilitychange",onVisibility);cancelAnimationFrame(raf);ro.disconnect();io.disconnect();
      canvas.removeEventListener("pointermove",onMove);canvas.removeEventListener("pointerdown",onDown);
      canvas.removeEventListener("pointerup",onUp);canvas.removeEventListener("pointercancel",onCancel);canvas.removeEventListener("pointerleave",onLeave);
      Composite.clear(engine.world,false);Engine.clear(engine);
    };
  },[mode,title]);

  return(
    <div ref={wrap} className={`scene scene-${mode} ${className}`}>
      <canvas ref={cv} className="scene-canvas" aria-hidden="true"/>
      {children}
      {mode==="hero"&&<ul className="section-buoy-links" aria-label="Floating portfolio shortcuts">{sectionBuoys.map(b=><li key={b.slug}><Link href={b.href}>{b.name}</Link></li>)}</ul>}
       {mode==="harbor"&&<ul className="sr-only">{projects.map(p=><li key={p.slug}><Link href={"/projects/"+p.slug}>{p.name}</Link></li>)}</ul>}
      {selected&&<aside className="boat-card" role="dialog" aria-label={selected.name}>
        <button className="boat-close" onClick={()=>setSel(null)} aria-label="Close project card">×</button>
        <p className="eyebrow">{selected.category}</p>
        <h3>{selected.name}</h3>
        <p className="outcome">{selected.outcome}</p>
        <p>{selected.description}</p>
        <div className="tags">{selected.stack.map(s=><span key={s}>{s}</span>)}</div>
        <div className="actions">
          <Link className="button" href={"/projects/"+selected.slug}>Open case file →</Link>
          {selected.live&&<a className="button secondary" href={selected.live} target="_blank" rel="noopener noreferrer">Live ↗</a>}
          <a className="button secondary" href={selected.repo} target="_blank" rel="noopener noreferrer">Source ↗</a>
        </div>
      </aside>}
    </div>
  );
}
