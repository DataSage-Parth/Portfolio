"use client";
import {useCallback,useEffect,useLayoutEffect,useRef,useState,type MouseEvent,type ReactNode} from "react";
import WaterScene from "../water";
import {GOTO_EVENT,PANELS,announcePanel,panelIndex,type PanelId} from "./bus";

const LAST=PANELS.length-1;
const clampIndex=(i:number)=>Math.max(0,Math.min(LAST,i));

// Keep the address bar in step with the visible panel without adding history entries.
function writeHash(id:PanelId){
  try{
    const base=window.location.pathname+window.location.search;
    const next=id==="home"?base:base+"#"+id;
    if(next!==base+window.location.hash)window.history.replaceState(window.history.state,"",next);
  }catch{/* history can be unavailable in sandboxed frames */}
}

// True when something between the pointer and the panel can still scroll vertically in this direction.
function canScrollY(from:EventTarget|null,stop:HTMLElement,dy:number){
  let el=from instanceof HTMLElement?from:null;
  while(el){
    const oy=getComputedStyle(el).overflowY;
    if((oy==="auto"||oy==="scroll")&&el.scrollHeight>el.clientHeight+1){
      const atTop=el.scrollTop<=0,atBottom=el.scrollTop+el.clientHeight>=el.scrollHeight-1;
      if(dy>0?!atBottom:!atTop)return true;
    }
    if(el===stop)break;
    el=el.parentElement;
  }
  return false;
}

/**
 * Horizontal "sail" layout. Panels sit side by side in a native scroll-snap track, so swipe,
 * trackpad, keyboard and the buttons all drive the same scroll position. The water scene reads
 * that position every frame, which is what makes the sea continuous across every panel.
 */
export default function Sail({panels}:{panels:Record<PanelId,ReactNode>}){
  const track=useRef<HTMLDivElement>(null);
  const [index,setIndex]=useState(0);
  const [status,setStatus]=useState("");
  const idx=useRef(0);
  const reduced=useRef(false);
  const focusAfter=useRef(false);
  const settleTimer=useRef(0);

  const panelEl=(i:number)=>track.current?.children[i] as HTMLElement|undefined;

  const scrollToIndex=useCallback((i:number,smooth:boolean)=>{
    const el=track.current,p=el?.children[i] as HTMLElement|undefined;
    if(!el||!p)return;
    el.scrollTo({left:p.offsetLeft,behavior:smooth&&!reduced.current?"smooth":"auto"});
  },[]);

  const focusPanel=useCallback((i:number)=>{
    const p=track.current?.children[i] as HTMLElement|undefined;
    if(!p)return;
    const target=p.querySelector<HTMLElement>("h1,h2")||p;
    if(!target.hasAttribute("tabindex"))target.setAttribute("tabindex","-1");
    target.focus({preventScroll:true});
  },[]);

  const settled=useCallback(()=>{
    window.clearTimeout(settleTimer.current);
    if(focusAfter.current){focusAfter.current=false;focusPanel(idx.current)}
  },[focusPanel]);

  const commit=useCallback((i:number)=>{
    if(i===idx.current)return;
    idx.current=i;setIndex(i);
    const id=PANELS[i].id;
    announcePanel(id);writeHash(id);
    setStatus(`${PANELS[i].label}, section ${i+1} of ${PANELS.length}`);
  },[]);

  const go=useCallback((i:number,focus=false)=>{
    const el=track.current,t=clampIndex(i),p=el?.children[t] as HTMLElement|undefined;
    if(!el||!p)return;
    focusAfter.current=focus;
    if(Math.abs(el.scrollLeft-p.offsetLeft)<2){settled();return}
    scrollToIndex(t,true);
    window.clearTimeout(settleTimer.current);
    settleTimer.current=window.setTimeout(settled,900);
  },[scrollToIndex,settled]);

  const step=useCallback((d:number)=>{
    const next=idx.current+d;
    go(next>LAST?0:next,true);
  },[go]);

  // First paint: honour a shared link like /#about before the browser shows anything.
  useLayoutEffect(()=>{
    const i=panelIndex(window.location.hash.slice(1));
    if(i>0){
      scrollToIndex(i,false);
      idx.current=i;setIndex(i);
      announcePanel(PANELS[i].id);
    }else announcePanel("home");
  },[scrollToIndex]);

  useEffect(()=>{
    const el=track.current;
    if(!el)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current=motion.matches;
    const onMotion=()=>{reduced.current=motion.matches};
    motion.addEventListener("change",onMotion);

    let raf=0;
    const onScroll=()=>{
      if(!raf)raf=requestAnimationFrame(()=>{
        raf=0;
        commit(clampIndex(Math.round(el.scrollLeft/(el.clientWidth||1))));
      });
      window.clearTimeout(settleTimer.current);
      settleTimer.current=window.setTimeout(settled,140);
    };
    el.addEventListener("scroll",onScroll,{passive:true});
    el.addEventListener("scrollend",settled);

    // Mouse-wheel users have no horizontal axis: once a panel has nothing left to scroll
    // vertically, a deliberate wheel push turns the page. Momentum from a scroll that is still
    // settling is ignored so one flick never skips two panels.
    let lock=0,acc=0,accAt=0,lastVertical=0;
    const onWheel=(e:WheelEvent)=>{
      if(e.ctrlKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
      const dy=e.deltaMode===1?e.deltaY*16:e.deltaY;
      if(!dy)return;
      const now=performance.now();
      const current=panelEl(idx.current);
      if(!current)return;
      if(canScrollY(e.target,current,dy)){lastVertical=now;return}
      if(now<lock){lock=Math.max(lock,now+120);e.preventDefault();return}
      if(now-lastVertical<260)return;
      e.preventDefault();
      if(now-accAt>260)acc=0;
      accAt=now;acc+=dy;
      if(Math.abs(acc)>=56){
        const dir=acc>0?1:-1;acc=0;lock=now+750;
        const next=idx.current+dir;
        if(next>=0&&next<=LAST)go(next,false);
      }
    };
    el.addEventListener("wheel",onWheel,{passive:false});

    const onKey=(e:KeyboardEvent)=>{
      if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;
      const t=e.target as HTMLElement|null;
      if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
      e.preventDefault();
      const next=idx.current+(e.key==="ArrowRight"?1:-1);
      if(next>=0&&next<=LAST)go(next,true);
    };
    window.addEventListener("keydown",onKey);

    const onGoto=(e:Event)=>{
      const i=panelIndex((e as CustomEvent<{id:string}>).detail?.id);
      if(i>=0)go(i,true);
    };
    window.addEventListener(GOTO_EVENT,onGoto);

    const onHash=()=>{
      const i=window.location.hash?panelIndex(window.location.hash.slice(1)):0;
      if(i>=0&&i!==idx.current)go(i,false);
    };
    window.addEventListener("hashchange",onHash);

    // Rotation, zoom and window resizes change the panel width: land exactly on the current panel again.
    let resizeTimer=0;
    const onResize=()=>{
      window.clearTimeout(resizeTimer);
      resizeTimer=window.setTimeout(()=>scrollToIndex(idx.current,false),90);
    };
    window.addEventListener("resize",onResize);

    return()=>{
      motion.removeEventListener("change",onMotion);
      el.removeEventListener("scroll",onScroll);
      el.removeEventListener("scrollend",settled);
      el.removeEventListener("wheel",onWheel);
      window.removeEventListener("keydown",onKey);
      window.removeEventListener(GOTO_EVENT,onGoto);
      window.removeEventListener("hashchange",onHash);
      window.removeEventListener("resize",onResize);
      cancelAnimationFrame(raf);window.clearTimeout(settleTimer.current);window.clearTimeout(resizeTimer);
    };
  },[commit,go,scrollToIndex,settled]);

  // Panels that are off screen cannot take focus or be read by a screen reader.
  useEffect(()=>{
    const el=track.current;
    if(!el)return;
    Array.from(el.children).forEach((c,i)=>{(c as HTMLElement).inert=i!==index});
  },[index]);

  const onTrackClick=(e:MouseEvent<HTMLDivElement>)=>{
    const a=(e.target as HTMLElement).closest<HTMLElement>("[data-goto]");
    const i=a?panelIndex(a.dataset.goto||""):-1;
    if(!a||i<0||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();go(i,true);
  };

  const nextLabel=index<LAST?PANELS[index+1].label:"Start";
  return <WaterScene mode="sail" title="Parth Sharma" scroller={track} className="sail">
    <div ref={track} className="sail-track" onClick={onTrackClick}>
      {PANELS.map(p=><section key={p.id} id={p.id} aria-label={p.label} className={"sail-panel sail-panel-"+p.id} data-panel={p.id}>{panels[p.id]}</section>)}
    </div>
    <nav className="sail-controls" aria-label="Section navigation">
      <button type="button" className="sail-step sail-prev" onClick={()=>step(-1)} disabled={index===0} aria-label={index>0?"Previous section: "+PANELS[index-1].label:"Previous section"}><span aria-hidden="true">←</span></button>
      <ol className="sail-dots">{PANELS.map((p,i)=><li key={p.id}><button type="button" className={"sail-dot"+(i===index?" is-active":"")} onClick={()=>go(i,true)} aria-label={p.label} aria-current={i===index?"step":undefined} title={p.label}/></li>)}</ol>
      <button type="button" className="sail-step sail-next" onClick={()=>step(1)} aria-label={index<LAST?"Next section: "+nextLabel:"Back to the start"}><span className="sail-next-label">{nextLabel}</span><span aria-hidden="true">→</span></button>
    </nav>
    <p className="sr-only" role="status" aria-live="polite">{status}</p>
  </WaterScene>;
}
