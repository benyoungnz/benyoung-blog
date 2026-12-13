// @ts-nocheck
// Film for the "What the post-quantum warning is about" explainer.
// Pure canvas drawing: createFilm(ctx) returns the timeline the Explainer player drives.
// Drawn on a fixed 1600x900 stage; the player scales the context to the canvas size.
// Vendor-neutral. The two sites and their data are illustrative. No product is shown.
// Sources: NSA press statement and NSA, CISA and ONCD joint statement (2 December 2026); CIRG initial assessment of the Anthropic lattice papers (30 November 2026); Google Quantum AI ECDLP-256 resource estimates (March 2026); ASD Planning for post-quantum cryptography; US EO 14412 milestones. Sites and data are illustrative.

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

function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
function bubble(x,y,w,h,hdr,body,alpha,o={}){if(alpha<=0)return;panel(x,y,w,h,alpha,{fill:o.fill||'#F5F8F4',stroke:o.stroke,lw:2});
  text(hdr,x+20,y+30,14,o.hc||C.muted,600,'left',alpha);wrapText(body,x+20,y+62,w-40,20,600,C.ink,alpha,27);}
function docCard(x,y,w,h,alpha,stroke){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x,y,w,h,6);ctx.fillStyle='#FFFFFF';ctx.fill();ctx.strokeStyle=stroke||'#C5D0C4';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='rgba(59,74,66,.3)';for(let k=0;k<3;k++)ctx.fillRect(x+8,y+10+k*8,(w-16)*(k===2?.55:1),3);ctx.globalAlpha=1;}
function appGlyph(x,y,s,stroke,fill,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s,y-s,s*2,s*2,s*.35);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle=stroke;const q=s*.32,g=s*.12;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{rrect(x+a*(q/2+g)-q/2,y+b*(q/2+g)-q/2,q,q,2);ctx.fill();});ctx.globalAlpha=1;}
function mailGlyph(x,y,s,col,alpha,fill){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x-s,y-s*.65,s*2,s*1.3,3);if(fill){ctx.fillStyle=fill;ctx.fill();}ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.moveTo(x-s,y-s*.6);ctx.lineTo(x,y+s*.1);ctx.lineTo(x+s,y-s*.6);ctx.stroke();ctx.globalAlpha=1;}
function houseGlyph(x,y,s,col,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-s,y);ctx.lineTo(x,y-s*.9);ctx.lineTo(x+s,y);ctx.moveTo(x-s*.75,y-s*.2);ctx.lineTo(x-s*.75,y+s*.8);ctx.lineTo(x+s*.75,y+s*.8);ctx.lineTo(x+s*.75,y-s*.2);ctx.stroke();ctx.globalAlpha=1;}
function badge(label,alpha){pill(label,W-210,70,'#FFE9C9',C.amber,alpha,13);}
// A panel of cards that turn red, then a sweep that fixes only some of them. Used for "what a reset leaves behind" beats.
function cardGrid(t,cards,o){const cols=o.cols||4,cw=o.cw||320,ch=o.ch||150,gap=o.gap||28,x0=(W-(cols*cw+(cols-1)*gap))/2,y0=o.y||220;
  cards.forEach((c,i)=>{const x=x0+(i%cols)*(cw+gap),y=y0+Math.floor(i/cols)*(ch+24);const ap=prog(t,(o.in||.4)+i*.18,(o.in||.4)+.6+i*.18)*(o.alpha??1);if(ap<=0)return;
    const red=c.hit!==false&&t>(o.red||3)+i*.4;const fixed=c.fixed&&t>(o.fix||11);
    panel(x,y,cw,ch,ap,{fill:fixed?'#D3FBDD':red?'#FFDCD2':C.panel,stroke:fixed?C.green:red?C.red:C.panelLine,lw:red||fixed?2.5:1.5});
    text(c.t,x+22,y+42,20,C.ink,700,'left',ap);if(c.s)text(c.s,x+22,y+72,16,C.muted,400,'left',ap);
    const after=prog(t,(o.after||12.4)+i*.4,(o.after||12.4)+.5+i*.4);
    if(fixed){check(x+24,y+ch-34,16,C.green,ap,prog(t,o.fix||11,(o.fix||11)+.6));text(c.after||'Fixed',x+52,y+ch-22,17,C.green,700,'left',ap);}
    else if(c.after)text(c.after,x+22,y+ch-22,17,C.red,700,'left',after*ap);});}
// The looping summary card used as every film's outro. viz(k,cx,cy,t,ap) draws the small animation in card k.
function summary(t,cards,footer,line,viz,tone='green'){backdrop();
  cards.forEach((c,k)=>{const ap=prog(t,.6+k*.5,1.4+k*.5);if(ap<=0)return;const dy=(1-ap)*16;const x=130+k*460,y=196+dy,w=420,h=448;const cx=x+w/2;
    panel(x,y,w,h,ap,{lw:1.5});
    ctx.save();rrect(x+20,y+20,w-40,220,12);ctx.clip();ctx.globalAlpha=ap;ctx.fillStyle='#EBF1EA';ctx.fillRect(x+20,y+20,w-40,220);ctx.globalAlpha=1;
    if(viz)viz(k,cx,y+130,t,ap);ctx.restore();
    text(c.title,x+28,y+290,28,C.ink,700,'left',ap,DISPLAY);
    c.lines.forEach((l,i)=>{const ly=y+334+i*34;check(x+30,ly-6,14,C[tone],ap);text(l,x+56,ly,17,C.muted,400,'left',ap);});});
  const fb=prog(t,2.2,3);
  if(fb>0){const x=130,y=672,w=1340,h=84;const fill={green:'#D3FBDD',red:'#FFDCD2',purple:'#E6DEFE'}[tone]||'#D3FBDD';
    ctx.globalAlpha=fb;rrect(x,y,w,h,14);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=C[tone];ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    text(footer,800,y+52,26,C.ink,700,'center',fb);}
  caption(t,[[.3,1e9,line]]);}
// Give the scene's hero object some pop: a soft halo behind it, a filled disc, a strong stroke.
// icon(x,y,size,stroke,fill,alpha) draws the glyph on top, e.g. (x,y,s,st,f,a)=>shieldGlyph(x,y,s,st,f,a).
function halo(x,y,r,col,alpha,pulse=0){if(alpha<=0)return;const g=ctx.createRadialGradient(x,y,r*.3,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.length===7?col+'00':'rgba(255,255,255,0)');
  ctx.globalAlpha=alpha*(.32+.1*Math.sin(pulse*Math.PI*2));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
function hub(x,y,r,col,fill,alpha,icon,o={}){if(alpha<=0)return;halo(x,y,r*2.1,col,alpha,o.pulse||0);circle(x,y,r,fill,col,3,alpha);
  if(icon)icon(x,y,r*.55,o.iconCol||C.ink,o.iconFill||col,alpha);}

/* ---------------- Shared stage: two sites, one link, the key exchange in the middle ---------------- */
const SL={x:140,y:240,w:420,h:300}, SR={x:1040,y:240,w:420,h:300};
const LINKY=400, HUB={x:800,y:400,r:44};
const TAPX=650;
const FILL={sky:'#D7EBFF',amber:'#FFE9C9',green:'#D3FBDD',red:'#FFDCD2'};
const keyIcon=(x,y,s,st,f,a)=>keyGlyph(x-2,y,s*1.15,st,a);
const twoLocks=(x,y,s,st,f,a)=>{lockGlyph(x-s*.6,y+2,s*.85,st,a);lockGlyph(x+s*.6,y+2,s*.85,st,a);};

function block(bx,by,lp,a){
  const on=lp>.5;
  ctx.globalAlpha=a;rrect(bx,by,70,44,6);ctx.fillStyle=on?FILL.green:C.tile;ctx.fill();ctx.strokeStyle=on?C.green:C.panelLine;ctx.lineWidth=on?2:1.5;ctx.stroke();ctx.globalAlpha=1;
  if(!on){ctx.globalAlpha=a*.5;ctx.fillStyle=C.nodeHi;for(let r=0;r<3;r++)ctx.fillRect(bx+12,by+12+r*8,r===2?28:46,3);ctx.globalAlpha=1;}
  lockGlyph(bx+35,by+20,16,C.green,a*lp);
}

function world(t,o){
  const a=o.a??1;if(a<=0)return;
  [SL,SR].forEach((s,i)=>{
    panel(s.x,s.y,s.w,s.h,a);
    text(i?'DR or cloud site':'Your data centre',s.x+24,s.y+44,26,C.ink,700,'left',a);
    text('Servers, storage and backups',s.x+24,s.y+76,18,C.muted,400,'left',a);
    for(let k=0;k<8;k++){
      const bx=s.x+46+(k%4)*86, by=s.y+116+Math.floor(k/4)*60;
      const lp=o.locked?1:(o.lockT!=null?prog(t,o.lockT+k*.12+i*.5,o.lockT+.5+k*.12+i*.5):0);
      block(bx,by,lp,a);
    }
    if(o.aesA>0)mono('AES-256',s.x+24,s.y+s.h-20,18,C.green,600,'left',a*o.aesA);
  });
  const col=o.hubCol||C.sky;
  drawEdge(SL.x+SL.w,LINKY,HUB.x-HUB.r-8,LINKY,C.panelLine,3,a);
  drawEdge(HUB.x+HUB.r+8,LINKY,SR.x,LINKY,C.panelLine,3,a);
  if(o.flow){for(let i=0;i<4;i++){const u=frac(t*.22+i/4);const x=lerp(SL.x+SL.w+14,SR.x-14,u);if(Math.abs(x-HUB.x)<HUB.r+18)continue;
    ctx.globalAlpha=a;rrect(x-10,LINKY-7,20,14,4);ctx.fillStyle=C.tile;ctx.fill();ctx.strokeStyle=o.flowCol||C.sky;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;}}
  hub(HUB.x,HUB.y,HUB.r,col,FILL[{[C.sky]:'sky',[C.amber]:'amber',[C.green]:'green'}[col]]||FILL.sky,a,o.hybrid?twoLocks:keyIcon,{pulse:t*.5});
  if(o.ring>0)ring(HUB.x,HUB.y,HUB.r+10,col,a*o.ring,t*.7);
  if(o.keyFlow>0){const u=frac(t*.35);const x=lerp(SL.x+SL.w+20,SR.x-20,u);if(Math.abs(x-HUB.x)>HUB.r+20)keyGlyph(x,LINKY-24,24,C.sky,a*o.keyFlow);}
  text(o.hubLabel||'Key exchange',HUB.x,HUB.y+HUB.r+38,24,C.ink,700,'center',a);
  if(o.hubSub)mono(o.hubSub,HUB.x,HUB.y+HUB.r+66,18,o.subCol||C.muted,500,'center',a*(o.subA??1));
}

function tap(t,a,o={}){
  if(a<=0)return;
  drawEdge(TAPX,LINKY+6,TAPX,630,C.red,2.5,a,1,0,[6,6]);
  attacker(TAPX,655,a);
  const tok=o.tokCol||C.red;
  for(let i=0;i<3;i++){const u=frac(t*.5+i/3);const p=along([[TAPX,LINKY+8],[TAPX,628],[606,656]],u);
    ctx.globalAlpha=a;rrect(p[0]-9,p[1]-7,18,14,3);ctx.fillStyle=tok===C.red?FILL.red:FILL.green;ctx.fill();ctx.strokeStyle=tok;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;}
  panel(290,606,310,100,a,{fill:FILL.red,stroke:C.red,lw:2});
  text('Saved for later',310,644,22,C.red,700,'left',a);
  text(o.line||'Encrypted, unread',310,680,18,C.ink,400,'left',a);
}

// One big card at a time: slides in from the right, holds, slides out left. Dots show position.
function carousel(t,t0,step,n,draw){
  for(let i=0;i<n;i++){const a0=t0+i*step,a1=a0+step;const a=win(t,a0,a1,.45);if(a<=0)continue;
    const dx=(1-prog(t,a0,a0+.45))*90-prog(t,a1-.45,a1)*90;draw(i,dx,a);}
  const da=win(t,t0,t0+n*step,.45);if(da<=0)return;
  for(let i=0;i<n;i++){const on=t>=t0+i*step&&t<t0+(i+1)*step;circle(800-(n-1)*16+i*32,812,on?7:5,on?C.ink:C.node,null,0,da);}
}
// The review card that closes each set: a short heading, the points in large type, one line to remember.
function review(t,t0,t1,head,rows,footer,o={}){
  const a=win(t,t0,t1,.5);if(a<=0)return;const dy=(1-prog(t,t0,t0+.5))*16;const col=o.col||C.sky;
  const h=o.h||(150+rows.length*74+(footer?70:0)),y=o.y||(470-h/2)+dy;
  panel(220,y,1160,h,a,{fill:FILL[o.fill||'sky'],stroke:col,lw:2.5});
  pill('Review',260,y+50,col,'#EBF1EA',a,18);
  text(head,260,y+104,32,C.ink,700,'left',a);
  rows.forEach(([b,s,c],i)=>{const ra=a*prog(t,t0+.4+i*.35,t0+.8+i*.35);const ry=y+164+i*74;
    circle(276,ry-8,15,FILL.green,c||C.green,2,ra);check(269,ry-8,12,c||C.green,ra);
    text(b,306,ry,26,C.ink,700,'left',ra);if(s)text(s,306+textW(b,26,700)+16,ry,22,C.muted,400,'left',ra);});
  if(footer){const fa=a*prog(t,t0+.6+rows.length*.35,t0+1.1+rows.length*.35);
    ctx.globalAlpha=fa;ctx.fillStyle=C.panelLine;ctx.fillRect(260,y+h-80,1080,1.5);ctx.globalAlpha=1;
    text(footer,260,y+h-34,24,o.footCol||C.amber,700,'left',fa);}
}

/* ---------------- Part one: Encryption today ---------------- */
const F1={dur:24};
F1.render=function(t){
  backdrop();
  const a=prog(t,.3,1.1);
  const sub=prog(t,12.8,13.6);
  world(t,{a,lockT:7,aesA:prog(t,8.6,9.4),flow:t>1,flowCol:C.sky,keyFlow:win(t,12.8,18,.5),ring:win(t,12.6,18,.5),
    hubSub:sub>0?'RSA, elliptic curves':null,subA:sub});
  const c1=win(t,2,6.1,.4),c2=win(t,3,6.1,.4);
  pillC('Lock on the data',SL.x+SL.w/2,610,C.active,C.ink,c1,22);
  pillC('Lock on the data',SR.x+SR.w/2,610,C.active,C.ink,c1,22);
  pillC('Lock on the connection',HUB.x,610,C.active,C.ink,c2,22);
  text('One shared key locks and unlocks the data',HUB.x,690,26,C.ink,600,'center',win(t,9.4,12.1,.4));
  text('Each connection agrees a fresh key this way',HUB.x,690,26,C.ink,600,'center',win(t,14,18.1,.4));
  // signatures: a signed update travels from the vendor into the DR site
  const va=prog(t,18.6,19.3);
  serverGlyph(560,730,28,C.nodeHi,C.tile,va);
  text('Software vendor',560,800,20,C.muted,600,'center',va);
  text('Signed with RSA or elliptic curves',610,742,24,C.ink,600,'left',prog(t,19.2,19.8));
  const pa=prog(t,19.4,19.8);
  if(pa>0){const p=path(t,[[19.4,560,690],[20.6,1530,690],[21.6,1530,200],[22.2,1430,196]]);
    docCard(p[0]-30,p[1]-22,60,44,pa,C.amber);certGlyph(p[0]+30,p[1]+16,11,C.amber,FILL.amber,pa);}
  check(1270,194,18,C.green,prog(t,22.3,22.6),prog(t,22.3,22.9));
  text('Genuine',1298,204,22,C.green,700,'left',prog(t,22.4,22.9));
  caption(t,[[.4,5.8,'Most encryption uses two kinds of lock.'],[6.2,11.8,'AES-256 scrambles the data itself.'],
    [12.2,17.8,'Public-key maths agrees that key over the network.'],[18.2,24,'The same maths proves software is genuine.']]);
  badge('Illustrative',a);
};
F1.beats=[[0,'Two kinds of lock'],[6,'The data lock'],[12,'The key exchange'],[18,'Signatures']];

/* ---------------- Part two: What changed ---------------- */
const F2={dur:27};
F2.render=function(t){
  backdrop();
  world(t,{a:.3,locked:true,aesA:1,flow:true,flowCol:C.sky,hubCol:C.amber,ring:1,hubSub:'RSA, elliptic curves'});
  // quantum pressure: the resource estimate shrinks
  let pa=win(t,.6,7,.5);
  if(pa>0){panel(260,570,1080,270,pa);
    text('Resources needed to break 256-bit elliptic curves',300,618,26,C.ink,700,'left',pa);
    const bw=lerp(1000,50,prog(t,2.4,5));
    ctx.globalAlpha=pa*prog(t,2.4,3);ctx.setLineDash([6,6]);rrect(300,640,1000,42,6);ctx.strokeStyle=C.node;ctx.lineWidth=1.5;ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    ctx.globalAlpha=pa;rrect(300,640,bw,42,6);ctx.fillStyle=C.amber;ctx.fill();ctx.globalAlpha=1;
    text('Earlier estimate',1284,669,20,'#FFE9C9',700,'right',pa*(1-prog(t,2.4,3)));
    text('Latest estimate',300+bw+16,669,20,C.amber,700,'left',pa*prog(t,4.8,5.4));
    text('Google Quantum AI, March 2026: about 20 times fewer qubits',300,738,24,C.ink,600,'left',pa*prog(t,4.6,5.3));
    text('Still far beyond any quantum computer that exists today',300,780,22,C.muted,400,'left',pa*prog(t,5.2,5.9));}
  // AI joins in
  pa=win(t,7.4,14,.5);
  if(pa>0){panel(260,570,1080,270,pa);
    agentGlyph(400,676,36,C.amber,FILL.amber,pa);text('AI labs',400,752,22,C.ink,600,'center',pa);
    houseGlyph(1200,680,38,C.nodeHi,pa);text('US government',1200,752,22,C.ink,600,'center',pa);
    const u=prog(t,8.8,11.4);if(u>0&&u<1)mailGlyph(lerp(460,1140,u),684,20,C.amber,pa,FILL.amber);
    pillC('The NSA says: disclosed privately',800,632,FILL.amber,C.amber,pa*prog(t,9.6,10.2),20);
    text('Discoveries that affect some cryptography in use today',800,808,24,C.ink,600,'center',pa*prog(t,11.4,12));}
  // the warning: two statements, same day
  pa=win(t,14.4,20.5,.5);
  if(pa>0){[[260,'NSA, 2 December','A significant threat to cryptographic systems.',C.amber,14.6],[820,'NSA, CISA and ONCD, same day','Not an immediate and widespread threat.',C.sky,15.6]].forEach(([x,h,b,c,s])=>{
      const ba=pa*prog(t,s,s+.6);panel(x,570,520,190,ba,{fill:'#F5F8F4',stroke:c,lw:2.5});
      text(h,x+28,614,20,c,700,'left',ba);wrapText(b,x+28,664,464,28,700,C.ink,ba,38);});
    pillC('Neither names an algorithm, a company or a finding',800,814,FILL.amber,C.amber,pa*prog(t,17,17.6),20);}
  // what's public
  pa=win(t,20.9,27.4,.5);
  if(pa>0){panel(260,570,1080,270,pa);
    docCard(300,600,120,190,pa,C.amber);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)circle(326+i*24+j*6,660+j*28,4,C.amber,null,0,pa*.8);
    text('The one published result, 30 November',460,616,26,C.ink,700,'left',pa);
    text('An AI-found quantum attack on lattice maths,',460,654,22,C.muted,400,'left',pa);
    text('the maths under the new standards, not RSA',460,684,22,C.muted,400,'left',pa);
    const ba=pa*prog(t,22.2,22.9),lead='Independent review: over 2';
    text(lead,460,748,30,C.ink,700,'left',ba);const lw=textW(lead,30,700);
    text('1000',460+lw+2,730,19,C.amber,700,'left',ba);
    text('quantum operations',460+lw+6+textW('1000',19,700),748,30,C.ink,700,'left',ba);
    text('Cryptography Incident Review Group, smallest standard key sizes',460,796,19,C.muted,400,'left',ba);}
  caption(t,[[.4,6.8,'Quantum computers threaten the public-key maths.'],[7.2,13.8,'Now AI is finding new maths as well.'],
    [14.2,20.3,'The NSA warned, but gave no details.'],[20.7,27,'The one published attack is far from practical.']]);
};
F2.beats=[[0,'Quantum pressure'],[7,'AI joins in'],[14,'The warning'],[20.5,"What's public"]];

/* ---------------- Part three: Harvest now, decrypt later ---------------- */
function dial(cx,cy,r,turn,col,a,t,unknown){
  if(a<=0)return;circle(cx,cy,r,'#EBF1EA',C.panelLine,2,a);
  if(unknown){ctx.globalAlpha=a;ctx.setLineDash([10,10]);ctx.lineDashOffset=-t*20;ctx.beginPath();ctx.arc(cx,cy,r-10,0,Math.PI*2);ctx.strokeStyle=col;ctx.lineWidth=6;ctx.stroke();ctx.setLineDash([]);ctx.lineDashOffset=0;ctx.globalAlpha=1;
    text('?',cx,cy+28,80,col,700,'center',a);return;}
  ctx.globalAlpha=a;ctx.beginPath();ctx.arc(cx,cy,r-10,-Math.PI/2,-Math.PI/2+turn*Math.PI*2);ctx.strokeStyle=col;ctx.lineWidth=9;ctx.lineCap='round';ctx.stroke();ctx.lineCap='butt';
  const ang=-Math.PI/2+t*.9;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(ang)*(r-30),cy+Math.sin(ang)*(r-30));ctx.strokeStyle=C.nodeHi;ctx.lineWidth=4;ctx.stroke();ctx.globalAlpha=1;
  circle(cx,cy,7,C.nodeHi,null,0,a);}
// a big single card: icon disc on the left, title, line, and an optional mono tag
function bigCard(x,y,w,h,a,o){
  panel(x,y,w,h,a,{stroke:o.stroke||C.panelLine,lw:o.stroke?2.5:1.5});
  circle(x+130,y+h/2,72,o.disc||FILL.sky,o.stroke||C.sky,3,a);o.icon(x+130,y+h/2,a);
  text(o.title,x+250,y+h/2-30,38,C.ink,700,'left',a);
  text(o.line,x+250,y+h/2+18,26,C.muted,400,'left',a);
  if(o.tag)mono(o.tag,x+250,y+h/2+64,24,o.tagCol||C.amber,600,'left',a);}
// what an adversary can record: every path whose session key comes from a public-key handshake
const TAKEN=[
  ['Web, cloud and admin sessions','Browsers, SaaS, cloud APIs, SSH','TLS, SSH',(x,y,a)=>appGlyph(x,y,30,C.ink,C.tile,a)],
  ['VPNs and site links','Branch, partner and remote access','IPsec, IKE, WireGuard',(x,y,a)=>houseGlyph(x,y+6,34,C.ink,a)],
  ['Replication and offsite copies','Between sites and to cloud storage','TLS',(x,y,a)=>serverGlyph(x,y,30,C.ink,C.tile,a)],
  ['Stolen encrypted files','Backup files whose keys are wrapped','RSA key wrap',(x,y,a)=>lockGlyph(x,y+6,44,C.ink,a)],
];
const IMPACT=[
  ['Health and personal records','Private for life, not just for now',(x,y,a)=>personGlyph(x,y,34,C.amber,FILL.amber,a)],
  ['IP, contracts and deals','Designs and plans stay valuable for years',(x,y,a)=>docCard(x-34,y-26,68,52,a,C.amber)],
  ['Secrets inside the traffic','Passwords and API keys never changed',(x,y,a)=>keyGlyph(x,y,42,C.amber,a)],
];
const CLOCKS=[['How long it must stay secret','Years to decades',.85,C.sky,false],['How long upgrading takes','Years',.55,C.sky,false],['How long the crypto holds','No one can say',0,C.amber,true]];
const F3={dur:46};
F3.render=function(t){
  backdrop();
  // harvest now
  const wa=prog(t,.3,1)*(1-prog(t,6.6,7.2));
  world(t,{a:wa,locked:true,aesA:1,flow:true,flowCol:C.sky,hubSub:'RSA, elliptic curves'});
  tap(t,prog(t,1.2,1.9)*wa);
  text('Nothing breaks, and nobody notices.',740,668,26,C.ink,600,'left',prog(t,3.4,4)*wa);
  badge('Illustrative',wa);
  // what gets taken, one at a time, then a review
  carousel(t,7.4,2.5,TAKEN.length,(i,dx,a)=>{const [h,s,tech,g]=TAKEN[i];
    bigCard(200+dx,260,1200,400,a,{title:h,line:s,tag:tech,icon:g});});
  review(t,17.4,21,'What can be recorded today',[['Web, cloud and admin sessions'],['VPNs and site links'],['Replication and offsite copies'],['Stolen files with wrapped keys']],
    'AES-256 holds. The public-key handshake is the weak point.',{col:C.sky});
  // the impact: a timeline frame, then one scenario at a time, then a review
  const ia=prog(t,21.2,21.8)*(1-prog(t,29.2,29.8));
  if(ia>0){const ap=prog(t,21.4,23);
    drawEdge(340,232,340+(1220-340)*ap,232,C.amber,3,ia,1,0,[8,8]);if(ap>=1)arrowHead(1232,232,0,C.amber,ia);
    circle(300,232,14,FILL.red,C.red,3,ia);text('Recorded',300,198,24,C.ink,700,'center',ia);mono('2026',300,282,22,C.red,600,'center',ia);
    const da=ia*prog(t,22.6,23.2);circle(1290,232,14,FILL.amber,C.amber,3,da);text('Decrypted',1290,198,24,C.ink,700,'center',da);mono('Years later',1290,282,22,C.amber,600,'center',da);}
  carousel(t,23.2,2,IMPACT.length,(i,dx,a)=>{const [h,s,g]=IMPACT[i];
    bigCard(200+dx,340,1200,380,a,{title:h,line:s,icon:g,stroke:C.amber,disc:FILL.amber});});
  review(t,29.4,33,'Who it hurts, years later',[['Health and personal records','private for life'],['IP, contracts and deals','still worth stealing'],['Secrets in the traffic','still open doors']],
    'No alert fires when the data is taken.',{col:C.amber,fill:'amber'});
  // three clocks, one at a time, then backups as the review
  carousel(t,33.4,2.4,CLOCKS.length,(i,dx,a)=>{const [h,v,turn,col,unk]=CLOCKS[i];const x=200+dx;
    panel(x,230,1200,460,a);dial(x+230,460,140,turn*prog(t,33.6+i*2.4,34.8+i*2.4),col,a,t,unk);
    text(h,x+440,440,40,C.ink,700,'left',a);text(v,x+440,500,34,col,700,'left',a);});
  review(t,40.8,46,'Backups keep the most data, for the longest',[['Every system','gathered in one place'],['Kept for years','often longer than production'],['Copied offsite','across networks someone could watch']],
    'High value to harvest, so plan them early.',{col:C.amber,fill:'amber'});
  caption(t,[[.4,6.8,'Traffic recorded today can be read later.'],[7.2,17.2,'Anything protected by a public-key handshake.'],
    [17.4,20.8,'The handshake is the weak point, not AES-256.'],[21.2,29.2,'The damage lands years after the theft.'],
    [29.4,32.8,'No alert fires when the data is taken.'],[33.2,40.6,'Your data outlives the crypto protecting it.'],
    [40.8,46,'Backups keep the most data, for the longest.']]);
};
F3.beats=[[0,'Harvest now'],[7,'What gets taken'],[21,'The impact'],[33,'Three clocks']];

/* ---------------- Part four: Getting ready now ---------------- */
const PHASES=[
  ['Now','See it',C.sky,[['Find where public-key crypto lives','Apps, certificates, VPNs and appliances'],
    ['Rank by how long data stays secret','Data private for 5 to 20 years goes first'],
    ['Ask vendors for paths and dates','And what works under your compliance settings']]],
  ['Next','Shrink it',C.amber,[['Hybrid key exchange on long-lived paths','Replication, offsite copies and site links'],
    ['Check what is actually negotiated','And whether a connection falls back to classic'],
    ["Isolate what can't change yet",'Segment it and restrict who can reach it']]],
  ['Then','Prove it',C.green,[['Recover identity, CAs and keys first','Before you change any trust infrastructure'],
    ['Plan signatures and roots of trust','Code signing, firmware and long-lived keys'],
    ['Build in crypto agility','So the next algorithm change is routine']]],
];
const F4={dur:31};
F4.render=function(t){
  backdrop();
  const wa=prog(t,.3,1)*(1-prog(t,12.6,13.2));
  const hy=prog(t,6.6,7.6)>.5;
  world(t,{a:wa,locked:true,aesA:1,flow:true,flowCol:hy?C.green:C.sky,hubCol:hy?C.green:C.amber,hybrid:hy,ring:hy?win(t,6.6,12.6,.5):win(t,.5,6,.5),
    hubLabel:hy?'Hybrid key exchange':'Key exchange',hubSub:hy?'Classic + ML-KEM':'RSA, elliptic curves',subCol:hy?C.green:C.muted});
  // what stays strong, what changes
  const s1=win(t,1,6.2,.4)*wa;
  pillC('Strong today',SL.x+SL.w/2,610,FILL.green,C.green,s1,22);
  pillC('Strong today',SR.x+SR.w/2,610,FILL.green,C.green,s1,22);
  const s2=win(t,2.4,6.2,.4)*wa;
  text('Still public-key maths, so plan to change it',800,690,26,C.ink,600,'center',s2);
  [['Key exchange',460],['Signatures',800],['Keys wrapped with RSA',1140]].forEach(([l,x],i)=>pillC(l,x,760,FILL.amber,C.amber,s2*prog(t,2.8+i*.4,3.3+i*.4),22));
  // hybrid first
  const ta=win(t,7,13,.5)*wa;
  tap(t,ta,{tokCol:C.green,line:'New copies need both broken'});
  pillC('An attacker must break both',HUB.x+60,590,FILL.green,C.green,ta*prog(t,7.8,8.4),22);
  text('Protects new traffic.',740,668,26,C.ink,700,'left',ta*prog(t,9,9.6));
  text('Copies already taken stay at risk.',740,706,26,C.amber,700,'left',ta*prog(t,9.6,10.2));
  // getting ready: one phase at a time, then a review
  carousel(t,13.4,4,PHASES.length,(k,dx,a)=>{const [when,name,col,items]=PHASES[k];const x=200+dx,y=196;const s0=13.4+k*4;
    panel(x,y,1200,580,a,{stroke:col,lw:2.5});
    pill(when,x+40,y+56,col,'#EBF1EA',a,20);
    text(name,x+40,y+116,44,C.ink,700,'left',a);
    items.forEach(([h,s],i)=>{const ia=a*prog(t,s0+.5+i*.6,s0+1+i*.6);const iy=y+214+i*120;
      circle(x+62,iy-10,20,FILL.green,C.green,2.5,ia);check(x+52,iy-10,16,C.green,ia,prog(t,s0+.8+i*.6,s0+1.3+i*.6));
      text(h,x+104,iy,30,C.ink,700,'left',ia);text(s,x+104,iy+38,24,C.muted,400,'left',ia);});});
  review(t,25.6,31,'See it, shrink it, then prove it',[['Now:','find public-key crypto and rank by data lifetime',C.sky],['Next:','hybrid key exchange, then check what is negotiated',C.amber],['Then:','prove recovery, then plan signatures and keys',C.green]],
    'Australia and US federal deadlines: end of 2030.',{col:C.green,fill:'green',footCol:C.ink});
  caption(t,[[.4,5.8,'AES-256 at rest stays strong.'],[6.2,12.8,'Swap the key exchange first, using hybrid.'],
    [13.2,21.2,'Start with what must stay secret longest.'],[21.4,25.4,'Make every change one you can recover from.'],
    [25.6,31,'See it, shrink it, then prove it.']]);
  badge('Illustrative',wa);
};
F4.beats=[[0,'What stays strong'],[6,'Hybrid first'],[13,'Getting ready'],[21.4,'Prove recovery']];

/* ---------------- Summary: loops as an outro ---------------- */
// The house summary, with larger type so it reads at half size inline.
function bigSummary(t,cards,footer,line,viz){backdrop();
  cards.forEach((c,k)=>{const ap=prog(t,.6+k*.5,1.4+k*.5);if(ap<=0)return;const dy=(1-ap)*16;const x=130+k*460,y=190+dy,w=420,h=460;const cx=x+w/2;
    panel(x,y,w,h,ap,{lw:1.5});
    ctx.save();rrect(x+20,y+20,w-40,200,12);ctx.clip();ctx.globalAlpha=ap;ctx.fillStyle='#EBF1EA';ctx.fillRect(x+20,y+20,w-40,200);ctx.globalAlpha=1;
    viz(k,cx,y+120,t,ap);ctx.restore();
    text(c.title,x+28,y+272,30,C.ink,700,'left',ap);
    c.lines.forEach((l,i)=>{const ly=y+324+i*44;check(x+30,ly-8,16,C.green,ap);text(l,x+60,ly,22,C.ink,400,'left',ap);});});
  const fb=prog(t,2.2,3);
  if(fb>0){const x=130,y=678,w=1340,h=84;ctx.globalAlpha=fb;rrect(x,y,w,h,14);ctx.fillStyle=FILL.green;ctx.fill();ctx.strokeStyle=C.green;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    text(footer,800,y+54,26,C.ink,700,'center',fb);}
  caption(t,[[.3,1e9,line]]);}
const FS={dur:9};
FS.render=function(t){
  bigSummary(t,[
    {title:'Data at rest',lines:['AES-256 stays strong','Not the target here','Keep keys apart']},
    {title:'Key exchange',lines:['Most exposed today','Move to hybrid','Check the result']},
    {title:'Signatures, keys',lines:['Plan for ML-DSA','Inventory old keys','Prove recovery first']}],
    'Sources: NSA, CISA, ONCD, NIST, ASD, CIRG, Google Quantum AI','Your data will outlive the maths protecting it.',
    (k,cx,cy,tt,ap)=>{
      if(k===0){[-1,0,1].forEach(i=>block(cx-35+i*86,cy-22,1,ap));}
      if(k===1){drawEdge(cx-150,cy,cx-44,cy,C.panelLine,3,ap);drawEdge(cx+44,cy,cx+150,cy,C.panelLine,3,ap);hub(cx,cy,36,C.green,FILL.green,ap,twoLocks,{pulse:tt*.5});}
      if(k===2){certGlyph(cx,cy,34,C.green,FILL.green,ap);ring(cx,cy,58,C.green,ap*.8,tt*.7);}
    });
};
FS.beats=[[0,'Takeaway']];

/* ---------------- Reading time: stretch the holds where text sits on screen ---------------- */
// Each segment is [start, end, factor] in the part's original seconds. Inside a segment time runs
// slower by that factor, so text stays up longer while build-ups and transitions keep their pace.
function stretch(F,segs){
  const inner=F.render,old=F.dur,K=[[0,0]];let nt=0,ot=0;
  segs.slice().sort((x,y)=>x[0]-y[0]).forEach(([a,b,k])=>{nt+=a-ot;K.push([nt,a]);nt+=(b-a)*k;K.push([nt,b]);ot=b;});
  nt+=old-ot;K.push([nt,old]);
  const map=(v,from,to)=>{for(let i=1;i<K.length;i++)if(v<=K[i][from]){const p0=K[i-1],p1=K[i];
    return p1[from]===p0[from]?p0[to]:p0[to]+(v-p0[from])/(p1[from]-p0[from])*(p1[to]-p0[to]);}return K.at(-1)[to];};
  F.render=t=>inner(map(t,0,1));F.beats=F.beats.map(([b,l])=>[map(b,1,0),l]);F.dur=nt;}
const holds=(t0,step,n,a,b,k)=>Array.from({length:n},(_,i)=>[t0+i*step+a,t0+i*step+b,k]);
stretch(F1,[[3.5,6.1,1.4],[9.6,12.1,1.4],[14.2,18,1.3],[20,24,1.3]]);
stretch(F2,[[5.0,6.6,3],[11.6,13.6,2.2],[16.2,20.0,1.6],[22.9,27,1.8]]);
stretch(F3,[[4.0,6.6,1.3],...holds(7.4,2.5,4,.5,2.05,2),[18.4,20.6,2.6],[21.8,23.2,1.4],
  ...holds(23.2,2,3,.5,1.55,2.8),[30.4,32.6,2.4],...holds(33.4,2.4,3,.9,1.95,2.2),[42.4,45.4,1.8]]);
stretch(F4,[[3.8,6.0,1.6],[10.2,12.6,1.6],...holds(13.4,4,3,.5,2.5,1.4).flatMap((h,k)=>[h,[13.4+k*4+2.5,13.4+k*4+3.55,4]]),[26.0,30.8,1.6]]);

const PARTS=[F1,F2,F3,F4,FS];
const G=['Part one: Encryption today','Part two: What changed','Part three: Harvest now, decrypt later','Part four: Getting ready now','Summary'];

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
