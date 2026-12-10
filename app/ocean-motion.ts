// Input-to-physics mapping, shared by water scenes and regression tests.
export const limit=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v))||0;
export function tiltGravity(beta:number,gamma:number,angle:number){
  const rad=Math.PI/180;
  const x=Math.sin(gamma*rad)*Math.cos(beta*rad);
  const y=Math.sin(beta*rad);
  return limit(x*Math.cos(angle*rad)+y*Math.sin(angle*rad),-1,1);
}
// Browser accelerometers report the reaction to gravity, not gravity itself.
// Screen coordinates use positive x to the right and positive y downward.
export function accelerometerGravity(x:number,y:number,z:number,angle:number):number|null{
  if(![x,y,z,angle].every(Number.isFinite))return null;
  const norm=Math.hypot(x,y,z);
  if(norm<2||norm>25)return null;
  const rad=angle*Math.PI/180;
  return limit((-x*Math.cos(rad)-y*Math.sin(rad))/norm,-1,1);
}
export function waterRest(x:number,width:number,height:number,level:number,gravity:number){
  const half=Math.max(1,width/2);
  const maxRise=Math.min(height*.24,level*.75,(height-level)*.75);
  const slope=limit(gravity*.85,-maxRise/half,maxRise/half);
  return -(x-half)*slope;
}
export type WindowSample={x:number;y:number;vx:number;vy:number};
export function windowMotion(prev:WindowSample|null,x:number,y:number,dt:number){
  if(!prev||dt>180||dt<=0||!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(prev.x)||!Number.isFinite(prev.y)){
    return {sample:{x,y,vx:0,vy:0},horizontal:0,vertical:0};
  }
  const vx=limit((x-prev.x)*16.667/dt,-70,70);
  const vy=limit((y-prev.y)*16.667/dt,-70,70);
  // Opposing inertial force on the liquid, with both acceleration and drag.
  return {sample:{x,y,vx,vy},horizontal:limit(-((vx-prev.vx)*.035+vx*.018),-.85,.85),vertical:limit(-((vy-prev.vy)*.025+vy*.009),-.65,.65)};
}
