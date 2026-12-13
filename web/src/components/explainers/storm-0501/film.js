// @ts-nocheck
// Film for the "How Storm-0501 moved from AD into Entra ID" explainer.
// Pure canvas drawing: createFilm(ctx) returns the timeline the Explainer player drives.
// Drawn on a fixed 1600x900 stage; the player scales the context to the canvas size.
// Source: Microsoft Threat Intelligence, "Storm-0501's evolving techniques lead to cloud-based ransomware", 27 August 2025.
// Domain and tenant names are placeholders. Microsoft did not name the victim.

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

/* ---------------- The estate: three lanes ---------------- */
const LANES=[{k:'On-prem',sub:'Active Directory',y:170,h:208,col:C.sky},{k:'Entra ID',sub:'Cloud identity',y:398,h:208,col:C.purple},{k:'Azure',sub:'Data and backups',y:626,h:220,col:C.teal}];
const DOM=[{n:'Domain A',x:270,w:440},{n:'Domain B',x:770,w:440},{n:'Domain C',x:1270,w:250}];
const TEN=[{n:'Tenant 1',x:270,w:440},{n:'Tenant 2',x:770,w:440}];
const TX={x:1270,y:414,w:250,h:176};
const YD=282,YA=480;
const DC_A=[320,YD],DC_B=[820,YD];
const DEV_A=[0,1,2,3].map(i=>[390+i*52,YD]);
const DEV_B=[0,1,2].map(i=>[890+i*52,YD]);
const DEV_C=[0,1,2,3].map(i=>[1320+i*50,YD]);
const SVC_B=[1058,YD];
const ECS_A=[640,YD],ECS_B=[1140,YD];
const CA1=[335,YA],ADM1=[[460,YA],[540,YA],[620,YA]];
const ADM2=[[840,YA],[920,YA]],GA=[1080,YA];
const TILES=[['Storage','accounts'],['Snapshots'],['Restore','points'],['Recovery','vault'],['Key Vault']].map((l,i)=>({l,x:790+i*146,y:690,w:130,h:112}));
const tileC=i=>[TILES[i].x+TILES[i].w/2,TILES[i].y+TILES[i].h/2];
// attacker spots (glyph drawn above the node it is working from)
const AT_START=[DEV_A[3][0],236],AT_ECSA=[ECS_A[0],236],AT_ECSB=[ECS_B[0],236],AT_T1=[400,566],AT_T2=[950,566];

const ga=(v,i)=>Array.isArray(v)?v[i]:v;
// o: alphas for lanes, domains, tenants, sync, azure, defender; svc shows the on-prem copy of the Global Admin
function world(o={}){
  const L=o.lane??1,D=o.dom??1,T=o.ten??1,A=o.az??1,S=o.sync??1,M=o.mde??1,dimT1=o.dimT1??0;
  LANES.forEach((l,i)=>{const a=ga(L,i);if(a<=0)return;panel(60,l.y,1480,l.h,a,{fill:'rgba(255,255,255,.72)',stroke:'#DFE6DE'});
    ctx.globalAlpha=a;rrect(84,l.y+26,12,12,3);ctx.fillStyle=l.col;ctx.fill();ctx.globalAlpha=1;text(l.k,106,l.y+38,20,C.ink,700,'left',a);text(l.sub,84,l.y+64,14,C.muted,400,'left',a);});
  // domains and the trusts between them
  DOM.forEach((d,k)=>{const a=ga(D,k);if(a<=0)return;panel(d.x,186,d.w,176,a,{fill:'#EBF1EA'});text(d.n,d.x+18,214,15,C.nodeHi,600,'left',a);});
  [0,1].forEach(k=>{const a=Math.min(ga(D,k),ga(D,k+1));if(a<=0)return;const x1=DOM[k].x+DOM[k].w,x2=DOM[k+1].x;
    drawEdge(x1+2,250,x2-2,250,o.trustHi===k?C.red:C.node,2,a,1,0,[4,5]);text('trust',(x1+x2)/2,240,12,o.trustHi===k?C.red:C.muted,500,'center',a);});
  const da=ga(D,0),db=ga(D,1),dc=ga(D,2);
  serverGlyph(DC_A[0],DC_A[1],14,C.nodeHi,'#F5F8F4',da);text('DC',DC_A[0],338,13,C.muted,500,'center',da);
  serverGlyph(DC_B[0],DC_B[1],14,C.nodeHi,'#F5F8F4',db);text('DC',DC_B[0],338,13,C.muted,500,'center',db);
  DEV_A.forEach(p=>deviceGlyph(p[0],p[1],C.nodeHi,'#F5F8F4',da));
  DEV_B.forEach(p=>deviceGlyph(p[0],p[1],C.nodeHi,'#F5F8F4',db));
  DEV_C.forEach(p=>deviceGlyph(p[0],p[1],C.nodeHi,'#F5F8F4',dc));
  serverGlyph(ECS_A[0],ECS_A[1],14,C.teal,'#E3EBE5',da);text('Entra Connect',ECS_A[0],338,13,C.muted,500,'center',da);
  serverGlyph(ECS_B[0],ECS_B[1],14,C.teal,'#E3EBE5',db);text('Entra Connect',ECS_B[0],338,13,C.muted,500,'center',db);
  // Defender for Endpoint on part of one domain only
  [DC_A,DEV_A[0],DEV_A[1],DEV_A[2]].forEach(p=>shieldGlyph(p[0]+16,p[1]-16,8,C.green,'#D3FBDD',M*da,false));
  const sv=o.svc??0;if(sv>0){agentGlyph(SVC_B[0],SVC_B[1],12,C.amber,'#FFE9C9',sv*db);text('On-prem',SVC_B[0],338,13,C.amber,500,'center',sv*db);}
  // tenants
  TEN.forEach((d,k)=>{const a=ga(T,k)*(k===0?1-.5*dimT1:1);if(a<=0)return;panel(d.x,414,d.w,176,a,{fill:'#E6DEFE',stroke:'#C9B9FB'});text(d.n,d.x+18,442,15,'#5636C8',600,'left',a);});
  const t1=ga(T,0)*(1-.5*dimT1),t2=ga(T,1);
  shieldGlyph(CA1[0],CA1[1],18,C.purple,'#E6DEFE',t1);text('Conditional Access',CA1[0],530,13,C.muted,500,'center',t1);
  ADM1.forEach(p=>{personGlyph(p[0],p[1],18,o.adm1Col||C.nodeHi,'#F5F8F4',t1);lockGlyph(p[0]+16,p[1]-14,10,C.green,t1);});
  text('Privileged admins, MFA on',540,530,13,C.muted,500,'center',t1);
  ADM2.forEach(p=>{personGlyph(p[0],p[1],18,o.adm2Col||C.nodeHi,'#F5F8F4',t2);lockGlyph(p[0]+16,p[1]-14,10,C.green,t2);});
  text('Admins, MFA on',880,530,13,C.muted,500,'center',t2);
  agentGlyph(GA[0],GA[1],18,o.gaCol||C.nodeHi,o.gaCol?'#FFE9C9':'#F5F8F4',t2);text('Synced service account',GA[0],530,13,o.gaCol||C.muted,500,'center',t2);
  if((o.phone??0)>0){phoneGlyph(GA[0]+34,GA[1]+6,16,C.red,'#FFDCD2',o.phone*t2);}
  // sync links
  [[ECS_A,ga(T,0)*da],[ECS_B,ga(T,1)*db]].forEach(([p,a])=>{const al=Math.min(a,S);if(al<=0)return;drawEdge(p[0],p[1]+22,p[0],414,C.teal,2,al*.9,1,0,[5,5]);text('sync',p[0]+10,404,12,C.teal,600,'left',al);});
  // Azure
  if(A>0){text('Subscriptions in tenant 2',790,672,14,C.muted,500,'left',A*(o.hdr??1));
    TILES.forEach((tl,i)=>{const s=(o.tiles&&o.tiles[i])||{};const del=s.del||0;const a=A*(1-.75*del);
      panel(tl.x,tl.y,tl.w,tl.h,a,{fill:s.enc?'#FFE9C9':'#E3EBE5',stroke:s.enc?C.amber:(s.own?'#E9A898':'#B9CBBF'),lw:s.enc||s.own?2:1.5,r:10});
      tl.l.forEach((ln,j)=>text(ln,tl.x+tl.w/2,tl.y+(tl.l.length===2?58:68)+j*21,16,C.ink,600,'center',a));
      if(s.lock>0){lockGlyph(tl.x+tl.w-18,tl.y+22,12,C.amber,A*s.lock);text(s.lockLabel||'Lock',tl.x+12,tl.y+26,12,C.amber,600,'left',A*s.lock);}
      if(s.own>0)pill('Owner',tl.x+10,tl.y+tl.h-14,C.red,'#FFDCD2',A*s.own*(1-del),12);
      if(s.enc>0)text('Encrypted',tl.x+12,tl.y+26,12,C.amber,700,'left',A*s.enc);
      if(del>0){blockX(tl.x+tl.w/2,tl.y+tl.h/2-6,A*del,22);text('Deleted',tl.x+tl.w/2,tl.y+tl.h-12,13,C.red,700,'center',A*del);}});}
}

/* ---------------- Part one: The estate ---------------- */
const F1={dur:32};
F1.render=function(t){
  backdrop();
  const L=[0,1,2].map(i=>prog(t,.3+i*.3,1+i*.3));
  const D=[0,1,2].map(i=>prog(t,1.2+i*.5,1.9+i*.5));
  const T=[0,1].map(i=>prog(t,5+i*.6,5.7+i*.6));
  world({lane:L,dom:D,ten:T,sync:prog(t,6.6,7.4),az:prog(t,8,8.8),mde:prog(t,10.4,11.2)});
  // devices Defender can't see
  const ua=win(t,21.8,32,.5);
  [DEV_A[3],...DEV_B,...DEV_C].forEach((p,i)=>ring(p[0],p[1]-2,24,C.amber,ua*prog(t,22.2+i*.15,22.6+i*.15)));
  const ea=prog(t,27,27.6);
  ring(ECS_A[0],ECS_A[1],28,C.amber,ea,t*.7);
  pillC('No Defender',ECS_A[0],347,C.amber,'#FFE9C9',ea,13);
  // the attacker, already in
  const aa=prog(t,15,15.8);
  attacker(AT_START[0],AT_START[1],aa,true);
  // the commands
  const tp=prog(t,20.2,20.8);
  if(tp>0){panel(280,646,440,184,tp,{fill:'#FFFFFF',stroke:C.panelLine});text('On a compromised host',304,678,14,C.muted,600,'left',tp);
    mono('> sc query sense',304,724,20,C.ink,500,'left',prog(t,20.8,21.2));mono('> sc query windefend',304,764,20,C.ink,500,'left',prog(t,21.6,22));
    text('Is Defender running here?',304,808,16,C.amber,600,'left',prog(t,23,23.6));}
  caption(t,[[.4,4.8,'One company, several AD domains with trusts.'],[5,9.8,'Each synced to its own Entra tenant.'],[10,14.6,'Defender on some devices. Not all of them.'],
    [14.8,19.8,"Microsoft's report starts with Domain Admin in hand."],[20,26.6,"First job: find machines Defender can't see."],[26.8,32,'One of them is an Entra Connect server.']]);
};
F1.beats=[[0,'Several domains, several tenants'],[10,'Gaps in Defender'],[14.8,'Already Domain Admin'],[20,'Looking for blind spots']];

/* ---------------- Part two: Into the first tenant ---------------- */
const HEX=['9f2c','a71e','03bd','e4c9','5d08','b6f3'];
const F2={dur:38};
F2.render=function(t){
  backdrop();
  world({adm1Col:t>21.6?C.red:null});
  const [ax,ay]=path(t,[[0,...AT_START],[1.5,...AT_START],[4.5,...AT_ECSA],[13.6,...AT_ECSA],[16,...AT_T1],[30.4,...AT_T1],[33.4,...AT_ECSA]]);
  // Evil-WinRM to the sync server
  const ea=win(t,1.2,6.4,.4);
  drawEdge(DEV_A[3][0]+10,262,ECS_A[0]-10,262,C.red,2,ea,prog(t,1.4,4.4),0,[6,4]);
  mono('Evil-WinRM',593,322,13,C.red,600,'center',ea);
  ring(ECS_A[0],ECS_A[1],28,C.red,prog(t,4.4,5)*(1-prog(t,30,31)));
  // DCSync
  const da=win(t,6,13.4,.4);
  drawEdge(DC_A[0]+12,262,ECS_A[0]-14,244,C.red,2,da*.7,prog(t,6.2,7.2),0,[3,5]);
  if(da>0)HEX.forEach((h,i)=>{const u=frac(t*.45+i/HEX.length);const x=lerp(DC_A[0]+20,ECS_A[0]-24,u),y=lerp(258,240,u);mono(h,x,y,12,C.red,600,'center',da*Math.min(1,u*5,(1-u)*5));});
  pillC('Password hashes for every user',480,214,C.red,'#FFDCD2',prog(t,8,8.6)*(1-prog(t,13,13.6)),14);
  // the Directory Sync Account
  const ka=prog(t,13,13.6);
  keyGlyph(ECS_A[0]+34,ECS_A[1]+4,16,C.teal,ka*(1-prog(t,30,31)));
  pillC('Directory Sync Account',ECS_A[0],347,C.teal,'#E3EBE5',win(t,13,20.4,.4),13);
  // AzureHound maps the tenant
  const bp=clamp((t-16.4)/4,0,1);
  beam(lerp(TEN[0].x+8,TEN[0].x+TEN[0].w-8,ease(bp)),420,164,C.amber,'AzureHound',win(t,16.2,20.8,.3));
  // privileged sign-ins blocked
  ADM1.forEach((p,i)=>{const s=21.6+i*.9;const a=win(t,s,30.4,.3);drawEdge(AT_T1[0]+16,AT_T1[1]-10,p[0]-6,p[1]+18,C.red,2,a*.85,prog(t,s,s+.5));blockX(p[0],p[1]-36,prog(t,s+.5,s+.8)*(1-prog(t,30,30.4)));});
  ring(CA1[0],CA1[1],28,C.purple,win(t,22,30.4,.4),t*.7);
  attacker(ax,ay,1);
  // what they hold so far
  const hp=prog(t,25.4,26);
  if(hp>0){panel(280,646,440,184,hp*(1-prog(t,37,38)),{fill:'#FFFFFF'});const a=hp*(1-prog(t,37,38));text('What they hold so far',304,678,14,C.muted,600,'left',a);
    [['Domain Admin',C.red],['Every password hash in Domain A',C.red],['Directory Sync Account, tenant 1',C.red],['A map of tenant 1',C.red]].forEach(([s,c],i)=>{check(306,708+i*32,14,c,a);text(s,332,714+i*32,17,C.ink,500,'left',a);});}
  caption(t,[[.4,5.8,'Evil-WinRM to the Entra Connect server.'],[6,12.6,'DCSync pulls password hashes for any user.'],[12.8,16.2,'The server also holds the Directory Sync Account.'],
    [16.4,21.2,'With AzureHound, it maps the tenant.'],[21.4,25.6,'Admin sign-ins blocked by Conditional Access and MFA.'],[25.8,30.4,'Valid passwords, but no second factor.'],[30.6,38,'So they looked for another way in.']]);
};
F2.beats=[[0,'The sync server'],[6,'DCSync'],[12.8,'Mapping the tenant'],[21.4,'Blocked by MFA']];

/* ---------------- Part three: The way in ---------------- */
const RESET_PATH=[[SVC_B[0]+14,SVC_B[1]],[ECS_B[0]-12,ECS_B[1]],[ECS_B[0],ECS_B[1]+22],[ECS_B[0],414],[GA[0]+14,GA[1]-16]];
const TRIES=[{p:DEV_B[0],l:'Domain-joined device',ok:false,at:34.4},{p:DEV_B[1],l:'Entra-joined device',ok:false,at:37.4},{p:DEV_B[2],l:'Hybrid-joined server',ok:true,at:40.4}];
const F3={dur:44};
F3.render=function(t){
  backdrop();
  const flagged=t>12.4;
  world({trustHi:t>.8&&t<6?0:null,dimT1:prog(t,6,7),svc:prog(t,19,19.6),gaCol:flagged?C.amber:null,phone:prog(t,31.4,32)});
  const kf=[[0,...AT_ECSA],[1,...AT_ECSA],[3.2,740,236],[5.2,...AT_ECSB],[7,...AT_ECSB],[8.6,...AT_T2],[19,...AT_T2],[20.4,1000,236],[27,1000,236],[28.4,...AT_T2],[33.6,...AT_T2],
    [34.4,DEV_B[0][0],236],[37,DEV_B[0][0],236],[37.4,DEV_B[1][0],236],[40,DEV_B[1][0],236],[40.4,DEV_B[2][0],236]];
  const [ax,ay]=path(t,kf);
  // second sync server and its sync account
  ring(ECS_B[0],ECS_B[1],28,C.red,prog(t,5,5.6));
  keyGlyph(ECS_B[0]+34,ECS_B[1]+4,16,C.teal,prog(t,6,6.6));
  pillC('Directory Sync Account',ECS_B[0],347,C.teal,'#E3EBE5',win(t,6,11,.4),13);
  const bp=clamp((t-8.8)/3,0,1);
  beam(lerp(TEN[1].x+8,TEN[1].x+TEN[1].w-8,ease(bp)),420,164,C.amber,'AzureHound',win(t,8.6,12,.3));
  // the account they want
  ring(GA[0],GA[1],30,C.amber,prog(t,12.4,13)*(1-prog(t,43,44)),t*.7);
  pillC('Global Admin',GA[0],452,C.purple,'#E6DEFE',prog(t,13.4,14),13);
  pillC('No MFA registered',GA[0],578,C.red,'#FFDCD2',prog(t,15,15.6)*(1-prog(t,31.4,32)),13);
  pillC('MFA: attacker phone',GA[0],578,C.red,'#FFDCD2',prog(t,32,32.6),13);
  // reset on-prem, synced up
  ring(SVC_B[0],SVC_B[1],22,C.amber,win(t,19.4,27,.4));
  pillC('Password reset',SVC_B[0],214,C.red,'#FFDCD2',win(t,20.8,27,.4),13);
  const rp=prog(t,22.4,25.8);
  polyline(RESET_PATH,C.red,2,win(t,22.2,27.4,.4)*.6,[4,5]);
  if(rp>0&&rp<1){const[x,y]=along(RESET_PATH,rp);circle(x,y,7,C.red,null,0,1);keyGlyph(x+16,y-12,12,C.red,1);}
  text('Password hash sync',ECS_B[0]-12,404,12,C.red,700,'right',win(t,22.8,27.4,.4));
  // the side panel: first the MFA prompt, then the device condition
  const mp=win(t,28.6,33.8,.4);
  if(mp>0){panel(1270,414,250,176,mp,{fill:'#E6DEFE',stroke:C.purple});text('Microsoft Entra',1290,442,13,C.muted,600,'left',mp);
    wrapText('More information required',1290,474,210,17,700,C.ink,mp,22);text('Register a sign-in method',1290,530,15,C.ink,400,'left',mp);
    pill('Registered',1290,572,C.red,'#FFDCD2',prog(t,31.2,31.8)*mp,13);}
  const dp=prog(t,34,34.6);
  if(dp>0){panel(1270,414,250,176,dp,{fill:'#E6DEFE',stroke:C.purple});text('Azure portal needs a',1290,442,13,C.muted,600,'left',dp);text('hybrid-joined device',1290,460,13,C.muted,600,'left',dp);
    TRIES.forEach((r,i)=>{const a=prog(t,r.at,r.at+.4);const y=500+i*32;text(r.l,1290,y,15,C.ink,500,'left',a);
      const ra=prog(t,r.at+1.2,r.at+1.6);if(r.ok)check(1488,y-10,14,C.green,ra,ra);else blockX(1496,y-6,ra,6);});}
  TRIES.forEach(r=>{const a=win(t,r.at+.2,r.ok?44:r.at+2.9,.3);drawEdge(r.p[0],r.p[1]-16,GA[0]-14,GA[1]+18,r.ok?C.amber:C.red,2,a*.8,prog(t,r.at+.2,r.at+1.2),.12);
    if(!r.ok)blockX(lerp(r.p[0],GA[0],.5)+20,lerp(r.p[1],GA[1],.5),prog(t,r.at+1.2,r.at+1.6)*a);});
  attacker(ax,ay,1);
  caption(t,[[.4,5.6,'Across a trust into a second domain.'],[5.8,12.2,'A second Entra Connect server. A second tenant.'],[12.4,18.8,'A synced, non-human Global Admin with no MFA.'],
    [19,22.4,'They reset its password on-prem.'],[22.6,27.6,'Password hash sync carries it to the cloud.'],[27.8,33.8,'No MFA registered, so they registered their own.'],
    [34,39.8,'The Azure portal wanted a hybrid-joined device.'],[40,44,'So they moved until they found one.']]);
};
F3.beats=[[0,'A second tenant'],[12.4,'Global Admin, no MFA'],[19,'Reset on-prem, synced up'],[27.8,'Their own MFA'],[34,'The device condition']];

/* ---------------- Part four: Making it stick ---------------- */
const LADDER=[['Global Admin in Entra ID',null,14.6],['elevateAccess','mono',16.2],['User Access Administrator, all subscriptions',null,17.8],['Owner, every subscription',null,20]];
const F4={dur:36};
F4.render=function(t){
  backdrop();
  const own=prog(t,20.6,21.4);
  const lk=i=>prog(t,25.6+i*.75,26.2+i*.75);
  world({dimT1:1,svc:1,gaCol:C.amber,phone:1,adm2Col:t>7.4?C.red:null,
    tiles:TILES.map((_,i)=>({own,lock:i===0?lk(0):i===3?lk(3):0,lockLabel:i===0?'Immutable':'Lock'}))});
  pillC('Global Admin',GA[0],452,C.purple,'#E6DEFE',1-prog(t,1.4,2),13);
  // the attacker's own tenant, trusted as a federated domain
  const xa=prog(t,.6,1.4);
  panel(TX.x,TX.y,TX.w,TX.h,xa,{fill:'#FFDCD2',stroke:C.red,dash:true});
  text("Attacker's tenant",TX.x+18,TX.y+28,15,C.red,600,'left',xa);
  certGlyph(TX.x+TX.w/2,TX.y+84,22,C.red,'#FFDCD2',prog(t,1.6,2.2));
  text('Their own root certificate',TX.x+TX.w/2,TX.y+136,13,C.ink,500,'center',prog(t,1.8,2.4));
  mono('AADInternals',TX.x+TX.w/2,TX.y+160,12,C.muted,500,'center',prog(t,2.4,3));
  const fa=prog(t,3,3.8);
  arrow(TX.x-4,500,TEN[1].x+TEN[1].w+4,500,C.red,fa,fa);
  pillC('Federated domain',1112,446,C.red,'#FFDCD2',prog(t,3.6,4.2),13);
  // forged tokens for other users
  [ADM2[0],ADM2[1],GA].forEach((p,i)=>{const s=7+i*.5;const u=clamp((t-s)/1.6,0,1);if(u<=0||u>=1)return;const x=lerp(TX.x+20,p[0]+24,ease(u)),y=lerp(560,p[1]+30,ease(u));
    ctx.globalAlpha=1;rrect(x-24,y-12,48,22,6);ctx.fillStyle=C.red;ctx.fill();mono('SAML',x,y+4,11,'#FFDCD2',700,'center',1);});
  // their rights in Azure
  const lp=prog(t,14,14.6);
  if(lp>0){panel(280,646,440,184,lp,{fill:'#FFFFFF'});text('Their rights in Azure',304,676,14,C.muted,600,'left',lp);
    LADDER.forEach(([s,m,at],i)=>{const a=prog(t,at,at+.5);const y=712+i*32;if(i>0)arrowHead(298,y-14,Math.PI/2,C.red,a*.8);
      if(m)mono(s,312,y,17,C.red,600,'left',a);else text(s,312,y,17,i===3?C.red:C.ink,i===3?700:500,'left',a);});}
  // discovery across data and backups
  const bp=clamp((t-24.6)/4.4,0,1);
  beam(lerp(TILES[0].x-12,TILES[4].x+TILES[4].w+12,ease(bp)),686,120,C.amber,'Discovery',win(t,24.4,29.4,.3));
  attacker(AT_T2[0],AT_T2[1],1);
  caption(t,[[.4,6.6,'A federated domain they control, added with AADInternals.'],[6.8,13.8,'Now they can sign in as almost any user.'],
    [14,19.8,'Elevate access: User Access Administrator everywhere.'],[20,24.2,'Then Owner on every subscription.'],
    [24.4,30,'Microsoft assesses they mapped the data and backups.'],[30.2,36,'Including the locks and immutability policies.']]);
};
F4.beats=[[0,'Federated backdoor'],[14,'Owner of every subscription'],[24.4,'Mapping data and backups']];

/* ---------------- Part five: Removing recovery ---------------- */
const INFRA=[470,736];
const F5={dur:46};
F5.render=function(t){
  backdrop();
  const unlock=prog(t,17.6,18.6);
  const tiles=[
    {own:1,lock:1-unlock,lockLabel:'Immutable',enc:prog(t,27.4,28)},
    {own:1,del:prog(t,9,9.8)},
    {own:1,del:prog(t,10,10.8)},
    {own:1,lock:1-unlock,del:prog(t,20,20.8)},
    {own:1}];
  world({dimT1:1,svc:1,gaCol:C.amber,phone:1,adm2Col:C.red,tiles,hdr:0});
  panel(TX.x,TX.y,TX.w,TX.h,1,{fill:'#FFDCD2',stroke:C.red,dash:true});text("Attacker's tenant",TX.x+18,TX.y+28,15,C.red,600,'left',1);certGlyph(TX.x+TX.w/2,TX.y+84,22,C.red,'#FFDCD2',1);
  // data out
  const ia=win(t,.6,8.4,.5);
  serverGlyph(INFRA[0],INFRA[1],22,C.red,'#FFDCD2',ia);text('Attacker infrastructure',INFRA[0],INFRA[1]+52,14,C.red,600,'center',ia);
  const [sx,sy]=tileC(0);
  drawEdge(TILES[0].x-4,sy,INFRA[0]+26,INFRA[1],C.red,2,ia*.6,prog(t,2,3),0,[5,5]);
  if(t>3&&t<8.4)for(let i=0;i<5;i++){const u=frac(t*.6+i/5);const x=lerp(TILES[0].x-10,INFRA[0]+30,u),y=lerp(sy,INFRA[1],u);ctx.globalAlpha=ia;rrect(x-7,y-5,14,10,2);ctx.fillStyle=C.red;ctx.fill();ctx.globalAlpha=1;}
  mono('AzCopy',640,724,14,C.red,600,'center',prog(t,3,3.6)*ia);
  text('Public access on',TILES[0].x+TILES[0].w/2,TILES[0].y-8,12,C.amber,700,'center',win(t,.8,8.4,.4));
  // deletes that bounce off the locks
  [[0,'Blocked: immutability'],[3,'Blocked: lock']].forEach(([i,l],k)=>{const s=11.6+k*.8;const a=win(t,s,17.4,.3);if(a<=0)return;const T=TILES[i];const sh=Math.sin((t-s)*40)*4*(1-prog(t,s,s+.6));
    ctx.save();ctx.translate(sh,0);rrect(T.x,T.y,T.w,T.h,10);ctx.globalAlpha=a;ctx.strokeStyle=C.red;ctx.lineWidth=2.5;ctx.stroke();ctx.restore();ctx.globalAlpha=1;
    pillC(l,T.x+T.w/2,T.y-8,C.red,'#FFDCD2',a,12);});
  // locks removed
  [0,3].forEach(i=>blockX(TILES[i].x+TILES[i].w-18,TILES[i].y+22,win(t,17,18.8,.3),8));
  // encrypted with their own key, then the key deleted
  const [kx,ky]=tileC(4);
  const ka=prog(t,24.4,25)*(1-prog(t,31.4,32.4));
  keyGlyph(kx,TILES[4].y+30,16,C.red,ka);text('New key',kx,TILES[4].y-8,12,C.red,700,'center',prog(t,24.4,25)*(1-prog(t,30,30.6)));
  drawEdge(kx,TILES[4].y,sx,TILES[0].y,C.amber,2,win(t,25.4,31,.4),prog(t,25.4,26.8),.07,[6,5]);
  pillC('Encryption scope',(kx+sx)/2,TILES[0].y-30,C.amber,'#FFE9C9',win(t,26,31,.4),13);
  blockX(kx,TILES[4].y+30,prog(t,30.4,31),12);text('Key deleted',kx,TILES[4].y-8,12,C.red,700,'center',prog(t,30.6,31.2));
  const sd=prog(t,32,32.6)*(1-prog(t,33.8,34.4));
  if(sd>0){panel(280,646,440,184,sd,{fill:'#FFFFFF'});text('Worth knowing',304,678,14,C.muted,600,'left',sd);wrapText('Key Vault soft delete keeps a deleted key recoverable for a retention period, 90 days by default.',304,716,392,18,500,C.ink,sd,26);}
  // the ransom demand
  const ra=prog(t,34.4,35);
  if(ra>0){panel(280,646,440,184,ra,{fill:'#E6DEFE',stroke:C.purple,lw:2});text('Microsoft Teams, from a compromised user',304,678,14,'#5636C8',600,'left',ra);
    text('A ransom demand',304,724,24,C.ink,700,'left',prog(t,35.2,35.8));text('No malware deployed in Azure.',304,770,17,C.muted,500,'left',prog(t,40.4,41));text('Just admin rights, used against it.',304,798,17,C.muted,500,'left',prog(t,41.4,42));}
  attacker(AT_T2[0],AT_T2[1],1);
  caption(t,[[.4,8.4,'Storage opened up, data copied out with AzCopy.'],[8.6,11.4,'Then mass deletion: snapshots, restore points.'],[11.6,17.2,'Some deletes failed on locks and immutability.'],
    [17.4,23.8,'So they deleted the locks and policies first.'],[24,30.2,"What they couldn't delete, they encrypted with their own key."],[30.4,34.2,'Then they deleted the key.'],
    [34.4,40.2,'The ransom demand came over Teams.'],[40.4,46,'No ransomware binary in the cloud.']]);
};
F5.beats=[[0,'Data out'],[8.6,'Deleting the backups'],[17.4,'Locks removed'],[24,'Their own key'],[34.4,'Extortion over Teams']];

/* ---------------- Part six: What a password reset leaves behind ---------------- */
const LEFT=[
  {t:'Synced Global Admin',s:'Password known to them',after:'Password reset',fixed:true},
  {t:"Attacker's MFA method",s:'Registered on that account',after:'Still registered'},
  {t:'Federated domain',s:'Trusts their tenant',after:'Still forges sign-ins'},
  {t:'Owner role assignments',s:'Every subscription',after:'Still assigned'},
  {t:'User Access Administrator',s:'From elevate access',after:'Still assigned'},
  {t:'Sync account credentials',s:'Two Entra Connect servers',after:'Still valid'},
  {t:'Password hashes',s:'Every user, from DCSync',after:'Still usable'},
  {t:'Locks and immutability',s:'Deleted from the backups',after:'Still gone'}];
const CW6=320,CH6=170,CX6=(W-(4*CW6+3*30))/2;
const F6={dur:34};
F6.render=function(t){
  backdrop();
  const sweep=clamp((t-10)/2.4,0,1);
  LEFT.forEach((c,i)=>{const col=i%4,row=Math.floor(i/4);const x=CX6+col*(CW6+30),y=220+row*(CH6+26);
    const ap=prog(t,.4+i*.18,1+i*.18);if(ap<=0)return;
    const red=prog(t,3+i*.45,3.5+i*.45);const fixed=c.fixed&&t>12.4;const after=prog(t,16.6+i*.5,17.1+i*.5);
    const stroke=fixed?C.green:red>.5?C.red:C.panelLine;
    panel(x,y+(1-ap)*16,CW6,CH6,ap,{fill:fixed?'#D3FBDD':red>.5?'#FFDCD2':C.panel,stroke,lw:red>.5||fixed?2.5:1.5});
    text(c.t,x+22,y+44,20,C.ink,700,'left',ap);text(c.s,x+22,y+76,16,C.muted,400,'left',ap);
    if(fixed){check(x+24,y+CH6-38,16,C.green,prog(t,12.4,13),prog(t,12.4,13));text(c.after,x+52,y+CH6-24,17,C.green,700,'left',prog(t,12.4,13));}
    else if(!c.fixed)text(c.after,x+22,y+CH6-24,17,C.red,700,'left',after);});
  // reset password and revoke sessions
  const ba=prog(t,8.4,9);
  if(ba>0){const x=CX6,y=650,w=4*CW6+90,h=70;panel(x,y,w,h,ba,{fill:'#D3FBDD',stroke:C.green});
    ctx.save();rrect(x,y,w,h,14);ctx.clip();ctx.globalAlpha=ba*.35;ctx.fillStyle=C.green;ctx.fillRect(x,y,w*sweep,h);ctx.restore();ctx.globalAlpha=1;
    text('Reset the password and revoke sessions',x+w/2,y+44,24,C.ink,700,'center',ba);}
  const tally=[[13,16.2,'1 of 8 fixed.',C.green],[24.6,34,'Containment stops the session. The changes stay.',C.ink]];
  tally.forEach(([a,b,s,c])=>text(s,800,790,24,c,600,'center',win(t,a,b,.4)));
  caption(t,[[.4,7.8,'Everything Storm-0501 changed or took.'],[8,12.6,'The usual response: reset and revoke.'],[12.8,16.4,'That fixes one account.'],
    [16.6,24.4,'The MFA method, the domain, the roles all stay.'],[24.6,34,'Recovery means finding each change and undoing it.']]);
};
F6.beats=[[0,'What they left'],[8,'Reset and revoke'],[16.6,'What stays']];

/* ---------------- Summary: loops as an outro ---------------- */
const F7={dur:9};
function vizOnprem(cx,cy,t,ap){const c=t%6;serverGlyph(cx-90,cy,18,C.nodeHi,'#F5F8F4',ap);serverGlyph(cx+90,cy,18,C.teal,'#E3EBE5',ap);
  for(let i=0;i<3;i++){const u=frac(c*.5+i/3);mono(HEX[i],lerp(cx-66,cx+66,u),cy-4,12,C.red,600,'center',ap*Math.min(1,u*5,(1-u)*5));}
  text('DC',cx-90,cy+40,13,C.muted,500,'center',ap);text('Entra Connect',cx+90,cy+40,13,C.muted,500,'center',ap);}
function vizCross(cx,cy,t,ap){const c=t%6;serverGlyph(cx-90,cy+30,18,C.teal,'#E3EBE5',ap);agentGlyph(cx+90,cy-30,18,C.amber,'#FFE9C9',ap);
  drawEdge(cx-70,cy+20,cx+66,cy-24,C.red,2,ap*.7,1,0,[4,5]);const u=clamp((c-.4)/1.6,0,1);if(u>0&&u<1)keyGlyph(lerp(cx-70,cx+66,u),lerp(cy+20,cy-24,u),12,C.red,ap);
  phoneGlyph(cx+124,cy-36,14,C.red,'#FFDCD2',ap*prog(c,2.2,2.6)*(1-prog(c,5.2,5.8)));}
function vizBackups(cx,cy,t,ap){const c=t%6;for(let i=0;i<3;i++){const x=cx-100+i*100;const d=prog(c,.8+i*.6,1.2+i*.6)*(1-prog(c,5.2,5.8));
  panel(x-38,cy-34,76,68,ap*(1-.6*d),{fill:'#E3EBE5',stroke:'#B9CBBF',r:8});blockX(x,cy,ap*d,14);}}
F7.render=function(t){backdrop();
  const cards=[{x:130,title:'Start on-prem',lines:['Domain Admin, then DCSync','Defender gaps found first','Entra Connect as the bridge']},
    {x:590,title:'Cross into Entra ID',lines:['Sync account maps the tenant','Synced Global Admin, no MFA','Their own MFA and domain']},
    {x:1050,title:'Take away recovery',lines:['Owner on every subscription','Locks and immutability deleted','Backups gone, demand over Teams']}];
  cards.forEach((c,k)=>{const ap=prog(t,.6+k*.5,1.4+k*.5);if(ap<=0)return;const dy=(1-ap)*16;const x=c.x,y=196+dy,w=420,h=448;const cx=x+w/2;
    panel(x,y,w,h,ap,{lw:1.5});
    ctx.save();rrect(x+20,y+20,w-40,220,12);ctx.clip();ctx.globalAlpha=ap;ctx.fillStyle='#EBF1EA';ctx.fillRect(x+20,y+20,w-40,220);ctx.globalAlpha=1;
    if(k===0)vizOnprem(cx,y+124,t,ap);else if(k===1)vizCross(cx,y+130,t,ap);else vizBackups(cx,y+130,t,ap);
    ctx.restore();
    text(c.title,x+28,y+290,28,C.ink,700,'left',ap,DISPLAY);
    c.lines.forEach((l,i)=>{const ly=y+334+i*34;circle(x+36,ly-6,4,C.red,null,0,ap);text(l,x+56,ly,17,C.muted,400,'left',ap);});});
  const fb=prog(t,2.2,3);
  if(fb>0){const x=130,y=672,w=1340,h=84;
    ctx.globalAlpha=fb;rrect(x,y,w,h,14);ctx.fillStyle='#FFDCD2';ctx.fill();ctx.strokeStyle=C.red;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    text('Storm-0501, as reported by Microsoft Threat Intelligence, August 2025',800,y+52,26,C.ink,700,'center',fb);}
  caption(t,[[.3,1e9,'Identity first. Then the backups.']]);
};
F7.beats=[[0,'Identity first']];

const PARTS=[F1,F2,F3,F4,F5,F6,F7];
const G=['Part one: The estate','Part two: Into the first tenant','Part three: The way in','Part four: Making it stick','Part five: Removing recovery','Part six: What a reset leaves','Summary'];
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
