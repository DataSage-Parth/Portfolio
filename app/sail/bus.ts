// Shared vocabulary for the horizontal "sail" experience.
// The header navigation, the track and the in-panel buttons talk through
// two window events so no component reaches into another one's DOM.
export const PANELS=[
  {id:"home",label:"Home"},
  {id:"projects",label:"Projects"},
  {id:"about",label:"About"},
  {id:"achievements",label:"Achievements"},
  {id:"community",label:"Community"},
  {id:"contact",label:"Contact"},
] as const;
export type PanelId=typeof PANELS[number]["id"];

export const GOTO_EVENT="sail:goto";
export const PANEL_EVENT="sail:panel";

export const panelIndex=(id:string)=>PANELS.findIndex(p=>p.id===id);

export function gotoPanel(id:PanelId){
  window.dispatchEvent(new CustomEvent(GOTO_EVENT,{detail:{id}}));
}

type SailWindow=Window&{__sailPanel?:PanelId};
export const readCurrentPanel=():PanelId=>(window as SailWindow).__sailPanel||"home";
export function announcePanel(id:PanelId){
  (window as SailWindow).__sailPanel=id;
  window.dispatchEvent(new CustomEvent(PANEL_EVENT,{detail:{id}}));
}
