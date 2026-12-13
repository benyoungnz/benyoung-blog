// @ts-nocheck
// Film for the "How Scattered Spider gets in through the help desk" explainer.
// Pure canvas drawing: createFilm(ctx) returns the timeline the Explainer player drives.
// Drawn on a fixed 1600x900 stage; the player scales the context to the canvas size.
// Sources: ReliaQuest's 2025 case as reported by CSO Online ("Anatomy of a Scattered Spider attack", 11 July 2025),
// BleepingComputer (28 April 2025), and M&S statements to the UK Business and Trade Committee (8 July 2025).
// Attribution to Scattered Spider is reported, not confirmed. The caller's line is illustrative.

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

function bubble(x,y,w,h,hdr,body,alpha,o={}){if(alpha<=0)return;panel(x,y,w,h,alpha,{fill:o.fill||'#F5F8F4',stroke:o.stroke,lw:2});
  text(hdr,x+20,y+30,14,o.hc||C.muted,600,'left',alpha);wrapText(body,x+20,y+62,w-40,20,600,C.ink,alpha,27);}
function headsetAgent(x,y,r,alpha){personGlyph(x,y,r,C.teal,'#E3EBE5',alpha);if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=C.teal;ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(x,y-r*.24,r*.5,Math.PI*1.05,Math.PI*1.95);ctx.stroke();ctx.beginPath();ctx.moveTo(x+r*.48,y-r*.1);ctx.quadraticCurveTo(x+r*.5,y+r*.25,x+r*.15,y+r*.22);ctx.stroke();ctx.globalAlpha=1;}
function wave(x1,x2,y,col,alpha,phase){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();
  for(let x=x1;x<=x2;x+=4){const u=(x-x1)/(x2-x1);const env=Math.sin(u*Math.PI);const yy=y+Math.sin(x*.06-phase*6)*10*env*(.6+.4*Math.sin(x*.013+phase));x===x1?ctx.moveTo(x,yy):ctx.lineTo(x,yy);}ctx.stroke();ctx.globalAlpha=1;}
function docCard(x,y,w,h,alpha,stroke){if(alpha<=0)return;ctx.globalAlpha=alpha;rrect(x,y,w,h,6);ctx.fillStyle='#FFFFFF';ctx.fill();ctx.strokeStyle=stroke||'#C5D0C4';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='rgba(59,74,66,.3)';for(let k=0;k<3;k++)ctx.fillRect(x+8,y+10+k*8,(w-16)*(k===2?.55:1),3);ctx.globalAlpha=1;}
function mailGlyph(x,y,s,col,alpha){if(alpha<=0)return;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=2;rrect(x-s,y-s*.65,s*2,s*1.3,3);ctx.stroke();ctx.beginPath();ctx.moveTo(x-s,y-s*.6);ctx.lineTo(x,y+s*.1);ctx.lineTo(x+s,y-s*.6);ctx.stroke();ctx.globalAlpha=1;}

/* ---------------- Part one: The call ---------------- */
const CALLER=[310,640],AGENT=[800,640];
const FOUND=[['Public profile','CFO name and title'],['Breach data','Date of birth'],['Breach data','Last four of ID number']];
const CHECKS=['Name','Date of birth','Last four of ID number'];
const CFO={x:1100,y:200,w:400,h:500};
const F1={dur:34};
F1.render=function(t){
  backdrop();
  // what anyone can find
  const ga=prog(t,.6,1.2);
  panel(110,200,400,280,ga);text('What they found',134,236,15,C.muted,600,'left',ga);
  FOUND.forEach(([s,v],i)=>{const a=prog(t,1.4+i*1.2,2+i*1.2);const y=290+i*66;text(s,134,y,13,i?C.amber:C.sky,600,'left',a);text(v,134,y+26,19,C.ink,600,'left',a);
    if(t>17.6)text('Public',486,y+26,14,C.red,700,'right',prog(t,17.6+i*.3,18+i*.3));});
  personGlyph(CALLER[0],CALLER[1],30,C.red,'#FFDCD2',prog(t,.8,1.4));text('Caller',CALLER[0],CALLER[1]+56,16,C.ink,600,'center',prog(t,.8,1.4));
  headsetAgent(AGENT[0],AGENT[1],30,prog(t,6.8,7.4));text('Help desk',AGENT[0],AGENT[1]+56,16,C.ink,600,'center',prog(t,6.8,7.4));
  // the call
  wave(CALLER[0]+40,AGENT[0]-40,CALLER[1],C.nodeHi,win(t,7.6,20.4,.5),t);
  bubble(150,496,420,96,'Caller (illustrative)',"It's the CFO. New phone, I'm locked out.",win(t,8.4,13.4,.4),{stroke:C.red});
  // checks that pass
  const ca=prog(t,13,13.6);
  if(ca>0){panel(640,230,320,230,ca);text('Identity checks',664,266,15,C.muted,600,'left',ca);
    CHECKS.forEach((c,i)=>{const a=prog(t,13.6+i*.8,14+i*.8);const y=316+i*42;text(c,664,y,18,C.ink,500,'left',a);check(918,y-12,16,C.green,a,a);});
    pill('Verified',664,436,C.green,'#D3FBDD',prog(t,16.2,16.8),14);}
  // the CFO's account
  const pa=prog(t,1,1.6);const owned=t>26.4;
  panel(CFO.x,CFO.y,CFO.w,CFO.h,pa,{stroke:owned?C.red:C.panelLine,lw:owned?2.5:1.5});
  personGlyph(CFO.x+48,CFO.y+54,24,C.amber,'#FFE9C9',pa);text('CFO',CFO.x+86,CFO.y+50,22,C.ink,700,'left',pa);text('Executive account',CFO.x+86,CFO.y+74,14,C.muted,400,'left',pa);
  const rows=[['Password','••••••••••','Reset by the help desk',20.6],['Registered device',"CFO's phone","Attacker's phone",22],['Access','Over-privileged',null,0],['Signed in','CFO','Attacker',27]];
  rows.forEach(([l,v,v2,at],i)=>{const y=CFO.y+150+i*82;text(l,CFO.x+28,y,14,C.muted,400,'left',pa);const sw=v2?prog(t,at,at+.5):0;
    text(v,CFO.x+28,y+30,20,i===2?C.amber:C.ink,600,'left',pa*(1-sw));if(sw>0)text(v2,CFO.x+28,y+30,20,C.red,700,'left',sw);});
  arrow(AGENT[0]+40,AGENT[1]-30,CFO.x-8,CFO.y+250,C.teal,win(t,20,25.6,.4),prog(t,20,20.8));
  text('Reset',960,560,15,C.teal,700,'center',win(t,20.4,25.6,.4));
  drawEdge(CALLER[0]+20,CALLER[1]+34,CFO.x+60,CFO.y+CFO.h+6,C.red,2.5,prog(t,26.4,27),prog(t,26.4,27.6),.16);
  pillC('Signed in as the CFO',CFO.x+CFO.w/2+60,CFO.y+CFO.h+52,C.red,'#FFDCD2',prog(t,27.6,28.2),15);
  caption(t,[[.4,7,'A 2025 case ReliaQuest attributed to Scattered Spider.'],[7.2,13,'A call to the help desk, as the CFO.'],[13.2,19.6,'Every identity check passes. The answers were public.'],
    [19.8,26.2,'Password and registered device, reset.'],[26.4,34,'No exploit. They just sign in.']]);
};
F1.beats=[[0,'Public and breached data'],[7.2,'The call'],[13.2,'Checks that pass'],[19.8,'The reset'],[26.4,'Signed in']];

/* ---------------- The case: two lanes ---------------- */
const LANES=[{k:'Cloud',sub:'Entra ID, Microsoft 365, Azure',y:176,h:290,col:C.purple},{k:'On-prem',sub:'Data centre',y:490,h:344,col:C.sky}];
const YC=320,YO=650;
const N={cfo:[350,YC],entra:[640,YC],sp:[940,YC],exo:[1210,YC],fw:[1440,YC],vdi:[350,YO],accts:[570,YO],vpn:[790,YO],vm:[1010,YO],dc:[1230,YO],vault:[1440,YO]};
const LBL={cfo:'CFO account',entra:'Entra ID',sp:'SharePoint',exo:'Exchange Online',fw:'Azure Firewall',vdi:'Virtual desktops',accts:'Two more accounts',vpn:'VPN',vm:'Decommissioned VM',dc:'Domain controller',vault:'CyberArk vault'};
const ENTRA_DOTS=[0,1,2,3,4,5,6].map(i=>{const a=i/7*Math.PI*2-Math.PI/2;return[N.entra[0]+Math.cos(a)*50,N.entra[1]+Math.sin(a)*42];});
const PRIV=[0,2,5];
function caseWorld(t,o={}){
  LANES.forEach(l=>{panel(60,l.y,1480,l.h,1,{fill:'rgba(255,255,255,.72)',stroke:'#DFE6DE'});ctx.globalAlpha=1;rrect(84,l.y+26,12,12,3);ctx.fillStyle=l.col;ctx.fill();
    text(l.k,106,l.y+38,20,C.ink,700,'left',1);text(l.sub,84,l.y+64,14,C.muted,400,'left',1);});
  const lit=o.lit||{};const col=k=>lit[k]?C.red:C.nodeHi;
  Object.keys(LBL).forEach(k=>text(LBL[k],N[k][0],N[k][1]+(k==='entra'?78:58),14,lit[k]?C.red:C.muted,lit[k]?700:500,'center',1));
  personGlyph(N.cfo[0],N.cfo[1],24,C.red,'#FFDCD2',1);
  ENTRA_DOTS.forEach((p,i)=>{drawEdge(N.entra[0],N.entra[1],p[0],p[1],'#C9B9FB',1.5,1);});
  circle(N.entra[0],N.entra[1],12,'#E6DEFE',C.purple,2,1);
  ENTRA_DOTS.forEach((p,i)=>{const pr=PRIV.includes(i)&&(o.privMap||0)>0;circle(p[0],p[1],9,pr?'#FFE9C9':'#F5F8F4',pr?C.amber:C.nodeHi,2,1);if(pr&&o.roles>0)circle(p[0],p[1],15,null,C.red,2,o.roles);});
  [-34,0,34].forEach((dx,i)=>docCard(N.sp[0]+dx-20,N.sp[1]-26+(i===1?-6:0),40,52,1,(o.spHit||0)>0&&i!==2?C.amber:null));
  mailGlyph(N.exo[0],N.exo[1],20,col('exo'),1);
  shieldGlyph(N.fw[0],N.fw[1],22,o.fwGone?C.red:C.nodeHi,o.fwGone?'#FFDCD2':'#F5F8F4',1,false);
  deviceGlyph(N.vdi[0],N.vdi[1],col('vdi'),'#F5F8F4',1);
  [-22,22].forEach((dx,i)=>personGlyph(N.accts[0]+dx,N.accts[1],18,(o.accts||0)>i?C.red:C.nodeHi,(o.accts||0)>i?'#FFDCD2':'#F5F8F4',1));
  panel(N.vpn[0]-40,N.vpn[1]-20,80,40,1,{fill:'#F5F8F4',stroke:col('vpn'),r:20});mono('VPN',N.vpn[0],N.vpn[1]+6,15,col('vpn'),700,'center',1);
  serverGlyph(N.vm[0],N.vm[1],22,lit.vm?C.red:C.node,lit.vm?'#FFDCD2':'#EBF1EA',lit.vm?1:.6);
  serverGlyph(N.dc[0],N.dc[1],22,o.dcDown?C.node:col('dc'),'#F5F8F4',o.dcDown?.5:1);
  lockGlyph(N.vault[0],N.vault[1]+4,30,col('vault'),1);
}
function hop(a,b,t0,t1,t,alpha=1,bend=.1){const p=prog(t,t0,t1);const[x1,y1]=N[a],[x2,y2]=N[b];const d=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/d,uy=(y2-y1)/d,r=a==='entra'||b==='entra'?0:30;
  drawEdge(x1+ux*(a==='entra'?66:r),y1+uy*(a==='entra'?66:r),x2-ux*(b==='entra'?66:r),y2-uy*(b==='entra'?66:r),C.red,2.5,alpha*.85,p,bend,[7,5]);}
function token(t,kf){const[x,y]=path(t,kf);circle(x,y,9,C.red,'#BF3A1F',2,1);}

/* ---------------- Part two: From one account to the directory ---------------- */
const F2={dur:32};
F2.render=function(t){
  backdrop();
  const lit={vdi:t>14.4,accts:t>20,vpn:t>23.8};
  caseWorld(t,{lit,privMap:prog(t,3.6,4.4),spHit:prog(t,10.4,11),accts:prog(t,20.6,21.2)*1+prog(t,21.8,22.4)});
  hop('cfo','entra',1,2.6,t,win(t,1,32,.3),-.12);
  if(t>2.6&&t<8.4){const bp=clamp((t-2.8)/2.4,0,1);circle(N.entra[0],N.entra[1],lerp(10,70,ease(bp)),null,C.amber,2,1-bp);}
  pillC('Privileged accounts and groups',N.entra[0],YC-70,C.amber,'#FFE9C9',win(t,4.2,13,.4),13);
  hop('entra','sp',8.4,9.8,t,win(t,8.4,32,.3),-.12);
  pillC('Sensitive files',N.sp[0],YC-70,C.amber,'#FFE9C9',win(t,10.6,14,.4),13);
  // down to on-prem
  drawEdge(N.cfo[0],N.cfo[1]+30,N.vdi[0],N.vdi[1]-22,C.red,2.5,.85,prog(t,13.2,14.4),0,[7,5]);
  pillC("CFO's credentials",N.cfo[0]+110,(YC+YO)/2+10,C.red,'#FFDCD2',win(t,13.6,19.6,.4),13);
  hop('vdi','accts',19.6,20.6,t);
  pillC('Social engineering',N.accts[0],YO-46,C.red,'#FFDCD2',win(t,20,25,.4),13);
  hop('accts','vpn',23,24,t);
  pill('Remote access',N.vpn[0]+52,YO+6,C.red,'#FFDCD2',win(t,24,29,.4),13);
  token(t,[[0,...N.cfo],[1,...N.cfo],[2.6,...N.entra],[8.4,...N.entra],[9.8,...N.sp],[12.6,...N.sp],[13.2,...N.cfo],[14.4,...N.vdi],[19.6,...N.vdi],[20.6,...N.accts],[23,...N.accts],[24,...N.vpn]]);
  caption(t,[[.4,8.2,'From the CFO account, map Entra ID.'],[8.4,13,'Then find the sensitive SharePoint files.'],[13.2,19.4,"Sign in to virtual desktops as the CFO."],
    [19.6,25.6,'Two more accounts, then VPN access.'],[25.8,32,'Now they are working on-prem.']]);
};
F2.beats=[[0,'Mapping Entra ID'],[8.4,'SharePoint'],[13.2,'Virtual desktops'],[19.6,'More accounts, VPN']];

/* ---------------- Part three: Taking the directory ---------------- */
const NTDS_ROWS=[['Domain Admin','8a4f…c21e'],['CFO','e17b…09d4'],['svc-backup','3c9e…7a10'],['Every other account','…']];
const F3={dur:48};
F3.render=function(t){
  backdrop();
  const lit={vdi:1,accts:1,vpn:1,vm:t>1.4,dc:t>6.6,vault:t>26.6,exo:t>34.6};
  caseWorld(t,{lit,privMap:1,spHit:1,accts:2,dcDown:t>8&&t<11.6?1:0,roles:prog(t,33,33.8),fwGone:t>41.4});
  hop('vpn','vm',.6,1.6,t);
  pillC('Reactivated',N.vm[0],YO-48,C.red,'#FFDCD2',win(t,1.6,6.4,.4),13);
  // shut the DC down, take NTDS.dit
  hop('vm','dc',6.4,7.4,t);
  const pw=win(t,8,11.6,.3);if(pw>0){pillC('Powered off',N.dc[0],YO-48,C.node,'#F5F8F4',pw,13);}
  const fp=clamp((t-11.8)/1.8,0,1);
  if(t>11.8&&t<18){const x=lerp(N.dc[0],N.vm[0],ease(fp)),y=YO-60-Math.sin(fp*Math.PI)*40;panel(x-44,y-16,88,32,1,{fill:'#FFDCD2',stroke:C.red,r:8});mono('NTDS.dit',x,y+5,13,C.red,700,'center',1);}
  pillC('Out of sight of endpoint detection',N.vm[0]+110,YO+100,C.amber,'#FFE9C9',win(t,13.6,18,.4),13);
  // why NTDS.dit matters
  const za=win(t,18,26.4,.5);
  if(za>0){ctx.globalAlpha=za*.75;ctx.fillStyle=C.bg;ctx.fillRect(0,170,W,H-170);ctx.globalAlpha=1;
    panel(380,230,840,520,za,{fill:'#FFFFFF',stroke:C.red,lw:2});mono('NTDS.dit',420,282,26,C.red,700,'left',za);text('The Active Directory database',560,280,18,C.muted,500,'left',za);
    NTDS_ROWS.forEach(([n,h],i)=>{const a=za*prog(t,18.8+i*.5,19.3+i*.5);const y=350+i*56;ctx.globalAlpha=a;ctx.fillStyle=C.panelLine;ctx.fillRect(420,y+18,760,1);ctx.globalAlpha=1;
      text(n,420,y,20,C.ink,600,'left',a);mono(h,1180,y,18,C.red,500,'right',a);});
    wrapText('A password hash for every account. Cracked offline, with no sign-in and nothing to alert on.',420,610,760,21,600,C.ink,za*prog(t,21.4,22),30);
    text('Resetting one password does nothing for the rest.',420,700,19,C.amber,700,'left',za*prog(t,23.4,24));}
  // the vault
  hop('dc','vault',26.6,27.6,t);
  if(t>27.6){const n=Math.round(1400*ease(clamp((t-27.6)/3,0,1)));pillC(`${n.toLocaleString('en-NZ')}${n>=1400?'+':''} secrets`,N.vault[0],YO-52,C.red,'#FFDCD2',win(t,27.6,33,.4),14);}
  // back to the cloud: roles and inboxes
  drawEdge(N.vault[0]-30,YO-40,N.entra[0]+70,YC+40,C.red,2,win(t,32.6,40,.4)*.6,prog(t,32.6,33.6),.08,[7,5]);
  pillC('Admin roles for their accounts',N.entra[0],YC-70,C.red,'#FFDCD2',win(t,33.4,40,.4),13);
  hop('entra','exo',34.4,35.6,t,win(t,34.4,40,.4),-.14);
  pillC('Exchange Administrator',N.exo[0],YC-50,C.red,'#FFDCD2',win(t,35.4,40,.4),13);
  if(t>35.6&&t<40){[0,1,2].forEach(i=>{const u=frac(t*.7+i/3);mailGlyph(N.exo[0]-70+u*20,N.exo[1]+lerp(-30,30,i/2),8,C.red,Math.min(1,u*4,(1-u)*4));});}
  mono('ngrok',N.vpn[0],YO+96,14,C.red,700,'center',win(t,34,40,.4));
  // caught
  const ca=prog(t,40.2,40.8);
  if(ca>0){pillC('Detected',N.cfo[0],YC-58,C.green,'#D3FBDD',ca,14);}
  blockX(N.fw[0],N.fw[1],prog(t,41.4,42),14);pillC('Rule collection groups deleted',N.fw[0]-60,YC-50,C.red,'#FFDCD2',prog(t,41.6,42.2),12);
  caption(t,[[.4,6.2,'Reactivate a decommissioned VM, out of sight.'],[6.4,11.6,'Shut down a virtual domain controller.'],[11.8,17.8,'Copy NTDS.dit while it is offline.'],
    [18,26.4,'Why that file matters.'],[26.6,32.6,'Over 1,400 secrets from a CyberArk vault, likely scripted.'],[32.8,40,'Admin roles, and Exchange Admin to read inboxes.'],
    [40.2,44.2,'Defenders caught it. The attackers turned to disruption.'],[44.4,48,'ReliaQuest says the likely ransomware never ran.']]);
};
F3.beats=[[0,'A hidden VM'],[6.4,'Taking NTDS.dit'],[18,'Why NTDS.dit matters'],[26.6,'1,400 secrets'],[32.8,'Roles and inboxes'],[40.2,'Caught in time']];

/* ---------------- Part four: M&S, as reported ---------------- */
const AXY=470;
const EV=[{x:240,d:'Feb 2025',s:'NTDS.dit reportedly stolen',tag:'Reported',up:true,at:6.4},
  {x:770,d:'17 April',s:'In through impersonation, a third party involved',tag:'M&S chair',up:false,at:12.4},
  {x:905,d:'22 April',s:'Cyber incident disclosed',tag:'M&S',up:true,at:18.4},
  {x:1040,d:'24 April',s:'DragonForce encrypts ESXi hosts',tag:'Reported',up:false,at:19.6},
  {x:1175,d:'25 April',s:'Online orders paused',tag:'M&S',up:true,at:20.8},
  {x:1420,d:'10 June',s:'Online clothing orders resume',tag:'M&S',up:false,at:22}];
const F4={dur:40};
F4.render=function(t){
  backdrop();
  const aa=prog(t,.6,1.6);
  ctx.globalAlpha=aa;ctx.fillStyle=C.nodeHi;ctx.fillRect(140,AXY-1.5,(1460-140)*aa,3);ctx.globalAlpha=1;
  text('2025, not to scale',1460,AXY+36,13,C.muted,500,'right',aa);
  // the gap nobody has explained
  const gp=prog(t,24.4,25.2);
  if(gp>0){ctx.globalAlpha=gp*.18;ctx.fillStyle=C.amber;ctx.fillRect(EV[0].x,AXY-22,EV[1].x-EV[0].x,44);ctx.globalAlpha=1;
    text('Not public',(EV[0].x+EV[1].x)/2,AXY+56,18,C.amber,700,'center',gp);text('What happened between is not known',(EV[0].x+EV[1].x)/2,AXY+80,14,C.muted,500,'center',gp);}
  EV.forEach(e=>{const a=prog(t,e.at,e.at+.6);if(a<=0)return;const rep=e.tag==='Reported';const col=rep?C.amber:C.green;
    circle(e.x,AXY,9,col,null,0,a);const w=230,h=150,x=clamp(e.x-w/2,90,1510-w),y=e.up?AXY-48-h:AXY+48;
    drawEdge(e.x,e.up?AXY-10:AXY+10,e.x,e.up?y+h:y,col,1.5,a);
    panel(x,y+(e.up?-1:1)*(1-a)*12,w,h,a,{stroke:col});text(e.d,x+16,y+30,15,col,700,'left',a);wrapText(e.s,x+16,y+60,w-32,17,600,C.ink,a,22);
    pill(rep?'Reported':'Said by '+e.tag,x+16,y+h-16,rep?'#FFE9C9':'#D3FBDD',col,a,12);});
  // the cost
  const IMP=[['46 days','without online clothing orders'],['~£300m','estimated hit to operating profit, May 2025'],['Not confirmed','Scattered Spider attribution, or any ransom paid']];
  IMP.forEach(([v,s],i)=>{const a=prog(t,30.4+i*.6,31+i*.6);if(a<=0)return;const x=130+i*460,y=700;panel(x,y,420,120,a);
    text(v,x+24,y+52,32,i===2?C.amber:C.ink,700,'left',a);text(s,x+24,y+90,16,C.muted,500,'left',a);});
  caption(t,[[.4,6.2,'Marks & Spencer, from what has been made public.'],[6.4,12.2,'Reported: NTDS.dit taken as early as February.'],[12.4,18.2,'M&S: in through impersonation, involving a third party.'],
    [18.4,24.2,'Disclosure, encryption, online orders paused.'],[24.4,30.2,'Reports and M&S give different start dates.'],[30.4,40,'The cost, by M&S estimates.']]);
};
F4.beats=[[0,'Reported in February'],[12.4,'The way in'],[18.4,'Encryption and outage'],[24.4,'What is not known'],[30.4,'The cost']];

/* ---------------- Part five: The help desk is a control ---------------- */
const LEFT=[
  {t:'CFO account',s:'Password and device reset',after:'Password reset',fixed:true},
  {t:"Attacker's device",s:'Registered on the CFO account',after:'Still registered'},
  {t:'Two more accounts',s:'Taken by social engineering',after:'Still compromised'},
  {t:'Admin roles',s:'Granted to their accounts',after:'Still assigned'},
  {t:'Exchange Administrator',s:'Reading executive inboxes',after:'Still assigned'},
  {t:'NTDS.dit',s:'Every password hash',after:'Still crackable'},
  {t:'1,400+ vault secrets',s:'From CyberArk',after:'Still valid'},
  {t:'Reactivated VM',s:'Their own corner of the network',after:'Still running'}];
const CW5=320,CH5=150,CX5=(W-(4*CW5+3*30))/2;
const CTRL=['Knowledge checks fail when the answers are public','Call back on a number already on file','Stronger checks for executive and privileged accounts','Alert on a reset, a new device and a privileged sign-in together','Treat an outsourced help desk as part of your identity perimeter'];
const F5={dur:40};
F5.render=function(t){
  backdrop();
  const out=prog(t,17.4,18.4);
  const sweep=clamp((t-8.6)/2.2,0,1);
  if(out<1)LEFT.forEach((c,i)=>{const col=i%4,row=Math.floor(i/4);const x=CX5+col*(CW5+30),y=220+row*(CH5+24);
    const ap=prog(t,.4+i*.18,1+i*.18)*(1-out);if(ap<=0)return;
    const red=prog(t,2.6+i*.4,3+i*.4);const fixed=c.fixed&&t>10.8;const after=prog(t,12.4+i*.4,12.9+i*.4);
    panel(x,y,CW5,CH5,ap,{fill:fixed?'#D3FBDD':red>.5?'#FFDCD2':C.panel,stroke:fixed?C.green:red>.5?C.red:C.panelLine,lw:red>.5||fixed?2.5:1.5});
    text(c.t,x+22,y+42,20,C.ink,700,'left',ap);text(c.s,x+22,y+72,16,C.muted,400,'left',ap);
    if(fixed){check(x+24,y+CH5-34,16,C.green,ap,prog(t,10.8,11.4));text(c.after,x+52,y+CH5-22,17,C.green,700,'left',ap);}
    else if(!c.fixed)text(c.after,x+22,y+CH5-22,17,C.red,700,'left',after*ap);});
  const ba=prog(t,7.8,8.4)*(1-out);
  if(ba>0){const x=CX5,y=600,w=4*CW5+90,h=70;panel(x,y,w,h,ba,{fill:'#D3FBDD',stroke:C.green});
    ctx.save();rrect(x,y,w,h,14);ctx.clip();ctx.globalAlpha=ba*.35;ctx.fillStyle=C.green;ctx.fillRect(x,y,w*sweep,h);ctx.restore();ctx.globalAlpha=1;
    text("Reset the CFO's password and revoke sessions",x+w/2,y+44,24,C.ink,700,'center',ba);}
  // controls
  const la=prog(t,18.4,19.2);
  if(la>0){panel(250,210,1100,560,la,{stroke:C.teal,lw:2});headsetAgent(318,276,28,la);text('Treat the help desk as a security control',370,286,28,C.ink,700,'left',la);
    CTRL.forEach((s,i)=>{const a=prog(t,19.8+i*1.6,20.4+i*1.6);const y=380+i*72;check(300,y-12,20,C.teal,a,a);text(s,340,y,22,C.ink,500,'left',a);});}
  caption(t,[[.4,7.6,'Everything the attackers changed or took.'],[7.8,12.2,'Reset the account they called about.'],[12.4,17.2,'Everything else stays.'],
    [17.4,28,'The way in was a phone call.'],[28.2,40,'So the help desk is part of identity security.']]);
};
F5.beats=[[0,'What they left'],[7.8,'Reset one account'],[17.4,'The help desk is a control']];

/* ---------------- Summary: loops as an outro ---------------- */
const F6={dur:9};
function vizCall(cx,cy,t,ap){const c=t%6;personGlyph(cx-110,cy,22,C.red,'#FFDCD2',ap);headsetAgent(cx+110,cy,22,ap);wave(cx-80,cx+80,cy,C.nodeHi,ap*(1-prog(c,5.2,5.8)),t);}
function vizDir(cx,cy,t,ap){const c=t%6;serverGlyph(cx-90,cy,22,C.nodeHi,'#F5F8F4',ap);serverGlyph(cx+90,cy,22,C.red,'#FFDCD2',ap);
  const u=clamp((c-.6)/2,0,1);if(u>0&&u<1){const x=lerp(cx-60,cx+60,ease(u));panel(x-40,cy-60,80,28,ap,{fill:'#FFDCD2',stroke:C.red,r:7});mono('NTDS.dit',x,cy-41,12,C.red,700,'center',ap);}}
function vizBiz(cx,cy,t,ap){const c=t%6;for(let i=0;i<3;i++){const x=cx-100+i*100;const d=prog(c,.8+i*.6,1.2+i*.6)*(1-prog(c,5.2,5.8));
  serverGlyph(x,cy,22,d>.5?C.amber:C.nodeHi,d>.5?'#FFE9C9':'#F5F8F4',ap);if(d>0)lockGlyph(x,cy+40,14,C.amber,ap*d);}}
F6.render=function(t){backdrop();
  const cards=[{x:130,title:'Talk your way in',lines:['Public and breached data','A call as an executive','Password and device reset']},
    {x:590,title:'Take the directory',lines:['Map Entra ID and SharePoint','Hidden VM, then NTDS.dit','Vault secrets, admin roles']},
    {x:1050,title:'Hit the business',lines:['ESXi encrypted, as reported','Six weeks without online orders','About £300m, by M&S estimate']}];
  cards.forEach((c,k)=>{const ap=prog(t,.6+k*.5,1.4+k*.5);if(ap<=0)return;const dy=(1-ap)*16;const x=c.x,y=196+dy,w=420,h=448;const cx=x+w/2;
    panel(x,y,w,h,ap,{lw:1.5});
    ctx.save();rrect(x+20,y+20,w-40,220,12);ctx.clip();ctx.globalAlpha=ap;ctx.fillStyle='#EBF1EA';ctx.fillRect(x+20,y+20,w-40,220);ctx.globalAlpha=1;
    if(k===0)vizCall(cx,y+130,t,ap);else if(k===1)vizDir(cx,y+140,t,ap);else vizBiz(cx,y+120,t,ap);
    ctx.restore();
    text(c.title,x+28,y+290,28,C.ink,700,'left',ap,DISPLAY);
    c.lines.forEach((l,i)=>{const ly=y+334+i*34;circle(x+36,ly-6,4,C.red,null,0,ap);text(l,x+56,ly,17,C.muted,400,'left',ap);});});
  const fb=prog(t,2.2,3);
  if(fb>0){const x=130,y=672,w=1340,h=84;
    ctx.globalAlpha=fb;rrect(x,y,w,h,14);ctx.fillStyle='#FFDCD2';ctx.fill();ctx.strokeStyle=C.red;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    text('ReliaQuest case via CSO Online, and M&S as publicly reported, 2025',800,y+52,26,C.ink,700,'center',fb);}
  caption(t,[[.3,1e9,'One phone call. Then the whole directory.']]);
};
F6.beats=[[0,'One phone call']];

const PARTS=[F1,F2,F3,F4,F5,F6];
const G=['Part one: The call','Part two: Into the directory','Part three: Taking the directory','Part four: M&S, as reported','Part five: The help desk is a control','Summary'];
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
