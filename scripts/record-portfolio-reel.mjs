import {chromium} from "playwright";
import {mkdir,writeFile} from "node:fs/promises";
import {performance} from "node:perf_hooks";
import assert from "node:assert/strict";
const SITE="https://parthsharma.is-a.dev/";
const out="reel-output";
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:["--disable-dev-shm-usage"]});
const context=await browser.newContext({
 viewport:{width:432,height:768},
 isMobile:true,hasTouch:true,deviceScaleFactor:2.5,
 recordVideo:{dir:out,size:{width:1080,height:1920}},
 colorScheme:"dark",reducedMotion:"no-preference"
});
let page,video;
try{
 const opened=performance.now();
 page=await context.newPage();
 video=page.video();
 await page.goto(SITE,{waitUntil:"load",timeout:60000});
 await page.waitForFunction(()=>document.querySelector("#home .scene")?.__scene&&document.querySelector(".ocean-voyage")?.dataset.voyageDesktop==="false",null,{timeout:30000});
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(900);
 assert.equal(new URL(page.url()).hostname,"parthsharma.is-a.dev");
 assert.equal(await page.locator("[data-voyage-chapter]").count(),6);
 const start=performance.now();
 const trim=(start-opened)/1000;
 const events=[];
 const at=async(sec)=>{const delay=start+sec*1000-performance.now();if(delay>0)await page.waitForTimeout(delay)};
 const nav=async(label,id)=>{
  await page.locator("header .navlinks").getByRole("link",{name:label,exact:true}).click({timeout:5000});
  events.push({section:id,time:(performance.now()-start)/1000});
 };
 const touchWave=async()=>{
  const xy=await page.locator("#home .scene").evaluate(el=>{
   const r=el.getBoundingClientRect(),level=el.__scene.level();
   return {x:Math.floor(r.width*.13+r.left),y:Math.floor(Math.min(innerHeight-85,r.top+level+40))};
  });
  // Dispatch real touch input through Chromium's browser input protocol.
  const cdp=await context.newCDPSession(page);
  const point=(x,y)=>({x,y,id:1,radiusX:5,radiusY:5,force:1});
  await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point(xy.x,xy.y)]});
  for(let i=1;i<=18;i++){
   await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[point(xy.x+i*15,xy.y+Math.sin(i/3)*12)]});
   await page.waitForTimeout(25);
  }
  await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
  await cdp.detach();
 };
 await at(2.8);await touchWave();
 await at(6.5);await nav("About","about");
 await at(10.2);
 const fisherman=page.getByRole("button",{name:"Say hi to the fisherman"});
 if(await fisherman.isVisible())await fisherman.click({timeout:3000});
 await at(13);
 const dialogue=page.locator("#about .fisherman-dialogue");
 if(await dialogue.isVisible()){
  // Close with the real close control if present, then continue navigation.
  const close=dialogue.getByRole("button",{name:/close/i}).first();
  if(await close.isVisible())await close.click({timeout:3000});
 }
 await nav("Projects","projects");
 await at(17.2);
 const boats=page.locator("#projects .scene-harbor");
 if(await boats.isVisible()){
  const p=await boats.evaluate(el=>{const r=el.getBoundingClientRect(),items=el.__scene?.items()||[],i=items.find(i=>i.slug==="aftercompile")||items[0];return i?{x:r.left+i.x,y:r.top+i.y}:null});
  if(p&&p.x>0&&p.x<432&&p.y>110&&p.y<690)await page.touchscreen.tap(p.x,p.y);
 }
 await at(21.2);
 const card=page.locator(".boat-card");
 if(await card.isVisible()){
  const close=card.locator(".boat-close");
  if(await close.isVisible())await close.click({timeout:3000});
 }
 await nav("Community","community");
 await at(26.5);await nav("Achievements","achievements");
 await at(31.7);await nav("Contact","contact");
 await at(35.6);
 await page.locator("header .navresume").click({timeout:5000});
 await at(39.3);
 await page.locator(".voyage-overlay-close").click({timeout:5000});
 await page.locator("header .brand").click({timeout:5000});
 await at(43.5);
 await context.close();
 await video.saveAs(out+"/capture.webm");
 await writeFile(out+"/capture.json",JSON.stringify({site:SITE,trim,duration:43.2,events},null,2));
 console.log("Recorded actual portfolio",events);
}finally{await browser.close()}
