import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium,firefox,webkit,devices} from "playwright";
import {checkHarbor} from "./test-harbor.mjs";
const base=process.env.SAIL_URL||"http://127.0.0.1:4173/Portfolio/";
const stops=["home","projects","about","achievements","community","contact"];
const slugs=["aftercompile","wayfinder","vivavault","careerdock","cynthia-gauntlet","emp"];
await mkdir("sail-artifacts",{recursive:true});
async function active(page,index){
 await page.waitForFunction(i=>{const t=document.querySelector(".sail-track"),p=t?.children[i];return !!t&&!!p&&!p.inert&&Math.abs(t.scrollLeft-i*t.clientWidth)<4},index,{timeout:10000});
 await page.waitForFunction(s=>location.hash==="#"+s||(!location.hash&&s==="home"),stops[index]);
}
async function ready(page){
 await page.waitForSelector(".sail-shell[data-ready=true][data-water-ready=true]");
 assert.equal(await page.locator("canvas.scene-canvas").count(),1);
}
async function checkEngine(name,type){
 const browser=await type.launch({headless:true,args:name==="chromium"?["--no-sandbox"]:[]});
 try{
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(base);await ready(page);await active(page,0);
 await page.evaluate(()=>{window.__testCanvas=document.querySelector("canvas.scene-canvas")});
 assert.equal(await page.locator(".sail-panel:not([inert])").count(),1);
 await page.screenshot({path:"sail-artifacts/"+name+"-home.png"});
 await page.getByRole("button",{name:"Next section"}).click();await active(page,1);
 await page.waitForFunction(()=>document.activeElement?.matches("#projects [data-sail-heading]"));
 assert.equal(await page.evaluate(()=>window.__testCanvas===document.querySelector("canvas.scene-canvas")),true);
 await page.keyboard.press("ArrowRight");await active(page,2);
 await page.getByRole("button",{name:"Previous section"}).click();await active(page,1);
 await page.goBack();await active(page,2);
 await page.goForward();await active(page,1);
 await page.getByRole("button",{name:"Go to Achievements"}).click();await active(page,3);
 await page.getByRole("button",{name:"Go to Community"}).click();await active(page,4);
 await page.getByRole("button",{name:"Go to Contact"}).click();await active(page,5);
 await page.getByRole("button",{name:"Return to Home"}).click();await active(page,0);
 assert.equal(await page.evaluate(()=>window.__testCanvas===document.querySelector("canvas.scene-canvas")),true);
 await page.mouse.move(700,350);await page.mouse.wheel(0,600);await active(page,1);
 await page.mouse.wheel(1440,0);await active(page,2);
 await page.setViewportSize({width:720,height:900});await active(page,2);
 await page.setViewportSize({width:1440,height:900});await active(page,2);
 await page.goto(base+"#about");await ready(page);await active(page,2);
 await page.screenshot({path:"sail-artifacts/"+name+"-about.png"});
 await page.goto(base+"about/");await page.waitForURL(u=>u.hash==="#about");await ready(page);await active(page,2);
 await page.getByRole("button",{name:"Go to Home"}).click();await active(page,0);
 if(name==="chromium"){
   const scene=page.locator(".sail-water");
   const getItems=()=>scene.evaluate(el=>el.__scene.items());
   await page.waitForTimeout(400);
   const item=(await getItems())[2];await page.mouse.move(item.x,item.y);await page.mouse.down();
   await page.mouse.move(1420,400,{steps:18});await page.mouse.up();await page.waitForTimeout(250);
   const bounded=await getItems();assert.ok(bounded.every(i=>i.x>=0&&i.x<=1440&&i.y>=0&&i.y<=900));
   await page.getByRole("button",{name:"Go to Projects"}).click();await active(page,1);await page.waitForTimeout(200);
   const frozen=await getItems();await page.waitForTimeout(300);assert.deepEqual(await getItems(),frozen);
   assert.equal(await page.locator(".sail-panel:not(#home) .sail-boat-card").count(),0);
   await page.getByRole("button",{name:"Go to Home"}).click();await active(page,0);
   const peakBefore=await scene.evaluate(el=>el.__scene.peak());await page.mouse.move(720,470);await page.waitForTimeout(450);
   const peakAfter=await scene.evaluate(el=>el.__scene.peak());assert.ok(Number.isFinite(peakBefore)&&Number.isFinite(peakAfter));
   await checkHarbor(page,"sail-artifacts/desktop-harbor-spotlight.png");
   for(const stop of stops){await page.getByRole("button",{name:"Go to "+stop[0].toUpperCase()+stop.slice(1)}).click();await active(page,stops.indexOf(stop));await page.screenshot({path:"sail-artifacts/desktop-"+stop+".png"})}
 }
 assert.deepEqual(errors,[],name+" page errors");
 await page.close();
 const reduced=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
 await reduced.goto(base+"#projects");await ready(reduced);await active(reduced,1);
 assert.equal(await reduced.locator(".sail-shell").getAttribute("data-water-compact"),"true");
 await reduced.getByRole("button",{name:"Next section"}).click();await active(reduced,2);await reduced.close();
 const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
 await nojs.goto(base);assert.equal(await nojs.locator(".sail-shell").getAttribute("data-ready"),null);
 assert.equal(await nojs.locator(".sail-panel").count(),6);assert.equal(await nojs.locator(".sail-panel[inert]").count(),0);
 for(const slug of slugs){await nojs.goto(base+"projects/"+slug+"/");assert.equal(await nojs.locator(".case-essential").count(),1);assert.match(await nojs.locator(".case-essential").innerText(),/Role:.*Developer/s);assert.equal(await nojs.locator(".case-essential a[href*='github.com']").count(),1)}
 await nojs.close();
 console.log(name+": navigation, history, persistence, keyboard focus, resize, reduced motion and no-JS cases passed");
 }finally{await browser.close()}
}
async function mobile(name,type,device){
 const browser=await type.launch({headless:true,args:name==="android"?["--no-sandbox"]:[]});
 try{
 const page=await browser.newPage({...devices[device],viewport:{width:390,height:844}});
 await page.goto(base);await ready(page);await active(page,0);
 if(name==="android"){
   const cdp=await page.context().newCDPSession(page);
   await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:345,y:290}]});
   for(let x=320;x>=35;x-=25){await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:290}]});await page.waitForTimeout(22)}
   await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await active(page,1);
 }
 for(const [i,stop] of stops.entries()){await page.getByRole("button",{name:"Go to "+stop[0].toUpperCase()+stop.slice(1)}).click();await active(page,i);await page.screenshot({path:"sail-artifacts/"+name+"-"+stop+".png"})}
 await page.setViewportSize({width:844,height:390});await active(page,5);
 assert.equal(await page.locator(".sail-shell").getAttribute("data-water-compact"),"true");
 await page.goto(base+"resume/");assert.equal(await page.locator(".document-preview-image").count()>0,true);
 await page.goto(base+"#achievements");await ready(page);await active(page,3);
 await page.locator("#sail-singing-result summary").click();assert.equal(await page.locator("#sail-singing-result .document-preview-image").count()>0,true);
 console.log(name+": mobile emulation, portrait/landscape, résumé and certificate checks passed");
 }finally{await browser.close()}
}
const failures=[];
for(const [name,type] of [["chromium",chromium],["firefox",firefox],["webkit",webkit]]){try{await checkEngine(name,type)}catch(e){console.error(name,e);failures.push(name)}}
for(const [name,type,device] of [["android",chromium,"Pixel 7"],["ios",webkit,"iPhone 13"]]){try{await mobile(name,type,device)}catch(e){console.error(name,e);failures.push(name)}}
assert.deepEqual(failures,[],"Browser suites that failed");
