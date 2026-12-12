import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import ts from "typescript";
const source=readFileSync(new URL("../app/ocean-seams.ts",import.meta.url),"utf8");
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {beginSeamFrame,publishEdges,seamDisplacement,seamAmbient,joinSurface}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
test("adjacent canvases share the exact same boundary height",()=>{
 for(let i=0;i<5;i++){
  const edge=12+seamAmbient(i+1,3);
  assert.equal(joinSurface(1440,1440,i,84,-5,edge),joinSurface(0,1440,i+1,-30,edge,8));
 }
});
test("blend leaves the middle of each chapter unchanged",()=>{
 assert.equal(joinSurface(720,1440,2,123,-30,40),123);
 assert.equal(joinSurface(0,1440,0,12,-30,40),12);
 assert.equal(joinSurface(1440,1440,5,12,-30,40),12);
});
test("seam network transfers neighboring disturbances using one frame snapshot",()=>{
 const root={};
 publishEdges(root,0,16,0,20);
 publishEdges(root,1,16,40,0);
 beginSeamFrame(root,32);
 assert.equal(seamDisplacement(root,1,32),30);
 publishEdges(root,0,32,0,80);
 assert.equal(seamDisplacement(root,1,32),30);
 publishEdges(root,1,32,20,0);
 beginSeamFrame(root,48);
 assert.equal(seamDisplacement(root,1,48),50);
 beginSeamFrame(root,300);
 assert.equal(seamDisplacement(root,1,300),0);
});
