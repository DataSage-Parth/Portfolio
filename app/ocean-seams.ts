// Shared boundary state for adjacent water canvases. Frame snapshots keep both
// sides of a seam on the same sample, even when their RAF callbacks run in order.
type Sample={left:number;right:number;time:number};
type Network={frame:number;prior:Map<number,Sample>;pending:Map<number,Sample>};
const networks=new WeakMap<HTMLElement,Network>();
export const chapterOrder=["home","projects","about","achievements","community","contact"];
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
export function beginSeamFrame(root:HTMLElement,frame:number){
 let n=networks.get(root);
 if(!n){n={frame,prior:new Map(),pending:new Map()};networks.set(root,n)}
 if(frame!==n.frame){for(const [i,v] of n.pending)n.prior.set(i,v);n.pending.clear();n.frame=frame}
 return n;
}
export function publishEdges(root:HTMLElement,index:number,frame:number,left:number,right:number){
 beginSeamFrame(root,frame).pending.set(index,{left,right,time:frame});
}
export function seamDisplacement(root:HTMLElement,index:number,frame:number){
 const prior=networks.get(root)?.prior;
 const a=prior?.get(index-1),b=prior?.get(index);
 const valid=(s:Sample|undefined)=>s&&frame-s.time<220;
 const values:number[]=[];
 if(valid(a))values.push(a!.right);
 if(valid(b))values.push(b!.left);
 return values.length?clamp(values.reduce((x,y)=>x+y,0)/values.length,-95,95):0;
}
export function seamAmbient(boundary:number,time:number){
 return Math.sin(boundary*1.9+time*1.3)*3+Math.sin(boundary*3.1-time*.8)*1.8;
}
export function joinSurface(x:number,width:number,index:number,local:number,left:number,right:number){
 const xx=clamp(x,0,width),blend=Math.min(110,width*.17);
 if(index>0&&xx<blend){const q=xx/blend;const t=q*q*(3-2*q);return left*(1-t)+local*t}
 if(index<chapterOrder.length-1&&width-xx<blend){const q=(width-xx)/blend;const t=q*q*(3-2*q);return right*(1-t)+local*t}
 return local;
}
