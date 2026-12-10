import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import ts from "typescript";
const source=readFileSync(new URL("../app/ocean-motion.ts",import.meta.url),"utf8");
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {tiltGravity,accelerometerGravity,waterRest,windowMotion}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
test("portrait tilt has the expected sign and zero at neutral",()=>{
  assert.equal(tiltGravity(0,0,0),0);
  assert.ok(tiltGravity(0,35,0)>.5);
  assert.ok(tiltGravity(0,-35,0)<-.5);
  assert.ok(Math.abs(tiltGravity(90,0,0))<1e-9);
});
test("orientation remaps the horizontal axis for landscape",()=>{
  assert.ok(tiltGravity(30,0,90)>.49);
  assert.ok(tiltGravity(30,0,270)<-.49);
});
test("water climbs the downhill side, remains bounded and preserves average level",()=>{
  for(const [w,h,level] of [[390,680,496],[1440,720,510],[390,420,235]]){
    for(const g of [-1,-.4,0,.4,1]){
      const left=waterRest(0,w,h,level,g),right=waterRest(w,w,h,level,g);
      assert.ok(Math.abs(left+right)<1e-9);
      assert.ok(level+left>0&&level+right<h);
      if(g>0)assert.ok(right<left);
      if(g<0)assert.ok(right>left);
      if(g===0)assert.ok(left===0&&right===0);
    }
  }
});
test("window motion creates opposite inertia and returns to zero when stationary",()=>{
  const initial=windowMotion(null,100,100,16.667);
  assert.equal(initial.horizontal,0);
  const right=windowMotion(initial.sample,120,100,16.667);
  assert.ok(right.horizontal<0);
  const stop=windowMotion(right.sample,120,100,16.667);
  assert.ok(stop.horizontal>0);
  assert.equal(windowMotion(stop.sample,120,100,16.667).horizontal,0);
  assert.ok(windowMotion(initial.sample,100,120,16.667).vertical<0);
});
test("long pauses reset the position without creating a false wave",()=>{
  const initial=windowMotion(null,0,0,16);
  const resumed=windowMotion(initial.sample,1000,1000,1000);
  assert.equal(resumed.horizontal,0);assert.equal(resumed.vertical,0);
});

test("accelerometer detects left and right tilt even with an upright phone",()=>{
  assert.ok(accelerometerGravity(-4,8.9,0,0)>.4);
  assert.ok(accelerometerGravity(4,8.9,0,0)<-.4);
  assert.equal(accelerometerGravity(0,9.81,0,0),0);
  assert.equal(accelerometerGravity(0,0,0,0),null);
  assert.equal(accelerometerGravity(NaN,0,9.81,0),null);
  assert.ok(accelerometerGravity(0,-9.81,0,90)>.99);
});
