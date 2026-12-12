
export const sectionBuoys=[
 {slug:"about",name:"About",href:"/#about"},
 {slug:"projects",name:"Harbor",href:"/#projects"},
 {slug:"achievements",name:"Achievements",href:"/#achievements"},
 {slug:"resume",name:"Résumé",href:"/resume/"},
 {slug:"contact",name:"Contact",href:"/#contact"}
] as const;
export function drawSectionMark(ctx:CanvasRenderingContext2D,slug:string,r:number,color:string){
 ctx.save();ctx.scale(r,r);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=.14;ctx.lineCap="round";ctx.lineJoin="round";
 const line=(points:number[][])=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()};
 const circle=(x:number,y:number,r:number)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()};
 switch(slug){
 case "about":
  circle(0,-.32,.28);ctx.beginPath();ctx.moveTo(-.62,.65);ctx.quadraticCurveTo(-.6,.02,0,.02);ctx.quadraticCurveTo(.6,.02,.62,.65);ctx.stroke();break;
 case "projects":
  circle(0,-.53,.16);line([[0,-.37],[0,.66]]);line([[-.36,-.15],[.36,-.15]]);ctx.beginPath();ctx.moveTo(-.67,.14);ctx.quadraticCurveTo(-.62,.68,0,.68);ctx.quadraticCurveTo(.62,.68,.67,.14);ctx.stroke();line([[-.82,.31],[-.67,.12],[-.48,.27]]);line([[.82,.31],[.67,.12],[.48,.27]]);break;
 case "achievements":
  ctx.beginPath();ctx.moveTo(-.38,-.65);ctx.lineTo(.38,-.65);ctx.lineTo(.38,-.12);ctx.quadraticCurveTo(.38,.25,0,.25);ctx.quadraticCurveTo(-.38,.25,-.38,-.12);ctx.closePath();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-.38,-.49);ctx.lineTo(-.68,-.49);ctx.quadraticCurveTo(-.7,.02,-.35,.02);ctx.moveTo(.38,-.49);ctx.lineTo(.68,-.49);ctx.quadraticCurveTo(.7,.02,.35,.02);ctx.stroke();line([[0,.25],[0,.67]]);line([[-.37,.67],[.37,.67]]);break;
 case "resume":
  line([[-.48,-.72],[.16,-.72],[.48,-.4],[.48,.72],[-.48,.72],[-.48,-.72]]);line([[.16,-.72],[.16,-.4],[.48,-.4]]);line([[-.25,-.08],[.25,-.08]]);line([[-.25,.2],[.25,.2]]);line([[-.25,.46],[.15,.46]]);break;
 case "contact":
  ctx.beginPath();ctx.roundRect(-.68,-.47,1.36,.94,.14);ctx.stroke();line([[-.62,-.39],[0,.12],[.62,-.39]]);break;
 }
 ctx.restore();
}
