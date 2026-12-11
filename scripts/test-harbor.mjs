import assert from "node:assert/strict";
export async function checkHarbor(page,output){
 const scene=page.locator(".sail-water");
 const state=()=>scene.evaluate(el=>el.__scene.harbor());
 await page.getByRole("button",{name:"Go to Projects"}).click();
 await page.waitForFunction(()=>{const t=document.querySelector(".sail-track");return t&&!t.children[1].inert&&Math.abs(t.scrollLeft-t.clientWidth)<2});
 await page.waitForFunction(()=>document.querySelector(".sail-water")?.__scene?.harbor().ships.length===6);
 await page.waitForTimeout(250);
 const first=(await state()).ships[0];
 await page.mouse.click(first.x,first.y-first.sail*.25);
 await page.waitForFunction(slug=>{const h=document.querySelector(".sail-water")?.__scene?.harbor();return h?.beam?.slug===slug},first.slug,{timeout:10000});
 assert.equal(await page.locator("#projects .sail-boat-card").count(),1);
 assert.equal(await page.locator("#projects .sail-boat-card a[href*='/projects/"+first.slug+"']").count(),1);
 if(output)await page.screenshot({path:output});
 await page.getByRole("button",{name:"Close project card"}).click();
 for(const slug of (await state()).ships.map(x=>x.slug)){
   await page.locator("#projects [data-harbor-select='"+slug+"']").click();
   await page.waitForFunction(slug=>{const h=document.querySelector(".sail-water")?.__scene?.harbor();return h?.beam?.slug===slug&&Number.isFinite(h.beam.x)&&Number.isFinite(h.beam.y)},slug,{timeout:10000});
   const h=await state(),ship=h.ships.find(x=>x.slug===slug);
   assert.ok(Math.abs(h.beam.x-ship.x)<15);
   assert.ok(Math.abs(h.beam.y-(ship.y-ship.sail*.45))<15);
   await page.getByRole("button",{name:"Close project card"}).click();
 }
 await page.getByRole("button",{name:"Go to About"}).click();
 await page.waitForFunction(()=>{const t=document.querySelector(".sail-track");return t&&!t.children[2].inert&&Math.abs(t.scrollLeft-2*t.clientWidth)<4});
 assert.equal(await page.locator(".sail-boat-card").count(),0);
 console.log("PASS harbor: six original boats, real pointer click, project detail link, beam tracks selected boat, all six keyboard controls, no panel bleed.");
}
