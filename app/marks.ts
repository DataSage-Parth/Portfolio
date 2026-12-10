// Vector logo marks for each project, drawn straight onto a canvas.
// To use a real logo instead: put `public/logos/<slug>.png` in the repo and add the slug to
// `realLogos` below. The water scene then draws your image instead of the vector mark.
export const realLogos:string[]=[];

export type Mark = (ctx: CanvasRenderingContext2D, r: number, color: string) => void;

const stroke = (ctx: CanvasRenderingContext2D, r: number, color: string) => {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.6, r * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
};

// CareerDock — anchor at a dock
const anchor: Mark = (ctx, r, c) => {
  stroke(ctx, r, c);
  ctx.beginPath();
  ctx.arc(0, -r * 0.62, r * 0.17, 0, Math.PI * 2);
  ctx.moveTo(0, -r * 0.45);
  ctx.lineTo(0, r * 0.62);
  ctx.moveTo(-r * 0.36, -r * 0.18);
  ctx.lineTo(r * 0.36, -r * 0.18);
  ctx.moveTo(-r * 0.68, r * 0.12);
  ctx.quadraticCurveTo(-r * 0.62, r * 0.66, 0, r * 0.66);
  ctx.quadraticCurveTo(r * 0.62, r * 0.66, r * 0.68, r * 0.12);
  ctx.stroke();
};

// Aftercompile — shield with check (security audit)
const shield: Mark = (ctx, r, c) => {
  stroke(ctx, r, c);
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.72);
  ctx.lineTo(r * 0.58, -r * 0.48);
  ctx.lineTo(r * 0.52, r * 0.1);
  ctx.quadraticCurveTo(r * 0.42, r * 0.5, 0, r * 0.74);
  ctx.quadraticCurveTo(-r * 0.42, r * 0.5, -r * 0.52, r * 0.1);
  ctx.lineTo(-r * 0.58, -r * 0.48);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r * 0.24, r * 0.0);
  ctx.lineTo(-r * 0.05, r * 0.2);
  ctx.lineTo(r * 0.28, -r * 0.18);
  ctx.stroke();
};

// VivaVault — vault door
const vault: Mark = (ctx, r, c) => {
  stroke(ctx, r, c);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.66, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    ctx.moveTo(Math.cos(a) * r * 0.26, Math.sin(a) * r * 0.26);
    ctx.lineTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5);
  }
  ctx.stroke();
};

// Wayfinder — compass
const compass: Mark = (ctx, r, c) => {
  stroke(ctx, r, c);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.moveTo(r * 0.3, -r * 0.3);
  ctx.lineTo(r * 0.09, r * 0.09);
  ctx.lineTo(-r * 0.3, r * 0.3);
  ctx.lineTo(-r * 0.09, -r * 0.09);
  ctx.closePath();
  ctx.globalAlpha *= 0.9;
  ctx.fill();
  ctx.globalAlpha /= 0.9;
};

// Cynthia's Gauntlet — lightning bolt
const bolt: Mark = (ctx, r, c) => {
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.moveTo(r * 0.14, -r * 0.78);
  ctx.lineTo(-r * 0.46, r * 0.08);
  ctx.lineTo(-r * 0.04, r * 0.08);
  ctx.lineTo(-r * 0.16, r * 0.78);
  ctx.lineTo(r * 0.46, -r * 0.14);
  ctx.lineTo(r * 0.04, -r * 0.14);
  ctx.closePath();
  ctx.fill();
};

// EMP — exam seat grid
const grid: Mark = (ctx, r, c) => {
  stroke(ctx, r, c);
  ctx.beginPath();
  ctx.roundRect(-r * 0.64, -r * 0.64, r * 1.28, r * 1.28, r * 0.16);
  ctx.stroke();
  ctx.fillStyle = c;
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.arc(-r * 0.3 + i * r * 0.3, -r * 0.3 + j * r * 0.3, r * 0.07, 0, Math.PI * 2);
      ctx.fill();
    }
};

export const marks: Record<string, Mark> = {
  careerdock: anchor,
  aftercompile: shield,
  vivavault: vault,
  wayfinder: compass,
  "cynthia-gauntlet": bolt,
  emp: grid,
};

export const accents: Record<string, string> = {
  careerdock: "#ffffff",
  aftercompile: "#ffffff",
  vivavault: "#ffffff",
  wayfinder: "#ffffff",
  "cynthia-gauntlet": "#ffffff",
  emp: "#ffffff",
};

export const shortNames: Record<string, string> = {
  careerdock: "CareerDock",
  aftercompile: "Aftercompile",
  vivavault: "VivaVault",
  wayfinder: "Wayfinder",
  "cynthia-gauntlet": "Gauntlet",
  emp: "EMP",
};
