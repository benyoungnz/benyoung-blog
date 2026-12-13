// @ts-nocheck
// Film for the "How Midnight Blizzard used OAuth apps to read Microsoft's email" explainer.
// Pure canvas drawing: createFilm(ctx) returns the timeline the Explainer player drives.
// Drawn on a fixed 1600x900 stage; the player scales the context to the canvas size.
// Sources: MSRC (19 January 2024) and Microsoft Threat Intelligence (25 January 2024) on the Midnight Blizzard attack,
// and Wiz's analysis (8 February 2024). Where a step is Wiz's reconstruction rather than Microsoft's account, the film says so.

export default function createFilm(ctx) {
const W=1600,H=900;
const C={bg:'#F5F8F4',grid:'rgba(18,32,26,0.05)',ink:'#12201A',muted:'#5F6E66',node:'#9AA69F',nodeHi:'#3B4A42',
  green:'#0B7A3A',red:'#BF3A1F',amber:'#9A5200',purple:'#5636C8',teal:'#456251',sky:'#1B5FB0',panel:'#FFFFFF',panelLine:'#C5D0C4',
  tile:'#EBF1EA',active:'#C5D0C4'};
const FONT='"Instrument Sans Variable", "Instrument Sans", system-ui, sans-serif';
const MONO='"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace';
const DISPLAY='"Bricolage Grotesque Variable", "Bricolage Grotesque", system-ui, sans-serif';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const prog=(t,a,b)=>ease(clamp((t-a)/(b-a),0,1));
const win=(t,a,b,f=.45)=>Math.min(prog(t,a,a+f),1-prog(t,b-f,b));
const frac=x=>x-Math.floor(x);
function rrect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function text(s,x,y,size,color,weight=400,align='left',alpha=1,font=FONT){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.font=`${weight} ${size}px ${font}`;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(s,x,y);ctx.globalAlpha=1;}
const mono=(s,x,y,size,color,weight=500,align='left',alpha=1)=>text(s,x,y,size,color,weight,align,alpha,MONO);
function textW(s,size,weight=400,font=FONT){ctx.font=`${weight} ${size}px ${font}`;return ctx.measureText(s).width;}
function circle(x,y,r,fill,stroke,lw=2,alpha=1){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}ctx.globalAlpha=1;}
function pill(label,x,y,bg,fg,alpha,size=17){if(alpha<=0)return 0;const w=textW(label,size,600)+24;ctx.globalAlpha=alpha;rrect(x,y-size-3,w,size+14,(size+14)/2);ctx.fillStyle=bg;ctx.fill();ctx.globalAlpha=1;text(label,x+12,y+2,size,fg,600,'left',alpha);return w;}
const pillC=(label,cx,y,bg,fg,alpha,size=17)=>pill(label,cx-(textW(label,size,600)+24)/2,y,bg,fg,alpha,size);
function panel(x,y,w,h,alpha,o={}){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x,y,w,h,o.r??14);ctx.fillStyle=o.fill||C.panel;ctx.fill();ctx.strokeStyle=o.stroke||C.panelLine;ctx.lineWidth=o.lw||1.5;if(o.dash)ctx.setLineDash([6,6]);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;}
let CAPHOLD=false; // presenter mode: each message holds until the next one starts
function caption(t,list){list.forEach(([a,b,s],i)=>{let al;if(CAPHOLD){const na=i+1<list.length?list[i+1][0]:1e9;al=t<na?prog(t,a,a+.8):1-prog(t,na,na+.4);}else al=win(t,a,b,.8);if(al>0){const dy=(1-prog(t,a,a+.8))*10;text(s,800,118+dy,44,C.ink,650,'center',al,DISPLAY);}});}
function backdrop(){ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);ctx.strokeStyle=C.grid;ctx.lineWidth=1;for(let x=0;x<=W;x+=50){ctx.beginPath();ctx.moveTo(x+.5,0);ctx.lineTo(x+.5,H);ctx.stroke();}for(let y=0;y<=H;y+=50){ctx.beginPath();ctx.moveTo(0,y+.5);ctx.lineTo(W,y+.5);ctx.stroke();}}
function agentGlyph(x,y,s,stroke,fill,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s,y-s,s*2,s*2,s*.45);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();
  ctx.beginPath();ctx.moveTo(x,y-s*.5);ctx.lineTo(x+s*.16,y-s*.16);ctx.lineTo(x+s*.5,y);ctx.lineTo(x+s*.16,y+s*.16);ctx.lineTo(x,y+s*.5);ctx.lineTo(x-s*.16,y+s*.16);ctx.lineTo(x-s*.5,y);ctx.lineTo(x-s*.16,y-s*.16);ctx.closePath();ctx.fillStyle=stroke;ctx.fill();ctx.globalAlpha=1;}
function personGlyph(x,y,r,stroke,fill,alpha){if(alpha<=0)return;circle(x,y,r,fill,stroke,2.5,alpha);ctx.globalAlpha=alpha;ctx.fillStyle=stroke;
  ctx.beginPath();ctx.arc(x,y-r*.24,r*.3,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(x,y+r*.58,r*.52,Math.PI,0);ctx.fill();ctx.globalAlpha=1;}
function shieldGlyph(x,y,s,stroke,fill,alpha,tick=true){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.85,y-s*.62);ctx.lineTo(x+s*.85,y+s*.05);
  ctx.quadraticCurveTo(x+s*.8,y+s*.72,x,y+s);ctx.quadraticCurveTo(x-s*.8,y+s*.72,x-s*.85,y+s*.05);ctx.lineTo(x-s*.85,y-s*.62);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=s<12?1.5:2.5;ctx.stroke();ctx.globalAlpha=1;
  if(tick)check(x-s*.38,y+s*.02,s*.95,stroke,alpha);}
function drawEdge(x1,y1,x2,y2,color,lw,alpha,progress=1,bend=0,dash=null){
  if(alpha<=0||progress<=0)return;
  const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1;
  const cx=mx-dy/len*bend*len,cy=my+dx/len*bend*len;
  ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=lw;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);
  const steps=28;for(let i=1;i<=Math.ceil(steps*progress);i++){const u=Math.min(1,i/steps,progress);const x=(1-u)*(1-u)*x1+2*(1-u)*u*cx+u*u*x2;const y=(1-u)*(1-u)*y1+2*(1-u)*u*cy+u*u*y2;ctx.lineTo(x,y);}
  ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;}
function arrowHead(x,y,dir,color,alpha){if(alpha<=0)return;ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(dir);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-11,-6);ctx.lineTo(-11,6);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.restore();}
function arrow(x1,y1,x2,y2,color,alpha,p=1){if(alpha<=0||p<=0)return;const x=lerp(x1,x2,p),y=lerp(y1,y2,p);drawEdge(x1,y1,x,y,color,2,alpha);if(p>=1)arrowHead(x2,y2,Math.atan2(y2-y1,x2-x1),color,alpha);}
function blockX(x,y,alpha,s=9){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=C.red;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(x-s,y-s);ctx.lineTo(x+s,y+s);ctx.moveTo(x+s,y-s);ctx.lineTo(x-s,y+s);ctx.stroke();ctx.globalAlpha=1;}
function check(x,y,s,col,alpha,p=1){if(alpha<=0||p<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x,y);
  if(p<.4){const u=p/.4;ctx.lineTo(x+s*.35*u,y+s*.35*u);}else{const u=(p-.4)/.6;ctx.lineTo(x+s*.35,y+s*.35);ctx.lineTo(x+s*.35+s*.65*u,y+s*.35-s*.8*u);}
  ctx.stroke();ctx.lineCap='butt';ctx.lineJoin='miter';ctx.globalAlpha=1;}
function wrapText(s,x,y,maxW,size,weight,color,alpha,lh){ctx.font=`${weight} ${size}px ${FONT}`;const words=s.split(' ');let line='',yy=y;
  for(const w of words){const test=line?line+' '+w:w;if(ctx.measureText(test).width>maxW&&line){text(line,x,yy,size,color,weight,'left',alpha);ctx.font=`${weight} ${size}px ${FONT}`;line=w;yy+=lh;}else line=test;}
  if(line)text(line,x,yy,size,color,weight,'left',alpha);return yy;}
function ring(x,y,r,col,alpha,pulse=0){if(alpha<=0)return;circle(x,y,r,null,col,2.5,alpha);if(pulse>0){const ph=frac(pulse);circle(x,y,r+ph*16,null,col,1.5,alpha*(1-ph)*.8);}}

/* ---------------- Extra glyphs ---------------- */
function serverGlyph(x,y,s,stroke,fill,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s*.75,y-s,s*1.5,s*2,4);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-s*.75,y-s/3);ctx.lineTo(x+s*.75,y-s/3);ctx.moveTo(x-s*.75,y+s/3);ctx.lineTo(x+s*.75,y+s/3);ctx.stroke();
  ctx.fillStyle=stroke;[-2/3,0,2/3].forEach(k=>{ctx.beginPath();ctx.arc(x-s*.38,y+k*s,2.2,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;}
function deviceGlyph(x,y,stroke,fill,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-17,y-14,34,23,3);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-8,y+15);ctx.lineTo(x+8,y+15);ctx.moveTo(x,y+9);ctx.lineTo(x,y+15);ctx.stroke();ctx.globalAlpha=1;}
function lockGlyph(x,y,s,col,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y-s*.2,s*.42,Math.PI,0);ctx.stroke();ctx.fillStyle=col;rrect(x-s*.6,y-s*.2,s*1.2,s*.95,2);ctx.fill();ctx.globalAlpha=1;}
function keyGlyph(x,y,s,col,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x-s*.5,y,s*.35,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-s*.15,y);ctx.lineTo(x+s*.8,y);ctx.moveTo(x+s*.55,y);ctx.lineTo(x+s*.55,y+s*.3);ctx.moveTo(x+s*.8,y);ctx.lineTo(x+s*.8,y+s*.3);ctx.stroke();ctx.globalAlpha=1;}
function certGlyph(x,y,s,col,fill,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s,y-s*.7,s*2,s*1.4,4);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle=col;ctx.fillRect(x-s*.7,y-s*.4,s*.9,2.5);ctx.fillRect(x-s*.7,y-s*.1,s*.7,2.5);ctx.beginPath();ctx.arc(x+s*.5,y+s*.25,s*.28,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
function phoneGlyph(x,y,s,col,fill,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s*.5,y-s*.85,s,s*1.7,4);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y+s*.6,2,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
function attacker(x,y,alpha,label=false){if(alpha<=0)return;personGlyph(x,y,18,C.red,'#FFDCD2',alpha);if(label)pillC('Storm-0501',x,y-30,C.red,'#FFDCD2',alpha,13);}
// eased movement through [time, x, y] keyframes
function path(t,kf){if(t<=kf[0][0])return[kf[0][1],kf[0][2]];for(let i=0;i<kf.length-1;i++){const[a,x1,y1]=kf[i],[b,x2,y2]=kf[i+1];if(t<b){const u=ease(clamp((t-a)/(b-a),0,1));return[lerp(x1,x2,u),lerp(y1,y2,u)];}}const l=kf[kf.length-1];return[l[1],l[2]];}
// a point u (0..1) along a polyline
function along(pts,u){const seg=[];let tot=0;for(let i=0;i<pts.length-1;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(d);tot+=d;}
  let d=clamp(u,0,1)*tot;for(let i=0;i<seg.length;i++){if(d<=seg[i]||i===seg.length-1){const k=seg[i]?d/seg[i]:0;return[lerp(pts[i][0],pts[i+1][0],k),lerp(pts[i][1],pts[i+1][1],k)];}d-=seg[i];}}
function polyline(pts,col,lw,alpha,dash=null){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=lw;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>ctx.lineTo(p[0],p[1]));ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;}
function beam(x,top,h,col,label,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha*.35;ctx.fillStyle=col;ctx.fillRect(x-5,top,10,h);ctx.globalAlpha=alpha;ctx.fillRect(x-1.5,top,3,h);ctx.globalAlpha=1;
  pillC(label,x,top-8,col,'#FFFFFF',alpha,13);}

function appGlyph(x,y,s,stroke,fill,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s,y-s,s*2,s*2,s*.35);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle=stroke;const q=s*.32,g=s*.12;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{rrect(x+a*(q/2+g)-q/2,y+b*(q/2+g)-q/2,q,q,2);ctx.fill();});ctx.globalAlpha=1;}
function houseGlyph(x,y,s,col,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-s,y);ctx.lineTo(x,y-s*.9);ctx.lineTo(x+s,y);ctx.moveTo(x-s*.75,y-s*.2);ctx.lineTo(x-s*.75,y+s*.8);ctx.lineTo(x+s*.75,y+s*.8);ctx.lineTo(x+s*.75,y-s*.2);ctx.stroke();ctx.globalAlpha=1;}
function mailGlyph(x,y,s,col,alpha,fill){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s,y-s*.65,s*2,s*1.3,3);if(fill){ctx.fillStyle=fill;ctx.fill();}ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.moveTo(x-s,y-s*.6);ctx.lineTo(x,y+s*.1);ctx.lineTo(x+s,y-s*.6);ctx.stroke();ctx.globalAlpha=1;}

/* ---------------- The stage: two tenants ---------------- */
const ATT=[130,500];
const PROX=[300,420,540,660].map(y=>[290,y]);
const TEST={x:420,y:190,w:400,h:620},CORP={x:1080,y:190,w:440,h:620};
const ACC=[[500,320],[610,320],[720,320],[500,420],[610,420],[720,420]];
const WEAK=4;
const TAPP=[620,640];
const BAD=[[950,300],[950,400],[950,500]];
const MBX=[];for(let r=0;r<5;r++)for(let c=0;c<6;c++)MBX.push([1140+c*64,320+r*52]);
const HIT=[{i:1,l:'Senior leadership'},{i:9,l:'Cybersecurity'},{i:16,l:'Legal'},{i:26,l:'Other functions'}];
const NEWU=[1450,740];
function stage(t,o={}){
  const a=o.a??1,ta=o.test??a,ca=o.corp??a;
  // attacker and proxies
  personGlyph(ATT[0],ATT[1],26,C.red,'#FFDCD2',o.att??a);text('Midnight Blizzard',ATT[0],ATT[1]+52,14,C.red,700,'center',o.att??a);
  const pa=o.prox??0;PROX.forEach(p=>houseGlyph(p[0],p[1],16,C.amber,pa));text('Residential proxies',290,250,13,C.amber,600,'center',pa);
  // test tenant
  panel(TEST.x,TEST.y,TEST.w,TEST.h,ta,{fill:'#E6DEFE',stroke:'#C9B9FB'});text('Legacy test tenant',TEST.x+22,TEST.y+36,18,'#5636C8',700,'left',ta);
  pill('Non-production',TEST.x+22,TEST.y+72,'#E6DEFE','#5636C8',ta,12);
  ACC.forEach((p,i)=>{const own=i===WEAK&&(o.owned??0)>0;personGlyph(p[0],p[1],20,own?C.red:C.nodeHi,own?'#FFDCD2':'#F5F8F4',ta);
    if(i!==WEAK)lockGlyph(p[0]+18,p[1]-16,10,C.green,ta);else pillC('No MFA',p[0],p[1]+46,C.red,'#FFDCD2',ta*(o.noMfa??1),12);});
  const tapp=o.tapp??ta;const taCol=(o.appOwned??0)>0?C.red:C.purple;
  appGlyph(TAPP[0],TAPP[1],26,taCol,(o.appOwned??0)>0?'#FFDCD2':'#E6DEFE',tapp);text('Test OAuth app',TAPP[0],TAPP[1]+50,15,C.ink,600,'center',tapp);
  // corporate tenant
  panel(CORP.x,CORP.y,CORP.w,CORP.h,ca,{fill:'#EBF1EA'});text('Microsoft corporate tenant',CORP.x+22,CORP.y+36,18,C.ink,700,'left',ca);
  text('Exchange Online',CORP.x+22,CORP.y+86,14,C.muted,600,'left',ca);
  const hit=o.hit??0;
  MBX.forEach((p,i)=>{const h=HIT.find(x=>x.i===i);const red=h&&hit>0;const glow=o.all??0;
    mailGlyph(p[0],p[1],16,red?C.red:glow>0?C.amber:C.nodeHi,ca*(red?1:1-.35*hit),red?'#FFDCD2':null);});
  // the bridge from the test app into the corporate tenant
  const ba=o.bridge??0;if(ba>0){drawEdge(TAPP[0]+30,TAPP[1],CORP.x-4,TAPP[1],C.purple,3,ba,o.bridgeP??1);if((o.bridgeP??1)>=1)arrowHead(CORP.x-2,TAPP[1],0,C.purple,ba);
    text('Elevated access',950,TAPP[1]-14,14,C.purple,700,'center',ba);}
}

/* ---------------- Part one: A forgotten test tenant ---------------- */
// [time, account] for each spray attempt. A few per account, spread out. The last one works.
const TRIES=[[12.6,0],[13.6,2],[14.6,5],[15.8,1],[17,3],[18.4,0],[19.6,2],[21,5],[22.4,1],[23.8,3],[25,4]];
const F1={dur:34};
F1.render=function(t){
  backdrop();
  stage(t,{test:prog(t,.4,1.2),corp:prog(t,1.2,2),att:prog(t,11.6,12.2),prox:prog(t,12.2,12.8),owned:prog(t,26.4,27),noMfa:prog(t,7,7.6)});
  ring(ACC[WEAK][0],ACC[WEAK][1],30,C.red,win(t,7,12,.4),t*.7);
  TRIES.forEach(([s,i],k)=>{const u=clamp((t-s)/1,0,1);if(u<=0)return;const via=PROX[k%4];const tgt=ACC[i];
    const pts=[[ATT[0]+28,ATT[1]],via,[tgt[0]-22,tgt[1]]];const ok=i===WEAK;
    if(u<1){const[x,y]=along(pts,u);circle(x,y,6,ok?C.red:C.nodeHi,null,0,1);}
    else if(!ok)blockX(tgt[0],tgt[1]-36,1-prog(t,s+1.6,s+2.2),7);});
  const sa=win(t,12.4,26,.4);
  text('A few tries per account, spread out',TEST.x+TEST.w/2,500,15,C.amber,600,'center',sa);
  ring(ACC[WEAK][0],ACC[WEAK][1],30,C.red,prog(t,26.2,26.8));
  pillC('Signed in',ACC[WEAK][0],ACC[WEAK][1]-40,C.red,'#FFDCD2',prog(t,26.6,27.2),13);
  caption(t,[[.4,6.6,'Late November 2023. A legacy test tenant.'],[6.8,12,'One of its accounts had no MFA.'],[12.2,20,'A password spray, a few tries per account.'],
    [20.2,26,'Through residential proxies, so no bad IPs to block.'],[26.2,34,'One guess works.']]);
};
F1.beats=[[0,'A legacy test tenant'],[12.2,'Password spray'],[20.2,'Residential proxies'],[26.2,'One guess works']];

/* ---------------- Part two: An app with a way in ---------------- */
const F2={dur:36};
F2.render=function(t){
  backdrop();
  const own=prog(t,15.6,16.2);
  stage(t,{prox:.5,owned:1,bridge:prog(t,6.6,7.2),bridgeP:prog(t,6.6,8.4),appOwned:own});
  ring(TAPP[0],TAPP[1],40,C.purple,win(t,.6,13,.4),t*.7);
  drawEdge(ACC[WEAK][0]+10,ACC[WEAK][1]+24,TAPP[0]-10,TAPP[1]-30,C.red,2.5,prog(t,13.4,14),prog(t,13.4,15.2),.1,[7,5]);
  // a new credential on the app (Wiz's reconstruction)
  const ka=prog(t,20.4,21);keyGlyph(TAPP[0]+48,TAPP[1]-30,16,C.red,ka);
  const wa=win(t,20.4,27.4,.4);
  if(wa>0){panel(TEST.x+20,700,TEST.w-40,90,wa,{fill:'#FFFFFF',stroke:C.amber});text("Wiz's reconstruction",TEST.x+40,728,13,C.amber,700,'left',wa);
    wrapText('Add a secret to the app, then sign in as the app with it.',TEST.x+40,758,TEST.w-80,16,500,C.ink,wa,22);}
  // acting as an app: a token across the bridge
  if(t>27.4){const u=frac((t-27.4)/2.2);const x=lerp(TAPP[0]+40,CORP.x-20,u);panel(x-44,TAPP[1]+18,88,26,1,{fill:'#FFDCD2',stroke:C.red,r:8});mono('app token',x,TAPP[1]+36,12,C.red,700,'center',1);}
  pillC('Signs in with a secret. No MFA prompt.',950,TAPP[1]+92,C.red,'#FFDCD2',prog(t,28.4,29),13);
  caption(t,[[.4,6.4,'In the test tenant, an old OAuth test app.'],[6.6,13,'It had elevated access to the corporate environment.'],[13.2,20.2,'From that account, they took control of the app.'],
    [20.4,27.2,'Wiz reconstructs how: a new secret on the app.'],[27.4,36,'Now they act as an app, not a person.']]);
};
F2.beats=[[0,'An old test app'],[6.6,'Access across tenants'],[13.2,'Taking the app'],[27.4,'Acting as an app']];

/* ---------------- Part three: More apps, more access ---------------- */
const F3={dur:40};
F3.render=function(t){
  backdrop();
  const glow=win(t,22.4,30,.5);
  stage(t,{prox:.5,owned:1,bridge:1,appOwned:1,all:glow});
  // new OAuth apps
  BAD.forEach((p,i)=>appGlyph(p[0],p[1],22,C.red,'#FFDCD2',prog(t,.6+i*.6,1.2+i*.6)));
  text('New OAuth apps',950,250,15,C.red,700,'center',prog(t,1.4,2));
  text("Microsoft didn't say which tenant",950,546,12,C.muted,500,'center',win(t,2.4,7,.4));
  // a user to consent
  const ua=prog(t,7.4,8);personGlyph(NEWU[0],NEWU[1],22,C.red,'#FFDCD2',ua);pillC('New user',NEWU[0],NEWU[1]-36,C.red,'#FFDCD2',ua,12);
  BAD.forEach((p,i)=>drawEdge(NEWU[0]-20,NEWU[1]-10,p[0]+26,p[1]+6,C.red,1.5,win(t,9.6,14.4,.4)*.7,prog(t,9.6+i*.3,10.8+i*.3),.08,[4,5]));
  pillC('Consent',1180,640,C.red,'#FFDCD2',win(t,10.4,14.4,.4),12);
  // the role
  BAD.forEach((p,i)=>{const s=14.6+i*.6;const u=clamp((t-s)/1.4,0,1);if(u>0&&u<1){const x=lerp(TAPP[0]+20,p[0],ease(u)),y=lerp(TAPP[1]-30,p[1],ease(u));circle(x,y,7,C.amber,null,0,1);}
    if(t>s+1.4)pillC('full_access_as_app',p[0],p[1]+50,'#FFE9C9',C.amber,prog(t,s+1.4,s+1.8),12);});
  drawEdge(TAPP[0]+20,TAPP[1]-30,BAD[2][0]-20,BAD[2][1]+20,C.amber,1.5,win(t,14.4,21,.4)*.6,1,0,[4,5]);
  // what the role means
  BAD.forEach(p=>drawEdge(p[0]+24,p[1],CORP.x+30,p[1]+20,C.amber,2,glow*.7,prog(t,22.4,23.6)));
  const ra=win(t,22.6,40,.5);
  if(ra>0){panel(60,600,330,200,ra,{fill:'#FFFFFF',stroke:C.amber});mono('full_access_as_app',82,636,16,C.amber,700,'left',ra);
    wrapText('An Office 365 Exchange Online app role. Mailbox access through EWS, as the app.',82,670,286,16,500,C.ink,ra,22);
    text('Needs admin consent.',82,770,15,C.muted,600,'left',prog(t,25,25.6)*ra);}
  caption(t,[[.4,7.2,'They created more OAuth apps.'],[7.4,14.2,'And a new user in the corporate tenant, to grant consent.'],[14.4,22.2,'The test app gave them full_access_as_app.'],
    [22.4,30,'Mailbox access across Exchange Online.'],[30.2,40,"No mailbox owner's password needed."]]);
};
F3.beats=[[0,'New OAuth apps'],[7.4,'A user to consent'],[14.4,'full_access_as_app'],[30.2,'No passwords needed']];

/* ---------------- Part four: Reading the email ---------------- */
const F4={dur:36};
F4.render=function(t){
  backdrop();
  const hit=prog(t,.8,1.6);
  stage(t,{prox:.5,owned:1,bridge:1,appOwned:1,hit});
  BAD.forEach(p=>{appGlyph(p[0],p[1],22,C.red,'#FFDCD2',1);});
  HIT.forEach((h,k)=>{const p=MBX[h.i];ring(p[0],p[1],24,C.red,hit,t*.6+k*.25);
    const la=prog(t,6.4+k*.6,7+k*.6);const y=620+k*32;circle(1140,y-5,5,C.red,null,0,la);text(h.l,1156,y,16,C.ink,500,'left',la);});
  // email and attachments out
  if(t>13.2){HIT.forEach((h,k)=>{const p=MBX[h.i];const b=BAD[k%3];const u=frac((t-13.2)*.5+k/4);const x=lerp(p[0]-16,b[0]+24,u),y=lerp(p[1],b[1],u);
    mailGlyph(x,y,9,C.red,Math.min(1,u*5,(1-u)*5),'#FFDCD2');});
    drawEdge(BAD[0][0]-10,BAD[0][1]-28,ATT[0]+10,ATT[1]-34,C.red,2,prog(t,13.6,14.4)*.6,prog(t,13.6,15),.22,[6,6]);
    pillC('Emails and attachments',560,174,C.red,'#FFDCD2',prog(t,14.4,15),13);}
  // what they were after
  const oa=prog(t,20.4,21);
  if(oa>0){panel(60,640,330,150,oa,{fill:'#FFFFFF',stroke:C.red});text('What they were after',82,674,13,C.muted,600,'left',oa);
    wrapText('Information about Midnight Blizzard itself',82,712,286,20,700,C.ink,oa,27);}
  // timeline
  const tl=prog(t,27.4,28);
  if(tl>0){const y=860;ctx.globalAlpha=tl;ctx.fillStyle=C.panelLine;ctx.fillRect(420,y-1,1100,2);ctx.globalAlpha=1;
    [[420,'Late November 2023','Spray begins',C.red],[1080,'12 January 2024','Detected',C.green],[1520,'19 January 2024','Disclosed',C.sky]].forEach(([x,d,l,c],i)=>{const a=prog(t,27.6+i*.6,28.2+i*.6);
      circle(x,y,7,c,null,0,a);text(d,x,y-16,14,c,700,i===2?'right':i===0?'left':'center',a);text(l,x,y+26,13,C.muted,500,i===2?'right':i===0?'left':'center',a);});}
  caption(t,[[.4,6.2,'A very small percentage of corporate mailboxes.'],[6.4,13,'Senior leadership, cybersecurity, legal and others.'],[13.2,20.2,'Some emails and attachments taken.'],
    [20.4,27.2,'Microsoft says they were looking for themselves.'],[27.4,36,'Detected 12 January, weeks after it began.']]);
};
F4.beats=[[0,'Which mailboxes'],[13.2,'Email taken'],[20.4,'What they wanted'],[27.4,'Detected']];

/* ---------------- Part five: What a reset leaves ---------------- */
const LEFT=[
  {t:'Test tenant account',s:'Password guessed',after:'Password reset',fixed:true},
  {t:'Test OAuth app',s:'Elevated corporate access',after:'Still has it'},
  {t:'Secret on the app',s:'Added by the attacker (Wiz)',after:'Still valid'},
  {t:'New OAuth apps',s:'Registered by the attacker',after:'Still registered'},
  {t:'Consenting user',s:'Created in the corporate tenant',after:'Still exists'},
  {t:'full_access_as_app',s:'Granted to their apps',after:'Still granted'}];
const CW5=420,CH5=150,CX5=(W-(3*CW5+2*30))/2;
const CTRL=['MFA on every account, test tenants included','Audit apps with full_access_as_app and other app-only permissions','Review multi-tenant apps with admin consent','Watch for new app credentials followed by a jump in EWS calls','Scope app mailbox access with RBAC for Applications in Exchange','Detect on behaviour, not IP addresses'];
const F5={dur:42};
F5.render=function(t){
  backdrop();
  const out=prog(t,17.4,18.4);
  const sweep=clamp((t-8.6)/2.2,0,1);
  if(out<1)LEFT.forEach((c,i)=>{const col=i%3,row=Math.floor(i/3);const x=CX5+col*(CW5+30),y=220+row*(CH5+24);
    const ap=prog(t,.4+i*.2,1+i*.2)*(1-out);if(ap<=0)return;
    const red=prog(t,2.6+i*.5,3+i*.5);const fixed=c.fixed&&t>10.8;const after=prog(t,12.4+i*.5,12.9+i*.5);
    panel(x,y,CW5,CH5,ap,{fill:fixed?'#D3FBDD':red>.5?'#FFDCD2':C.panel,stroke:fixed?C.green:red>.5?C.red:C.panelLine,lw:red>.5||fixed?2.5:1.5});
    if(c.t==='full_access_as_app')mono(c.t,x+22,y+42,19,C.ink,700,'left',ap);else text(c.t,x+22,y+42,20,C.ink,700,'left',ap);
    text(c.s,x+22,y+72,16,C.muted,400,'left',ap);
    if(fixed){check(x+24,y+CH5-34,16,C.green,ap,prog(t,10.8,11.4));text(c.after,x+52,y+CH5-22,17,C.green,700,'left',ap);}
    else if(!c.fixed)text(c.after,x+22,y+CH5-22,17,C.red,700,'left',after*ap);});
  const ba=prog(t,7.8,8.4)*(1-out);
  if(ba>0){const x=CX5,y=600,w=3*CW5+60,h=70;panel(x,y,w,h,ba,{fill:'#D3FBDD',stroke:C.green});
    ctx.save();rrect(x,y,w,h,14);ctx.clip();ctx.globalAlpha=ba*.35;ctx.fillStyle=C.green;ctx.fillRect(x,y,w*sweep,h);ctx.restore();ctx.globalAlpha=1;
    text('Reset the password and revoke sessions',x+w/2,y+44,24,C.ink,700,'center',ba);}
  const la=prog(t,18.4,19.2);
  if(la>0){panel(250,200,1100,600,la,{stroke:C.purple,lw:2});appGlyph(316,268,22,C.purple,'#E6DEFE',la);text('Treat apps as identities',360,280,28,C.ink,700,'left',la);
    CTRL.forEach((s,i)=>{const a=prog(t,19.8+i*1.5,20.4+i*1.5);const y=370+i*68;check(300,y-12,20,C.purple,a,a);text(s,340,y,22,C.ink,500,'left',a);});}
  caption(t,[[.4,7.6,'Everything Midnight Blizzard left in place.'],[7.8,12.2,'Reset the account they guessed.'],[12.4,17.2,'The apps, secrets and grants all stay.'],
    [17.4,29,'Microsoft and Wiz both point at the apps.'],[29.2,42,'App permissions outlive every password reset.']]);
};
F5.beats=[[0,'What they left'],[7.8,'Reset one account'],[17.4,'What to check']];

/* ---------------- Summary: loops as an outro ---------------- */
const F6={dur:9};
function vizDoor(cx,cy,t,ap){const c=t%6;[-80,0,80].forEach((dx,i)=>{personGlyph(cx+dx,cy,20,i===2&&c>2.4&&c<5.4?C.red:C.nodeHi,'#F5F8F4',ap);if(i<2)lockGlyph(cx+dx+16,cy-16,9,C.green,ap);});
  const u=clamp((c-.6)/1.6,0,1);if(u>0&&u<1)circle(lerp(cx-160,cx+60,u),cy-40+Math.sin(u*Math.PI)*-10,6,C.red,null,0,ap);}
function vizApp(cx,cy,t,ap){const c=t%6;appGlyph(cx-80,cy,24,c>1.4?C.red:C.purple,c>1.4?'#FFDCD2':'#E6DEFE',ap);keyGlyph(cx-80+36,cy-26,12,C.red,ap*prog(c,.8,1.2)*(1-prog(c,5.2,5.8)));
  [-40,0,40].forEach((dy,i)=>appGlyph(cx+90,cy+dy,13,C.red,'#FFDCD2',ap*prog(c,2+i*.4,2.4+i*.4)*(1-prog(c,5.2,5.8))));}
function vizMail(cx,cy,t,ap){const c=t%6;for(let r=0;r<3;r++)for(let k=0;k<5;k++){const hit=(r*5+k)%6===1;mailGlyph(cx-120+k*60,cy-50+r*50,15,hit&&c>1?C.red:C.nodeHi,ap,hit&&c>1?'#FFDCD2':null);}}
F6.render=function(t){backdrop();
  const cards=[{x:130,title:'A forgotten door',lines:['Legacy test tenant, no MFA','Low and slow password spray','Residential proxies']},
    {x:590,title:'Become an app',lines:['Old test app, corporate access','New apps, a user to consent','full_access_as_app']},
    {x:1050,title:'Read the mail',lines:['Leadership, security, legal','Emails and attachments taken','Detected weeks later']}];
  cards.forEach((c,k)=>{const ap=prog(t,.6+k*.5,1.4+k*.5);if(ap<=0)return;const dy=(1-ap)*16;const x=c.x,y=196+dy,w=420,h=448;const cx=x+w/2;
    panel(x,y,w,h,ap,{lw:1.5});
    ctx.save();rrect(x+20,y+20,w-40,220,12);ctx.clip();ctx.globalAlpha=ap;ctx.fillStyle='#EBF1EA';ctx.fillRect(x+20,y+20,w-40,220);ctx.globalAlpha=1;
    if(k===0)vizDoor(cx,y+140,t,ap);else if(k===1)vizApp(cx,y+130,t,ap);else vizMail(cx,y+130,t,ap);
    ctx.restore();
    text(c.title,x+28,y+290,28,C.ink,700,'left',ap,DISPLAY);
    c.lines.forEach((l,i)=>{const ly=y+334+i*34;circle(x+36,ly-6,4,C.red,null,0,ap);text(l,x+56,ly,17,C.muted,400,'left',ap);});});
  const fb=prog(t,2.2,3);
  if(fb>0){const x=130,y=672,w=1340,h=84;
    ctx.globalAlpha=fb;rrect(x,y,w,h,14);ctx.fillStyle='#FFDCD2';ctx.fill();ctx.strokeStyle=C.red;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    text("Midnight Blizzard, from Microsoft's January 2024 disclosures and Wiz's analysis",800,y+52,26,C.ink,700,'center',fb);}
  caption(t,[[.3,1e9,'Apps are identities too.']]);
};
F6.beats=[[0,'Apps are identities too']];

const PARTS=[F1,F2,F3,F4,F5,F6];
const G=['Part one: A forgotten test tenant','Part two: An app with a way in','Part three: More apps, more access','Part four: Reading the email','Part five: What a reset leaves','Summary'];
const OFF=[];let acc=0;PARTS.forEach(p=>{OFF.push(acc);acc+=p.dur;});
const beats=PARTS.flatMap((p,g)=>p.beats.map(([a,b])=>[Math.round((a+OFF[g])*10)/10,b,g]));

return {
  width: W,
  height: H,
  duration: acc,
  groups: G,
  beats,
  render(t, { holdCaptions = false } = {}) {
    CAPHOLD = holdCaptions;
    let g = PARTS.length - 1;
    while (g > 0 && t < OFF[g]) g--;
    PARTS[g].render(t - OFF[g]);
  },
};
}
