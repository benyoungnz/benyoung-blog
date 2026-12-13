// @ts-nocheck
// Film for the "Recovering only what the attacker changed" explainer.
// Pure canvas drawing: createFilm(ctx) returns the timeline the Explainer player drives.
// Drawn on a fixed 1600x900 stage; the player scales the context to the canvas size.
// Harbourline is a fictional organisation. Its timeline is synthetic, generated from a fixed seed.
// Product behaviour shown is limited to what Veeam documents: Explorer for AD Compare Attributes
// (restore replaces the attribute value) and VDC for Entra ID Compare and Restore Fields (top-level properties).
// The 71% figure is data exfiltration as a tactic in Coveware by Veeam's Q3 2026 cases.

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
function badge(alpha){pill('Synthetic data',1390,70,'#FFE9C9',C.amber,alpha,13);}
function stopwatch(cx,cy,r,secs,alpha){if(alpha<=0)return;circle(cx,cy,r,'#FFFFFF',C.red,3,alpha);const a=-Math.PI/2+(secs/60)*Math.PI*2;ctx.globalAlpha=alpha;ctx.strokeStyle=C.red;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*r*.75,cy+Math.sin(a)*r*.75);ctx.stroke();ctx.globalAlpha=1;
  mono(`${String(Math.floor(secs/60)).padStart(2,'0')}:${String(Math.floor(secs%60)).padStart(2,'0')}`,cx,cy+r+28,20,C.red,700,'center',alpha);}

/* ---------------- Part one: One call, two directories ---------------- */
const STEPS=[['Help desk call','Caller says they are j.morgan'],['Reset and TAP','Password reset, Temporary Access Pass'],['Signed in','The TAP satisfies MFA']];
const ADP={x:120,y:330,w:640,h:470},ENP={x:840,y:330,w:640,h:470};
const dot48=(p,i)=>[p.x+40+(i%12)*22,p.y+110+Math.floor(i/12)*22];
const F1={dur:34};
F1.render=function(t){
  backdrop();
  STEPS.forEach(([h,s],i)=>{const a=prog(t,.6+i*1.8,1.2+i*1.8);const x=120+i*460,y=170;panel(x,y,420,110,a,{stroke:i===2?C.red:C.panelLine,lw:i===2?2:1.5});
    text(h,x+22,y+42,20,i===2?C.red:C.ink,700,'left',a);text(s,x+22,y+76,16,C.muted,400,'left',a);if(i<2)arrow(x+424,y+55,x+456,y+55,C.nodeHi,a,1);});
  const da=prog(t,10.8,11.6);
  panel(ADP.x,ADP.y,ADP.w,ADP.h,da);text('Active Directory',ADP.x+24,ADP.y+38,20,C.ink,700,'left',da);
  panel(ENP.x,ENP.y,ENP.w,ENP.h,da,{fill:'#E6DEFE',stroke:'#C9B9FB'});text('Entra ID',ENP.x+24,ENP.y+38,20,C.ink,700,'left',da);
  // 48 Finance users, in AD then in Entra ID
  const delAD=prog(t,13,15),delEN=prog(t,19,21);
  text('OU=Finance, 48 users',ADP.x+40,ADP.y+86,15,delAD>.5?C.red:C.muted,600,'left',da);
  text('48 synced Finance users',ENP.x+40,ENP.y+86,15,delEN>.5?C.red:C.muted,600,'left',da);
  for(let i=0;i<48;i++){const k=clamp(delAD*1.4-(i/48)*.4,0,1),k2=clamp(delEN*1.4-(i/48)*.4,0,1);
    const[a1,b1]=dot48(ADP,i),[a2,b2]=dot48(ENP,i);circle(a1,b1,7,k>.5?'#FFDCD2':'#F5F8F4',k>.5?C.red:C.nodeHi,1.5,da*(1-.6*k));circle(a2,b2,7,k2>.5?'#FFDCD2':'#F5F8F4',k2>.5?C.red:C.nodeHi,1.5,da*(1-.6*k2));}
  pill('Deleted',ADP.x+330,ADP.y+86,C.red,'#FFDCD2',prog(t,15,15.4),12);pill('Deleted by sync',ENP.x+262,ENP.y+86,C.red,'#FFDCD2',prog(t,21,21.4),12);
  // attributes wiped on 12 users
  text('12 users in other OUs',ADP.x+40,ADP.y+250,15,C.muted,600,'left',da);
  for(let i=0;i<12;i++){const x=ADP.x+40+i*48,y=ADP.y+290;const w=prog(t,16+i*.12,16.4+i*.12);personGlyph(x+12,y,12,C.nodeHi,'#F5F8F4',da);
    ctx.globalAlpha=da*(1-w);ctx.fillStyle=C.nodeHi;ctx.fillRect(x,y+20,26,3);ctx.fillRect(x,y+27,18,3);ctx.globalAlpha=1;if(w>.5)text('?',x+12,y+34,13,C.red,700,'center',da*w);}
  text('manager and department cleared',ADP.x+40,ADP.y+350,15,C.red,600,'left',prog(t,17.4,18));
  // sync
  const sa=win(t,18.2,23,.4);arrow(ADP.x+ADP.w+6,ADP.y+170,ENP.x-6,ENP.y+170,C.teal,sa,prog(t,18.2,19));text('Entra Connect',800,ADP.y+150,13,C.teal,700,'center',sa);
  // Entra damage
  [['svc-legacy added to Global Administrator',23.4],['grp-Payroll-App deleted',24.6],['ExpenseHub service principal deleted',25.8]].forEach(([s,at],i)=>{const a=prog(t,at,at+.5);const y=ENP.y+260+i*48;
    circle(ENP.x+48,y-6,6,C.red,null,0,a*da);text(s,ENP.x+66,y,18,C.ink,600,'left',a*da);});
  // the business notices
  const ba=prog(t,28.6,29.2);
  if(ba>0){panel(ENP.x+40,ENP.y+400,560,52,ba,{fill:'#FFDCD2',stroke:C.red});text('Harbourline Portal: payroll sign-in fails',ENP.x+64,ENP.y+433,18,C.red,700,'left',ba);}
  stopwatch(800,ADP.y+330,34,clamp((t-12.6)*6.2,0,90),win(t,12.4,28.4,.4));
  caption(t,[[.4,6,'Harbourline. A help desk call, as an IT lead.'],[6.2,12,'Password reset and a Temporary Access Pass.'],[12.2,18,'Then a fast burst of damage in AD.'],
    [18.2,23,'Sync carries the deletions into Entra ID.'],[23.2,28.4,'More damage, directly in Entra ID.'],[28.6,34,'The business feels it straight away.']]);
};
F1.beats=[[0,'The call'],[12.2,'Damage in AD'],[18.2,'Sync spreads it'],[23.2,'Damage in Entra ID'],[28.6,'The business feels it']];

/* ---------------- Part two: What's left behind ---------------- */
const ESTATE=[
  {t:'j.morgan',s:'Password and TAP',d:'Day 0',hit:1,fix:1},{t:'MFA method',s:"Attacker's authenticator",d:'Day -21',hit:1},
  {t:'ExpenseHub secret',s:'Added to the app',d:'Day -20',hit:1},{t:'svc-legacy',s:'Password reset',d:'Day -14',hit:1},
  {t:'IT-Ops-Tier2',s:'svc-legacy added',d:'Day -7',hit:1},{t:'CA01 policy',s:'svc-legacy excluded',d:'Day -7',hit:1},
  {t:'Global Admin',s:'svc-legacy assigned',d:'Day 0',hit:1},{t:'Users, groups, apps',s:'Deleted',d:'Day 0',hit:1},
  {t:'Other users',s:'',hit:0},{t:'Other groups',s:'',hit:0},{t:'Devices',s:'',hit:0},{t:'Intune policies',s:'',hit:0}];
const TW=320,TH=120,TX0=(W-(4*TW+3*26))/2;
const F2={dur:32};
F2.render=function(t){
  backdrop();
  const sweep=clamp((t-10.4)/2,0,1);
  ESTATE.forEach((c,i)=>{const x=TX0+(i%4)*(TW+26),y=190+Math.floor(i/4)*(TH+22);const ap=prog(t,.4+i*.1,1+i*.1);if(ap<=0)return;
    const red=c.hit&&t>3+i*.35;const fixed=c.fix&&t>12.6;
    panel(x,y,TW,TH,ap,{fill:fixed?'#D3FBDD':red?'#FFDCD2':C.panel,stroke:fixed?C.green:red?C.red:C.panelLine,lw:red||fixed?2.5:1.5});
    text(c.t,x+20,y+40,20,c.hit?C.ink:C.muted,700,'left',ap);if(c.s)text(c.s,x+20,y+70,15,C.muted,400,'left',ap);
    if(c.d){const da=prog(t,18.4+i*.35,18.9+i*.35);const old=c.d!=='Day 0';pill(c.d,x+20,y+TH-14,old?'#FFE9C9':'#F5F8F4',old?C.amber:C.nodeHi,da,12);}
    if(fixed)check(x+TW-40,y+30,18,C.green,ap,prog(t,12.6,13.2));});
  const ba=prog(t,9.8,10.4);
  if(ba>0){const x=TX0,y=640,w=4*TW+78,h=70;panel(x,y,w,h,ba,{fill:'#D3FBDD',stroke:C.green});ctx.save();rrect(x,y,w,h,14);ctx.clip();ctx.globalAlpha=ba*.35;ctx.fillStyle=C.green;ctx.fillRect(x,y,w*sweep,h);ctx.restore();ctx.globalAlpha=1;
    text('Disable j.morgan, reset the password, revoke sessions',x+w/2,y+44,24,C.ink,700,'center',ba);}
  text('1 fixed. 7 still there.',800,770,26,C.red,700,'center',win(t,13.4,18,.4));
  text('Most of it happened before today.',800,770,26,C.amber,700,'center',prog(t,22,22.6));
  caption(t,[[.4,9.6,'Everything the attacker touched.'],[9.8,17.8,'Containment: disable, reset, revoke.'],[18,25,'Some of these changes are three weeks old.'],[25.2,32,'Containment stops them. It undoes nothing.']]);
};
F2.beats=[[0,'What they touched'],[9.8,'Reset and revoke'],[18,'Not all from today']];

/* ---------------- The timeline (parts three and four) ---------------- */
const TL={x0:300,x1:1500,d0:-22};
const dx=d=>TL.x0+(d-TL.d0)*(TL.x1-TL.x0)/(-TL.d0);
const TLANES=[{k:'On-prem AD',y:200,h:160,col:C.sky},{k:'Entra ID',y:380,h:160,col:C.purple},{k:'Apps',y:560,h:160,col:C.teal}];
const NOISE=(()=>{const R=rng(41);const a=[];for(let d=-21;d<=0;d++){const wk=((d%7)+7)%7>=5;const n=wk?2:9;for(let k=0;k<n;k++){const l=R()<.42?0:R()<.7?1:2;a.push({d:Math.min(d+R()*.9,-.2),l,y:.18+R()*.64});}}return a;})();
const RED=[{d:-21,l:1,s:'TAP, MFA, enumeration'},{d:-20,l:2,s:'App secret'},{d:-14,l:0,s:'svc-legacy reset'},{d:-7,l:0,s:'Admin group nested'},{d:-7,l:1,s:'CA exclusion'},
  {d:0,l:0,s:'Finance deleted'},{d:0,l:1,s:'Global Admin'},{d:0,l:2,s:'Group, SP deleted'}];
const BLUE=[{d:-5,l:1,s:'a.chen: CA session change'},{d:-5,l:0,s:'a.chen: new starters'}];
const yOf=(l,u)=>TLANES[l].y+TLANES[l].h*u;
function timeline(t,o){
  TLANES.forEach(l=>{panel(60,l.y,1480,l.h,1,{fill:'rgba(255,255,255,.72)',stroke:'#DFE6DE'});ctx.globalAlpha=1;rrect(84,l.y+26,12,12,3);ctx.fillStyle=l.col;ctx.fill();text(l.k,106,l.y+38,19,C.ink,700,'left',1);});
  [-21,-14,-7,0].forEach(d=>{text(d===0?'Day 0':`Day ${d}`,dx(d),752,14,C.muted,600,'center',1);ctx.globalAlpha=.4;ctx.fillStyle=C.panelLine;ctx.fillRect(dx(d),196,1,528);ctx.globalAlpha=1;});
  NOISE.forEach(n=>circle(dx(n.d),yOf(n.l,n.y),4,C.node,null,0,1-.75*(o.dim||0)));
  RED.forEach((e,i)=>{const a=o.red?prog(t,o.red+i*.25,o.red+.4+i*.25):0;const x=dx(e.d)+(e.d===0?-8:0);circle(x,yOf(e.l,.5),8,C.red,null,0,a);text(e.s,x,yOf(e.l,.5)-16,13,C.red,600,e.d===0?'right':'center',a*(o.labels??1));});
  BLUE.forEach((e,i)=>{const a=o.blue?prog(t,o.blue+i*.4,o.blue+.5+i*.4):0;const x=dx(e.d);circle(x,yOf(e.l,.5),8,C.sky,null,0,a);text(e.s,x,yOf(e.l,.5)+30,13,C.sky,600,'center',a*(o.labels??1));});
}

/* ---------------- Part three: Three weeks in the logs ---------------- */
const F3={dur:36};
F3.render=function(t){
  backdrop();badge(1);
  timeline(t,{dim:prog(t,12.2,13),red:12.8,blue:20.4});
  const ka=prog(t,28.4,29);
  if(ka>0){panel(400,780,800,64,ka,{fill:'#FFFFFF'});circle(436,812,7,C.red,null,0,ka);text('Attacker',452,818,17,C.ink,600,'left',ka);circle(600,812,7,C.sky,null,0,ka);text('Real admin work',616,818,17,C.ink,600,'left',ka);circle(830,812,4,C.node,null,0,ka);text('Everything else',846,818,17,C.ink,600,'left',ka);}
  caption(t,[[.4,6,'Harbourline, three weeks of directory activity.'],[6.2,12,'Mostly normal work. Nothing stands out.'],[12.2,20,'Filter to the attacker. It started on Day -21.'],
    [20.2,28,'Real admin work happened in between.'],[28.2,36,'Same objects, same weeks, mixed together.']]);
};
F3.beats=[[0,'Normal activity'],[12.2,'The attacker'],[20.2,'Real admin work']];

/* ---------------- Part four: No single restore point ---------------- */
const RPS=[{d:-22,s:'Day -22',m:'Before the attack, but three weeks of real work gone.',col:C.sky,at:2},
  {d:-8,s:'Day -8',m:'Loses Day -5 work. MFA method and app secret still in.',col:C.amber,at:9},
  {d:-4,s:'Day -4',m:'Admin group and CA exclusion already in.',col:C.red,at:15},
  {d:-1,s:'Day -1',m:'Every change before today is still in.',col:C.red,at:20}];
const F4={dur:34};
F4.render=function(t){
  backdrop();badge(1);
  timeline(t,{dim:.75,red:-10,blue:-10,labels:.35});
  RPS.forEach((r,i)=>{const a=prog(t,r.at,r.at+.5);if(a<=0)return;const x=dx(r.d)+(r.d===-22?6:0);const on=t>r.at&&(i===RPS.length-1?t<26:t<RPS[i+1].at);
    ctx.globalAlpha=a;ctx.fillStyle=on?r.col:C.nodeHi;ctx.fillRect(x-1.5,190,3,540);ctx.globalAlpha=1;pillC(r.s,x,186,on?r.col:'#F5F8F4',on?'#F5F8F4':C.ink,a,12);
    if(on){panel(300,778,1000,64,a,{fill:'#FFFFFF',stroke:r.col});text(`Restore everything from ${r.s}:`,324,818,18,r.col,700,'left',a);text(r.m,612,818,18,C.ink,500,'left',a);}});
  const na=prog(t,26.2,26.8);
  if(na>0){panel(300,778,1000,64,na,{fill:'#FFDCD2',stroke:C.red});text('Every restore point keeps some red or loses some blue.',800,818,20,C.ink,700,'center',na);}
  caption(t,[[.4,8.8,'Every backup is a possible restore point.'],[9,14.8,'Roll back far enough to remove the backdoor...'],[15,25.8,'...or close enough to keep the real work.'],[26,34,'No single restore point is right for everything.']]);
};
F4.beats=[[0,'Restore points'],[9,'Too far back'],[15,'Not far enough'],[26,'No single answer']];

/* ---------------- Part five: The recovery map ---------------- */
const MAP=[['48 Finance users','Day 0, attacker','Day -1','Explorer for AD','Restore objects'],
  ['Manager, department','Day 0, attacker','Day -1','Explorer for AD','Restore attributes'],
  ['IT-Ops-Tier2 member','Day -7, attacker','Day -8','Explorer for AD','Restore attribute'],
  ['CA01 Conditions','Day -7, attacker','Day -8','VDC for Entra ID','Restore this field'],
  ['CA01 Session controls','Day -5, a.chen','Keep','VDC for Entra ID','Leave it'],
  ['Global Admin','Day 0, attacker','n/a','Entra admin center','Remove svc-legacy'],
  ['Payroll group, ExpenseHub SP','Day 0, attacker','Day -1','VDC for Entra ID','Restore']];
const MCOLS=[140,520,760,940,1200],MHEAD=['Changed','When, by whom','Known good','Tool','Action'];
const CONTAIN=['Disable j.morgan','Revoke sessions','Delete TAP and MFA method','Remove ExpenseHub secret','Reset svc-legacy'];
const F5={dur:38};
F5.render=function(t){
  backdrop();
  // containment first
  const ca=prog(t,.4,1);
  text('Contain first',140,190,15,C.green,700,'left',ca);
  let cx=140;CONTAIN.forEach((s,i)=>{const w=pill(s,cx,232,'#D3FBDD',C.green,prog(t,.8+i*.5,1.2+i*.5),14);cx+=w+12;});
  // the map
  const ha=prog(t,6.2,6.8);
  MHEAD.forEach((h,i)=>text(h,MCOLS[i],310,14,C.muted,700,'left',ha));ctx.globalAlpha=ha;ctx.fillStyle=C.panelLine;ctx.fillRect(120,322,1360,1.5);ctx.globalAlpha=1;
  MAP.forEach((r,i)=>{const a=prog(t,7+i*1.6,7.5+i*1.6);if(a<=0)return;const y=366+i*52;const keep=r[2]==='Keep';const hi=keep&&t>22.2;
    if(hi){panel(120,y-32,1360,46,a,{fill:'#D7EBFF',stroke:C.sky,r:8});}
    text(r[0],MCOLS[0],y,18,C.ink,600,'left',a);text(r[1],MCOLS[1],y,16,r[1].includes('attacker')?C.red:C.sky,600,'left',a);
    pill(r[2],MCOLS[2],y,keep?'#D7EBFF':r[2]==='n/a'?'#F5F8F4':'#FFE9C9',keep?C.sky:r[2]==='n/a'?C.muted:C.amber,a,13);
    text(r[3],MCOLS[3],y,16,C.ink,500,'left',a);text(r[4],MCOLS[4],y,16,keep?C.sky:C.green,700,'left',a);});
  // order
  const oa=prog(t,28.4,29);
  if(oa>0){const steps=['Explorer for AD','Entra Connect sync','VDC for Entra ID'];steps.forEach((s,i)=>{const a=prog(t,28.6+i*.8,29.2+i*.8);const x=300+i*360;panel(x,742,300,60,a,{stroke:[C.sky,C.teal,C.purple][i]});
    text(`${i+1}. ${s}`,x+150,780,18,C.ink,700,'center',a);if(i<2)arrow(x+304,772,x+356,772,C.nodeHi,a,1);});}
  caption(t,[[.4,6,'Containment first, so nothing else gets changed.'],[6.2,12,'Then one row per changed object.'],[12.2,22,'Each goes back to its own known-good point.'],
    [22.2,28.2,'One change is deliberately kept.'],[28.4,38,'AD first, let sync run, then Entra ID.']]);
};
F5.beats=[[0,'Contain first'],[6.2,'One row per object'],[22.2,'Keep the real work'],[28.4,'AD first, then Entra']];

/* ---------------- Part six: Restore a field, not an object ---------------- */
const MEMB=['j.morgan','r.ngata','t.walsh','m.lee','p.singh','d.cohen','e.fox','h.kaur','l.brown','n.ito','o.reid','s.diaz'];
const FIELDS=[{k:'Conditions',b:'Exclude: break-glass',p:'Exclude: break-glass, svc-legacy',who:'Attacker, Day -7',ch:1,tick:1},
  {k:'Session controls',b:'Sign-in frequency 12 h',p:'Sign-in frequency 8 h',who:'a.chen, Day -5',ch:1,tick:0},
  {k:'Grant controls',b:'Require MFA',p:'Require MFA',ch:0},{k:'State',b:'On',p:'On',ch:0}];
const F6={dur:40};
F6.render=function(t){
  backdrop();
  // Explorer for AD: compare a group
  const la=prog(t,.4,1)*(1-prog(t,19.6,20.4));
  if(la>0){panel(120,180,1360,620,la);text('Veeam Explorer for Active Directory',150,220,15,C.muted,600,'left',la);text('IT-Ops-Tier2  ·  Compare attributes',150,256,24,C.ink,700,'left',la);
    text('Backup, Day -8',180,320,16,C.sky,700,'left',la);text('Production',820,320,16,C.ink,700,'left',la);
    const restored=prog(t,9.6,10.4);
    MEMB.forEach((m,i)=>{const x=180+(i%4)*140,y=366+Math.floor(i/4)*40;mono(m,x,y,15,C.nodeHi,500,'left',la);mono(m,x+640,y,15,C.nodeHi,500,'left',la);});
    mono('svc-legacy',820,526,15,C.red,700,'left',la*(1-restored));if(restored<1){ctx.globalAlpha=la*(1-restored)*.25;ctx.fillStyle=C.red;ctx.fillRect(812,506,140,28);ctx.globalAlpha=1;}
    text('member: 12 values',180,600,18,C.ink,600,'left',la);text(restored>.5?'member: 12 values':'member: 13 values',820,600,18,restored>.5?C.green:C.red,700,'left',la);
    const ra=prog(t,7.4,8);if(ra>0){panel(560,560,220,48,ra,{fill:'#D3FBDD',stroke:C.green,r:24});text('Restore member',670,591,17,C.green,700,'center',ra);}
    const ia=prog(t,14.4,15);if(ia>0){panel(180,650,1240,110,ia,{fill:'#FFFFFF',stroke:C.amber});text('Worth knowing',204,682,13,C.amber,700,'left',ia);
      wrapText('Attribute restore replaces the whole value with the backup copy. If someone also made a legitimate change to the same attribute after that point, it goes too.',204,714,1190,18,500,C.ink,ia,26);}}
  // VDC: compare and restore fields
  const va=prog(t,20.2,21);
  if(va>0){panel(120,180,1360,620,va);text('Veeam Data Cloud for Entra ID  ·  Compare and Restore Fields',150,220,15,C.muted,600,'left',va);text('CA01: Require MFA for admins',150,256,24,C.ink,700,'left',va);
    text('Field',200,310,14,C.muted,700,'left',va);text('Day -8',440,310,14,C.muted,700,'left',va);text('Production',800,310,14,C.muted,700,'left',va);text('Changed by',1180,310,14,C.muted,700,'left',va);
    const done=prog(t,30,30.8);
    FIELDS.forEach((f,i)=>{const y=366+i*62;const a=prog(t,21+i*.5,21.5+i*.5)*va;
      if(f.ch){const tk=f.tick?prog(t,27.4,27.8):0;rrect(150,y-20,24,24,5);ctx.globalAlpha=a;ctx.strokeStyle=f.tick?C.green:C.nodeHi;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;if(tk>0)check(155,y-9,14,C.green,a,tk);}
      text(f.k,200,y,18,C.ink,700,'left',a);text(f.b,440,y,16,C.nodeHi,500,'left',a);
      const prodTxt=f.tick&&done>.5?f.b:f.p;text(prodTxt,800,y,16,f.ch?(f.tick?(done>.5?C.green:C.red):C.sky):C.nodeHi,600,'left',a);
      if(f.who)text(f.who,1180,y,16,f.tick?C.red:C.sky,600,'left',a);else text('Unchanged',1180,y,16,C.muted,500,'left',a);});
    const ra=prog(t,28.4,29);if(ra>0){panel(150,622,240,48,ra,{fill:'#D3FBDD',stroke:C.green,r:24});text('Restore selected',270,653,17,C.green,700,'center',ra);}
    if(done>0)text("Conditions back to Day -8. a.chen's 8 h stays.",420,654,18,C.green,700,'left',done);
    const ia=prog(t,33.4,34);if(ia>0){panel(150,700,1300,80,ia,{fill:'#FFFFFF',stroke:C.amber});
      wrapText('Fields restore at the top level. Restoring Conditions restores everything inside Conditions, so check what else changed in that block.',174,734,1250,18,500,C.ink,ia,26);}}
  caption(t,[[.4,7.2,'Compare the group with its Day -8 backup.'],[7.4,14.2,'Restore the member attribute. svc-legacy is gone.'],[14.4,20,'Attribute restore replaces the whole value.'],
    [20.2,27.2,'One CA policy, two changes, two people.'],[27.4,33.2,'Restore Conditions. Keep Session controls.'],[33.4,40,'Fields restore whole, at the top level.']]);
};
F6.beats=[[0,'Compare a group'],[7.4,'Restore one attribute'],[20.2,'One policy, two changes'],[27.4,'Restore one field']];

/* ---------------- Part seven: What recovery fixes, and what it doesn't ---------------- */
const FIXES=['Deleted users, groups and apps back','Cleared attributes back','Backdoor group membership removed','CA exclusion removed',"The admin's real work kept",'The business running again'];
const NOFIX=['Data already copied out','Credentials and hashes they took','The way in: a help desk process','A threat to publish what they took'];
const F7={dur:36};
F7.render=function(t){
  backdrop();
  const la=prog(t,.4,1);
  panel(120,180,660,520,la,{stroke:C.green,lw:2});text('Recovery fixes',150,226,24,C.green,700,'left',la);
  FIXES.forEach((s,i)=>{const a=prog(t,1+i*.8,1.5+i*.8);const y=290+i*62;check(152,y-12,18,C.green,a,a);text(s,186,y,20,C.ink,500,'left',a);});
  const ra=prog(t,8.2,8.8);
  panel(820,180,660,520,ra,{stroke:C.red,lw:2});text("Recovery doesn't fix",850,226,24,C.red,700,'left',ra);
  NOFIX.forEach((s,i)=>{const a=prog(t,8.8+i*1,9.3+i*1);const y=290+i*62;blockX(862,y-7,a,8);text(s,890,y,20,C.ink,500,'left',a);});
  const sa=prog(t,16.4,17);
  if(sa>0){panel(850,560,600,120,sa,{fill:'#FFDCD2',stroke:C.red});text('71%',874,628,48,C.red,700,'left',sa);
    wrapText('Data exfiltration, tied as the most common tactic in Coveware by Veeam cases, Q3 2026',1004,608,420,16,500,C.ink,sa,22);}
  const pa=prog(t,24.4,25);
  if(pa>0){panel(120,730,1360,90,pa,{fill:'#FFFFFF'});text("Paying for silence buys a promise nobody can check.",150,768,20,C.ink,700,'left',pa);
    text('Plan for the leak as well as the restore: legal, notification and communications.',150,800,17,C.muted,500,'left',prog(t,26,26.6));}
  caption(t,[[.4,8,'Recovery puts the directory back.'],[8.2,16.2,"It doesn't bring stolen data back."],[16.4,24.2,'And data theft is now the norm.'],[24.4,36,'So plan for the leak as well as the restore.']]);
};
F7.beats=[[0,'What it fixes'],[8.2,"What it doesn't"],[16.4,'Data theft'],[24.4,'Plan for both']];

/* ---------------- Summary: loops as an outro ---------------- */
const F8={dur:9};
function vizContain(cx,cy,t,ap){const c=t%6;personGlyph(cx,cy,30,c>1.2?C.node:C.red,'#F5F8F4',ap);lockGlyph(cx+34,cy-26,16,C.green,ap*prog(c,1.2,1.6)*(1-prog(c,5.2,5.8)));}
function vizMap(cx,cy,t,ap){const c=t%6;for(let i=0;i<14;i++){const x=cx-150+i*22;circle(x,cy+((i*37)%5-2)*10,5,i%5===2?C.red:i===9?C.sky:C.node,null,0,ap);}
  [-60,40].forEach((d,i)=>{const a=ap*prog(c,1+i*.8,1.4+i*.8)*(1-prog(c,5.2,5.8));ctx.globalAlpha=a;ctx.fillStyle=C.amber;ctx.fillRect(cx+d,cy-60,2,120);ctx.globalAlpha=1;});}
function vizRecover(cx,cy,t,ap){const c=t%6;[['Conditions',1],['Session controls',0]].forEach(([s,k],i)=>{const y=cy-30+i*50;rrect(cx-140,y-14,20,20,4);ctx.globalAlpha=ap;ctx.strokeStyle=k?C.green:C.nodeHi;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
  if(k)check(cx-136,y-5,12,C.green,ap*(1-prog(c,5.2,5.8)),prog(c,1,1.6));text(s,cx-108,y+2,17,C.ink,600,'left',ap);});}
F8.render=function(t){backdrop();
  const cards=[{x:130,title:'Contain',lines:['Gets the attacker out','Disable, reset, revoke','Undoes nothing on its own']},
    {x:590,title:'Map',lines:['The attack timeline','Attacker changes vs real work','A known-good point per object']},
    {x:1050,title:'Recover',lines:['Objects, attributes, fields','AD first, then sync, then Entra','Only what the attacker touched']}];
  cards.forEach((c,k)=>{const ap=prog(t,.6+k*.5,1.4+k*.5);if(ap<=0)return;const dy=(1-ap)*16;const x=c.x,y=196+dy,w=420,h=448;const cx=x+w/2;
    panel(x,y,w,h,ap,{lw:1.5});
    ctx.save();rrect(x+20,y+20,w-40,220,12);ctx.clip();ctx.globalAlpha=ap;ctx.fillStyle='#EBF1EA';ctx.fillRect(x+20,y+20,w-40,220);ctx.globalAlpha=1;
    if(k===0)vizContain(cx,y+130,t,ap);else if(k===1)vizMap(cx,y+130,t,ap);else vizRecover(cx,y+130,t,ap);
    ctx.restore();
    text(c.title,x+28,y+290,28,C.ink,700,'left',ap,DISPLAY);
    c.lines.forEach((l,i)=>{const ly=y+334+i*34;check(x+30,ly-6,14,C.green,ap);text(l,x+56,ly,17,C.muted,400,'left',ap);});});
  const fb=prog(t,2.2,3);
  if(fb>0){const x=130,y=672,w=1340,h=84;
    ctx.globalAlpha=fb;rrect(x,y,w,h,14);ctx.fillStyle='#D3FBDD';ctx.fill();ctx.strokeStyle=C.green;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    text('Veeam Explorer for Active Directory and Veeam Data Cloud for Entra ID',800,y+52,26,C.ink,700,'center',fb);}
  caption(t,[[.3,1e9,'Put back only what the attacker touched.']]);
};
F8.beats=[[0,'Contain, map, recover']];

const PARTS=[F1,F2,F3,F4,F5,F6,F7,F8];
const G=['Part one: One call, two directories',"Part two: What's left behind",'Part three: Three weeks in the logs','Part four: No single restore point','Part five: The recovery map','Part six: Restore a field, not an object',"Part seven: What recovery doesn't fix",'Summary'];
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
