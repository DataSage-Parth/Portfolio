import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";
import {checkHarbor} from "./test-harbor.mjs";
const base=process.env.SAIL_URL||"http://127.0.0.1:4173/Portfolio/";
const stops=["home","projects","about","achievements","community","contact"];
await mkdir("brave-artifacts",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE_PATH||"/usr/bin/brave-browser",headless:true,args:["--no-sandbox"]});
console.log("Brave executable browser version:",browser.version());
async function ready(page){
 await page.goto(base);
 await page.waitForSelector(".sail-shell[data-ready=true][data-water-ready=true]");
 assert.equal(await page.locator(".sail-water canvas").count(),1);
}
async function active(page,i){
 await page.waitForFunction(i=>{const t=document.querySelector(".sail-track");return !!t&&!t.children[i].inert&&Math.abs(t.scrollLeft-i*t.clientWidth)<4},i,{timeout:15000});
 await page.waitForFunction(s=>location.hash==="#"+s||(!location.hash&&s==="home"),stops[i]);
}
try{
 const desktop=await browser.newPage({viewport:{width:1440,height:900}});
 const errors=[];desktop.on("pageerror",e=>errors.push(e.message));
 await ready(desktop);await active(desktop,0);
 console.log("Brave identity:",await desktop.evaluate(async()=>({ua:navigator.userAgent,brave:await navigator.brave?.isBrave?.()})));
 await desktop.evaluate(()=>{window.testCanvas=document.querySelector(".sail-water canvas")});
 for(const [i,stop] of stops.entries()){
   await desktop.getByRole("button",{name:"Go to "+stop[0].toUpperCase()+stop.slice(1)}).click();await active(desktop,i);
   assert.equal(await desktop.evaluate(()=>window.testCanvas===document.querySelector(".sail-water canvas")),true);
   await desktop.screenshot({path:"brave-artifacts/desktop-"+stop+".png"});
 }
 await desktop.getByRole("button",{name:"Return to Home"}).click();await active(desktop,0);
 await desktop.keyboard.press("ArrowRight");await active(desktop,1);
 await desktop.getByRole("button",{name:"Previous section"}).click();await active(desktop,0);
 const scene=desktop.locator(".sail-water");
 await desktop.waitForTimeout(300);
 const item=(await scene.evaluate(el=>el.__scene.items()))[2];
 await desktop.mouse.move(item.x,item.y);await desktop.mouse.down();await desktop.mouse.move(1400,400,{steps:15});await desktop.mouse.up();
 await desktop.waitForTimeout(250);
 assert.ok((await scene.evaluate(el=>el.__scene.items())).every(i=>i.x>=0&&i.x<=1440&&i.y>=0&&i.y<=900));
 assert.equal(await desktop.evaluate(()=>String(getSelection())), "");
 await checkHarbor(desktop,"brave-artifacts/desktop-harbor-spotlight.png");
 await desktop.goto(base+"#about");await active(desktop,2);
 assert.deepEqual(errors,[]);
 await desktop.close();
 console.log("PASS Brave desktop: six sections, canvas identity, arrows, hashes, logo bounds and selection.");
 // Real Brave binary, emulated touch viewport; synthetic sensor data is not physical hardware.
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
 await mobile.addInitScript(()=>{
   // Explicit synthetic sensor fixture: no real hardware readings in a Linux browser.
   if(!window.DeviceOrientationEvent){window.DeviceOrientationEvent=class extends Event{constructor(type,values){super(type);Object.assign(this,values)}}}
   if(window.DeviceOrientationEvent.requestPermission)Object.defineProperty(window.DeviceOrientationEvent,"requestPermission",{configurable:true,value:()=>Promise.resolve("granted")});
   const native=window.addEventListener;
   window.addEventListener=function(type,callback,options){
     if(["deviceorientation","deviceorientationabsolute","devicemotion"].includes(type)&&typeof callback==="function"){
       return native.call(this,type,event=>{if(!event.isTrusted)callback.call(this,event)},options);
     }
     return native.call(this,type,callback,options);
   };
 });
 await ready(mobile);await active(mobile,0);
 const enable=mobile.getByRole("button",{name:/Enable tilt/});if(await enable.isVisible())await enable.click();
 await mobile.getByRole("button",{name:/Retry motion access/}).waitFor({timeout:15000});
 await mobile.screenshot({path:"brave-artifacts/mobile-sensors-blocked.png"});
 await mobile.getByRole("button",{name:/Retry motion access/}).click();
 const tilt=async gamma=>{
   await mobile.evaluate(async g=>{for(let i=0;i<20;i++){window.dispatchEvent(new DeviceOrientationEvent("deviceorientation",{beta:0,gamma:g,alpha:0}));await new Promise(r=>setTimeout(r,35))}},gamma);
   await mobile.waitForFunction(sign=>{const m=document.querySelector(".sail-water")?.__scene?.motion();return !!m&&m.hasOrientation&&m.gravityX*sign>.2&&(m.left-m.right)*sign>5},Math.sign(gamma),{timeout:10000});
 };
 await tilt(35);await tilt(-35);
 await mobile.screenshot({path:"brave-artifacts/mobile-tilt.png"});
 await mobile.getByRole("button",{name:/Tilt active/}).click();
 const cdp=await mobile.context().newCDPSession(mobile);
 await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:345,y:290}]});
 for(let x=320;x>=35;x-=25){await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:290}]});await mobile.waitForTimeout(22)}
 await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await active(mobile,1);
 for(const [i,stop] of stops.entries()){
   await mobile.getByRole("button",{name:"Go to "+stop[0].toUpperCase()+stop.slice(1)}).click();await active(mobile,i);
   await mobile.screenshot({path:"brave-artifacts/mobile-"+stop+".png"});
 }
 await mobile.setViewportSize({width:844,height:390});await active(mobile,5);
 await mobile.goto(base+"resume/");assert.ok(await mobile.locator(".document-preview-image").count()>0);
 await mobile.close();
 console.log("PASS Brave touch emulation: blocked sensor feedback, synthetic left/right tilt, swipe, all sections, resize, résumé.");
}finally{await browser.close()}
