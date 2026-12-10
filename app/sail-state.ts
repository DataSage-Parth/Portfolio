import type {RefObject} from "react";
export const stops=["home","projects","about","achievements","community","contact"] as const;
export const stopNames=["Home","Projects","About","Achievements","Community","Contact"] as const;
export type Stop=typeof stops[number];
export function hashIndex(hash:string){const n=stops.indexOf(hash.replace(/^#/,"").split("&")[0] as Stop);return n<0?0:n}
export function panelIndex(left:number,width:number){return Math.max(0,Math.min(stops.length-1,Math.round(left/Math.max(1,width))))}
export type SailState={
 track:RefObject<HTMLDivElement|null>;
 home:RefObject<HTMLElement|null>;
 drag:RefObject<HTMLDivElement|null>;
 offset:number;
 active:number;
};
