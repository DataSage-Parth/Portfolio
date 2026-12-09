"use client";
import {useEffect,useRef,useState} from "react";
import {useRouter} from "next/navigation";
import Matter from "matter-js";
import {projects} from "./data";
export default function Gravity(){
 const host=useRef<HTMLDivElement>(null), nodes=useRef<(HTMLButtonElement|null)[]>([]), controls=useRef<{reset:()=>void;shake:()=>void;tilt:()=>Promise<void>}|null>(null);
 const router=useRouter(); const [ready,setReady]=useState(false); const [status,setStatus]=useState("");
 useEffect(()=>{
 const el=host.current;if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const {Engine,Runner,Bodies,Body,Composite,Mouse,MouseConstraint,Events}=Matter;
 const engine=Engine.create(),runner=Runner.create();engine.gravity.y=0;let bodies:Matter.Body[]=[],walls:Matter.Body[]=[];let size=100;
 const reset=()=>{Composite.remove(engine.world,[...bodies,...walls]);const w=el.clientWidth,h=el.clientHeight;size=Math.min(210,Math.max(105,w/4.8));bodies=projects.slice(0,4).map((_,i)=>Bodies.rectangle(w*(i+.5)/4,h*(i%2===0?.32:.66),size,size*.68,{restitution:.45,friction:.4,chamfer:{radius:12},angle:(i-1.5)*.18}));walls=[Bodies.rectangle(w/2,h+20,w+80,40,{isStatic:true}),Bodies.rectangle(-20,h/2,40,h*2,{isStatic:true}),Bodies.rectangle(w+20,h/2,40,h*2,{isStatic:true}),Bodies.rectangle(w/2,-20,w+80,40,{isStatic:true})];Composite.add(engine.world,[...bodies,...walls]);bodies.forEach((b,i)=>{Body.setVelocity(b,{x:i%2?-.8:.8,y:i%2?.6:-.6});Body.setAngularVelocity(b,(i%2?1:-1)*.007);});};
 reset();const mouse=Mouse.create(el);const drag=MouseConstraint.create(engine,{mouse,constraint:{stiffness:.18,render:{visible:false}}});Composite.add(engine.world,drag);
 el.removeEventListener("wheel",(mouse as any).mousewheel);el.removeEventListener("mousewheel",(mouse as any).mousewheel);el.removeEventListener("DOMMouseScroll",(mouse as any).mousewheel);
 const draw=()=>bodies.forEach((b,i)=>{const n=nodes.current[i];if(n){n.style.width=size+"px";n.style.height=size*.68+"px";n.style.transform="translate("+ (b.position.x-size/2)+"px,"+(b.position.y-size*.34)+"px) rotate("+b.angle+"rad)";}});
 Events.on(engine,"afterUpdate",draw);const observer=new ResizeObserver(reset);observer.observe(el);Runner.run(runner,engine);setReady(true);
 const orientation=(e:DeviceOrientationEvent)=>{engine.gravity.x=Math.max(-1,Math.min(1,(e.gamma??0)/45));engine.gravity.y=Math.max(-1,Math.min(1,(e.beta??0)/45));};
 controls.current={reset:()=>{engine.gravity.x=0;engine.gravity.y=0;reset();},shake:()=>bodies.forEach(b=>Body.setVelocity(b,{x:(Math.random()-.5)*22,y:-10-Math.random()*10})),tilt:async()=>{try{const D=DeviceOrientationEvent as typeof DeviceOrientationEvent & {requestPermission?:()=>Promise<string>};if(D.requestPermission&&await D.requestPermission()!=="granted"){setStatus("Tilt permission denied");return;}window.addEventListener("deviceorientation",orientation);setStatus("Tilt enabled on supported devices");}catch{setStatus("Tilt unavailable");}}};
 return()=>{observer.disconnect();Runner.stop(runner);Events.off(engine,"afterUpdate",draw);window.removeEventListener("deviceorientation",orientation);Mouse.clearSourceEvents(mouse);Composite.clear(engine.world,false);Engine.clear(engine);controls.current=null;};
 },[]);
 return <section className="lab"><div className="labtop"><div><p className="eyebrow">01 / Zero gravity chamber</p><h2>Four projects. Zero gravity. Grab one.</h2></div><div className="labcontrols"><button disabled={!ready} onClick={()=>controls.current?.shake()}>Shake</button><button disabled={!ready} onClick={()=>controls.current?.reset()}>Reset</button><button disabled={!ready} onClick={()=>controls.current?.tilt()}>Tilt</button></div></div><p>Drag the objects. Double-click or use Enter to explore a project.</p><div ref={host} className={"arena "+(ready?"active":"")} >{projects.slice(0,4).map((p,i)=><button key={p.slug} ref={n=>{nodes.current[i]=n}} className={"physics-object object-"+i} onDoubleClick={()=>router.push("/projects/"+p.slug)} onClick={e=>{if(e.detail===0||!ready)router.push("/projects/"+p.slug)}}><span>{["</>","△","▤","◎"][i]}</span><strong>{p.name}</strong><small>{p.stack.slice(0,2).join(" / ")}</small></button>)}</div><small aria-live="polite">{status||"ZERO-G / Double-click to enter a project"}</small></section>
}
