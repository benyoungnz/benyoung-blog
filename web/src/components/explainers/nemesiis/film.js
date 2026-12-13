// @ts-nocheck
// Film for the "How NemesIIS works, and what it left on my server" explainer.
// Pure canvas drawing: createFilm(ctx) returns the timeline the Explainer player drives.
// Drawn on a fixed 1600x900 stage; the player scales the context to the canvas size.
// Sources: Searchlight Cyber's NemesIIS research (slcyber.io, 8 and 9 Dec 2026) for the mechanism, and the logs,
// evidence and Veeam backup scan from one exploited legacy IIS server (9 to 13 Dec 2026) for the data. No synthetic data.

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
function attacker(x,y,alpha){if(alpha<=0)return;personGlyph(x,y,18,C.red,'#FFDCD2',alpha);}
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
function badge(label,alpha){pill(label,W-60-(textW(label,13,600)+24),70,'#FFE9C9',C.amber,alpha,13);}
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

/* ---------------- Shared stage for part one ---------------- */
// Real incident: one legacy IIS 10 / .NET Framework 4.7.2 server, 9 to 13 December 2026.
// Mechanism per Searchlight Cyber's NemesIIS research (8 and 9 Dec 2026). Nothing here is a working request:
// no paths, build numbers or request shapes, by design.
const ATK=[130,285];
const BOX={y:240,h:90,w:190,xs:[290,530,770],names:['HTTP.sys','IIS','ASP.NET']};
const BOXC=i=>[BOX.xs[i]+BOX.w/2,BOX.y+BOX.h/2];
const DISK={x:1030,y:196,w:510,h:200};
const SITE={x:1050,y:248,w:225,h:122};
const SXS={x:1295,y:248,w:225,h:122};
const TRAY={y:770,h:62,xs:[300,610,920,1230],w:280};
const TRACES=['IIS log lines','ASP.NET error event','Compiled assembly','Web shells'];

function folder(f,label,sub,alpha,o={}){if(alpha<=0)return;const hot=o.hot||0;
  panel(f.x,f.y,f.w,f.h,alpha,{fill:hot?'#FFDCD2':'#EBF1EA',stroke:hot?C.red:o.stroke||C.panelLine,lw:hot?2.5:1.5});
  ctx.globalAlpha=alpha;ctx.fillStyle=hot?C.red:C.node;rrect(f.x+18,f.y+18,34,24,4);ctx.fill();rrect(f.x+18,f.y+14,16,8,2);ctx.fill();ctx.globalAlpha=1;
  text(label,f.x+64,f.y+38,19,C.ink,700,'left',alpha);text(sub,f.x+18,f.y+78,15,C.muted,400,'left',alpha);
  if(o.file)docCard(f.x+f.w-52,f.y+14,36,40,alpha*o.file,hot?C.red:C.nodeHi);}

function stage1(t,o={}){backdrop();
  const a=o.a??1;
  // attacker
  personGlyph(ATK[0],ATK[1],26,C.red,'#FFDCD2',a);text('Internet',ATK[0],ATK[1]+56,15,C.muted,600,'center',a);
  // pipeline
  BOX.xs.forEach((x,i)=>{const hot=o.hot===i;const hub_=i===2;
    panel(x,BOX.y,BOX.w,BOX.h,a,{fill:hot?'#FFDCD2':hub_?'#F5F8F4':C.panel,stroke:hot?C.red:hub_?C.nodeHi:C.panelLine,lw:hot?3:hub_?2:1.5});
    text(BOX.names[i],x+BOX.w/2,BOX.y+54,22,C.ink,700,'center',a);
    if(i<2)arrowHead(x+BOX.w+30,BOX.y+BOX.h/2,0,C.node,a*.8);});
  drawEdge(ATK[0]+34,ATK[1],BOX.xs[0],ATK[1],C.node,2,a*.6);
  drawEdge(BOX.xs[0]+BOX.w,ATK[1],BOX.xs[1],ATK[1],C.node,2,a*.6);
  drawEdge(BOX.xs[1]+BOX.w,ATK[1],BOX.xs[2],ATK[1],C.node,2,a*.6);
  text('One IIS server, ASP.NET Framework 4.x',530,BOX.y+BOX.h+34,15,C.muted,400,'left',a);
  // disk
  panel(DISK.x,DISK.y,DISK.w,DISK.h,a,{fill:'#FFFFFF',stroke:C.panelLine});
  text('Server disk',DISK.x+20,DISK.y+30,14,C.muted,600,'left',a);
  folder(SITE,'Site folder','The webroot',a,{stroke:o.siteHi?C.sky:null});
  folder(SXS,'WinSxS','Windows component store',a,{hot:o.sxsHot,file:o.sxsFile});
  drawEdge(BOX.xs[2]+BOX.w,ATK[1],SITE.x,ATK[1],C.node,2,a*.6);
  // trace tray
  const traces=o.traces||[];
  text('Traces it leaves',60,TRAY.y+38,17,C.muted,600,'left',a*prog(t,o.trayIn??0,(o.trayIn??0)+.6));
  TRAY.xs.forEach((x,i)=>{const ta=traces[i]===undefined?0:prog(t,traces[i],traces[i]+.6)*a;
    panel(x,TRAY.y,TRAY.w,TRAY.h,a*.5,{fill:'#FFFFFF',stroke:C.panelLine,dash:true});
    if(ta<=0)return;panel(x,TRAY.y,TRAY.w,TRAY.h,ta,{fill:'#FFE9C9',stroke:C.amber,lw:2});
    circle(x+28,TRAY.y+31,7,C.amber,null,2,ta);text(TRACES[i],x+48,TRAY.y+38,18,C.ink,600,'left',ta);
    if(t<traces[i]+2.5)ring(x+28,TRAY.y+31,12,C.amber,ta*(1-prog(t,traces[i]+1.5,traces[i]+2.5)),t*.9);});}

// a token travelling a route between u0 and u1 over [a,b]
function token(t,pts,a,b,col,label,o={}){const al=win(t,a,b+(o.hold||0),.3);if(al<=0)return;const u=prog(t,a,b);const [x,y]=along(pts,u);
  circle(x,y,10,col,null,2,al);circle(x,y,18,null,col,1.5,al*.5);if(label)pillC(label,x,y-26,o.bg||'#FFDCD2',col,al,14);}

const REQ=[[ATK[0]+30,ATK[1]],[BOXC(0)[0],ATK[1]],[BOXC(1)[0],ATK[1]],[BOXC(2)[0],ATK[1]]];

/* ---------------- Part one: Why it works ---------------- */
const F1={dur:48.5};
F1.render=function(t){
  const sxsHot=t>21.4&&t<41?prog(t,21.4,22):0;
  stage1(t,{a:prog(t,.2,1),hot:t>41.6?2:undefined,sxsHot:t>21.4,sxsFile:prog(t,21,21.8),siteHi:t>6.6&&t<13.4,
    traces:[4.4,16.6,25.2],trayIn:3.6});
  badge('Source: Searchlight Cyber research',prog(t,.6,1.4));

  // ch1 target: one request
  token(t,REQ,1.2,4.4,C.red,'HTTP request');
  const a1=win(t,1.6,6.6);
  ['Pre-authentication','Remote code execution','One HTTP request'].forEach((s,i)=>pillC(s,520+i*280,560,i===1?'#FFDCD2':C.tile,i===1?C.red:C.ink,a1*prog(t,1.8+i*.5,2.4+i*.5),20));
  text('ASP.NET Core is not affected.',800,630,17,C.muted,400,'center',a1*prog(t,3.4,4));

  // ch2 legacy: the targetFramework switch
  const a2=win(t,6.8,13.4);
  if(a2>0){panel(420,430,760,210,a2,{fill:'#EBF1EA'});text('web.config',448,468,15,C.muted,600,'left',a2);
    const s1='<compilation targetFramework="',s2='4.5',s3='" />';const x0=448,y0=528;
    mono(s1,x0,y0,24,C.nodeHi,500,'left',a2);const w1=textW(s1,24,500,MONO);
    const ha=prog(t,8.6,9.4);ctx.globalAlpha=a2*ha;rrect(x0+w1-4,y0-27,textW(s2,24,700,MONO)+8,36,6);ctx.fillStyle='#FFE9C9';ctx.fill();ctx.globalAlpha=1;
    mono(s2,x0+w1,y0,24,C.amber,700,'left',a2);mono(s3,x0+w1+textW(s2,24,700,MONO),y0,24,C.nodeHi,500,'left',a2);
    pill('Below 4.6.2: legacy path handling',448,592,'#FFE9C9',C.amber,a2*prog(t,9.6,10.3),18);
    text('Searchlight Cyber: most older apps target below 4.6.2.',800,690,16,C.muted,400,'center',a2*prog(t,10.6,11.2));}

  // ch3 dots: three tricks, each past a different check
  const a3=win(t,13.6,20.6);
  if(a3>0){const chips=[['...','three-dot segment'],['\\..\\','backslash traversal'],['(X(...))','cookieless session token']];
    chips.forEach(([c,l],i)=>{const cx=480+i*320,ap=a3*prog(t,14+i*.8,14.6+i*.8);
      panel(cx-130,450,260,150,ap,{fill:'#EBF1EA'});mono(c,cx,512,30,C.red,700,'center',ap);text(l,cx,550,16,C.muted,400,'center',ap);
      const ck=prog(t,15.6+i*.8,16.2+i*.8);check(cx-62,580,16,C.green,ap*ck,ck);text('past a path check',cx-38,586,15,C.green,600,'left',ap*ck);});
    const go=prog(t,17.6,18.8);drawEdge(SITE.x+SITE.w-20,SITE.y+SITE.h+12,SXS.x+30,SXS.y+SXS.h+12,C.red,2.5,a3*go,go,-.25,[7,6]);
    pillC('Out of the site',(SITE.x+SXS.x+SXS.w)/2,DISK.y+DISK.h+62,'#FFDCD2',C.red,a3*prog(t,18.4,19),14);}

  // ch4 outside: the target file, compiled
  const a4=win(t,20.6,27.2);
  token(t,[[BOXC(2)[0],ATK[1]],[BOXC(2)[0]+120,ATK[1]],[SXS.x+SXS.w/2,ATK[1]-80]],20.8,22.4,C.red,null,{hold:.4});
  if(a4>0){const y=520;
    panel(300,450,300,140,a4*prog(t,22,22.6),{fill:'#FFDCD2',stroke:C.red,lw:2});text('An .aspx file',450,505,22,C.ink,700,'center',a4*prog(t,22,22.6));text('shipped with Windows',450,540,16,C.muted,400,'center',a4*prog(t,22,22.6));
    arrow(620,y,880,y,C.nodeHi,a4*prog(t,23,23.8),prog(t,23,23.8));text('ASP.NET compiles it',750,y-18,16,C.nodeHi,600,'center',a4*prog(t,23.2,23.8));
    panel(900,450,400,140,a4*prog(t,23.8,24.4),{fill:'#F5F8F4',stroke:C.nodeHi,lw:2});mono('App_Web_*.dll',1100,505,22,C.ink,600,'center',a4*prog(t,23.8,24.4));text('a compiled assembly',1100,540,16,C.muted,400,'center',a4*prog(t,23.8,24.4));}

  // ch5 + ch6: the generated VB.NET source, then the breakout
  const a5=win(t,27.2,41.2);
  if(a5>0){const x=240,y=430,w=1120,h=300;panel(x,y,w,h,a5,{fill:'#FFFFFF'});
    text('Generated VB.NET source (simplified)',x+28,y+36,15,C.muted,600,'left',a5);
    const lh=40,ly=y+92,fs=22;
    mono('Partial Public Class page',x+28,ly,fs,C.nodeHi,500,'left',a5);
    const pre='    #ExternalSource("';mono(pre,x+28,ly+lh,fs,C.nodeHi,500,'left',a5);
    const px=x+28+textW(pre,fs,500,MONO);
    const br=prog(t,33.8,34.6);   // breakout begins
    // the file name slot
    const name='file name from the request';const nw=textW(name,fs,600,MONO);
    const slotA=prog(t,28.4,29.2);ctx.globalAlpha=a5*slotA;rrect(px-3,ly+lh-28,nw+9,38,6);ctx.fillStyle=br>0?'#FFDCD2':'#FFE9C9';ctx.fill();ctx.strokeStyle=br>0?C.red:C.amber;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    mono(name,px,ly+lh,fs,br>0?C.ink:C.amber,600,'left',a5);
    mono('", 1)',px+nw+6,ly+lh,fs,C.nodeHi,500,'left',a5*(1-br));
    pill('Not escaped',px,ly+lh+52,'#FFE9C9',C.amber,a5*prog(t,30,30.6)*(1-br),16);
    // breakout: the curly quote and the line separator
    if(br>0){const qx=px+nw+10,q2=prog(t,35.6,36.4),qw=textW('”',fs,700,MONO);
      mono('”',qx,ly+lh,fs,C.red,700,'left',a5*br);
      ctx.globalAlpha=a5*br;rrect(qx-6,ly+lh-30,qw+12,42,6);ctx.strokeStyle=C.red;ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=1;
      pillC('closes the string',qx+qw/2,ly+lh-46,'#FFDCD2',C.red,a5*br,14);
      const ux=qx+qw+18,uw=textW('U+2028',16,700,MONO)+16;
      ctx.globalAlpha=a5*q2;rrect(ux,ly+lh-24,uw,32,6);ctx.fillStyle='#FFDCD2';ctx.fill();ctx.strokeStyle=C.red;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
      mono('U+2028',ux+8,ly+lh-2,16,C.red,700,'left',a5*q2);pill('starts a new line',ux+uw+12,ly+lh-4,'#FFDCD2',C.red,a5*q2,14);
      const cA=prog(t,37.6,38.4);
      ctx.globalAlpha=a5*cA;rrect(x+20,ly+lh*2-28,w-40,40,6);ctx.fillStyle='#FFDCD2';ctx.fill();ctx.globalAlpha=1;
      mono('    attacker code, now part of the page',x+28,ly+lh*2,fs,C.red,700,'left',a5*cA);
      mono('    ...',x+28,ly+lh*3,fs,C.nodeHi,500,'left',a5*cA);}
    else mono('    ...',x+28,ly+lh*2+10,fs,C.nodeHi,500,'left',a5);}

  // ch7 runs: inside the worker process, marker comes back
  const a7=prog(t,41.4,42.2);
  if(a7>0){const [bx,by]=BOXC(2);
    pillC('w3wp.exe, as the app pool identity',bx,BOX.y+BOX.h+70,'#FFDCD2',C.red,a7*prog(t,42,42.6),15);
    text('On my server',bx,BOX.y+BOX.h+108,14,C.muted,600,'center',a7*prog(t,42.4,43));
    token(t,[[bx,by],[BOXC(1)[0],by],[BOXC(0)[0],by],[ATK[0]+40,by]],43.4,46,C.red,null);
    pillC('X-Marker: hackedhacked',ATK[0]+20,ATK[1]+102,'#FFDCD2',C.red,a7*prog(t,45.6,46.2),15);
    const fin=prog(t,44,44.8);
    panel(420,470,760,170,fin,{fill:'#FFDCD2',stroke:C.red,lw:2});
    text('The response carries the marker.',800,530,24,C.ink,700,'center',fin);
    text('The public proof of concept checks for it to confirm the code ran.',800,572,17,C.muted,400,'center',fin);}

  caption(t,[[.4,6.4,'One request, no login, and code runs on IIS.'],
    [6.8,13.2,'It needs ASP.NET apps targeting below 4.6.2.'],
    [13.6,20.4,'Three path tricks walk it out of the site.'],
    [20.6,27,'To an .aspx file Windows ships. ASP.NET compiles it.'],
    [27.2,33.4,'The file name lands in VB.NET code, unescaped.'],
    [33.8,37.4,'Curly quotes close the string. U+2028 starts a line.'],
    [37.6,41,'The rest of the name is now code.'],
    [41.4,48.3,'It runs in the worker process. A marker proves it.']]);
};
F1.beats=[[0,'One request'],[6.6,'Legacy apps'],[13.4,'Three path tricks'],[20.4,'Outside the site'],[27,'Code generation'],[33.6,'The breakout'],[41.2,'Code runs']];

/* ---------------- Part two: What hit my server ---------------- */
const DAYS=[['9 Dec',1913],['10 Dec',6931],['11 Dec',460],['12 Dec',7345],['13 Dec',8995]];
const CH={x0:300,base:690,max:8995,h:310,bw:140,gap:76};
function dayBars(t,a,o={}){if(a<=0)return;const n=o.n||3;
  ctx.globalAlpha=a;ctx.strokeStyle=C.panelLine;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(230,CH.base+.5);ctx.lineTo(1370,CH.base+.5);ctx.stroke();ctx.globalAlpha=1;
  // patch released line, before 9 Dec
  drawEdge(250,CH.base,250,CH.base-CH.h-30,C.green,2,a*.9,1,0,[6,6]);text('Patch released 8 Dec',260,CH.base-CH.h-14,14,C.green,600,'left',a);
  DAYS.slice(0,n).forEach(([d,v],i)=>{const x=CH.x0+i*(CH.bw+CH.gap);const ba=a*prog(t,(o.in||0)+i*.4,(o.in||0)+.6+i*.4);if(ba<=0)return;
    const post=i>=3,hh=v/CH.max*CH.h*prog(t,(o.in||0)+i*.4,(o.in||0)+.9+i*.4);
    ctx.globalAlpha=ba;rrect(x,CH.base-hh,CH.bw,hh,6);ctx.fillStyle=post?'#FFE9C9':'#FFDCD2';ctx.fill();ctx.strokeStyle=post?C.amber:C.red;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    text(v.toLocaleString('en-NZ'),x+CH.bw/2,CH.base-hh-14,22,C.ink,700,'center',ba);
    text(d,x+CH.bw/2,CH.base+30,17,C.muted,600,'center',ba);
    if(i===2)text('to containment',x+CH.bw/2,CH.base+52,14,C.muted,400,'center',ba);
    if(i===4)text('to 20:06 UTC',x+CH.bw/2,CH.base+52,14,C.muted,400,'center',ba);});
  if(n>3){const x=CH.x0+3*(CH.bw+CH.gap)-CH.gap/2;const pa=a*prog(t,o.in||0,(o.in||0)+.6);
    drawEdge(x,CH.base,x,CH.base-CH.h-30,C.green,2.5,pa);text('Patched 11 Dec',x-8,CH.base-CH.h-14,14,C.green,600,'right',pa);}}

function hbar(x,y,w,h,segs,a,o={}){if(a<=0)return;const tot=segs.reduce((s,g)=>s+g.v,0);let xx=x;
  segs.forEach(g=>{const sw=g.v/tot*w;ctx.globalAlpha=a;rrect(xx,y,Math.max(sw-2,2),h,4);ctx.fillStyle=g.fill;ctx.fill();ctx.strokeStyle=g.col;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    if(g.label&&sw>70)text(g.label,xx+sw/2,y+h/2+7,o.fs||17,g.col,700,'center',a);xx+=sw;});}

const F2={dur:39};
F2.render=function(t){backdrop();
  badge('Incident data, one server',prog(t,.4,1.2));
  // ch8 wave
  dayBars(t,win(t,.2,6.6),{in:.4});
  // ch9 misses: status breakdown
  const a9=win(t,6.6,12.8);
  if(a9>0){text('9,314 exploit requests, by HTTP status',200,300,22,C.ink,700,'left',a9);
    const segs=[{v:6900,fill:'#F5F8F4',col:C.nodeHi,label:'404  6,900'},{v:1763,fill:'#FFFFFF',col:C.sky,label:'301  1,763'},{v:341,fill:'#FFE9C9',col:C.amber},{v:190,fill:'#FFFFFF',col:C.muted},{v:120,fill:'#FFDCD2',col:C.red}];
    hbar(200,340,1200,90,segs,a9*prog(t,7,7.8));
    const lg=[['404 version not found',C.nodeHi],['301 redirect',C.sky],['500 reached ASP.NET, failed',C.amber],['400 rejected',C.muted],['200 code ran',C.red]];
    lg.forEach(([s,c],i)=>{const lx=200+i*248;circle(lx+8,478,7,c,null,2,a9*prog(t,7.6,8.2));text(s,lx+24,484,15,C.muted,400,'left',a9*prog(t,7.6,8.2));});
    const ra=prog(t,9,9.8);ring(1394,385,20,C.red,a9*ra,t*.8);
    panel(880,540,520,130,a9*ra,{fill:'#FFDCD2',stroke:C.red,lw:2.5});text('120 returned 200',910,592,28,C.ink,700,'left',a9*ra);
    text('Each one ran the attacker\'s code.',910,630,18,C.muted,400,'left',a9*ra);
    text('The path has to name the right build of the file,',200,580,19,C.ink,600,'left',a9*prog(t,8.2,8.8));
    text('so attackers guess. Most guesses miss.',200,610,19,C.ink,600,'left',a9*prog(t,8.2,8.8));}
  // ch10 shells
  const a10=win(t,12.8,19);
  if(a10>0){for(let i=0;i<11;i++){const x=220+(i%6)*150,y=270+Math.floor(i/6)*140,ap=a10*prog(t,13.2+i*.12,13.7+i*.12);
      panel(x,y,124,110,ap,{fill:'#FFDCD2',stroke:C.red,lw:1.5});docCard(x+40,y+16,44,46,ap,C.red);mono('s.aspx',x+62,y+90,15,C.ink,600,'center',ap);}
    text('11 copies of a command shell, across two sites',220,580,18,C.muted,400,'left',a10*prog(t,14.4,15));
    const la=a10*prog(t,15,15.8);hub(1210,380,62,C.red,'#FFDCD2',la,(x,y,s,st,f,al)=>lockGlyph(x,y+s*.15,s*1.1,C.ink,al),{pulse:t*.5});
    mono('vnrr0x.aspx',1210,488,20,C.ink,700,'center',la);text('AES-encrypted loader',1210,518,17,C.muted,400,'center',la);
    text('runs code sent to it, in memory',1210,544,17,C.muted,400,'center',la);
    text('Neither kind had been used yet.',800,660,20,C.ink,600,'center',a10*prog(t,16.4,17));}
  // ch11 patch
  const a11=win(t,19,25.4);
  if(a11>0){const y=390;personGlyph(220,y,26,C.red,'#FFDCD2',a11);
    const gx=[420,700,980];['HTTP.sys','IIS','ASP.NET'].forEach((n,i)=>{const dim=i===2;panel(gx[i],y-45,200,90,a11*(dim?.45:1),{fill:i===1?'#D3FBDD':C.panel,stroke:i===1?C.green:C.panelLine,lw:i===1?3:1.5});text(n,gx[i]+100,y+8,22,C.ink,700,'center',a11*(dim?.45:1));});
    text('never reached',1080,y+76,15,C.muted,600,'center',a11*prog(t,21.6,22.2));
    const u=prog(t,19.8,21.2),back=prog(t,21.4,22.6);const tx=back>0?lerp(700,250,back):lerp(250,700,u);
    if(t<23)circle(tx,y,10,C.red,null,2,a11);
    blockX(680,y,a11*prog(t,21.2,21.6),12);
    pillC('400 Bad Request',800,y-90,'#D3FBDD',C.green,a11*prog(t,21.4,22),16);
    text('No X-AspNet-Version header: rejected before ASP.NET.',800,560,19,C.ink,600,'center',a11*prog(t,22.4,23));
    mono('System.Web.dll  4.7.4108.0  →  4.7.4152.0',800,610,18,C.green,600,'center',a11*prog(t,23,23.6));}
  // ch12 postpatch
  const a12=win(t,25.4,31.8);
  if(a12>0){dayBars(t,a12,{n:5,in:25.2});
    pillC('0 got through',CH.x0+3.5*(CH.bw+CH.gap)+CH.bw/2,CH.base-CH.h-84,'#D3FBDD',C.green,a12*prog(t,27.6,28.2),16);
    pill('93 new sources',300,262,C.tile,C.ink,a12*prog(t,28.2,28.8),17);pill('16 back from the first wave, 7 of which had got in',300,306,'#FFDCD2',C.red,a12*prog(t,28.8,29.4),16);}
  // ch13 payloads
  const a13=win(t,31.8,39.4);
  if(a13>0){const rows=[['Before the patch, 9 to 11 Dec',[35,2,63]],['After the patch, 12 Dec',[9,61,30]],['13 Dec',[3,71,26]]];
    rows.forEach(([l,[m,tr,o]],i)=>{const y=270+i*150,ap=a13*prog(t,32.2+i*.8,32.9+i*.8);text(l,200,y-16,20,C.ink,700,'left',ap);
      hbar(200,y,1200,76,[{v:m,fill:'#FFE9C9',col:C.amber,label:m>=12?`X-Marker ${m}%`:''},{v:tr,fill:'#FFDCD2',col:C.red,label:tr>=12?`X-Trace-Id ${tr}%`:''},{v:o,fill:'#F5F8F4',col:C.nodeHi,label:`Other ${o}%`}],ap,{fs:18});
      if(m<12)text(`X-Marker ${m}%`,200,y+100,15,C.amber,700,'left',ap);
      if(tr<12)text(`X-Trace-Id ${tr}%`,200+(m+tr/2)/100*1200+60,y+100,15,C.red,700,'left',ap);});
    text('Same exploit path, a different marker. Hunting for X-Marker alone misses most of it.',800,720,19,C.muted,400,'center',a13*prog(t,34.4,35));}

  caption(t,[[.3,6.2,'9 to 11 December: 9,314 requests to one server.'],
    [6.6,12.6,'Most guessed the wrong build. 120 got through.'],
    [13,18.8,'They left 12 web shells, one an in-memory loader.'],
    [19.2,25.2,'Patched: IIS now rejects it with a 400.'],
    [25.6,31.6,'After the patch: still climbing, from 93 new sources.'],
    [32,38.8,'X-Trace-Id overtook X-Marker as the payload.']]);
};
F2.beats=[[0,'The first wave'],[6.4,'Most missed'],[12.8,'Web shells'],[19,'Patched'],[25.4,'After the patch'],[31.8,'The payload changed']];

/* ---------------- Part three: Finding it in the backups ---------------- */
const TCARDS=[{t:'IIS log lines',s:'paths and payload markers',r:'5 rules',f:'HTTPERR log, 3 rules'},
  {t:'ASP.NET error event',s:'"Cannot use a leading .."',r:'1 rule',f:'2 x Application.evtx'},
  {t:'Compiled assemblies',s:'App_Web_*.dll files',r:'2 rules',f:'33 assemblies'},
  {t:'Web shells',s:'s.aspx and the AES loader',r:'2 rules',f:'All 12 shells'}];
const F3={dur:21};
F3.render=function(t){backdrop();
  const found=prog(t,13.6,14.4);
  TCARDS.forEach((c,i)=>{const x=135+i*340,y=220,w=310,h=230,ap=prog(t,.4+i*.3,1+i*.3);const fi=prog(t,13.8+i*.5,14.4+i*.5);
    panel(x,y,w,h,ap,{fill:fi>0?'#FFDCD2':'#FFE9C9',stroke:fi>0?C.red:C.amber,lw:2.5});
    text(c.t,x+22,y+44,22,C.ink,700,'left',ap);text(c.s,x+22,y+76,15,C.muted,400,'left',ap,c.s.startsWith('App')?MONO:FONT);
    pill(`YARA: ${c.r}`,x+22,y+130,C.tile,C.ink,ap*prog(t,2+i*.3,2.6+i*.3),15);
    if(fi>0){blockX(x+34,y+h-34,fi,8);text(c.f,x+56,y+h-26,18,C.red,700,'left',fi);}});
  // restore points and the scan: clean before the exploit, YARA hits during the attack, clean after patch and clean-up
  const ra=prog(t,6.8,7.6);
  if(ra>0){const y=640,x0=420,x1=1460;
    hub(230,y,54,C.green,'#D3FBDD',ra,(x,yy,s,st,f,al)=>shieldGlyph(x,yy,s,C.ink,'#D3FBDD',al));
    text('Veeam Backup & Replication',230,y+92,17,C.ink,700,'center',ra);
    ctx.globalAlpha=ra;ctx.strokeStyle=C.panelLine;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();ctx.globalAlpha=1;
    text('Restore points',x0,y-48,16,C.muted,600,'left',ra);
    const RP=[0,0,0,1,1,0,0,0],px=i=>x0+70+i*130;
    RP.forEach((bad,i)=>{const sc=prog(t,8.6+i*.55,9+i*.55);
      circle(px(i),y,15,sc>0?(bad?'#FFDCD2':'#D3FBDD'):'#EBF1EA',sc>0?(bad?C.red:C.green):C.node,2.5,ra);
      if(sc>0){if(bad){blockX(px(i),y,ra*sc,7);ring(px(i),y,20,C.red,ra*sc*(1-prog(t,15,16)),t*.8);}else check(px(i)-7,y,12,C.green,ra,sc);}});
    const grp=[[0,2,'Before the exploit: clean',C.green,8.6],[3,4,'During the attack: YARA triggered',C.red,10.3],[5,7,'After patch and clean-up: clean',C.green,11.4]];
    grp.forEach(([i0,i1,l,col,at])=>{const ga=ra*prog(t,at+.3,at+.9);const cx=(px(i0)+px(i1))/2;
      ctx.globalAlpha=ga;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px(i0)-18,y+30);ctx.lineTo(px(i1)+18,y+30);ctx.stroke();ctx.globalAlpha=1;
      text(l,cx,y+56,15,col,700,'center',ga);});
    const bx=lerp(x0+30,px(7)+40,prog(t,8.2,13));
    beam(bx,y-34,68,C.green,'Scan Backup with YARA',ra*win(t,8,13.6,.4));
    pill('Mounted, not restored to production',x0,y+112,'#D3FBDD',C.green,ra*prog(t,9.4,10),15);}
  caption(t,[[.3,6.4,'Each step leaves a trace. YARA rules match each.'],
    [6.8,13,'Veeam scans each restore point with the rules.'],
    [13.4,20.8,'Matched: 33 assemblies, 12 shells, logs, events.']]);
};
F3.beats=[[0,'The traces'],[6.6,'The backup scan'],[13.2,'What it found']];

/* ---------------- Summary: loops as an outro ---------------- */
const FS={dur:9};
FS.render=function(t){
  summary(t,[{title:'Why it works',lines:['Legacy path handling, below 4.6.2','Path tricks reach a Windows file','Its name becomes VB.NET code']},
    {title:'One server',lines:['9,314 requests, 120 got through','12 web shells left behind','0 got through after patching']},
    {title:'In the backups',lines:['YARA rules for every trace','Scanned in the restore points','Matched on the real artifacts']}],
    'Sources: Searchlight Cyber research, and one server\'s logs, 9 to 13 Dec 2026','Patch it. Then check what it already left.',
    (k,cx,cy,t,ap)=>{if(k===0){['...','\\..\\','(X(...))'].forEach((s,i)=>mono(s,cx,cy-50+i*48,26,C.red,700,'center',ap));}
      else if(k===1){[1913,6931,460,7345,8995].forEach((v,i)=>{const h=v/8995*150;ctx.globalAlpha=ap;rrect(cx-130+i*56,cy+75-h,40,h,4);ctx.fillStyle=i>=3?C.amber:C.red;ctx.fill();ctx.globalAlpha=1;});}
      else hub(cx,cy,48,C.green,'#D3FBDD',ap,(x,y,s,st,f,al)=>shieldGlyph(x,y,s,C.ink,'#D3FBDD',al),{pulse:t*.5});});
};
FS.beats=[[0,'Takeaway']];

const PARTS=[F1,F2,F3,FS];
const G=['Part one: Why it works','Part two: What hit my server','Part three: Finding it in the backups','Summary'];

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
