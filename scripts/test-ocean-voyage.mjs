import {chromium} from "playwright";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createReadStream,existsSync,statSync,mkdirSync} from "node:fs";
import {resolve,extname,join,sep} from "node:path";

const root=resolve("out"),base="";
const mime={".html":"text/html; charset=utf-8",".js":"application/javascript",".css":"text/css",".json":"application/json",".txt":"text/plain; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".pdf":"application/pdf",".woff2":"font/woff2",".ico":"image/x-icon"};
const server=createServer((req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  if(base&&path!==base&&!path.startsWith(base+"/")){res.writeHead(404);return res.end()}
  let file=resolve(root,"."+ (path.slice(base.length)||"/"));
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);return res.end()}
  if(existsSync(file)&&statSync(file).isDirectory())file=join(file,"index.html");
  if(!existsSync(file)||!statSync(file).isFile()){res.writeHead(404);return res.end()}
  res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream","Cache-Control":"no-store"});
  createReadStream(file).pipe(res);
 }catch{res.writeHead(500);res.end()}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const url="http://127.0.0.1:"+server.address().port+base+"/";
const chapters=["home","about","projects","community","achievements","contact"];
mkdirSync("voyage-checks",{recursive:true});
let browser;
try{
 browser=await chromium.launch({headless:true});
 const run=async(mobile)=>{
  const context=await browser.newContext(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}:{viewport:{width:1440,height:900},deviceScaleFactor:1});
  const page=await context.newPage(),errors=[];
  page.on("pageerror",err=>errors.push(err.message));
  if(mobile)await page.addInitScript(()=>{
   window.__sensorSubscriptions=[];
   const add=window.addEventListener;
   window.addEventListener=function(type,...args){
    if(/^(deviceorientation|deviceorientationabsolute|devicemotion)$/.test(type))window.__sensorSubscriptions.push(type);
    return add.call(this,type,...args);
   };
  });
  await page.goto(url,{waitUntil:"load"});
  const icon=page.locator('link[rel="icon"][href="/assets/wave-logo.png"]');
  assert.equal(await icon.count(),1);
  const logo=page.locator("header img.brandmark");
  assert.equal(await logo.getAttribute("src"),"/assets/wave-logo.png");
  assert.ok(await logo.evaluate(el=>el.complete&&el.naturalWidth===96&&el.naturalHeight===96));
  assert.ok((await page.request.get(url+"assets/wave-logo.png")).ok());

  assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"),"https://parthsharma.is-a.dev/");
  assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"),"https://parthsharma.is-a.dev/assets/og-ocean-v1.png");
  assert.ok((await page.request.get(url+"robots.txt")).ok());
  assert.match(await (await page.request.get(url+"sitemap.xml")).text(),/https:\/\/parthsharma\.is-a\.dev\//);
  assert.equal(await page.locator('script[src*="/Portfolio/"],link[href*="/Portfolio/_next/"]').count(),0);

  assert.equal(await page.locator('meta[property="og:title"]').getAttribute("content"),"Hey, sailor! Let’s dive into my portfolio.");
  assert.match(await page.locator('meta[property="og:image"]').getAttribute("content"),/\/assets\/og-ocean-v1\.png$/);
  assert.equal(await page.locator('meta[name="twitter:title"]').getAttribute("content"),"Hey, sailor! Let’s dive into my portfolio.");
  assert.ok((await page.request.get(url+"assets/og-ocean-v1.png")).ok());

  await page.waitForFunction(()=>document.querySelector("#home .scene")?.__scene&&document.querySelector(".ocean-voyage")?.dataset.voyageDesktop);
  assert.deepEqual(await page.locator("[data-voyage-chapter]").evaluateAll(els=>els.map(el=>el.id)),chapters);
  assert.equal(await page.locator(".ocean-voyage").getAttribute("data-voyage-desktop"),mobile?"false":"true");
  assert.deepEqual(await page.locator("#home .scene").evaluate(el=>el.__scene.items().map(i=>i.slug)),["about","projects","achievements","resume","contact"]);
  assert.equal(await page.locator("#home .section-buoy-links a").count(),5);
  if(mobile){
   assert.deepEqual(await page.evaluate(()=>window.__sensorSubscriptions),[]);
   await page.evaluate(()=>{
    for(let i=0;i<8;i++){
     window.dispatchEvent(new DeviceOrientationEvent("deviceorientation",{beta:30,gamma:55}));
     window.dispatchEvent(new DeviceMotionEvent("devicemotion",{accelerationIncludingGravity:{x:-7,y:6,z:0}}));
    }
   });
   await page.waitForTimeout(150);
   assert.ok(await page.locator("#home .scene").evaluate(el=>{
    const m=el.__scene.motion();return m.gravityX===0&&m.windowX===0&&m.windowY===0;
   }),"Phone sensors must not move the water");
  }

  const navWater=page.locator("header .navbar-water");
  assert.equal(await navWater.count(),1);
  {
   await navWater.waitFor({state:"visible"});
   await page.waitForFunction(()=>{
    const c=document.querySelector("header .navbar-water");
    if(!c||c.width<100||c.height<20)return false;
    const ctx=c.getContext("2d"),x=Math.floor(c.width*.1);
    const upper=ctx.getImageData(x,Math.floor(c.height*.15),1,1).data[3];
    const lower=ctx.getImageData(x,Math.floor(c.height*.85),1,1).data[3];
    return upper===0&&lower>30;
   });
   assert.equal(await navWater.evaluate(el=>getComputedStyle(el).pointerEvents),"none");
   const clickable=await page.locator("header .navlinks a").first().evaluate(el=>{
    const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
   });
   assert.equal(clickable,true);
   if(!mobile)await page.mouse.move(10,10);
   const navStyles=await page.locator("header .navlinks a:not(.navresume)").evaluateAll(links=>links.map(el=>{
    const s=getComputedStyle(el),r=el.getBoundingClientRect();
    return {height:r.height,border:s.borderWidth,background:s.backgroundColor,weight:s.fontWeight};
   }));
   assert.equal(navStyles.length,5);
   for(const style of navStyles){assert.deepEqual(style,navStyles[0]);assert.equal(style.border,"0px");assert.equal(style.background,"rgba(0, 0, 0, 0)")};
   const resumeStyle=await page.locator("header .navresume").evaluate(el=>getComputedStyle(el).backgroundColor);
   assert.notEqual(resumeStyle,navStyles[0].background);

   if(mobile){
    for(const width of [320,360,374,375,390,430]){
     await page.setViewportSize({width,height:844});
     try{await page.waitForFunction(()=>{
       const nav=document.querySelector("header .navlinks");
      if(!nav||nav.scrollWidth>nav.clientWidth+1)return false;
      const links=[...nav.querySelectorAll("a")];
      const row=links[0]?.getBoundingClientRect().top;
      return links.length===6&&links.every(el=>{
       const r=el.getBoundingClientRect();
       return Math.abs(r.top-row)<1&&r.left>=0&&r.right<=window.innerWidth+1&&r.height>=44&&el.scrollWidth<=el.clientWidth+1&&el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
      })&&links.slice(1).every((el,i)=>el.getBoundingClientRect().left>=links[i].getBoundingClientRect().right-1);

     },null,{timeout:8000});}catch(error){
       console.error("Mobile navbar geometry at "+width,await page.locator("header .navlinks, header .navlinks a").evaluateAll(els=>els.map(el=>({label:el.textContent,rect:el.getBoundingClientRect().toJSON(),scroll:el.scrollWidth,client:el.clientWidth,font:getComputedStyle(el).fontSize}))));
       throw error;
      }
      assert.equal(await page.locator("header .navlinks a").count(),6);
     if(width===320||width===374)await page.locator("header").screenshot({path:"voyage-checks/mobile-navbar-"+width+".png",animations:"disabled"});
    }
    await page.setViewportSize({width:390,height:844});
   }
   await page.locator("header").screenshot({path:"voyage-checks/"+(mobile?"mobile":"desktop")+"-water-navbar.png",animations:"disabled"});
  }
  const checkHeroSpacing=async()=>{
   await page.waitForFunction(()=>{
    const scene=document.querySelector("#home .scene"),prompt=scene?.querySelector(".hero-prompt"),sub=scene?.querySelector(".hero-sub");
    if(!scene||!prompt||!sub)return false;
    const style=getComputedStyle(scene),top=parseFloat(style.getPropertyValue("--name-top")),bottom=parseFloat(style.getPropertyValue("--name-bottom"));
    const origin=scene.getBoundingClientRect().top;
    return Number.isFinite(top)&&Number.isFinite(bottom)&&top+origin-prompt.getBoundingClientRect().bottom>=12&&sub.getBoundingClientRect().top-(origin+bottom)>=5;
   },null,{timeout:12000});
  };
  await checkHeroSpacing();
  if(mobile){
   await page.setViewportSize({width:320,height:700});
   await checkHeroSpacing();
   await page.setViewportSize({width:390,height:844});
   await checkHeroSpacing();
  }
  const settle=async(id)=>{
   await page.waitForFunction(({id,mobile})=>{
    const track=document.querySelector(".ocean-voyage"),r=document.getElementById(id).getBoundingClientRect();
    const top=document.querySelector("body > header").getBoundingClientRect().height;
    return mobile?Math.abs(r.top-top)<5:Math.abs(r.left-track.getBoundingClientRect().left)<5;
   },{id,mobile},{timeout:12000});
  };
  const jump=async(id)=>{
   await page.evaluate(({id,mobile})=>{
    const panel=document.getElementById(id),track=document.querySelector(".ocean-voyage");
    if(mobile)window.scrollTo({top:window.scrollY+panel.getBoundingClientRect().top-document.querySelector("body > header").getBoundingClientRect().height,behavior:"instant"});
    else track.scrollTo({left:track.scrollLeft+panel.getBoundingClientRect().left-track.getBoundingClientRect().left,behavior:"instant"});
   },{id,mobile});
   await settle(id);
  };
  if(!mobile){
   assert.equal(await page.locator(".ocean-voyage").evaluate(el=>getComputedStyle(el).scrollbarWidth),"none");
   assert.equal(await page.locator("#home .scene").evaluate(el=>el.__scene.clickedBuoy()),null);
   await page.mouse.move(710,430);await page.mouse.wheel(0,600);
   await page.waitForFunction(()=>Number(document.querySelector(".ocean-voyage").dataset.voyageWaveStrength)>.55);
   await page.screenshot({path:"voyage-checks/desktop-traveling-wave.png"});
   await settle("about");
   await page.waitForFunction(()=>!document.querySelector(".ocean-voyage").dataset.voyageTravel);
   assert.equal(page.url(),url);
   await page.waitForTimeout(220);
   await page.mouse.wheel(0,-600);await settle("home");
   await page.waitForFunction(()=>!document.querySelector(".ocean-voyage").dataset.voyageTravel);
   await page.evaluate(()=>{const t=document.querySelector(".ocean-voyage");t.scrollTo({left:t.clientWidth/2,behavior:"instant"})});
   await page.waitForFunction(()=>{
    const a=document.querySelector("#home .scene").__scene,b=document.querySelector("#about .scene").__scene;
    if(!a||!b)return false;
    return Math.abs(a.level()-b.level())<1&&Math.abs(a.motion().right-b.motion().left)<2;
   },null,{timeout:12000});
   await page.screenshot({path:"voyage-checks/desktop-water-seam.png"});
  }else{
   await page.evaluate(()=>{const p=document.getElementById("about");window.scrollTo({top:window.scrollY+p.getBoundingClientRect().top-window.innerHeight*.5,behavior:"instant"})});
   await page.waitForFunction(()=>{const p=Number(document.getElementById("about").dataset.voyageFall);return p>.1&&p<.9&&window.scrollY>0});
   assert.equal(await page.locator(".ocean-voyage").evaluate(el=>el.scrollLeft),0);
   await page.screenshot({path:"voyage-checks/mobile-waterfall.png"});
  }
  for(const id of chapters){await jump(id);await page.waitForTimeout(220);await page.screenshot({path:"voyage-checks/"+(mobile?"mobile":"desktop")+"-"+id+".png"})}
  await jump("home");
  await page.waitForFunction(()=>{
    const s=document.querySelector("#home .scene"),i=s.__scene.items().find(x=>x.slug==="about");
    return i&&i.y>0&&Math.abs(i.y-s.__scene.level())<100;
  },null,{timeout:15000});
  const buoy=await page.locator("#home .scene").evaluate(el=>{const i=el.__scene.items().find(x=>x.slug==="about"),r=el.getBoundingClientRect();return {x:r.left+i.x,y:r.top+i.y}});
  await page.mouse.click(buoy.x,buoy.y);
  if(!mobile)await page.waitForFunction(()=>document.querySelector("#home .scene").__scene.clickedBuoy()==="about");
  await settle("about");
  assert.equal(page.url(),url);
  await page.getByRole("button",{name:"Say hi to the fisherman"}).click();
  if(!mobile){
   const geometry=await page.locator("#about .fisherman-dialogue").evaluate(el=>{
    const panel=el.getBoundingClientRect(),fisher=el.parentElement.querySelector(".about-fisherman").getBoundingClientRect();
    return {gap:fisher.left+fisher.width*.45-panel.right,left:panel.left};
   });
   assert.ok(geometry.gap>=8&&geometry.gap<=28,"Conversation should sit alongside the fisherman");
   assert.ok(geometry.left>=0,"Conversation should stay on screen");
  }

  await page.getByRole("button",{name:"Who is Parth Sharma?"}).click();
  await page.getByRole("link",{name:"Wanna connect?"}).click();await settle("contact");
  assert.equal(page.url(),url);
  assert.ok(await page.locator("#contact .resume-rock").isVisible());
  await page.locator("header").getByRole("link",{name:"Achievements",exact:true}).click();await settle("achievements");
  await page.locator("#achievements .achievement-buoy").first().click({force:true});
  await page.locator("#achievements dialog[open]").waitFor({state:"visible"});
  assert.equal(await page.locator("#achievements").getByText("Certificate awaited",{exact:true}).count(),0);
  assert.ok(await page.locator("#achievements").getByText("Explore the hackathon project",{exact:false}).count());
  await page.locator("#achievements dialog").getByRole("button",{name:"Close details"}).click();
  await page.locator("#achievements dialog[open]").waitFor({state:"hidden"});
  await page.evaluate(()=>{window.__sameDocumentMarker="alive"});
  await page.locator("header .navresume").click();
  await page.locator('.voyage-overlay[data-overlay="resume"][open]').waitFor({state:"visible"});
  assert.equal(page.url(),url);
  assert.ok(await page.locator(".voyage-overlay .resume-paper").count());
  await page.keyboard.press("Escape");
  await page.locator(".voyage-overlay[open]").waitFor({state:"hidden"});
  await page.locator("header").getByRole("link",{name:"Projects",exact:true}).click();await settle("projects");
  await page.locator("#projects .voyage-details-trigger").click();
  await page.locator("#projects dialog[open] a[href*='/projects/wayfinder']").first().click();
  await page.locator('.voyage-overlay[data-overlay="project:wayfinder"][open]').waitFor({state:"visible"});
  assert.equal(page.url(),url);
  assert.equal(await page.locator(".voyage-overlay h1").first().textContent(),"Wayfinder");
  await page.locator(".voyage-overlay").getByRole("button",{name:"Architecture",exact:true}).click({force:true});
  await page.locator(".voyage-overlay .case-architecture").waitFor({state:"visible"});
  assert.equal(await page.locator(".voyage-overlay .architecture-steps > li").count(),4);
  assert.ok(await page.locator(".voyage-overlay .architecture-example").isVisible());
  assert.equal(await page.locator(".voyage-overlay .architecture-technical").getAttribute("open"),null);
  assert.ok(await page.locator(".voyage-overlay").getByText("Explore and request a trek",{exact:true}).isVisible());

  await page.locator(".voyage-overlay").getByRole("link",{name:"Next project"}).click();
  await page.locator('.voyage-overlay[data-overlay="project:vivavault"][open]').waitFor({state:"visible"});
  assert.equal(page.url(),url);
  await page.locator(".voyage-overlay-close").click();
  await page.locator(".voyage-overlay[open]").waitFor({state:"hidden"});
  assert.equal(await page.evaluate(()=>window.__sameDocumentMarker),"alive");
  await page.goto(url+"projects/");assert.equal(await page.locator(".ocean-voyage").count(),0);assert.ok(await page.locator(".harbor-lighthouse").count());
  await page.goto(url+"projects/wayfinder/");assert.equal(await page.locator("h1").first().textContent(),"Wayfinder");
  await page.goto(url+"resume/");assert.ok(await page.locator(".resume-paper").count());
  assert.deepEqual(errors,[]);
  console.log((mobile?"Mobile":"Desktop")+" voyage checks passed");
  await context.close();
 };
 await run(false);await run(true);
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
