/* ===== CUTSCENE GRAB: Kafe Duta, RS Bethesda, Galleria Mall =====
   Animasi digambar langsung di canvas (tanpa file video), suara disintesis WebAudio. */
(function(){
const cv=document.getElementById('cvs'),cx=cv.getContext('2d'),W=360,H=640,INK='#2b2433';
const cl01=v=>Math.max(0,Math.min(1,v)),seg=(t,a,b)=>cl01((t-a)/(b-a)),eo=t=>1-(1-t)*(1-t),ec=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,mix=(a,b,k)=>a+(b-a)*k;
const sn=Math.sin,cs=Math.cos,PI=Math.PI;
/* ---------- gambar dasar ---------- */
const P=(f,s)=>{if(f){cx.fillStyle=f;cx.fill()}if(s!==0){cx.lineWidth=s||3;cx.strokeStyle=INK;cx.lineJoin='round';cx.lineCap='round';cx.stroke()}};
function rr(x,y,w,h,r,f,s){cx.beginPath();r=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();P(f,s)}
function ci(x,y,r,f,s){cx.beginPath();cx.arc(x,y,r,0,7);P(f,s)}
function poly(p,f,s){cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.closePath();P(f,s)}
function ln(x1,y1,x2,y2,w,c){cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.lineWidth=w||3;cx.strokeStyle=c||INK;cx.lineCap='round';cx.stroke()}
function txt(s,x,y,sz,col,al,st){cx.font='bold '+sz+'px "Trebuchet MS",Verdana,sans-serif';cx.textAlign=al||'center';cx.textBaseline='middle';if(st){cx.lineWidth=st;cx.strokeStyle=INK;cx.lineJoin='round';cx.strokeText(s,x,y)}cx.fillStyle=col||INK;cx.fillText(s,x,y)}
/* ---------- Rocky (sprite + outfit + warna kulit) ---------- */
const MI={};['Default','Sakit','Bosan','Ngantuk'].forEach(n=>{const i=new Image();i.src='img/Rocky_'+n+'.png';MI[n]=i});
const OFI={},RC={};
function ofImg(m){const g=spGeo(m),k=g+JSON.stringify(S.out||{});if(OFI[k])return OFI[k].ok?OFI[k].img:null;const im=new Image(),o={img:im,ok:false};OFI[k]=o;im.onload=()=>{o.ok=true};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ofSVG(S.out||{},g));return null}
function rimg(m,pale){const src=MI[m];if(!src||!src.complete)return null;const oi=ofImg(m),k=m+'|'+pale+'|'+S.hue+'|'+JSON.stringify(S.out||{})+'|'+(oi?1:0);if(RC[k])return RC[k];
 const c=document.createElement('canvas');c.width=320;c.height=480;const x=c.getContext('2d');if(S.hue&&'filter' in x)x.filter='hue-rotate('+S.hue+'deg)';x.drawImage(src,0,0);if('filter' in x)x.filter='none';if(oi)x.drawImage(oi,0,0,320,480);
 if(pale){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(225,240,215,'+pale+')';x.fillRect(0,0,320,480)}RC[k]=c;return c}
function rocky(x,fy,h,m,o){o=o||{};const im=rimg(m||'Default',o.pale||0);if(!im)return;const w=h*2/3;cx.save();cx.translate(x,fy);if(o.rot)cx.rotate(o.rot);if(o.sx)cx.scale(o.sx,o.sy||o.sx);cx.globalAlpha=o.a==null?1:o.a;cx.drawImage(im,-w/2,-h*323/480,w,h);cx.restore()}
/* ---------- wajah abang Grab ---------- */
function face(x,y,r,m){ci(x,y,r,'#f6cfa8');const e=r*.4,ey=y-r*.08;cx.lineWidth=3;cx.strokeStyle=INK;cx.lineCap='round';
 if(m=='happy'){cx.beginPath();cx.arc(x-e,ey,r*.16,PI,0);cx.stroke();cx.beginPath();cx.arc(x+e,ey,r*.16,PI,0);cx.stroke();
  cx.beginPath();cx.arc(x,y+r*.12,r*.38,0,PI);cx.closePath();cx.fillStyle='#8b2a3a';cx.fill();cx.stroke();
  cx.fillStyle='rgba(255,120,140,.55)';cx.beginPath();cx.ellipse(x-r*.62,y+r*.2,r*.17,r*.1,0,0,7);cx.fill();cx.beginPath();cx.ellipse(x+r*.62,y+r*.2,r*.17,r*.1,0,0,7);cx.fill()}
 else if(m=='worry'){ci(x-e,ey,r*.17,'#fff',2);ci(x+e,ey,r*.17,'#fff',2);ci(x-e,ey+1,r*.07,INK,0);ci(x+e,ey+1,r*.07,INK,0);
  ln(x-e-r*.22,ey-r*.36,x-e+r*.18,ey-r*.2,3);ln(x+e+r*.22,ey-r*.36,x+e-r*.18,ey-r*.2,3);
  cx.beginPath();cx.moveTo(x-r*.3,y+r*.5);cx.quadraticCurveTo(x-r*.15,y+r*.34,x,y+r*.5);cx.quadraticCurveTo(x+r*.15,y+r*.66,x+r*.3,y+r*.5);cx.stroke();
  cx.beginPath();cx.moveTo(x+r*.95,y-r*.5);cx.quadraticCurveTo(x+r*1.15,y-r*.1,x+r*.95,y);cx.quadraticCurveTo(x+r*.75,y-r*.1,x+r*.95,y-r*.5);cx.fillStyle='#8fd3f4';cx.fill();cx.stroke()}
 else{ci(x-e,ey,r*.08,INK,0);ci(x+e,ey,r*.08,INK,0);cx.beginPath();cx.arc(x,y+r*.15,r*.25,.2,PI-.2);cx.stroke()}}
/* ---------- kendaraan ---------- */
function wheel(x,y,r,a){ci(x,y,r,'#3b3447');ci(x,y,r*.56,'#e6e0f2',2);for(let i=0;i<4;i++){const q=a+i*PI/4;ln(x+cs(q)*r*.5,y+sn(q)*r*.5,x-cs(q)*r*.5,y-sn(q)*r*.5,2.5)}ci(x,y,r*.14,INK,0)}
function bike(x,y,s,m,wa,pass,bob){cx.save();cx.translate(x,y+(bob||0));cx.scale(s,s);
 cx.fillStyle='rgba(43,36,51,.18)';cx.beginPath();cx.ellipse(0,0,86,8,0,0,7);cx.fill();
 if(pass)rocky(-64,-50,pass.h||78,pass.m,pass.o);
 wheel(-58,-27,27,wa);
 rr(-70,-74,70,14,7,'#3b3447');
 poly([[-46,-70],[-12,-70],[22,-52],[24,-34],[-42,-34]],'#8fe3a8');
 rr(-22,-58,40,28,10,'#7fd7ff',2.5);ln(60,-27,46,-104,6,INK);ln(60,-27,46,-104,3,'#c9c2d8');
 poly([[-40,-72],[-28,-72],[-8,-128],[-24,-132],[-42,-110]],'#6fd18f');
 cx.beginPath();cx.moveTo(-14,-122);cx.lineTo(18,-106);cx.lineTo(48,-100);cx.lineWidth=13;cx.strokeStyle=INK;cx.lineCap='round';cx.lineJoin='round';cx.stroke();cx.lineWidth=7;cx.strokeStyle='#6fd18f';cx.stroke();
 cx.beginPath();cx.moveTo(-26,-72);cx.lineTo(16,-60);cx.lineTo(18,-34);cx.lineWidth=14;cx.strokeStyle=INK;cx.stroke();cx.lineWidth=8;cx.strokeStyle='#4a5a8a';cx.stroke();
 rr(12,-36,22,9,4,'#3b3447',2);
 ci(52,-100,8,'#fff7b0',2.5);rr(42,-108,16,6,3,INK,0);
 wheel(60,-27,27,wa);
 face(-8,-150,20,m);cx.beginPath();cx.arc(-8,-152,24,PI*1.02,PI*1.98);cx.closePath();P('#8fe3a8',3);rr(-30,-156,44,7,3,'#6fd18f',2);
 cx.restore()}
function car(x,y,s,o){cx.save();cx.translate(x,y+(o.bob||0));cx.scale(s,s);if(o.tilt)cx.rotate(o.tilt);
 cx.fillStyle='rgba(43,36,51,.18)';cx.beginPath();cx.ellipse(0,0,120,9,0,0,7);cx.fill();
 rr(-114,-76,228,52,18,'#ffb7cf');poly([[-76,-76],[-52,-122],[56,-122],[92,-76]],'#ffc9da');
 const rw=[[-62,-80],[-48,-114],[-6,-114],[-6,-80]],fw=[[4,-80],[4,-114],[50,-114],[80,-80]];
 cx.save();cx.beginPath();rw.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.closePath();cx.fillStyle='#d9ecff';cx.fill();cx.clip();
 if(o.rock){const dk=o.rock;rocky(-30,-70,64,dk.m,dk.o)}cx.restore();poly(rw,0,3);
 cx.save();cx.beginPath();fw.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.closePath();cx.fillStyle='#d9ecff';cx.fill();cx.clip();
 ci(8,-76,24,'#4a5a8a',0);face(40,-92,15,o.mood);cx.beginPath();cx.arc(40,-95,17,PI*1.02,PI*1.98);cx.closePath();P('#8fe3a8',2.5);
 const wd=o.win==null?0:o.win;cx.fillStyle='rgba(150,200,240,.55)';cx.fillRect(0,-118,90,(1-wd)*40);cx.restore();poly(fw,0,3);
 if(o.win!=null&&o.win>0&&o.win<1)ln(4,-114+(1-o.win)*34,80,-114+(1-o.win)*34,2,'rgba(43,36,51,.4)');
 const d=o.door||0;if(d>0){poly([[-64,-78],[-4,-78],[-4,-30],[-64,-30]],'rgba(60,40,70,.85)',0);poly([[-4,-78],[mix(-4,-52,d),mix(-78,-92,d)],[mix(-4,-52,d),mix(-30,-18,d)],[-4,-30]],'#ffa6c3',3)}
 else{rr(-64,-78,60,46,6,0,2)}
 rr(-26,-56,10,4,2,INK,0);rr(106,-70,10,22,4,'#fff7b0',2.5);rr(-120,-68,8,18,3,'#ff6b8b',2.5);
 wheel(-70,-24,25,o.wa||0);wheel(72,-24,25,o.wa||0);cx.restore()}
/* ---------- latar jalan ---------- */
function house(hx,door,open){rr(hx+10,350,140,172,6,'#ffe0c9');poly([[hx-4,358],[hx+80,268],[hx+164,358]],'#ff9fb8');rr(hx+112,276,18,36,3,'#d98aa2',2.5);
 rr(hx+20,384,30,30,4,'#bfe7ff');ln(hx+35,384,hx+35,414,2);ln(hx+20,399,hx+50,399,2);rr(hx+110,384,30,30,4,'#bfe7ff');ln(hx+125,384,hx+125,414,2);ln(hx+110,399,hx+140,399,2);
 rr(hx+54,426,44,96,4,open>0?'#4a3a55':'#d9a06c');if(open>0){rr(hx+54,426,44*(1-open*.75),96,4,'#d9a06c');ci(hx+54+44*(1-open*.75)-8,478,3,'#fff6e0',0)}else ci(hx+90,478,3.5,'#fff6e0',2);
 rr(hx+40,516,72,8,3,'#e8d6c0',2.5)}
function hosp(hx,open){rr(hx,250,300,272,8,'#f6fbff');rr(hx,250,300,44,8,'#7fc6ee');txt('RS BETHESDA',hx+150,272,19,'#fff',null,0);rr(hx+112,300,76,76,12,'#fff');
 rr(hx+142,308,16,60,3,'#ff6b8b',2.5);rr(hx+120,330,60,16,3,'#ff6b8b',2.5);cx.fillStyle='#ff6b8b';
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){if(j==1&&i==1)continue;rr(hx+16+i*0+(j*0)+(i==0?0:0),316+j*50,0,0,0,0,0)}
 for(const w of [[hx+18,316],[hx+60,316],[hx+206,316],[hx+248,316],[hx+18,376],[hx+60,376],[hx+206,376],[hx+248,376]])rr(w[0],w[1],34,40,5,'#cfe8ff');
 rr(hx+100,420,100,102,6,'#4a3a55');const o=open*34;rr(hx+104,424,44-o,94,3,'#d9ecff',2.5);rr(hx+152+o,424,44-o,94,3,'#d9ecff',2.5);rr(hx+96,410,108,12,4,'#7fc6ee');
 ci(hx-10,512,18,'#8fdc9e');ci(hx+312,512,18,'#8fdc9e');ci(hx+14,516,14,'#6fcf86');ci(hx+288,516,14,'#6fcf86')}
function tree(x,y,s){rr(x-4*s,y-40*s,8*s,40*s,2,'#c98f5e',2.5);ci(x,y-58*s,26*s,'#8fdc9e');ci(x-12*s,y-46*s,16*s,'#8fdc9e',2.5);ci(x+14*s,y-48*s,16*s,'#a6e8b3',2.5)}
function world(cam,t,o){o=o||{};const g=cx.createLinearGradient(0,0,0,470);g.addColorStop(0,'#bfe7ff');g.addColorStop(1,'#fbe6ff');cx.fillStyle=g;cx.fillRect(0,0,W,470);
 ci(290,90,34,'#fff1a8',0);cx.globalAlpha=.4;ci(290,90,48,'#fff1a8',0);cx.globalAlpha=1;
 for(let i=0;i<4;i++){const x=((i*160-cam*.05+t*6)%640+640)%640-120,y=60+(i%3)*45;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(x,y,40,14,0,0,7);cx.ellipse(x+24,y-8,26,14,0,0,7);cx.ellipse(x-22,y-4,22,11,0,0,7);cx.fill()}
 const fo=-(cam*.22%360+360)%360;for(let k=0;k<2;k++){const bx=fo+k*360;[[10,60,170,'#d9c9ff'],[80,50,210,'#cfe8ff'],[140,70,150,'#ffd3e3'],[225,56,190,'#c9f2dc'],[290,60,160,'#ffe7b3']].forEach(b=>{rr(bx+b[0],470-b[2],b[1],b[2]+10,4,b[3],2);for(let r=0;r<Math.floor(b[2]/34);r++)for(let c=0;c<2;c++)rr(bx+b[0]+10+c*24,470-b[2]+12+r*34,12,16,2,'rgba(255,255,255,.7)',0)})}
 cx.fillStyle='#c9f2dc';cx.fillRect(0,470,W,52);cx.fillStyle='#8fdc9e';cx.fillRect(0,470,W,4);
 const mo=-(cam*.55%240+240)%240;for(let k=-1;k<3;k++){tree(mo+k*240+40,520,1);tree(mo+k*240+170,520,.8)}
 cx.fillStyle='#f4ead8';cx.fillRect(0,520,W,32);ln(0,520,W,520,3);const so=-(cam%60+60)%60;for(let x=so;x<W;x+=60)ln(x,520,x,552,1.5,'rgba(43,36,51,.25)');
 cx.fillStyle='#8a8499';cx.fillRect(0,552,W,H-552);ln(0,552,W,552,3);const ro=-(cam%80+80)%80;for(let x=ro;x<W;x+=80)rr(x,612,44,7,3,'#fff6c9',0);
 if(o.house!=null)house(o.house.x,0,o.house.open||0);if(o.hosp!=null)hosp(o.hosp.x,o.hosp.open||0)}
/* ---------- bubble dialog ---------- */
function wrap(s,w){const out=[];let l='';s.split(' ').forEach(wd=>{const t=l?l+' '+wd:wd;if(cx.measureText(t).width>w&&l){out.push(l);l=wd}else l=t});out.push(l);return out}
function portrait(who,m,x,y,r){cx.save();cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=who=='d'?'#d9f5e3':who=='x'?'#e3f1ff':'#efe6ff';cx.fill();cx.save();cx.clip();
 if(who=='r'){const im=rimg(m=='sad'?'Sakit':'Default',0);if(im)cx.drawImage(im,36,17,247,247,x-r,y-r+6,2*r,2*r)}
 else if(who=='d'){face(x,y+6,r*.8,m);cx.beginPath();cx.arc(x,y+1,r*.9,PI*1.03,PI*1.97);cx.closePath();P('#8fe3a8',3)}
 else{face(x,y+6,r*.8,'neutral');rr(x-r*.46,y+r*.22,r*.92,r*.5,6,'#cfe8ff',2.5);cx.beginPath();cx.arc(x,y,r*.9,PI*1.03,PI*1.97);cx.closePath();P('#7fc6ee',3)}
 cx.restore();cx.beginPath();cx.arc(x,y,r,0,7);cx.lineWidth=3.5;cx.strokeStyle=INK;cx.stroke();cx.restore()}
function bubble(name,text,k,tx,col,who,mood){cx.font='bold 17px "Trebuchet MS",Verdana,sans-serif';const shown=text.slice(0,Math.floor(k));const lines=wrap(text,196),h=Math.max(84,lines.length*22+26),y=96;
 rr(18,y,324,h,18,'#fffaf0');poly([[tx-10,y+h-1],[tx+10,y+h-1],[tx,y+h+16]],'#fffaf0',3);cx.fillStyle='#fffaf0';cx.fillRect(tx-8,y+h-4,16,5);
 const cw=Math.max(74,name.length*9+22);rr(100,y-14,cw,24,12,col,2.5);txt(name,100+cw/2,y-2,13,INK);
 portrait(who,mood,62,y+h/2,36);let n=0;lines.forEach((l,i)=>{const part=shown.slice(n,n+l.length+1).replace(/\s+$/,'');n+=l.length+1;txt(part,218,y+h/2+(i-(lines.length-1)/2)*22+4,17,INK)})}
/* ---------- skrip dialog ---------- */
const NM={d:()=>L('Abang Grab','Grab Driver'),r:()=>'Rocky',x:()=>L('Dokter','Doctor')},NC={d:'#8fe3a8',r:'#dccbff',x:'#cfe8ff'};
const TRIPS=[
 {veh:'bike',end:23.2,lines:[[2.3,4.3,'d','Mas Rocky ya..?','Mr. Rocky, right..?','happy'],[4.5,6.1,'r','Iya betul Mas.',"Yes, that's right.",'happy'],[14.4,17.4,'r','Ahh... segarnya!','Ahh... so refreshing!','happy']]},
 {veh:'car',end:29.6,lines:[[3.3,5.9,'d','Mas Rocky ke RS Bethesda ya..?!?','Mr. Rocky, to Bethesda Hospital..?!?','worry'],[6.1,7.5,'r','Iya Mas.','Yes...','sad'],[20.4,23.8,'x','Tenang ya, sebentar lagi sembuh...','Relax, you will be fine soon...','calm'],[25.8,28.8,'r','Wah, aku sudah sehat!','Wow, I feel great!','happy']]},
 {veh:'bike',end:23.2,lines:[[2.3,4.3,'d','Mas Rocky ya..?','Mr. Rocky, right..?','happy'],[4.5,6.1,'r','Iya betul Mas.',"Yes, that's right.",'happy'],[14.2,16.4,'r','Belanja dulu, ah!',"Let's go shopping!",'happy'],[18.6,21.4,'r','Banyak banget belanjaannya!','So many bags!','happy']]}];
const DEST=[['☕','Kafe Duta'],['🏥','RS Bethesda'],['🛍️','Galleria Mall']];
/* ---------- audio ---------- */
const AMB=[];
const sfxOn=()=>S.sf&&ac();
function noiseLoop(fq,q,g,type){if(!sfxOn())return null;const a=AC,n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;s.loop=true;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=fq;f.Q.value=q||.7;const gn=a.createGain();gn.gain.value=g;s.connect(f);f.connect(gn);gn.connect(SG);s.start();const o={stop(){try{gn.gain.setTargetAtTime(0,a.currentTime,.08);s.stop(a.currentTime+.5)}catch(e){}}};AMB.push(o);return o}
function engine(car){if(!sfxOn())return{set(){},stop(){}};const a=AC,o1=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();
 o1.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=400;g.gain.value=0;l.frequency.value=12;lg.gain.value=car?.05:.13;l.connect(lg);lg.connect(g.gain);o1.connect(f);o2.connect(f);f.connect(g);g.connect(SG);o1.start();o2.start();l.start();
 const base=car?56:42,e={set(r){const t=a.currentTime;o1.frequency.setTargetAtTime(base*(1+r*2),t,.15);o2.frequency.setTargetAtTime(base*.5*(1+r*2),t,.15);l.frequency.setTargetAtTime(car?16+r*34:8+r*28,t,.15);f.frequency.setTargetAtTime(260+r*800,t,.15);g.gain.setTargetAtTime(r<=0?0:(car?.15:.13)+r*.05,t,.1)},stop(){g.gain.setTargetAtTime(0,a.currentTime,.1);setTimeout(()=>{try{o1.stop();o2.stop();l.stop()}catch(e){}},500)}};AMB.push(e);return e}
const snd={
 door:()=>{noise(.12,.18,500);tone(180,.14,'square',.07,.02,0,110)},
 honk:()=>{tone(420,.3,'square',.09);tone(530,.3,'square',.09)},
 thud:()=>{noise(.14,.4,220);tone(110,.12,'sine',.25,0,0,60)},
 screech:()=>{noise(.7,.16,3200);noise(.5,.1,2100,.1)},
 slurp:()=>{noise(.35,.14,1700);tone(900,.25,'sine',.05,.02,0,500)},
 clink:()=>{tone(3100,.09,'sine',.1);tone(2300,.12,'sine',.08,.06)},
 ting:()=>{tone(1568,.35,'sine',.14);tone(2093,.25,'sine',.08,.05)},
 step:()=>noise(.04,.1,800),
 beep:()=>tone(1050,.09,'sine',.13),
 chirp:()=>{tone(2800,.08,'sine',.07,0,0,4200);tone(3400,.07,'sine',.06,.1,0,2600)},
 chime:()=>{[784,659,523].forEach((f,i)=>tone(f,.5,'sine',.1,i*.22))},
 whoosh:()=>noise(.6,.12,1400),
 sparkle:()=>[1319,1568,2093,2637].forEach((f,i)=>tone(f,.2,'triangle',.1,i*.07))};
const sfxC=n=>{if(S.sf)try{snd[n]()}catch(e){}};
/* ---------- state ---------- */
let C={on:0};
window.cutOn=0;
const fadeA=(t,pts)=>{let a=0;pts.forEach(p=>{a=Math.max(a,1-Math.abs(t-p[0])/p[1])});return cl01(a)};
function route(p,ico){rr(18,14,324,34,17,'#fffaf0');txt('🏠',40,31,17);txt(ico,320,31,17);cx.setLineDash([6,6]);ln(58,31,298,31,3,'#b79cff');cx.setLineDash([]);ci(58+240*p,31,7,'#ff8fb1',2.5)}
function banner(t,t0,ico,name){const k=seg(t,t0,t0+.4)*(1-seg(t,t0+2.4,t0+2.9));if(k<=0)return;cx.save();cx.globalAlpha=k;rr(50,586-10*k,260,44,22,'#fffaf0');txt(ico+'  '+tr(name),180,608-10*k,19,INK);cx.restore()}
/* ---------- adegan jalan: rumah, tunggu, dialog, naik ---------- */
function street(t,T,car_){
 const isCar=T.veh=='car',m=isCar?'Sakit':'Default',vx=isCar?240:244,vy=600;
 const doorOpen=seg(t,.4,.9)*(1-seg(t,2.3,2.7)),out=seg(t,.9,2.1),walkOut=eo(out);
 world(0,t,{house:{x:10,open:doorOpen}});
 const dm=isCar?(t>2.2?'worry':'neutral'):(t>2.2?'happy':'neutral'),win=isCar?ec(seg(t,2.3,3.2)):null;
 const bobV=sn(t*10)*.8;
 // Rocky posisi
 const bs=isCar?7.7:6.3,be=isCar?9.3:7.5,bp=seg(t,bs,be);let rx=mix(80,150,walkOut),ry=mix(524,566,walkOut);
 const wk=out>0&&out<1||(bp>0&&bp<1);
 if(isCar)car(vx,vy,.95,{mood:dm,win:win,door:eo(seg(t,bs-.4,bs+.5))*(1-seg(t,be-.4,be)),bob:bobV,wa:0,rock:bp>.85?{m,o:{}}:null});
 else bike(vx,vy,1.05,dm,0,bp>=1?{m,o:{},h:96}:null,bobV);
 if(out>0&&bp<(isCar?.85:1)){let x=rx,y=ry,a=1,h=134,rot=0;
  const hop=wk?Math.abs(sn(t*9))*7:0;
  if(bp>0){if(isCar){x=mix(150,vx-28,eo(bp/.8));y=mix(566,590,bp);a=1-seg(bp,.6,.9);h=mix(134,84,bp)}else{const k=eo(bp);x=mix(150,vx-68,k);y=mix(566,590,Math.min(1,k*1.4))-sn(k*PI)*52+(k>.99?0:0);h=mix(134,96,k)}}
  rocky(x,y-hop,h,m,{a});}
 // dialog
 return{dm}}
/* ---------- adegan perjalanan ---------- */
function rideCam(tt,T){const isCar=T.veh=='car',vmax=isCar?640:380,ta=isCar?1:1.3;return tt<ta?vmax*tt*tt/(2*ta):vmax*(tt-ta/2)}
function ride(t,T,ts,te,extra){const isCar=T.veh=='car',tt=t-ts,cam=rideCam(tt,T),v=Math.min(1,tt/(isCar?1:1.3));const wa=cam*.06,bob=sn(t*(isCar?26:20))*(isCar?1.2:1.8)*v;
 const hospX=extra&&extra.hospX!=null?extra.hospX:null;world(extra&&extra.cam!=null?extra.cam:cam,t,{hosp:hospX!=null?{x:hospX,open:0}:null});
 if(isCar)car(210,600,.95,{mood:extra&&extra.dm||'worry',wa,bob,tilt:(extra&&extra.tilt||0)-v*.03*(tt<1.2?1:0),rock:{m:'Sakit',o:{pale:extra&&extra.pale||0}}});
 else bike(210,600,1.05,'happy',wa,{m:'Default',o:{},h:96},bob+0);
 // garis kecepatan
 cx.globalAlpha=.55*v*(extra&&extra.nolines?0:1);for(let i=0;i<9;i++){const y=470+((i*53+t*40)%150),x=((i*97-cam*1.8)%420+420)%420-30,l=40+(i%3)*30;ln(x,y,x+l,y,2.5,'rgba(255,255,255,.9)')}cx.globalAlpha=1;
 return{cam,v}}
/* ---------- interior kafe ---------- */
function cafe(t,u){cx.fillStyle='#f6e2cc';cx.fillRect(0,0,W,H);cx.fillStyle='#e0b894';cx.fillRect(0,360,W,280);for(let x=0;x<W;x+=60)ln(x,360,x,H,1.5,'rgba(43,36,51,.12)');ln(0,360,W,360,3);
 rr(30,90,140,170,10,'#bfe7ff');ln(100,90,100,260,3);ln(30,175,170,175,3);rr(24,84,152,10,4,'#d9a06c',2.5);rr(24,256,152,10,4,'#d9a06c',2.5);cx.fillStyle='#fff';cx.beginPath();cx.ellipse(70,130,22,9,0,0,7);cx.ellipse(86,124,14,8,0,0,7);cx.fill();
 rr(200,100,130,70,8,'#3c4a45');rr(196,96,138,78,10,0,3);txt('KAFE DUTA',265,122,18,'#fff7c9');txt('☕  Es Americano',265,150,13,'#cfe8d8');
 for(const x of [70,180,290]){ln(x,0,x,36+(x==180?8:0),2.5);poly([[x-26,50],[x+26,50],[x+14,34],[x-14,34]],'#ffb27a');cx.globalAlpha=.3;ci(x,66,40,'#fff1a8',0);cx.globalAlpha=1}
 rr(210,260,126,100,6,'#c98f5e');rr(214,250,118,14,4,'#e9b98d');rr(228,200,40,52,6,'#ff9fb8');ci(248,214,6,'#fff',1.5);rr(280,226,30,26,4,'#7fc6ee');
 rr(8,300,52,60,6,'#c98f5e');for(let i=0;i<3;i++){ci(22+i*14,298,8,'#fff',2.5)}
 // kursi & Rocky
 rr(120,330,120,14,6,'#b97d4c');rr(130,344,10,70,2,'#b97d4c',2.5);rr(220,344,10,70,2,'#b97d4c',2.5);
 const sip=(t-u+0)%4.4,lift=sip>1.2&&sip<2.8?sn((sip-1.2)/1.6*PI):0,mood='Default';
 const lvl=1-cl01((t-u)/9)*.5;
 rocky(150,476,250,mood,{rot:lift*.04});
 // meja
 cx.fillStyle='rgba(43,36,51,.18)';cx.beginPath();cx.ellipse(180,560,130,14,0,0,7);cx.fill();rr(173,478,14,90,4,'#6b5b7b',2.5);rr(120,540,120,14,7,'#6b5b7b',2.5);
 ci(180,468,100,0,0);cx.beginPath();cx.ellipse(180,468,108,22,0,0,7);P('#fff6e0',3);cx.beginPath();cx.ellipse(180,474,108,20,0,0,PI);P('#e9b98d',3);
 // es americano
 const gx=232+lift*(-30),gy=412-lift*34,tilt=-lift*.3;cx.save();cx.translate(gx,gy+60);cx.rotate(tilt);cx.translate(-gx,-gy-60);
 poly([[gx-22,gy],[gx+22,gy],[gx+16,gy+70],[gx-16,gy+70]],'rgba(255,255,255,.5)',3);
 const ly=gy+8+(1-lvl)*50;poly([[gx-20+(ly-gy)*.08,ly],[gx+20-(ly-gy)*.08,ly],[gx+15,gy+68],[gx-15,gy+68]],'#6b432c',0);poly([[gx-22,gy],[gx+22,gy],[gx+16,gy+70],[gx-16,gy+70]],0,3);
 for(let i=0;i<3;i++){rr(gx-13+i*10+sn(t*2+i)*2,ly+2+(i%2)*14,13,13,3,'rgba(230,245,255,.75)',1.5)}
 ln(gx+6,gy-26,gx-2,gy+52,5,INK);ln(gx+6,gy-26,gx-2,gy+52,3,'#fff');ln(gx+6,gy-26,gx+14,gy-30,5,INK);ln(gx+6,gy-26,gx+14,gy-30,3,'#fff');
 ci(gx-8,gy+22,2,'rgba(255,255,255,.9)',0);ci(gx+8,gy+40,2,'rgba(255,255,255,.9)',0);cx.restore();
 ci(232,484,0,0,0);cx.beginPath();cx.ellipse(232,484,30,7,0,0,7);P('#fff',2.5);
 // kue kecil
 poly([[110,470],[150,470],[144,448],[116,448]],'#ffd3e3',2.5);ci(130,446,7,'#ff6b8b',2)}
/* ---------- interior mall ---------- */
function mall(t,u){const k=t-u;cx.fillStyle='#fdf0f7';cx.fillRect(0,0,W,H);cx.fillStyle='#f7dbe9';cx.fillRect(0,0,W,70);for(let i=0;i<4;i++){rr(30+i*90,24,60,12,6,'#fff7c9',2.5);cx.globalAlpha=.25;ci(60+i*90,40,34,'#fff7c9',0);cx.globalAlpha=1}
 const sc=k*70,cols=['#ffb7cf','#bfe3ff','#c9f2dc','#ffe7b3','#dccbff'],nm=['SALE','FASHION','SHOES','TOYS','CAFE'];
 for(let i=-1;i<8;i++){const x=i*150-(sc%150),idx=((i+Math.floor(sc/150))%5+5)%5;rr(x,96,138,250,8,cols[idx]);rr(x+10,150,118,170,6,'#fff');rr(x+4,108,130,30,6,'#fffaf0',2.5);txt(nm[idx],x+69,123,16,INK);
  if(idx%2==0){for(const mx of [x+40,x+96]){ci(mx,196,9,'#f6cfa8',2);poly([[mx-14,208],[mx+14,208],[mx+20,284],[mx-20,284]],cols[(idx+2)%5],2.5);ln(mx,284,mx,316,3)}}else{rr(x+24,240,38,50,5,cols[(idx+1)%5],2.5);rr(x+70,224,38,66,5,cols[(idx+3)%5],2.5);ci(x+90,200,12,'#ffd23f',2)}}
 cx.fillStyle='#f3e0ec';cx.fillRect(0,346,W,H-346);ln(0,346,W,346,3);const fo=-(sc%90+90)%90;for(let x=fo;x<W+90;x+=90)ln(x,346,x-70,H,1.5,'rgba(43,36,51,.12)');for(let y=400;y<H;y+=70)ln(0,y,W,y,1.5,'rgba(43,36,51,.1)');
 cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(0,360,W,40)}
function bag(x,y,col,sw){cx.save();cx.translate(x,y);cx.rotate(sw);rr(-14,0,28,34,4,col,2.5);cx.beginPath();cx.arc(0,0,9,PI,0);cx.lineWidth=2.5;cx.strokeStyle=INK;cx.stroke();ci(0,16,5,'#fff',0);cx.restore()}
/* ---------- rumah sakit dalam ---------- */
function ward(t,u){const k=t-u;cx.fillStyle='#eaf6fb';cx.fillRect(0,0,W,H);cx.fillStyle='#cfe8f0';cx.fillRect(0,420,W,220);ln(0,420,W,420,3);for(let i=0;i<4;i++){rr(24+i*86,22,70,14,6,'#fff',2.5);cx.globalAlpha=.3;ci(59+i*86,40,36,'#fff',0);cx.globalAlpha=1}
 rr(190,60,140,110,8,'#bfe7ff');ln(260,60,260,170,3);rr(186,56,148,8,3,'#fff',2.5);poly([[10,60],[100,60],[100,330],[10,330]],'rgba(207,232,255,.85)',3);for(let x=22;x<100;x+=20)ln(x,60,x,330,2,'rgba(43,36,51,.2)');
 // monitor
 rr(228,258,100,76,8,'#3b3447');rr(236,266,84,52,4,'#10241d',0);cx.save();cx.beginPath();cx.rect(236,266,84,52);cx.clip();cx.beginPath();for(let x=0;x<84;x++){const ph=((x+k*60)%60)/60;let y=0;if(ph>.2&&ph<.26)y=-4;else if(ph>.3&&ph<.34)y=-20;else if(ph>.34&&ph<.38)y=14;else if(ph>.5&&ph<.62)y=-5*sn((ph-.5)/.12*PI);cx.lineTo(236+x,296+y)}cx.lineWidth=2.5;cx.strokeStyle='#6fff9f';cx.stroke();cx.restore();rr(268,334,16,50,3,'#3b3447');rr(252,384,48,10,4,'#3b3447');
 // tiang infus
 ln(60,150,60,420,5,INK);ln(60,150,60,420,2.5,'#cfd8e8');rr(44,150,32,52,8,'rgba(207,232,255,.9)',2.5);rr(48,172,24,26,4,'rgba(111,200,238,.8)',0);const dr=(k*2)%1;ci(60,208+dr*40,3,'#8fd3f4',1.5);
 // ranjang
 cx.fillStyle='rgba(43,36,51,.15)';cx.beginPath();cx.ellipse(170,520,150,12,0,0,7);cx.fill();rr(14,462,240,20,8,'#9fb4cf');rr(24,482,12,38,3,'#9fb4cf',2.5);rr(232,482,12,38,3,'#9fb4cf',2.5);rr(10,420,28,80,6,'#b8c9de');
 const heal=seg(t,u+3.6,u+4.4);
 rr(84,430,70,22,11,'#fff',2.5);rocky(238,414,196,heal>0?'Default':'Sakit',{rot:-PI/2,pale:.55*(1-heal)});
 rr(150,442,108,24,12,'#8fd3f4');rr(150,442,108,9,5,'#bfe7ff',2.5);
 // dokter
 const dx=298;poly([[dx-26,420],[dx+26,420],[dx+32,540],[dx-32,540]],'#fff');ln(dx,420,dx,540,2);rr(dx-8,394,16,14,3,'#f6cfa8',2);face(dx,380,20,heal>0?'happy':'neutral');rr(dx-20,386,40,12,6,'#fff',0);
 cx.beginPath();cx.arc(dx,364,22,PI*1.0,PI*2);cx.closePath();P('#7fc6ee',3);
 cx.beginPath();cx.moveTo(dx-10,418);cx.quadraticCurveTo(dx-6,452,dx+8,452);cx.lineWidth=3;cx.strokeStyle='#3b3447';cx.stroke();ci(dx+8,455,4,'#3b3447',0);
 const wv=sn(k*3)*6;ln(dx-26,424,dx-62,452+wv,9,INK);ln(dx-26,424,dx-62,452+wv,5,'#fff');if(heal>0.6){ln(dx+26,424,dx+54,396,9,INK);ln(dx+26,424,dx+54,396,5,'#fff');ci(dx+57,392,8,'#f6cfa8',2)}else{ln(dx+26,424,dx+48,454,9,INK);ln(dx+26,424,dx+48,454,5,'#fff');rr(dx+40,440,24,32,3,'#fffaf0',2.5)}}
/* ---------- percikan ---------- */
function sparks(x,y,t,n,sp){cx.save();for(let i=0;i<n;i++){const a=i*2.4+t*2,r=14+((t*40+i*13)%(sp||60)),al=1-((t*40+i*13)%(sp||60))/(sp||60);cx.globalAlpha=al;cx.translate(0,0);const px=x+cs(a)*r,py=y+sn(a)*r*.8;cx.fillStyle=i%2?'#fff7b0':'#fff';cx.beginPath();cx.moveTo(px,py-7);cx.lineTo(px+2,py-2);cx.lineTo(px+7,py);cx.lineTo(px+2,py+2);cx.lineTo(px,py+7);cx.lineTo(px-2,py+2);cx.lineTo(px-7,py);cx.lineTo(px-2,py-2);cx.closePath();cx.fill();cx.lineWidth=1.5;cx.strokeStyle=INK;cx.stroke()}cx.restore()}
/* ---------- gambar per waktu ---------- */
function draw(t){const T=TRIPS[C.i],i=C.i,isCar=T.veh=='car';let dm='happy',lineSpk=null;
 if(i!=1){ // motor
  if(t<7.5){const r=street(t,T);dm=r.dm}
  else if(t<12.5){ride(t,T,7.5,12.5);route(seg(t,7.5,12.5),DEST[i][0])}
  else if(t<13.4){const k=t-12.5;ride(t,T,7.5,12.5,{nolines:1});route(1,DEST[i][0])}
  else{if(i==0)cafe(t,13.4);else mall(t,13.4)}
  if(i==2&&t>=13.4){ // belanja
   const k=t-13.4,n=k>2.5?(k>5?(k>7.5?3:2):1):0,cols=['#ff9fb8','#8fd3f4','#ffd23f'];const hop=Math.abs(sn(k*8))*6;
   rocky(180,548-hop,200,'Default',{rot:sn(k*8)*.03});   // kantong: tangan kiri & kanan
   const sw=sn(k*8)*.15;if(n>=1)bag(104,500-hop,cols[0],sw);if(n>=2)bag(256,500-hop,cols[1],-sw);if(n>=3)bag(86,520-hop,cols[2],sw*1.2);
   if(n>0)for(let b=0;b<n;b++){const born=[2.5,5,7.5][b],q=k-born;if(q>0&&q<1){txt('🛍️ +1',180,330-q*50,22,INK,null,0);cx.globalAlpha=1}}}
  if(i==0&&t>=13.4){} 
  // fade antar adegan
  const f=fadeA(t,[[13.0,.45],[0,.6]]);if(f>0){cx.fillStyle='rgba(255,250,240,'+f+')';cx.fillRect(0,0,W,H)}
  if(t>=7.5&&t<13.4)route(seg(t,7.5,12.5),DEST[i][0]);
  if(t>=13.4)banner(t,13.7,DEST[i][0],DEST[i][1]);
  dm='happy'
 }else{ // mobil -> RS
  if(t<9.3){const r=street(t,T);dm=r.dm}
  else if(t<14.3){ride(t,T,9.3,14.3);route(seg(t,9.3,14.3)*.9,DEST[1][0])}
  else if(t<19.2){ // tiba di RS
   const tt=t-14.3,arr=eo(seg(t,14.3,16.9)),hx=mix(900,140,arr),camE=rideCam(5,T)+(900-hx);
   const brake=sn(seg(t,15.6,16.9)*PI)*.04;ride(t,T,9.3,14.3,{hospX:hx,cam:camE,tilt:t>15.4&&t<17?brake:0,pale:.2,nolines:t>14.9});
   const st=seg(t,16.9,17.5);route(1,DEST[1][0]);
   // buka pintu & Rocky turun
   const dOpen=seg(t,17.0,17.4)*(1-seg(t,18.3,18.6)),w=seg(t,17.4,19.0);
   if(t>=16.9){cx.save();/* pintu mobil dibuat dengan menggambar ulang mobil terbuka */cx.restore()}
   if(w>0){const x=mix(200,hx+150,eo(w)),y=mix(590,548,seg(w,.7,1)),sw=sn(t*5)*.06;rocky(x,y,100-w*0,'Sakit',{pale:.55,rot:sw,a:1-seg(t,18.6,19.0)})}
   hosp&&0;
  }
 }
 return dm}
function drawRS(t){const T=TRIPS[1];
 if(t<9.3){street(t,T)}
 else if(t<14.3){ride(t,T,9.3,14.3);route(seg(t,9.3,14.3),'🏥')}
 else if(t<19.4){const arr=eo(seg(t,14.3,16.9)),hx=mix(900,110,arr),camE=rideCam(5,T)+(900-hx),brake=sn(seg(t,15.7,17)*PI)*.05;
  const dOpen=seg(t,17.0,17.5)*(1-seg(t,18.2,18.6));
  const stopped=t>16.9;
  if(!stopped)ride(t,T,9.3,14.3,{hospX:hx,cam:camE,tilt:t>15.7?brake:0,pale:.2,nolines:t>15});
  else{world(camE,t,{hosp:{x:hx,open:seg(t,18.6,19.0)}});car(210,600,.95,{mood:'neutral',door:eo(dOpen),rock:dOpen<.5?{m:'Sakit',o:{pale:.2}}:null,wa:0,bob:0})}
  const w=seg(t,17.6,19.2);if(w>0){const dx=hx+150,x=mix(176,dx,eo(w)),y=mix(592,540,eo(w)),a=1-seg(t,18.9,19.3);rocky(x,y,mix(96,84,w),'Sakit',{pale:.6,rot:sn(t*6)*.07,a})}
  route(1,'🏥');banner(t,14.6,'🏥',DEST[1][1])}
 else if(t<24.9){ward(t,19.6)}
 else{const k=t-25.0,op=seg(t,25.2,25.8);world(0,t,{hosp:{x:20,open:op}});
  const w=seg(t,25.6,27.2),x=mix(170,200,w),y=mix(520,574,eo(w)),hop=w>=1?Math.abs(sn((t-27.2)*7))*14:Math.abs(sn(t*8))*5;
  rocky(x,y-hop,mix(90,150,eo(w)),'Default',{a:seg(t,25.5,25.9)});
  if(w>=.8)sparks(x,y-90,t,10,70);banner(t,24.9,'✨','Sembuh!')}
 const f=fadeA(t,[[0,.6],[19.4,.5],[24.9,.5],[19.7,.0]]);if(f>0){cx.fillStyle='rgba(255,250,240,'+f+')';cx.fillRect(0,0,W,H)}
 if(t>=19.7&&t<24.7){const k=t-19.7;txt(L('Sedang diperiksa...','Being examined...'),180,596,17,INK,null,0);rr(60,612,240,10,5,'#fff',2.5);rr(60,612,240*cl01(k/5),10,5,'#8fe3a8',0);
  txt(String(Math.max(1,Math.ceil(5-k))),322,560,38,'#6fb8e0',null,4)}}
/* ---------- loop ---------- */
function frame(now){if(!C.on)return;const dt=Math.min(.06,(now-C.last)/1000);C.last=now;C.t+=dt;const t=C.t;cx.clearRect(0,0,W,H);
 if(C.i==1)drawRS(t);else draw(t);
 // dialog
 const T=TRIPS[C.i];T.lines.forEach(l=>{if(t>=l[0]&&t<=l[1]+.5){const k=(t-l[0])*26,txtS=L(l[3],l[4]);if(Math.floor(k/2)!=l._b&&k<txtS.length){l._b=Math.floor(k/2);if(S.sf)tone(l[2]=='d'?200+Math.random()*50:l[2]=='x'?260+Math.random()*40:380+Math.random()*60,.05,'square',.05)}
  const tx=l[2]=='d'?(T.veh=='car'?240:244):l[2]=='x'?298:150;bubble(NM[l[2]](),txtS,k,Math.max(60,Math.min(300,tx)),NC[l[2]],l[2],l[5])}});
 events(t);
 if(t>=T.end)return finish();requestAnimationFrame(frame)}
/* ---------- audio events ---------- */
function build(i){const ev=[],T=TRIPS[i],add=(t,f)=>ev.push({t,f,d:0});let en=null;
 add(0.01,()=>{setTrack('none');C.amb=noiseLoop(2200,.5,.04,'highpass')});
 for(const t of [.5,1.3,2.6,4,5.3])add(t,()=>sfxC('chirp'));add(.5,()=>sfxC('door'));
 for(let t=1.1;t<2.1;t+=.3)add(t,()=>sfxC('step'));
 if(T.veh=='bike'){
  add(6.3,()=>{sfxC('thud')});add(7.4,()=>{if(C.amb)C.amb.stop();en=C.en=engine(false);en.set(.2)});
  add(7.9,()=>en&&en.set(.7));add(9,()=>en&&en.set(1));add(11.5,()=>en&&en.set(.6));add(12.45,()=>{en&&en.set(.15)});add(13.1,()=>{en&&en.stop()});
  if(i==0){add(13.35,()=>{setTrack('cafe');C.amb=noiseLoop(650,.5,.1)});for(const t of [15,16.2,18.4,20.5])add(t,()=>sfxC('clink'));add(15.8,()=>sfxC('slurp'));add(19.4,()=>sfxC('slurp'));add(21.5,()=>sfxC('slurp'))}
  else{add(13.35,()=>{setTrack('mall');C.amb=noiseLoop(900,.5,.13)});add(13.5,()=>sfxC('chime'));for(let t=14;t<22;t+=.55)add(t,()=>sfxC('step'));for(const t of [15.9,18.4,20.9])add(t,()=>sfxC('ting'));add(21.2,()=>sfxC('chime'))}
 }else{
  add(2.3,()=>sfxC('whoosh'));add(7.5,()=>sfxC('door'));add(9.0,()=>{sfxC('door')});add(9.2,()=>{if(C.amb)C.amb.stop();en=C.en=engine(true);en.set(.1)});
  add(9.5,()=>{sfxC('screech');en.set(1)});add(10.5,()=>en.set(1.1));add(13.8,()=>en.set(.8));add(15.4,()=>{sfxC('screech');en.set(.1)});add(16.8,()=>{en.stop();sfxC('thud')});
  add(17.0,()=>sfxC('door'));add(18.7,()=>sfxC('door'));for(let t=17.6;t<19;t+=.4)add(t,()=>sfxC('step'));
  add(19.2,()=>{C.amb=noiseLoop(140,.6,.2,'lowpass');sfxC('chime')});for(let t=19.8;t<24.6;t+=1.05)add(t,()=>sfxC('beep'));add(23.9,()=>sfxC('sparkle'));
  add(24.9,()=>{if(C.amb)C.amb.stop();sfxC('door');C.amb=noiseLoop(2200,.5,.04,'highpass')});add(25.8,()=>sfxC('sparkle'));add(27.2,()=>sfxC('ting'));
  for(let t=25.8;t<27.2;t+=.35)add(t,()=>sfxC('step'))}
 return ev}
function events(t){C.ev.forEach(e=>{if(!e.d&&t>=e.t){e.d=1;try{e.f()}catch(x){}}})}
function fit(){const a=document.getElementById('cut'),s=Math.min(a.clientWidth/W,a.clientHeight/H);cv.style.width=W*s+'px';cv.style.height=H*s+'px'}
function stopAll(){AMB.forEach(n=>{try{n.stop()}catch(e){}});AMB.length=0;C.amb=null;C.en=null}
function finish(){if(!C.on)return;C.on=0;window.cutOn=0;stopAll();document.getElementById('cut').className='';setTrack('main');const d=C.done;C.done=null;d&&d()}
window.cutSkip=()=>{if(C.on)finish()};
window.cutscene=function(i,done){if(C.on)return;TRIPS.forEach(T=>T.lines.forEach(l=>l._b=-1));C={on:1,i:i,t:0,last:performance.now(),done:done,ev:build(i)};window.cutOn=1;
 ['Default','Sakit','Ngantuk'].forEach(m=>ofImg(m));document.getElementById('cut').className='on';fit();ac();requestAnimationFrame(now=>{C.last=now;frame(now)})};
window.cutDebug=(i,t)=>{C={on:0,i:i,t:t,ev:[]};TRIPS.forEach(T=>T.lines.forEach(l=>l._b=-1));cx.clearRect(0,0,W,H);if(i==1)drawRS(t);else draw(t);const T=TRIPS[i];T.lines.forEach(l=>{if(t>=l[0]&&t<=l[1]+.5){const tx=l[2]=='d'?244:l[2]=='x'?252:150;bubble(NM[l[2]](),L(l[3],l[4]),999,tx,NC[l[2]],l[2],l[5])}})};
addEventListener('resize',fit);
})();
