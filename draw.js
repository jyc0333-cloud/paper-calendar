// ---------- 도우미 ----------
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const hash=s=>{let h=7;for(const c of s)h=h*31+c.charCodeAt(0)|0;return h};
const p2=new Map(),path=s=>{let p=p2.get(s);if(!p)p2.set(s,p=new Path2D(s));return p};
const probe=mk(1,1).getContext('2d');
const hsl=h=>{if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),x=Math.max(r,g,b),n=Math.min(r,g,b),l=(x+n)/2,d=x-n;let s=0,H=0;if(d){s=d/(1-Math.abs(2*l-1));H=x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4}return[H*60,s*100,l*100]};
const css=([h,s,l],a=1)=>`hsla(${h.toFixed(1)},${Math.min(100,Math.max(0,s)).toFixed(1)}%,${Math.min(100,Math.max(0,l)).toFixed(1)}%,${a})`;
const TONES={orig:c=>c,pastel:([h,s,l])=>[h,s*.72,l+(96-l)*.45],vintage:([h,s,l])=>[h+(38-h)*(Math.abs(38-h)<180?.12:0),s*.52,l*.9+4],vivid:([h,s,l])=>[h,s>8?s*1.25+8:s,l>85?l:l*.95],pink:([h,s,l])=>[345,s>8?48:14,l*.75+22],blue:([h,s,l])=>[212,s>8?46:14,l*.75+20],gray:([h,s,l])=>[30,4,l*.8+16],mocha:([h,s,l])=>s<14?[345,5,Math.min(96,l+3)]:h>75&&h<280?(h<170?[20,13,l*.7+18]:[212,24,l*.6+36]):h>280||h<14?[340,36,l*.42+53]:[16,20,l*.62+30],cotton:([h,s,l])=>[h,s<14?s:Math.min(72,s*.95),s<14&&l<45?l+22:l+(88-l)*.62],monor:([h,s,l])=>(h<12||h>345)&&s>45&&l<66?[356,66,52]:[30,3,l*.82+14],milky:([h,s,l])=>[h,s*.78,l+(94-l)*.34]};
const shift=(hex,tone)=>TONES[tone](hsl(hex));
const pts0=new Map();
function outline(d){ // 1.5단위 간격 테두리 점
 let r=pts0.get(d);if(r)return r;
 const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);
 const L=e.getTotalLength(),n=Math.max(8,Math.round(L/1.5));r=[];
 for(let i=0;i<n;i++){const p=e.getPointAtLength(i/n*L);r.push([p.x,p.y])}
 const pp=path(d);
 r=r.map((p,i)=>{const a=r[(i+n-1)%n],b=r[(i+1)%n];let nx=-(b[1]-a[1]),ny=b[0]-a[0];const m=Math.hypot(nx,ny)||1;nx/=m;ny/=m;if(!probe.isPointInPath(pp,p[0]+nx*1.2,p[1]+ny*1.2)){nx=-nx;ny=-ny}return[p[0],p[1],nx,ny]});
 pts0.set(d,r);return r}
let grain0;const grain=()=>{if(grain0)return grain0;const c=mk(256,256),x=c.getContext('2d'),d=x.createImageData(256,256),r=rnd(5);for(let i=0;i<d.data.length;i+=4){const v=r();d.data[i]=d.data[i+1]=d.data[i+2]=v>.5?255:60;d.data[i+3]=Math.abs(v-.5)*2*46}x.putImageData(d,0,0);x.lineWidth=.8;for(let i=0;i<90;i++){const X=r()*256,Y=r()*256;x.strokeStyle=r()>.5?'rgba(255,255,255,.35)':'rgba(70,50,40,.13)';x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+r()*14-7,Y+r()*14-7,X+r()*24-12,Y+r()*24-12);x.stroke()}return grain0=c};
const grainFill=(x,s,a,box=[-34,-34,190,190])=>{const p=x.createPattern(grain(),'repeat');p.setTransform(new DOMMatrix().scale(s));x.save();x.globalAlpha*=a;x.fillStyle=p;x.fillRect(...box);x.restore()};

// ---------- 무늬 색종이 ----------
const TILE={dd:7.8,st:9,dot:4.4,big:11,flor:17,daisy:13,leo:18,ging:9.6,strip:4.6,heart:14,star:13,conf:15,glit:30};
const tiles=new Map();
const fl=(x,X,Y,r,c,m)=>{x.fillStyle=c;for(let a=0;a<5;a++){x.beginPath();x.arc(X+r*.78*Math.cos(a*1.257-.3),Y+r*.78*Math.sin(a*1.257-.3),r*.62,0,7);x.fill()}x.fillStyle=m;x.beginPath();x.arc(X,Y,r*.45,0,7);x.fill()};
function patTile(k,c,u){
 const T=TILE[k],n=Math.max(4,Math.round(T*u)),key=k+c.map(v=>v|0)+n;if(tiles.has(key))return tiles.get(key);if(tiles.size>160)tiles.clear();
 const t=mk(n,n),x=t.getContext('2d'),[h,s,l]=c,mark=l>79?css([h,Math.max(s,45),l-24]):'#fffdf6',r=rnd(k.length*31+7);x.scale(n/T,n/T);x.fillStyle=css(c);x.fillRect(0,0,T,T);
 const wrap=(X,Y,R0,f)=>{for(const a of[-T,0,T])for(const b of[-T,0,T])if(X+a>-R0&&X+a<T+R0&&Y+b>-R0&&Y+b<T+R0){x.save();x.translate(X+a,Y+b);f();x.restore()}};
 const dot=(X,Y,q,f)=>wrap(X,Y,q,()=>{x.fillStyle=f;x.beginPath();x.arc(0,0,q,0,7);x.fill()});
 if(k==='dd'){dot(1.95,1.95,1.02,mark);dot(5.85,5.85,1.02,mark)}
 if(k==='st')for(const p of[[2.25,2.25,.1],[6.75,6.75,-.2]])wrap(p[0],p[1],2,()=>{x.rotate(p[2]);x.scale(1.18,1.18);x.fillStyle=l>79?mark:h>35&&h<62?'#fffdf6':css([h>180&&h<290?50:h,Math.max(50,s*.6),Math.min(94,l+36)]);x.fill(path(evPath.star()))});
 if(k==='dot'){dot(1.1,1.1,.62,mark);dot(3.3,3.3,.62,mark)}
 if(k==='big'){dot(2.75,2.75,1.75,mark);dot(8.25,8.25,1.75,mark)}
 if(k==='strip'){x.fillStyle=l>79?css([h,s,l-15]):css([h,s*.8,Math.min(96,l+27)]);x.fillRect(0,0,T*.46,T)}
 if(k==='ging'){x.fillStyle=l>79?css([h,s,l-12],.55):'rgba(255,255,255,.42)';x.fillRect(0,0,T/2,T);x.fillRect(0,0,T,T/2);x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=.25;x.beginPath();for(let i=0;i<T;i+=.8){x.moveTo(0,i);x.lineTo(T,i)}x.stroke()}
 if(k==='heart')for(const p of[[3.5,3.5,-.2],[10.5,10.5,.2]])wrap(p[0],p[1],2.4,()=>{x.rotate(p[2]);x.scale(1.75,1.75);x.fillStyle=l>79?mark:css([h,Math.max(60,s),Math.min(95,l+34)]);x.fill(path(evPath.heart()))});
 if(k==='star')for(const p of[[3,3.4,.2],[9.6,9.8,-.3],[9.8,2.4,.5],[2.8,9.6,0]])wrap(p[0],p[1],2,()=>{x.rotate(p[2]);const q=p[0]<9.7&&p[0]>9?1.5:1;x.scale(q,q);x.fillStyle=q>1?(h>35&&h<62&&s>40?'#fffdf6':'#ffd84f'):mark;x.fill(path(evPath.star()))});
 if(k==='daisy'){fl(x,3.4,3.6,1.7,mark,'#ffc93c');fl(x,9.9,10.1,1.7,mark,'#ffc93c');dot(10,3.4,.45,mark);dot(3.4,10,.45,mark)}
 const mix=['#ffd23f','#fffdf6','#e23b45','#3b78d4','#57a860'].filter(q=>{const g=hsl(q);return g[1]<20?l<86:Math.min(Math.abs(g[0]-h),360-Math.abs(g[0]-h))>26||s<15});
 if(k==='flor'){[[2.6,2.8],[8.4,1.9],[13.9,4.2],[5.5,7.9],[11.3,8.9],[2.4,13],[8,14],[14,13.7]].forEach((p,i)=>fl(x,p[0],p[1],1.62,mix[i*2%mix.length],i%2?'#fffdf6':mix[(i*2+1)%mix.length]));[[5.6,4.6],[11,5.4],[8.4,11],[15.6,9.2],[5,15.8]].forEach((p,i)=>dot(p[0],p[1],.42,mix[(i+1)%mix.length]))}
 if(k==='conf')for(let i=0;i<13;i++)dot((i*5.9+r()*1.6)%T,(i*i*1.7+i*2.3+r())%T,.5+(i%3)*.24,mix[i%mix.length]);
 if(k==='leo'){const dk=l<34?css([h,s,l+30]):'#2f211d',mid=l<34?css([h,s,l+14]):css([h-8,Math.min(100,s*1.05),l*.72]);[[2.6,2.4,.4],[8.8,1.8,2],[14.6,3.9,3.6],[5.7,6.9,5],[11.8,8,1.1],[2.2,11.1,2.7],[8.1,12.3,4.2],[14.4,13,.2],[4.6,16,5.6]].forEach((p,i)=>wrap(p[0],p[1],3,()=>{x.rotate(p[2]);const q=.86+(i%3)*.14;x.scale(q*1.25,q*.92);x.fillStyle=mid;x.beginPath();x.arc(0,0,1.35,0,7);x.fill();x.strokeStyle=dk;x.lineCap='round';x.lineWidth=.84;x.beginPath();x.arc(0,0,1.45,.35,2.5);x.stroke();x.beginPath();x.arc(0,0,1.45,3.2,5.5);x.stroke()}));[[11.8,4.6],[5.4,11.2],[11.4,16.2],[16.9,8.6]].forEach(p=>dot(p[0],p[1],.5,dk))}
 if(k==='glit')for(let i=0;i<1500;i++){const v=r();x.fillStyle=v>.93?'#fff':css([h+r()*16-8,s,l+(r()-.42)*44]);x.fillRect(r()*T,r()*T,.34+r()*.4,.34+r()*.4)}
 tiles.set(key,t);return t}
function patFill(x,k,c,u,box=[-34,-34,190,190]){if(!k||k==='plain'||k==='solid')return;const t=patTile(k,c,u),p=x.createPattern(t,'repeat');p.setTransform(new DOMMatrix().scale(TILE[k]/t.width));x.fillStyle=p;x.fillRect(...box)}

const INK=l=>l>62?'rgba(60,35,30,':'rgba(255,255,255,';

// ---------- 질감 ----------
const TEX={paper:'종이 오리기',torn:'찢은 종이',stitch:'천+바느질',felt:'펠트',wool:'보송 펠트',knit:'뜨개',cross:'십자수',washi:'마스킹테이프',crayon:'색연필',water:'수채화',sticker:'스티커',pixel:'픽셀',line:'색칠 도안'};
const swOf=f=>f&&f[0]==='s'?+f.slice(1):0;
function rawPart(x,d,fill,f){const p=path(d);if(swOf(f)){x.strokeStyle=fill;x.lineWidth=swOf(f);x.lineCap=x.lineJoin='round';x.stroke(p)}else{x.fillStyle=fill;x.fill(p)}}
function washiPat(x,c,r,kind){ // 테이프 무늬
 const [h,s,l]=c;const k=INK(l);x.strokeStyle=x.fillStyle=k+(l>62?'.2)':'.42)');
 if(kind===0)for(let i=-10;i<=130;i+=5)for(let j=0;j<3;j++){x.beginPath();x.arc(i+(j%2)*2.5,j*4+2.4,.95,0,7);x.fill()}
 if(kind===1){x.lineWidth=1.5;for(let i=-20;i<=140;i+=5){x.beginPath();x.moveTo(i,-1);x.lineTo(i+8,14);x.stroke()}}
 if(kind===2){for(let i=-10;i<=130;i+=6)x.fillRect(i,0,3,13);x.fillRect(-20,3,160,3);x.fillRect(-20,9,160,2.4)}
 if(kind===3){x.lineWidth=1;for(let j=2;j<13;j+=3.4){x.beginPath();x.moveTo(-20,j);x.lineTo(140,j);x.stroke()}}
}
function texPart(x,d,c,f,tex,r,main,pk){
 const p=path(d),sw=swOf(f),col=css(c),l=c[2],big=main||!sw&&(()=>{const o=outline(d);return o.length>70})();
 if(tex==='line'){x.lineJoin=x.lineCap='round';if(sw){x.strokeStyle='#3a3336';x.lineWidth=sw>3?sw+1.8:1.3;x.stroke(p);if(sw>3){x.strokeStyle='#fff';x.lineWidth=sw-.6;x.stroke(p)}}else{x.fillStyle=l<30&&!big?'#3a3336':'#fff';x.fill(p);x.strokeStyle='#3a3336';x.lineWidth=1.5;x.stroke(p)}return}
 if(tex==='torn'&&big){x.fillStyle='#fffdf9';x.shadowColor='rgba(60,35,30,.3)';x.shadowBlur=x._u*1.4;x.shadowOffsetY=x._u*.7;x.beginPath();let o=0;const q=outline(d);q.forEach((a,i)=>{o=o*.6+(r()*2.6+.3)*.4;const t=o*1.5+r()*.7;x[i?'lineTo':'moveTo'](a[0]-a[2]*t,a[1]-a[3]*t)});x.closePath();x.fill();x.shadowColor='transparent'}
 if((tex==='paper'||tex==='wool'||tex==='felt'||tex==='stitch'||tex==='washi')&&big){x.save();x.shadowColor='rgba(60,35,30,.26)';x.shadowBlur=x._u*(tex==='felt'||tex==='wool'?2.2:.9);x.shadowOffsetY=x._u*(tex==='felt'||tex==='wool'?1:.4);if(x._h){x.shadowColor='rgba(50,30,25,.36)';x.shadowBlur=x._u*1.5;x.shadowOffsetY=x._u*.8;x.shadowOffsetX=x._u*.35;x.fillStyle='#fffdf8';x.translate(-.42,-.5);x.fill(p)}else rawPart(x,d,col,f);x.restore()}
 if(tex==='water'){
  x.save();if(sw){rawPart(x,d,css(c,.75),f);x.restore();return}
  x.clip(p);x.fillStyle=css([c[0],c[1],l],.62);x.fillRect(-34,-34,190,190);
  if(big){for(let i=0;i<16;i++){const X=r()*130-5,Y=r()*130-5,R0=12+r()*30,g=x.createRadialGradient(X,Y,0,X,Y,R0),dk=r()>.45;g.addColorStop(0,dk?css([c[0]+r()*14-7,c[1],l*.86],.3):'rgba(255,255,255,.38)');g.addColorStop(.75,dk?css([c[0],c[1],l*.86],.14):'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(X-R0,Y-R0,2*R0,2*R0)}}
  if(big&&pk&&pk!=='plain'){x.globalAlpha=.5;patFill(x,pk,c,x._u);x.globalAlpha=1}x.lineJoin='round';x.strokeStyle=css([c[0],c[1],l*.72],.22);for(const w of [6,3.2,1.4]){x.lineWidth=w;x.stroke(p)}
  grainFill(x,.32,.7);x.restore();return}
 if(tex==='crayon'){
  if(sw||!big){x.globalAlpha=.88;rawPart(x,d,col,f);x.globalAlpha=1;return}
  x.save();x.clip(p);x.fillStyle=css(c,.5);x.fillRect(-34,-34,190,190);x.lineCap='round';
  const A=-.75+(r()-.5)*.25;x.translate(60,60);x.rotate(A);
  for(let y=-92;y<92;y+=1.25){let X=-92-r()*10;while(X<92){const L=22+r()*40;x.strokeStyle=css([c[0],c[1],l*(.9+r()*.16)],.28+r()*.5);x.lineWidth=.8+r()*1.1;x.beginPath();x.moveTo(X,y+r()*1.4);x.quadraticCurveTo(X+L/2,y+r()*2.4-1,X+L,y+r()*1.4);x.stroke();X+=L*.86}}
  x.restore();x.save();x.clip(p);grainFill(x,.26,1.5);x.restore();
  x.strokeStyle=css([c[0],c[1],l*.8],.75);x.lineWidth=1.3;x.lineJoin='round';x.stroke(p);return}
 rawPart(x,d,col,f);if(sw||!big){if(tex==='stitch'&&!sw&&outline(d).length>26){x.strokeStyle=INK(l)+'.55)';x.lineWidth=.6;x.setLineDash([1.6,1.2]);x.save();x.clip(p);x.lineWidth=1;x.stroke(p);x.restore();x.setLineDash([])}return}
 x.save();x.clip(p);const k=INK(l);
 if(tex!=='washi')patFill(x,pk,c,x._u);
 if(tex==='paper'||tex==='torn')grainFill(x,.22,.55);
 if(tex==='sticker'){const g=x.createLinearGradient(0,0,90,120);g.addColorStop(0,'rgba(255,255,255,.36)');g.addColorStop(.36,'rgba(255,255,255,.08)');g.addColorStop(.37,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(60,20,40,.09)');x.fillStyle=g;x.fillRect(-34,-34,190,190)}
 if(tex==='washi'){x.translate(60,60);x.rotate(-.2+(r()-.5)*.24);x.translate(-60,-60);let kd=r()*4|0;for(let y=-24;y<150;y+=12.2){x.save();x.translate(0,y);x.fillStyle=css([c[0]+(r()*22-11),c[1]*(.8+r()*.3),Math.min(92,l*(.93+r()*.2))]);x.fillRect(-30,0,190,12.6);washiPat(x,[c[0],c[1],l],r,kd++%4);x.fillStyle='rgba(60,35,30,.1)';x.fillRect(-30,11.8,190,.8);x.restore()}x.setTransform(x._m);grainFill(x,.2,.4)}
 if(tex==='stitch'){
  x.lineWidth=.3;x.strokeStyle='rgba(60,35,30,.13)';x.beginPath();for(let i=-20;i<140;i+=1.1){x.moveTo(i,-20);x.lineTo(i,140)}x.stroke();x.strokeStyle='rgba(255,255,255,.2)';x.beginPath();for(let i=-20;i<140;i+=1.1){x.moveTo(-20,i);x.lineTo(140,i)}x.stroke();
 }
 if(tex==='wool'){grainFill(x,.4,.95);x.lineWidth=.4;for(let i=0;i<520;i++){const X=r()*130-5,Y=r()*130-5;x.strokeStyle=r()>.45?'rgba(255,255,255,.26)':'rgba(80,50,45,.08)';x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+r()*7-3.5,Y+r()*7-3.5,X+r()*9-4.5,Y+r()*9-4.5);x.stroke()}}
 if(tex==='felt'){grainFill(x,.38,1.5);x.lineWidth=.35;for(let i=0;i<420;i++){const X=r()*130-5,Y=r()*130-5;x.strokeStyle=r()>.5?'rgba(255,255,255,.3)':'rgba(60,35,30,.13)';x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+r()*6-3,Y+r()*6-3,X+r()*8-4,Y+r()*8-4);x.stroke()}x.strokeStyle='rgba(60,35,30,.07)';for(const w of[9,5]){x.lineWidth=w;x.stroke(p)}}
 x.restore();
 if(tex==='wool'){x.strokeStyle=css(c,.75);x.lineWidth=.38;x.beginPath();for(const a of outline(d))for(let k=0;k<2;k++){const L=.4+r()*1.05,t=r()*1.6-.8;x.moveTo(a[0]+a[2]*.4,a[1]+a[3]*.4);x.lineTo(a[0]-a[2]*L+a[3]*t,a[1]-a[3]*L-a[2]*t)}x.stroke()}
 if(tex==='stitch'||tex==='felt'){ // 테두리 실
  const o=outline(d),dep=tex==='felt'?4.2:2.7,ink=css(l>74?[c[0],Math.min(70,c[1]+16),l*.58]:[c[0],40,95]);
  x.strokeStyle=ink;x.lineCap='round';x.lineWidth=.95;const ins=(a,q)=>[a[0]+a[2]*q,a[1]+a[3]*q],ok=a=>probe.isPointInPath(p,a[0],a[1]);
  x.save();x.shadowColor='rgba(50,25,20,.35)';x.shadowBlur=x._u*.5;x.shadowOffsetY=x._u*.3;x.beginPath();
  if(tex==='stitch')for(let i=0;i+2<o.length;i+=4){const a=ins(o[i],dep),b=ins(o[i+2],dep);if(ok(a)&&ok(b)&&Math.hypot(a[0]-b[0],a[1]-b[1])<4.4){x.moveTo(...a);x.lineTo(...b)}}
  else for(let i=0;i<o.length;i+=3){const b=ins(o[i],dep);if(ok(b)){x.moveTo(o[i][0],o[i][1]);x.lineTo(...b)}}
  x.stroke();if(tex==='felt'){x.lineWidth=.8;x.stroke(p)}x.restore()}
}
// ---------- 사진 ----------
const PH=new Map();let slots=[],FULL=0;
const FR={tape:'테이프',pola:'폴라로이드',round:'둥근 네모',rect:'네모',stamp:'우표',scal:'물결 종이',film:'필름',corner:'앨범 모서리',clip:'나무집게',circle:'동그라미',heart:'하트'};
// 틀마다 필요한 여백 [폭 배수, 높이에 더할 몫]
const FO={pola:[1.11,.2],stamp:[1.14,.14],scal:[1.18,.18],film:[1.03,.21],corner:[1.14,.14],clip:[1.1,.14]},foOf=f=>FO[f]||[1.1,.1],frOf=(s,k,i)=>s.frm&&s.frm.length&&k[0]==='y'?s.frm[(i+s.seed)%s.frm.length]:s.fr;
function cover(x,im,X,Y,w,h,f={}){const k=Math.max(Math.max(w/im.naturalWidth,h/im.naturalHeight)*(1+(f.z||0)/100),w*(1+Math.abs(f.x||0)*.007)/im.naturalWidth,h*(1+Math.abs(f.y||0)*.007)/im.naturalHeight),dw=im.naturalWidth*k,dh=im.naturalHeight*k;x.drawImage(im,X+(w-dw)*(.5-(f.x||0)/100),Y+(h-dh)*(.5-(f.y||0)/100),dw,dh)}
// 사진 비율: 자동이면 세로 사진 3:4, 가로 사진 4:3
// 사진마다 자르기: r = 11 정사각형, 34 세로, 43 가로. 없으면 원래대로
const CROP={11:1,34:3/4,43:4/3},cropOf=(s,key)=>s.ph[key]&&CROP[s.ph[key].r]||0;
const ratio=(s,key)=>{const cr=cropOf(s,key);if(cr)return cr;if(s.pr!=='img'&&s.pr!=='auto')return{34:3/4,43:4/3,11:1}[s.pr];const im=s.ph[key]&&PH.get(s.ph[key].i);return im&&im.naturalWidth>im.naturalHeight?4/3:3/4};
function photo(x,s,key,X,Y,w,h,fr,i=0,free){ // (X,Y,w,h) 칸 안에 비율을 지켜 넣는다. free: 스티커용(칸 크기 그대로)
 const f=s.ph[key],im=f&&PH.get(f.i),q=free?w/h:ratio(s,key);let iw,ih;const P=fr==='pola',NF_=['stamp','scal','film','corner'].includes(fr),[ow,oh]=free&&!FO[fr]?[1,0]:foOf(fr);
 if(free){iw=w/ow;ih=h-iw*oh}else{iw=Math.min(w/ow,h/(1/q+oh));ih=iw/q}
 slots.push([key,X,Y,w,h]);if(fr==='bleed'){if(im)cover(x,im,X,Y,w,h,f);else{const c=palOf(s)[(i*3+s.seed)%palOf(s).length],v=Math.min(w,h)/160;x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.fillStyle=css(hsl(c));x.fillRect(X,Y,w,h);x.scale(v,v);patFill(x,lpOf(s)[(i+s.seed)%lpOf(s).length],hsl(c),v,[X/v,Y/v,w/v,h/v]);x.restore();if(!FULL){const q=Math.min(w,h)*.42,cy=h>w?Y+h*.27:Y+h/2,cx=h>w?X+w/2:X+w*.27;x.fillStyle='rgba(255,254,250,.94)';x.beginPath();x.roundRect(cx-q/2,cy-q*.17,q,q*.34,q*.1);x.fill();x.fillStyle='#29313d';x.font=`${q*.17}px Jua,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('＋ 사진 넣기',cx,cy)}}return}
 const u=Math.min(iw,ih);x.save();x.translate(X+w/2,Y+h/2);x.rotate((i%2?1:-1)*.03*s.tilt);
 const P0=s.fcs||palOf(s),L=lpOf(s),col=P0[(s.fcs?i:i*3+s.seed)%P0.length],pk=L[(i+s.seed)%L.length],sh=(k=1)=>{x.shadowColor='rgba(60,35,30,.28)';x.shadowBlur=u*.025*k;x.shadowOffsetY=u*.01*k};
 let a=-iw/2,b=-ih/2;const paper=(px,py,pw,ph,c,k)=>{x.save();x.save();sh();x.fillStyle=css(hsl(c));x.fillRect(px,py,pw,ph);x.restore();x.beginPath();x.rect(px,py,pw,ph);x.clip();const v=u/70;x.scale(v,v);const B=[px/v,py/v,pw/v,ph/v];patFill(x,k,hsl(c),v,B);if(s.texAll!=='line')grainFill(x,.3,.5,B);x.restore()};
 if(P){b-=iw*.07;x.save();sh(1.4);x.fillStyle='#fffefa';x.fillRect(a-iw*.055,b-iw*.055,iw*1.11,ih+iw*.2);x.restore()}
 else if(fr==='stamp'){const q=u*.05,X0=a-q*1.3,Y0=b-q*1.3,w=iw+q*2.6,h=ih+q*2.6,nx=Math.round(w/(q*1.5)),ny=Math.round(h/(q*1.5)),R=q*.42,p=new Path2D();p.rect(X0,Y0,w,h);for(let e=0;e<=nx;e++)for(const yy of[Y0,Y0+h]){p.moveTo(X0+w*e/nx+R,yy);p.arc(X0+w*e/nx,yy,R,0,7,true)}x.save();sh();x.fillStyle='#fffefa';const t=new Path2D(),st=(x1,y1,x2,y2,n)=>{for(let e=0;e<n;e++){const t0=e/n,t1=(e+1)/n,lx=x1+(x2-x1)*t0,ly=y1+(y2-y1)*t0,mx=x1+(x2-x1)*t1,my=y1+(y2-y1)*t1,dx=(mx-lx),dy=(my-ly),L=Math.hypot(dx,dy),c=(1-2*R/L)/1;t.lineTo(lx+dx*c,ly+dy*c);const cx=lx+dx*(c+1)/2,cy=ly+dy*(c+1)/2,A=Math.atan2(dy,dx);t.arc(cx,cy,R,A+Math.PI,A,true)}};t.moveTo(X0,Y0);st(X0,Y0,X0+w,Y0,nx);st(X0+w,Y0,X0+w,Y0+h,ny);st(X0+w,Y0+h,X0,Y0+h,nx);st(X0,Y0+h,X0,Y0,ny);t.closePath();x.fill(t);x.restore()}
 else if(fr==='scal'){const q=u*.075,w=iw+q*1.1,h=ih+q*1.1,X0=-w/2,Y0=b+ih/2-h/2,nx=Math.round(w/(q*1.7)),ny=Math.round(h/(q*1.7)),t=new Path2D();t.rect(X0,Y0,w,h);for(let e=0;e<nx;e++)for(const yy of[Y0,Y0+h]){const cx=X0+w*(e+.5)/nx;t.moveTo(cx+w/nx/2,yy);t.arc(cx,yy,w/nx/2,0,7)}for(let e=0;e<ny;e++)for(const xx of[X0,X0+w]){const cy=Y0+h*(e+.5)/ny;t.moveTo(xx+h/ny/2,cy);t.arc(xx,cy,h/ny/2,0,7)}x.save();sh();x.fillStyle=css(hsl(col));x.fill(t);x.restore();x.save();x.clip(t);const v=u/70;x.scale(v,v);const B=[(X0-q)/v,(Y0-q)/v,(w+2*q)/v,(h+2*q)/v];patFill(x,pk,hsl(col),v,B);if(s.texAll!=='line')grainFill(x,.3,.5,B);x.restore()}
 else if(fr==='film'){const q=iw*.095;x.save();sh(1.2);x.fillStyle='#2b2a2e';x.fillRect(a-iw*.012,b-q,iw*1.024,ih+q*2);x.restore();x.fillStyle=BG[s.bg]?BG[s.bg][1]:'#fff';const n=Math.max(5,Math.round(iw/(q*.95)));for(let e=0;e<n;e++)for(const yy of[b-q*.74,b+ih+q*.26]){x.beginPath();x.roundRect(a+iw*(e+.5)/n-q*.24,yy,q*.48,q*.48,q*.1);x.fill()}}
 else if(fr==='corner'){x.save();x.rotate((i%2?-1:1)*.012);paper(a-u*.065,b-u*.065,iw+u*.13,ih+u*.13,hsl(col)[2]>80?'#f0dfc0':'#fbf1dc','plain');x.restore()}
 else if(!free&&fr!=='circle'&&fr!=='heart'){x.save();x.rotate((i%2?-1:1)*.045*Math.max(.4,s.tilt));paper(a-u*.05,b-u*.05,iw+u*.1,ih+u*.1,col,pk);x.restore()}
 const pt=new Path2D();if(fr==='circle')pt.ellipse(0,b+ih/2,u/2,u/2,0,0,7);else if(fr==='heart')pt.addPath(path(evPath.heart()),new DOMMatrix().translate(0,b+ih*.52).scale(iw/2.26,ih/2.02));else if(fr==='round')pt.roundRect(a,b,iw,ih,u*.1);else pt.rect(a,b,iw,ih);
 if(!P&&fr!=='film'&&fr!=='stamp'){x.save();sh();x.strokeStyle=x.fillStyle='#fffefa';x.lineWidth=u*.035;x.lineJoin='round';x.stroke(pt);x.fill(pt);x.restore()}
 x.save();x.clip(pt);if(im)cover(x,im,a,b,iw,ih,f);else{x.fillStyle='#e9e4da';x.fillRect(a,b,iw,ih)}x.restore();
 if(!im&&!FULL){x.strokeStyle='#9a8f86';x.lineWidth=u*.014;x.setLineDash([u*.05,u*.035]);x.strokeRect(a+u*.07,b+u*.07,iw-u*.14,ih-u*.14);x.setLineDash([]);x.fillStyle='#5d544e';x.textAlign='center';x.textBaseline='middle';x.font=`${u*.12}px Jua,sans-serif`;x.fillText('＋ 사진 넣기',0,b+ih/2)}
 if(fr==='corner'){const q=u*.17;x.fillStyle=css(hsl(col));for(const[sx,sy,X1,Y1]of[[1,1,a,b],[-1,1,a+iw,b],[1,-1,a,b+ih],[-1,-1,a+iw,b+ih]]){const e=u*.022;x.save();sh(.5);x.beginPath();x.moveTo(X1-sx*e,Y1-sy*e);x.lineTo(X1+sx*q,Y1-sy*e);x.lineTo(X1-sx*e,Y1+sy*q);x.closePath();x.fill();x.restore()}}
 if(fr==='clip'){const q=u*.05;for(const e of iw>ih*1.15?[-.3,.3]:[0]){x.save();x.translate(iw*e,b-q*.5);x.rotate((i%2?.06:-.05)+e*.1);sh(.6);x.fillStyle='#d8a765';x.beginPath();x.roundRect(-q*.62,-q*1.5,q*1.24,q*3.5,q*.25);x.fill();x.shadowColor='transparent';x.strokeStyle='#a87338';x.lineWidth=q*.14;x.beginPath();x.moveTo(0,-q*1.45);x.lineTo(0,q*1.9);x.stroke();x.fillStyle='#8f949c';x.fillRect(-q*.72,-q*.1,q*1.44,q*.38);x.restore()}}
 if(fr==='tape'){const c=P0[(s.fcs?i+1:i*3+s.seed+4)%P0.length];x.save();x.translate(0,b);x.rotate(-.06);const v=u*.1;x.scale(v,v);x.globalAlpha=.88;const p=path(bitPath.tape());x.fillStyle=css(hsl(c));x.fill(p);x.clip(p);x.scale(1/9,1/9);patFill(x,'ging',hsl(c),v/9,[-20,-5,40,10]);x.restore()}
 x.restore()}
// 칸 안에 사진 여러 장을 가장 크게 들어가는 줄 수로 배치
// 사진 지그재그: v<0 이면 \ , 0 이면 일렬, v>0 이면 / 모양. 줄이 여럿이면 줄마다 좌우로, 한 줄이면 사진마다 위아래로 번갈아 옮긴다
const zigOf=(s,k)=>Math.max(-1,Math.min(1,+(s.pz||{})[String(k).split('-')[0]]||0));
function zig(rows,A,v){if(!v)return rows;const a=Math.abs(v);
 // 한 장이면 빈 자리가 더 넓은 쪽(좌우 또는 위아래)으로 옮긴다
 if(rows.flat().length===1){const b=rows[0][0],X=b[2]/A[2]<=b[3]/A[3],k=Math.min(1,(1-.22*a)/(X?b[2]/A[2]:b[3]/A[3])),w=b[2]*k,h=b[3]*k,rx=(A[2]-w)/2,ry=(A[3]-h)/2;return[[[A[0]+rx+(X?rx*v:0),A[1]+ry+(X?0:ry*v),w,h]]]}
 const dir=i=>(i%2?-1:1)*v;
 if(rows.length>1)return rows.map((R,q)=>{const x0=R[0][0],w=R[R.length-1][0]+R[R.length-1][2]-x0,k=Math.min(1,A[2]*(1-.2*a)/w),rm=(A[2]-w*k)/2,cx=A[0]+A[2]/2+rm*dir(q);return R.map(b=>[cx+(b[0]-x0-w/2)*k,b[1]+b[3]*(1-k)/2,b[2]*k,b[3]*k])});
 const R=rows[0],hh=Math.max(...R.map(b=>b[3])),k=Math.min(1,A[3]*(1-.2*a)/hh),x0=R[0][0],w=R[R.length-1][0]+R[R.length-1][2]-x0,cx=x0+w/2,cy=A[1]+A[3]/2,rm=Math.min((A[3]-hh*k)/2,hh*k*.4);return[R.map((b,i)=>[cx+(b[0]-cx)*k,cy-b[3]*k/2+rm*dir(i),b[2]*k,b[3]*k])]}
function photos(x,s,keys,A){const n=keys.length,fs=keys.map((k,i)=>foOf(frOf(s,k,i))),pl=Math.max(...fs.map(f=>f[1])),mw=Math.max(...fs.map(f=>f[0]));let best=null;
 // 자동: 가로로 넓은 자리면 4:3, 세로로 긴 자리면 더 꽉 차는 쪽
 const Q=s.pr!=='auto'?[s.pr]:A[2]>A[3]?['43']:['43','34'];
 const z3=n===3&&zigOf(s,keys[0])?(A[3]>A[2]*.9?1:3):0;for(const pr of Q)for(let c=1;c<=n;c++){if(z3&&c!==z3)continue;const t=pr==='auto'?s:{...s,pr},r=Math.ceil(n/c),w=A[2]/c,h=A[3]/r,g=keys.reduce((a,k)=>{const q=ratio(t,k),i=Math.min(w/mw,h/(1/q+pl));return a+i*i/q},0);if(!best||g>best.g*1.03)best={g,c,r,w,h,t}}
 const{c,r,w,h,t}=best,pad=Math.min(w,h)*.03,v=zigOf(s,keys[0]),rows=[];keys.forEach((k,i)=>{const row=i/c|0,inr=row===r-1?n-c*(r-1):c,q=ratio(t,k),f=fs[i],cw=w-2*pad,ch=h-2*pad,X=A[0]+(A[2]-w*inr)/2+w*(i%c)+pad,Y=A[1]+h*row+pad;let b=[X,Y,cw,ch];if(v){const z=Math.min(cw/f[0],ch/(1/q+f[1])),bw=z*f[0],bh=z*(1/q+f[1]);b=[X+(cw-bw)/2,Y+(ch-bh)/2,bw,bh]}(rows[row]||(rows[row]=[])).push(b)});zig(rows,A,v).flat().forEach((b,i)=>photo(x,t,keys[i],...b,frOf(s,keys[i],i),i+s.seed%2))}
// 사진 수에 맞춘 자동 배치: 가로 사진 4:3, 세로 사진 3:4를 지키며 줄을 나눠 가장 크게 놓는다
// 사진 종이 색: 그 달 그림에 쓰인 색과 배경에서 뽑아 부드럽게 맞춘다
const softC=(c,s)=>{let[h,t,l]=hsl(c);const dk=dark(s);if(t>12)t=Math.min(66,Math.max(30,t));l=dk?Math.min(80,Math.max(58,l)):Math.min(76,Math.max(54,l));let q=hex([h,t,l]),i=0;const b=BG[s.bg][1];while(far(q,b)<46&&i++<8){l+=dk?4:-4;q=hex([h,t,Math.max(34,Math.min(90,l))])}return q};
const tintOf=(s,m)=>{const p=M[s.pick[m-1]],A=p[3].filter(q=>q[1]!==W&&q[1]!==K&&!q[3]),own=colOf(s,m),main=p[3].find(q=>q[2]==='b')[1],tn=(s.tone||'orig').replace('!',''),L=[own||main,...A.map(q=>q[1])].map((c,i)=>i===0&&own?c:p.my?c:hex(shift(c,tn))),o=[];
 const ok=c=>{const[,t,l]=hsl(c);return l>20&&l<97&&(t>14||tn!=='orig')},add=c=>{const q=softC(c,s);if(!o.some(z=>far(z,q)<34))o.push(q)};L.filter(ok).forEach(add);if(!o.length)add(L[0]);
 if(o.length<2){const[h,t,l]=hsl(o[0]);const b=hsl(BG[s.bg][1]);add(b[1]>18?hex([b[0],Math.min(60,b[1]),dark(s)?74:62]):hex([(h+28)%360,t,l]));if(o.length<2)o.push(hex([h,t,l>66?l-14:l+12]))}return o.slice(0,3)};
const tintYear=s=>{const o=[];for(let i=0;i<12;i++){const c=tintOf(s,(i*5+s.seed)%12+1)[0];if(!o.some(z=>far(z,c)<30))o.push(c)}return o};
const cntPh=(s,p)=>{let n=0;while(s.ph[p+'-'+n])n++;return n};
// 세로 연력 위쪽 사진 줄: 사진이 좁으면(세로·정사각형) 남는 자리만큼 줄을 높여 크게 보여 준다
const photoRow=(s,an,W,H,base)=>{if(an<2||an>3)return base;const C=[...Array(an)].reduce((a,_,i)=>{const k='y-'+i,im=s.ph[k]&&PH.get(s.ph[k].i),r=im?im.naturalWidth/im.naturalHeight:4/3,q=cropOf(s,k)||(r>1.12?4/3:r<.9?3/4:1),[ow,oh]=foOf(frOf(s,k,i));return a+ow/(1/q+oh)},0);return Math.max(base,Math.min(H*(an===2?.27:.25),W*.84/C))};
function photosAuto(x,s,keys,A){const n=keys.length,own=s.pr!=='auto'&&!s.bf,Q=keys.map(k=>{if(cropOf(s,k))return cropOf(s,k);if(own)return ratio(s,k);const im=PH.get(s.ph[k].i),r=im?im.naturalWidth/im.naturalHeight:4/3;return r>1.12?4/3:r<.9?3/4:1}),C=Q.map((q,i)=>{const[ow,oh]=foOf(frOf(s,keys[i],i));return ow/(1/q+oh)});let best=null;
 const z3=n===3&&zigOf(s,keys[0])?(A[3]>A[2]*.9?3:1):0;for(let r=1;r<=n;r++){if(z3&&r!==z3)continue; // r줄로 나누기: 줄마다 폭 합이 고르게
  const pre=[0];C.forEach(c=>pre.push(pre[pre.length-1]+c));const D=[...Array(r+1)].map(()=>Array(n+1).fill(1e9)),B=D.map(a=>a.map(()=>0));D[0][0]=0;const avg=pre[n]/r;
  for(let a=1;a<=r;a++)for(let j=a;j<=n;j++)for(let i=a-1;i<j;i++){const v=D[a-1][i]+(pre[j]-pre[i]-avg)**2;if(v<D[a][j]){D[a][j]=v;B[a][j]=i}}
  const R=[];for(let a=r,j=n;a>0;a--){R.unshift([B[a][j],j]);j=B[a][j]}
  let hs=R.map(([i,j])=>A[2]/(pre[j]-pre[i]));const mn=Math.min(...hs)*1.45;hs=hs.map(h=>Math.min(h,mn));const t=hs.reduce((a,b)=>a+b,0),k=Math.min(1,A[3]/t);hs=hs.map(h=>h*k);
  let g=0,mi=1e9;R.forEach(([i,j],q)=>{for(let e=i;e<j;e++){const a=hs[q]*hs[q]*C[e];g+=a;mi=Math.min(mi,a)}});const sc=g*.5+mi*n*.5;if(!best||sc>best.sc*1.02)best={sc,R,hs}}
 const{R,hs}=best,tot=hs.reduce((a,b)=>a+b,0),gap=Math.min((A[3]-tot)/(R.length+1),hs[0]*.12);let Y=A[1]+(A[3]-tot-gap*(R.length-1))/2;
 const rows=R.map(([i,j],q)=>{const h=hs[q],w=C.slice(i,j).reduce((a,b)=>a+b,0)*h,o=[];let X=A[0]+(A[2]-w)/2;for(let e=i;e<j;e++){const cw=C[e]*h;o.push([X,Y,cw,h]);X+=cw}Y+=h+gap;return o});zig(rows,A,zigOf(s,keys[0])).flat().forEach((b,e)=>{const pd=b[3]*.03;photo(x,own?s:{...s,pr:Q[e]===1?'11':Q[e]>1?'43':'34'},keys[e],b[0]+pd,b[1]+pd,b[2]-2*pd,b[3]-2*pd,frOf(s,keys[e],e),e+s.seed%2)})}
const cache=new Map();
// 오브제를 캔버스로: 120단위 = px, 여백 12단위 포함(144단위)
const SOFT={'변장 동물':.8,'꿈나라 잠꾸러기':.82,'말랑 로봇단':.79};const VT=m=>m[1]==='손오림'?.96:m[1]==='몽실이'?.93:SOFT[m[1]]||(FACE[m[1]]?.86:1);
const hcut=new Map();
function handcut(dd,id){ // 전체를 살짝 비틀고, 가위질처럼 짧은 직선으로 끊어 오린다
 if(dd.lastIndexOf('M')>0)return dd;const key=id+dd;let q=hcut.get(key);if(q)return q;const o=outline(dd),n=o.length;if(n<26&&!/L/.test(dd))return dd;if(n<9)return dd;const r=rnd(hash(dd)),a=(hash(id)%100)/9,b=(hash(id+'k')%100)/11,w=p=>[p[0]+1.7*Math.sin(p[1]/27+a),p[1]+1.5*Math.sin(p[0]/31+b)],k=n>40?3:2,V=[];
 const ang=i=>{const p=o[(i+n-k)%n],c=o[i%n],e=o[(i+k)%n],u=Math.atan2(c[1]-p[1],c[0]-p[0]),v=Math.atan2(e[1]-c[1],e[0]-c[0]);let t=Math.abs(u-v);return t>Math.PI?2*Math.PI-t:t};
 let last=-9;for(let i=0;i<n;i++){const t=ang(i),peak=t>.62&&t>=ang(i+1)&&t>ang(i+n-1);if(peak||i-last>=(n>110?3+r()*3:n>60?2+r()*1.6:1.4+r()*.8)){if(peak&&i-last<2&&V.length)V.pop();const m=Math.min(.55,n*.012),j=(r()-.5)*2*m,z=w(o[i]);V.push([z[0]+o[i][2]*j,z[1]+o[i][3]*j]);last=i}}
 q=P(...V.flat());hcut.set(key,q);return q}
const FACE={'손오림':1,'몽실이':1,'변장 동물':1,'꿈나라 잠꾸러기':1,'말랑 로봇단':1,'말랑 낙서단':1,'숲마을 주민':1,'도트 펫':1};
// 손그림 선: 살짝 흔들리는 테두리
function handLine(x,dd,r,col='#6a4a42',lw=2){const o=outline(dd);if(o.length<22)return;let a=0,b=0;x.strokeStyle=col;x.lineWidth=lw;x.lineJoin=x.lineCap='round';x.beginPath();for(let i=0;i<=o.length;i+=2){const p=o[i%o.length];a=a*.86+(r()-.5)*.24;b=b*.86+(r()-.5)*.24;const e=Math.min(1,(o.length-i)/12);x[i?'lineTo':'moveTo'](p[0]+a*e,p[1]+b*e)}x.closePath();x.stroke()}
function motif(id,px,tex,tone,over,pk='plain',fc=0,pf=null,hd=0){
 const im=pf&&PH.get(pf.i);
 px=Math.round(px);const key=[id,px,tex,tone,over||'',pk,fc,hd,im?[pf.i,pf.x,pf.y,pf.z].join():''].join('|');if(!M[id].my&&cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v}
 const m=M[id],u=px/120,c=mk(px*1.5,px*1.5),x=c.getContext('2d'),r=rnd(hash(id+tex)),main=m[3].find(p=>p[2]==='b')[1],tn=tone.replace('!',''),solid=tone!==tn,parts=m[3].filter(p=>fc||!p[3]).map(p=>hd&&!swOf(p[2])?[handcut(p[0],id),...p.slice(1)]:p),mh=hsl(main),oh=over&&hsl(over);
 const col=p=>{if(!oh||m.my)return m.my||p[1]===W||p[1]===K?hsl(p[1]):shift(p[1],tn);if(p[1]===main&&(p[2]==='b'||!FACE[m[1]]))return oh;if(FACE[m[1]])return m[1]==='도트 펫'&&p[1]===main?oh:hsl(p[1]);const c=hsl(p[1]),q=Math.abs(c[0]-mh[0]);if(p[1]===W||p[1]===K||p[3])return c;if(mh[2]>86)return c[2]>90?[oh[0],oh[1]*.8,Math.min(94,oh[2]+16)]:c;if(c[1]>12&&mh[1]>12&&c[2]>18&&c[2]<92&&Math.min(q,360-q)<15)return[oh[0],oh[1]*Math.min(1.1,c[1]/mh[1]),Math.max(14,Math.min(94,oh[2]+(c[2]-mh[2])*.9))];return c[1]>25?[c[0],c[1]*.94,c[2]>84?c[2]:c[2]*.97]:c};
 const sub=['dot','ging','strip','plain','dot'],p2nd=i=>pk==='plain'||FACE[m[1]]?'plain':pk==='solid'?(i%3===1?'plain':'dot'):pk==='glit'?'glit':sub[Math.abs(hash(id+pk)+i*3)%sub.length];
 const bodies=parts.filter(p=>p[2]==='b');if(m.my&&im){const A=p=>{const o=outline(p[0]),X=o.map(q=>q[0]),Y=o.map(q=>q[1]);return(Math.max(...X)-Math.min(...X))*(Math.max(...Y)-Math.min(...Y))};bodies.sort((a,b)=>A(b)-A(a)).length=1}let bb;if(im){const o=bodies.flatMap(p=>outline(p[0])),X=o.map(p=>p[0]),Y=o.map(p=>p[1]);bb=[Math.min(...X),Math.min(...Y)];bb.push(Math.max(...X)-bb[0],Math.max(...Y)-bb[1])}
 const pic=(X,p)=>{if(!im||!bodies.includes(p))return;X.save();X.clip(path(p[0]));cover(X,im,...bb,pf);X.restore()};
 const setup=(X,U)=>{X._h=hd;const z=VT(m);X.setTransform(U*z,0,0,U*z,(30+60*(1-z))*U,(30+119*(1-z))*U);X._m=X.getTransform();X._u=U*z};
 if(tex==='pixel'||tex==='cross'||tex==='knit'){
  const N=tex==='pixel'?75:80,t=mk(N*4,N*4),y=t.getContext('2d',{willReadFrequently:true});setup(y,N*4/180);parts.forEach(p=>{rawPart(y,p[0],css(col(p)),p[2]);pic(y,p)});
  const D=y.getImageData(0,0,N*4,N*4).data,g=px*1.5/N;
  const at=(i,j)=>{ // 4x4 블록에서 가장 많은 색
   const q={};let b='',bn=0,op=0;for(let a=0;a<4;a++)for(let e=0;e<4;e++){const k=((j*4+a)*N*4+i*4+e)*4;if(D[k+3]>120){op++;const s=D[k]+','+D[k+1]+','+D[k+2];q[s]=(q[s]||0)+1;if(q[s]>bn){bn=q[s];b=s}}}return op>7?b:''};
  const G=[];for(let j=0;j<N;j++){G.push([]);for(let i=0;i<N;i++)G[j].push(at(i,j))}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s=G[j][i];if(!s)continue;const X=i*g,Y=j*g;
   if(tex==='pixel'){const ed=!(G[j-1]||[])[i]||!(G[j+1]||[])[i]||!G[j][i-1]||!G[j][i+1];const q=s.split(',').map(n=>ed?n*.62|0:+n);x.fillStyle=`rgb(${q})`;x.fillRect(Math.floor(X),Math.floor(Y),Math.ceil(X+g)-Math.floor(X),Math.ceil(Y+g)-Math.floor(Y))}
   if(tex==='cross'){x.fillStyle='#fffaf0';x.fillRect(X,Y,g+.6,g+.6);x.lineCap='round';x.lineWidth=g*.36;const q=s.split(',');x.strokeStyle=`rgb(${q.map(n=>n*.84|0)})`;x.beginPath();x.moveTo(X+g*.18,Y+g*.82);x.lineTo(X+g*.82,Y+g*.18);x.stroke();x.strokeStyle=`rgb(${q})`;x.beginPath();x.moveTo(X+g*.18,Y+g*.18);x.lineTo(X+g*.82,Y+g*.82);x.stroke()}
   if(tex==='knit'){const q=s.split(',');x.fillStyle=`rgb(${q.map(n=>n*.74|0)})`;x.fillRect(X,Y,g+.6,g*1.25);}}
  if(tex==='knit')for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s=G[j][i];if(!s)continue;const X=i*g,Y=j*g,q=s.split(',');for(const sd of[0,1]){x.fillStyle=`rgb(${q.map(n=>sd?n*.93|0:+n)})`;x.beginPath();x.ellipse(X+g*(sd?.73:.27),Y+g*.6,g*.23,g*.66,sd?.42:-.42,0,7);x.fill()}}
 }else{
  setup(x,u);
  if(tex==='sticker'){x.save();x.shadowColor='rgba(60,35,30,.35)';x.shadowBlur=u*2;x.shadowOffsetY=u*1;const w=mk(c.width,c.height),y=w.getContext('2d');setup(y,u);y.lineJoin=y.lineCap='round';y.strokeStyle=y.fillStyle='#fff';parts.forEach(p=>{y.lineWidth=swOf(p[2])+8;y.stroke(path(p[0]));if(!swOf(p[2]))y.fill(path(p[0]))});x.setTransform(1,0,0,1,0,0);x.drawImage(w,0,0);x.restore();setup(x,u)}
  parts.forEach((p,i)=>{texPart(x,p[0],col(p),p[2],tex,r,p[2]==='b',solid&&!m.my?'plain':p[4]||(p[2]==='b'?pk:p[3]?'plain':p2nd(i)));pic(x,p);if(m[1]==='말랑 낙서단'&&!swOf(p[2])&&tex!=='line')handLine(x,p[0],r);if(SOFT[m[1]]&&!swOf(p[2])&&!p[5]&&tex!=='line'){handLine(x,p[0],r,'#6b4c47',1.9)}});
 }
 if(m.my)return c;cache.set(key,c);let area=0;for(const v of cache.values())area+=v.width*v.height;for(const[k,v]of cache){if(area<22e6)break;if(k===key)break;area-=v.width*v.height;cache.delete(k)}
 return c}

// ---------- 숫자 자리 ----------
const fills=new Map();
function fillSpots(id,n){ // 모양을 따라 n개 채우기
 const key=id+n;if(!M[id].my&&fills.has(key))return fills.get(key);
 const m=M[id],bs=m[3].filter(p=>p[2]==='b').map(p=>path(p[0])),k=m[4],in1=(x,y)=>bs.some(b=>probe.isPointInPath(b,x,y));
 const tr=d=>{const r=d*.43,o=[];let row=0;for(let y=r;y<120-r;y+=d*.95,row++){const xs=[];for(let x=r;x<120-r;x+=1){if((!k||x+r<k[0]||x-r>k[0]+k[2]||y+r<k[1]||y-r>k[1]+k[3])&&in1(x,y)&&in1(x-r,y)&&in1(x+r,y)&&in1(x-r*.7,y-r*.7)&&in1(x+r*.7,y-r*.7)&&in1(x-r*.7,y+r*.7)&&in1(x+r*.7,y+r*.7))xs.push(x)}
   let i=0;while(i<xs.length){let j=i;while(j+1<xs.length&&xs[j+1]===xs[j]+1)j++;const w=xs[j]-xs[i],q=Math.floor(w/d)+1,g=(w-(q-1)*d)/2;for(let a=0;a<q;a++)o.push([xs[i]+g+a*d,y]);i=j+1}for(let q=o.length-1;q>0;q--)if(o[q][1]===o[q-1][1]&&o[q][0]-o[q-1][0]<d*.96)o.splice(q,1)}return o};
 let d=17,o=tr(d);while(o.length<n&&d>6){d-=.35;o=tr(d)}
 const res=o.length<n?null:{d:d*.94,p:o.slice(0,n)};fills.set(key,res);return res}
const NF={sans:['Arimo','또렷'],round:['Fredoka','동글숫자'],jua:['Jua','동글'],gaegu:['Gaegu','손글씨'],melody:['Hi Melody','또박또박'],cute:['Cute Font','꼬마'],dohyeon:['Do Hyeon','단단'],pen:['Nanum Pen Script','펜글씨'],gowun:['Gowun Dodum','단정'],pixel:['DungGeunMo','픽셀']};
const FS={sans:.98,round:1.06,gaegu:1.12,melody:1.16,cute:1.42,pen:1.3,pixel:1.02};
const font=(k,px)=>`${NF[k][2]||400} ${(px*(FS[k]||1)).toFixed(2)}px "${NF[k][0]}","Jua","Apple SD Gothic Neo","Malgun Gothic",sans-serif`;
const WD=['일','월','화','수','목','금','토'];
const EV={heart:['하트','#cf2038'],star:['별','#ffc52e'],cake:['케이크','#ff9fc0'],clover:['클로버','#6fbf5f']};
const evPath={heart:()=>'M0 .95C-.9 .3 -1.15 -.1 -1.12 -.45C-1.1 -1 -.4 -1.15 0 -.55C.4 -1.15 1.1 -1 1.12 -.45C1.15 -.1 .9 .3 0 .95Z',star:()=>star(0,.05,1.3,.72,5,0,.3),cake:()=>'M-1 -.35Q-1 -.6 -.75 -.6H-.14V-1.15H.14V-.6H.75Q1 -.6 1 -.35V.7Q1 .95 .75 .95H-.75Q-1 .95 -1 .7Z',clover:()=>pol(0,0,1.22,4,.34,.12,45)};
const ds=(s,y,m,d)=>{const w=new Date(y,m-1,d).getDay(),h=s.hol&&HOL[y]&&HOL[y][m+'-'+d];return{w,h,red:s.sun&&w===0||!!h,blue:s.sat&&w===6&&!h}};
const hex=([h,s,l])=>{s/=100;l/=100;const f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const deep=(c,bg)=>{let[h,s,l]=hsl(c);if(l>84){h=18;s=26;l=66}else if((h<14||h>335)&&l>66)return'#b0668a';return bg==='night'||bg==='black'?c:hex([h,Math.min(62,s*1.02+4),Math.min(56,l*.72)])};
const NC={white:['하양','#fffefb'],clear:['투명','rgba(255,255,255,.45)'],black:['검정','#26242a'],pink:['분홍','#f4608f'],yellow:['노랑','#ffd95a'],sky:['하늘','#a9d8f3'],semi:['반투명','rgba(255,255,255,.8)'],past:['달마다 파스텔',''],own:['직접 고르기',''],match:['달마다 맞춤',''],mix:['알록달록','']};
const NS={circle:['동그라미'],heart:['하트'],flower:['꽃'],square:['네모'],none:['숫자만'],blank:['빈칸만']};
let dpos=[],TBX=null,CPG='y';
// 날짜 숫자 뒤에 깔린 스티커
const under=(s,pg,m,d)=>(s.stk||[]).find(o=>onPg(s,o,pg)&&o.at&&o.at[0]===m&&o.at[1]===d&&!o.dx&&!o.dy);
function sticker(x,X,Y,r,d,s,info,ev,over){
 {const T=x.getTransform();dpos.push([over.m,d,T.a*X+T.c*Y+T.e,T.b*X+T.d*Y+T.f,r*Math.hypot(T.a,T.b)])}
 const sp=s.num;let bg=NC[s.nc][1],tcol=s.ink;
 if(s.nc==='match'){let[h,q,l]=hsl(over.c||'#8b73cc');if(l>84&&h<70){h=22;q=50;l=72}else if(h>36&&h<64)h=33;if(s.lbm)bg=deep(over.c||'#8b73cc');else bg=hex([h,Math.min(q*1.05,78),Math.min(l*.62,40)])}
 if(s.nc==='mix')bg=palOf(s)[(d*7+over.m)%palOf(s).length];
 if(s.nc==='past')bg=['#d9c8f2','#bfe6da','#fbeaa2','#c6def5','#f7cbd9','#d9eab2'][(over.m*5+s.seed)%6];if(s.nc==='own')bg=s.ncc;if(s.nm[over.m])bg=s.nm[over.m];
 const clr=(s.nc==='clear'||s.nc==='semi')&&!s.nm[over.m],lum=clr?90:hsl(bg)[2],pale=clr||s.nc==='past'||lum>84||sp==='none'||sp==='blank',hc=s.nhc||'#d42434';
 if(pale)tcol=info.red?hc:info.blue?'#2f6fd0':s.ntc||s.ink;
 else if(info.red||info.blue){const f=info.red?(s.nhc||'#cf2236'):'#2f6fd0',a=hsl(f),b=hsl(bg),q=Math.abs(a[0]-b[0]);if(b[1]>45&&Math.min(q,360-q)<14&&Math.abs(a[2]-b[2])<14){bg='#fffefb';tcol=f}else{bg=f;tcol=a[2]>70?'#33201f':'#fff'}}
 else tcol=s.ntc||(lum>=65?'#33201f':'#fffdf6');
 x.save();x.translate(X,Y);x.rotate((over.r()-.5)*.16*s.tilt);
 const sh=()=>{if(!clr){x.shadowColor='rgba(60,35,30,.22)';x.shadowBlur=r*.14;x.shadowOffsetY=r*.07}};
 let dy=0;
 const un=under(s,CPG,over.m,d);if(un){const T=x.getTransform(),k=Math.min(x.canvas.width,x.canvas.height)*fitAt(un,x.canvas.width,x.canvas.height).z/Math.hypot(T.a,T.b);x.save();x.rotate(un.a||0);bit(x,un.k,k,un.c||'',un.p||'dot',s);x.restore();tcol=info.red?hc:info.blue?'#2f6fd0':'#2a2226'}
 else if(ev){x.save();x.scale(r*1.16,r*1.16);sh();x.fillStyle=EV[ev.i][1];x.fill(path(evPath[ev.i]()));x.restore();tcol=ev.i==='star'||ev.i==='cake'?'#4a2a2a':'#fff';dy=ev.i==='cake'?r*.2:ev.i==='heart'?-r*.1:0}
 else if(sp!=='none'){sh();x.fillStyle=bg;if(sp==='heart'||sp==='flower'){x.save();x.scale(r*1.14,r*1.14);x.fill(path(sp==='heart'?evPath.heart():pol(0,0,1,6,.7)));x.restore();if(sp==='heart')dy=-r*.1}else if(sp==='square')x.fillRect(-r*.92,-r*.88,r*1.84,r*1.76);else{x.beginPath();x.arc(0,0,r,0,7);x.fill()}}
 x.shadowColor='transparent';
 if(sp!=='blank'){x.font=font(s.nf,r*1.16);x.textAlign='center';x.textBaseline='alphabetic';const q=x.measureText('8'),b=(q.actualBoundingBoxAscent-q.actualBoundingBoxDescent)/2;
  if(un){x.lineJoin='round';x.lineWidth=r*.42;x.strokeStyle='rgba(255,255,255,.95)';x.strokeText(d,0,b)}else if(sp==='none'&&!ev&&s.halo){x.lineJoin='round';x.lineWidth=r*.34;x.strokeStyle='rgba(255,255,255,.78)';x.strokeText(d,0,b)}
  x.fillStyle=tcol;x.fillText(d,0,b+dy)}
 x.restore()}
const bodyOf=(s,m)=>colOf(s,m)||M[s.pick[m-1]][3].find(p=>p[2]==='b')[1];
const FULLM=['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'],ltxt=(m,s)=>s.lang==='full'?FULLM[m-1]:mname(m,s)||m+'월';
function numbers(x,id,sz,y,m,s,wd,noFill){ // 원점 = 오브제 왼쪽 위
 const n=new Date(y,m,0).getDate(),u=sz/120,over={r:rnd(y*31+m),m,c:bodyOf(s,m)},evs=s.events.filter(e=>e.m===m);
 const g0=M[id][2],hf=!s.face&&M[id][3].some(p=>p[3]),vz=VT(M[id]),g1=hf?[g0[0],g0[1]+1,g0[2],g0[3]+9]:g0,g=[60+(g1[0]-60)*vz,119+(g1[1]-119)*vz,g1[2]*vz,g1[3]*vz],first=(new Date(y,m-1,1).getDay()-s.start+7)%7;let sp=s.arr==='shape'?fillSpots(id,n):null,rad;
 if(!sp){const rows=Math.ceil((first+n)/7),li=s.lin?1.1:0,hr=(wd?.8:0)+li,T=rows+hr,cw=g[2]/7,ch=Math.min(cw*1.08,g[3]*1.1/T),y0=g[1]+Math.max(0,(g[3]-ch*T)/2);rad=Math.min(cw,ch)*.47;
  const wdf=()=>{x.textAlign='center';x.font=font(s.nf,cw*u*.62);for(let i=0;i<7;i++){const w=(i+s.start)%7,X=(g[0]+cw*(i+.5))*u,Y=(y0+ch*(li+.62))*u,t=s.lang==='en'||s.lang==='full'?'SMTWTFS'[w]:WD[w];x.lineJoin='round';x.lineWidth=cw*u*.2;x.strokeStyle='rgba(255,255,255,.75)';if(s.halo)x.strokeText(t,X,Y);x.fillStyle=w===0&&s.sun?'#e02f3c':w===6&&s.sat?'#2f6fd0':'#3a3033';x.fillText(t,X,Y)}}
  sp={w:()=>{if(wd)wdf();if(li){x.textAlign='center';x.fillStyle=s.ink;x.font=font(s.lf,ch*1.12*u);x.fillText(ltxt(m,s),(g[0]+g[2]/2)*u,(y0+ch*.86)*u)}},p:[...Array(n)].map((_,i)=>{const k=first+i;return[g[0]+cw*(k%7+.5),y0+ch*(hr+(k/7|0)+.5)]})}
 }else rad=sp.d*.5;
 const G=s.ng[m]||{};x.save();if(G.x||G.y||G.z||G.a){const X=(g[0]+g[2]/2)*u,Y=(g[1]+g[3]/2)*u;x.translate(X+(G.x||0)*u,Y+(G.y||0)*u);x.rotate((G.a||0)*Math.PI/180);x.scale(1+(G.z||0)/100,1+(G.z||0)/100);x.translate(-X,-Y)}if(sp.w)sp.w();
 sp.p.forEach((p,i)=>{const j=s.tilt*.35;sticker(x,(p[0]+(over.r()-.5)*j)*u,(p[1]+(over.r()-.5)*j)*u,rad*u*s.nsize,i+1,s,ds(s,y,m,i+1),evs.find(e=>e.d===i+1),over)});x.restore()}

// ---------- 배경·글자·꾸미기 ----------
const BGN={ // 계절 배경: [이름, 바탕, 조각 모양들, 조각 색들, 크기, 간격, 진하기]
 snowy:['눈송이','#dfeaf4',['flake','dot'],['#ffffff'],1.5,9,.95],heartb:['작은 하트','#fde4ea',['heart'],['#f6b3c4','#f9c9d5'],1.25,8.5,.75],sprout:['새싹','#eaf4dc',['leaf'],['#b4d69a','#cbe3b3'],1.7,9,.8],petal:['벚꽃잎','#fff0f3',['petal','flower'],['#f7bccd','#fad2de'],1.6,9,.8],sunny:['햇살 도트','#fff3cb',['dot'],['#fbdc86','#ffffff'],1.5,7,.8],rainy:['빗방울','#dbe6ee',['drop'],['#a9c8df','#c2d8e8'],1.5,8,.8],cloudb:['뭉게구름','#cfe8f6',['cloud'],['#ffffff'],3.2,17,.9],maple:['낙엽','#f8ead0',['leaf','mapl'],['#eab27a','#e3946b','#e9c46f'],1.9,10,.65],starry:['별 밤','#2b3566',['star','dot'],['#f3d06a','#8f9ad0'],1.25,10,.75],hallob:['할로윈 밤','#43355f',['star','moonb'],['#e8954a','#7a68a3'],1.5,10,.7],xpine:['눈 오는 숲','#2f6350',['pine','dot'],['#4b8069','#e9f1ea'],1.9,10,.75],confb:['색종이 조각','#fffaf0',['conf'],['#f5a9c0','#f3c53c','#8fc7ee','#a8d79a'],1.3,8,.7]};
const BG={wave:['물결','#c5e6f0'],stripe:['줄무늬','#fff8e6'],plaid:['포근한 체크','#f5e6d0'],...Object.fromEntries(Object.entries(BGN).map(([k,v])=>[k,[v[0],v[1]]])),white:['도화지','#f7f4ec'],snow:['흰 종이','#fffefb'],milk:['우유 종이','#fbf5ea'],cream:['크림','#fff0d2'],pink:['분홍','#ffe3e8'],sky:['하늘','#dcf0fa'],mint:['민트','#dcf3e6'],lilac:['연보라','#ebe3f7'],kraft:['크라프트','#d8b68c'],gging:['연두 체크','#fbfbf0'],navy:['교복 남색','#2b3b63'],xgreen:['진초록','#2f6350'],hviol:['밤보라','#3c2f55'],hred:['다홍','#b33a3a'],hanji:['한지','#f1e4c8'],sea:['바다','#bfe4ef'],butter:['버터','#fbe7ab'],pinkd:['진분홍','#f3b9c6'],rging:['빨간 체크','#fffaf4'],lila:['라일락','#bba9da'],grayb:['블루그레이','#ccd8e3'],night:['밤하늘','#27325a'],black:['검정 종이','#2c2a2e'],grid:['모눈','#fffefb'],dots:['도트','#fff0f3'],check:['체크','#fffaf0']};
function bgBit(x,k){ // 반지름 1짜리 작은 종이 조각
 const F=p=>x.fill(path(p));x.lineCap='round';
 if(k==='dot'){x.beginPath();x.arc(0,0,1,0,7);x.fill()}else if(k==='heart')F(evPath.heart());else if(k==='star')F(star(0,0,1.15,.6,5,0,.3));else if(k==='flower')F(pol(0,0,1,5,.42,.13));
 else if(k==='petal')F('M0 -1C.9 -.6 .8 .6 0 1C-.8 .6 -.9 -.6 0 -1Z');else if(k==='leaf')F('M-1.1 0C-.5 -.8 .5 -.8 1.1 0C.5 .8 -.5 .8 -1.1 0Z');else if(k==='mapl')F('M0 -1.2L.3 -.5L1 -.75L.75 -.1L1.15 .2L.35 .45L.1 1.2L-.1 1.2L-.35 .45L-1.15 .2L-.75 -.1L-1 -.75L-.3 -.5Z');
 else if(k==='drop')F('M0 -1.2C.5 -.4 .8 0 .8 .4A.8 .8 0 0 1 -.8 .4C-.8 0 -.5 -.4 0 -1.2Z');else if(k==='cloud')F('M-1.1 .5C-1.6 .4 -1.5 -.35 -.9 -.3C-.8 -.95 .1 -1 .35 -.5C.9 -.75 1.3 -.3 1.1 .05C1.5 .2 1.3 .55 1 .5Z');
 else if(k==='pine')F('M0 -1.3L.7 -.3H.4L1 .7H.18V1.15H-.18V.7H-1L-.4 -.3H-.7Z');else if(k==='moonb')F('M.5 -1A1.1 1.1 0 1 0 .5 1A.9 .9 0 1 1 .5 -1Z');else if(k==='conf')x.fillRect(-.9,-.32,1.8,.64);
 else if(k==='flake'){x.lineWidth=.2;x.beginPath();for(let i=0;i<3;i++){const a=i*Math.PI/3,c=Math.cos(a),n=Math.sin(a);x.moveTo(-c,-n);x.lineTo(c,n);for(const q of[1,-1])for(const e of[.5,-.5]){x.moveTo(c*.55*q,n*.55*q);x.lineTo(c*.9*q-n*e*.5,n*.9*q+c*e*.5)}}x.stroke()}}
function background(x,W,H,s){
 if(PAD){const b=PAD;PAD=null;x.save();x.translate(-b[0],-b[1]);background(x,b[4],b[5],s);x.restore();PAD=b;return}
 const u=Math.min(W,H)/100;x.fillStyle=BG[s.bg][1];x.fillRect(0,0,W,H);
 const N=BGN[s.bg];if(N){const r=rnd(hash(s.bg)),g=N[5]*u;let row=0;x.save();x.globalAlpha=N[6];for(let Y=g*.4;Y<H+g;Y+=g*.86,row++)for(let X=(row%2)*g/2+g*.25;X<W+g;X+=g){const k=N[2][r()*N[2].length|0],z=N[4]*u*(k==='dot'?.45:.8+r()*.4);x.save();x.translate(X+(r()-.5)*g*.3,Y+(r()-.5)*g*.3);x.rotate(k==='cloud'||k==='pine'||k==='drop'?(r()-.5)*.2:r()*6.28);x.scale(z,z);x.fillStyle=x.strokeStyle=N[3][r()*N[3].length|0];bgBit(x,k);x.restore()}x.restore()}
 if(s.bg==='wave'){x.strokeStyle='#eef9fc';x.lineWidth=u*.55;x.lineCap='round';const a=u*5;for(let j=0,o=0;j<H+a;j+=u*4.6,o++){x.beginPath();for(let i=-a+(o%2)*a/2;i<W+a;i+=a)x.arc(i+a/2,j,a/2,Math.PI*.12,Math.PI*.88);x.globalAlpha=.8;for(let i=-a+(o%2)*a/2;i<W+a;i+=a){x.beginPath();x.arc(i+a/2,j,a*.46,Math.PI*.15,Math.PI*.85);x.stroke()}}x.globalAlpha=1}
 if(s.bg==='stripe'){x.fillStyle='rgba(247,200,110,.3)';for(let i=0;i<W;i+=u*6)x.fillRect(i,0,u*3,H)}
 if(s.bg==='plaid'){x.fillStyle='rgba(205,140,90,.17)';for(let i=0;i<W;i+=u*13)x.fillRect(i,0,u*5,H);for(let i=0;i<H;i+=u*13)x.fillRect(0,i,W,u*5);x.fillStyle='rgba(190,90,80,.28)';for(let i=u*8.6;i<W;i+=u*13)x.fillRect(i,0,u*.5,H);for(let i=u*8.6;i<H;i+=u*13)x.fillRect(0,i,W,u*.5)}
 if(s.bg==='grid'){x.strokeStyle='rgba(90,150,190,.26)';x.lineWidth=u*.12;x.beginPath();for(let i=u*2;i<W;i+=u*4){x.moveTo(i,0);x.lineTo(i,H)}for(let i=u*2;i<H;i+=u*4){x.moveTo(0,i);x.lineTo(W,i)}x.stroke()}
 if(s.bg==='dots'){x.fillStyle='rgba(240,120,145,.28)';for(let j=0,o=0;j<H+u*3;j+=u*3,o++)for(let i=(o%2)*u*3;i<W+u*3;i+=u*6){x.beginPath();x.arc(i,j,u*.55,0,7);x.fill()}}
 if(s.bg==='rging'||s.bg==='gging'){x.fillStyle=s.bg==='gging'?'rgba(120,185,90,.26)':'rgba(222,70,80,.2)';for(let i=0;i<W;i+=u*7)x.fillRect(i,0,u*3.5,H);for(let i=0;i<H;i+=u*7)x.fillRect(0,i,W,u*3.5)}
 if(s.bg==='check'){x.fillStyle='rgba(245,150,110,.15)';for(let i=0;i<W;i+=u*8)x.fillRect(i,0,u*4,H);for(let i=0;i<H;i+=u*8)x.fillRect(0,i,W,u*4)}
 if(0){x.strokeStyle='rgba(90,150,190,.36)';x.lineWidth=u*.14;x.beginPath();for(let i=u*8;i<H;i+=u*5){x.moveTo(0,i);x.lineTo(W,i)}x.stroke();x.strokeStyle='rgba(235,100,110,.42)';x.beginPath();x.moveTo(u*6,0);x.lineTo(u*6,H);x.stroke()}
 if(s.bg==='night'){const r=rnd(3);x.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<120;i++){x.beginPath();x.arc(r()*W,r()*H,u*(.08+r()*.2),0,7);x.fill()}}
 if(s.texAll!=='line'){x.save();x.scale(u/2.2,u/2.2);grainFill(x,.42,s.bg==='kraft'?1:.36,[0,0,W/u*2.2,H/u*2.2]);x.restore()}}
const dark=s=>['night','black','xgreen','hviol','hred','navy','starry','hallob','xpine'].includes(s.bg);
const CUT=['#f58aa0','#8f7fc9','#f3a03f','#5fa8d8','#6db565','#e5574f','#e6b52c'];
const LP=['dot','flor','ging','strip','leo','daisy','heart','big','conf'];
// 글자 하나씩 무늬 색종이로 오려 붙이기
function cutGlyph(x,c,px,k,s,colr,pk){ // 가운데 (0,0)
 const col=hsl(colr),q=x.measureText('2'),b=(q.actualBoundingBoxAscent-q.actualBoundingBoxDescent)/2,w=x.measureText(c).width;x.lineJoin='round';
 if(s.texAll==='line'){x.strokeStyle='#3a3336';x.lineWidth=px*.12;x.strokeText(c,-w/2,b);x.fillStyle='#fff';x.fillText(c,-w/2,b);return}
 x.save();x.shadowColor='rgba(60,35,30,.28)';x.shadowBlur=px*.03;x.shadowOffsetY=px*.012;x.strokeStyle=x.fillStyle=css(col);x.lineWidth=px*(/[가-힣]/.test(c)?.012:.05);x.strokeText(c,-w/2,b);x.restore();
 const u=px/42;let f=css(col);if(pk!=='plain'&&pk!=='solid'){const t=patTile(pk,col,u),p=x.createPattern(t,'repeat');p.setTransform(new DOMMatrix().translate(k*3,k*5).scale(TILE[pk]*u/t.width));f=p}
 x.fillStyle=x.strokeStyle=f;x.lineWidth=px*(/[가-힣]/.test(c)?.012:.05);x.strokeText(c,-w/2,b);x.fillText(c,-w/2,b)}
// 배경과 충분히 구별되는 색만. 모자라면 진하게(어두운 배경이면 밝게) 바꿔 쓴다. 완성 세트에만 적용
const rgbOf=c=>{const h=hex(hsl(c));return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))},far=(a,b)=>{const p=rgbOf(a),q=rgbOf(b),l=v=>v[0]*.3+v[1]*.59+v[2]*.11;return Math.abs(l(p)-l(q))*1.5+Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])*.45};
const seen=(s,P)=>{if(!Object.keys(s.mbg||{}).length||!BG[s.bg])return P;const b=BG[s.bg][1],dk=dark(s),key=s.bg+P.join();if(seen.c.has(key))return seen.c.get(key);const o=[];for(const c of P){let q=c,i=0;while(far(q,b)<92&&i++<9){const[h,t,l]=hsl(q);q=hex([h,dk?t:Math.min(70,t+3),dk?Math.min(92,l+6):Math.max(20,l-6)])}if(!o.includes(q))o.push(q)}seen.c.set(key,o);return o};seen.c=new Map();
const palOf=s=>PALS[s.pal][1]||(s.mix==='cute'?['#ff8fab','#ffb04f','#6fc9b4','#7db4ee','#b39ae6','#f7c948','#ff8a7a','#8ccb74']:PALS.bold[1]);
const lpOf=s=>s.mix==='plain'?['plain']:s.mix==='glitter'?['glit']:s.mix==='shop'?['dd','st','dd','daisy','dd']:s.mix==='garden'?['daisy','dd','flor','heart']:s.mix==='mocha'?['st','plain','st','dd']:s.mix==='accent'?['dot','plain']:s.mix==='cute'?['dot','plain','ging','heart','plain','daisy']:LP;
function letters(x,t,cx,cy,w,h,s,style,k0=0,fk=s.tf||s.lf){ // 한 줄 글자, 폭 w 안에 맞춤. 실제 폭 반환
 let px=h;x.save();x.textAlign='left';x.textBaseline='alphabetic';x.font=font(fk,px);const ls=style==='tile'?.34:style==='cut'?(s.dense?-.015:.12):.02,tw=()=>[...t].reduce((a,c)=>a+x.measureText(c).width+px*ls,0);let W0=tw();if(W0>w){px*=w/W0;x.font=font(fk,px);W0=tw()}
 const q=x.measureText('2'),b=(q.actualBoundingBoxAscent-q.actualBoundingBoxDescent)/2,r=rnd(hash(t)+k0*7+s.seed),P0=seen(s,palOf(s)),L=lpOf(s);let X=cx-W0/2,i=0;x.lineJoin='round';
 for(const c of t){const cw=x.measureText(c).width,a=(r()-.5)*.2*s.tilt,v=r(),v2=r();x.save();x.translate(X+cw/2+px*ls/2,cy+(v-.5)*px*.06*s.tilt);x.rotate(a);let co0=P0[(i*3+k0+s.seed)%P0.length];const PD=dark(s)?P0.filter(c=>hsl(c)[2]>42):P0,co=PD.length&&!PD.includes(co0)?PD[(i*3+k0+s.seed)%PD.length]:co0,pk=L[(i+k0*2+s.seed)%L.length];
  if(c!==' '){if(style==='cut'&&s.ostar&&c==='0'&&(s.osn===undefined||i<s.osn)){x.scale(1.12,1.12);bit(x,'star',px*.44,co,pk,s)}else if(style==='cut')cutGlyph(x,c,px,i+k0,s,co,pk);
  if(style==='tile'){const bw=cw+px*.3,bh=px*1.22,kd=(i+k0)%4,bg=kd===0?'#2c2a2e':kd===1?'#fffefb':co;x.save();x.shadowColor='rgba(60,35,30,.3)';x.shadowBlur=px*.05;x.shadowOffsetY=px*.02;x.fillStyle=bg;x.beginPath();x.moveTo(-bw/2-v*px*.05,-bh/2+v2*px*.06);x.lineTo(bw/2,-bh/2-v*px*.05);x.lineTo(bw/2+v2*px*.05,bh/2);x.lineTo(-bw/2,bh/2-v*px*.05);x.closePath();x.fill();x.restore();if(kd===3&&s.mix!=='plain'){x.save();x.clip();const u=px/42;x.scale(u,u);patFill(x,'strip',hsl(bg),u,[-60,-60,120,120]);x.restore()}x.fillStyle=kd===1||kd===3&&0?'#2c2a2e':hsl(bg)[2]>66?'#2c2a2e':'#fffefb';if(kd===3){x.strokeStyle='#2c2a2e';x.lineWidth=px*.16;x.strokeText(c,-cw/2,b);x.fillStyle='#fffefb'}x.fillText(c,-cw/2,b)}
  if(style==='marker'){x.strokeStyle='#2d2427';x.lineWidth=px*.15;x.strokeText(c,-cw/2,b);x.fillStyle=s.texAll==='line'?'#fff':P0[0];x.fillText(c,-cw/2,b)}
  if(style==='plain'){x.fillStyle=dark(s)?'#fff8e8':s.ink;x.fillText(c,-cw/2,b)}}
  x.restore();X+=cw+px*ls;if(c!==' ')i++}
 x.restore();return W0}
const ORN1=['heart','star','bow','clover','daisy'],inkC=(c,s)=>{const b=BG[s.bg][1],dk=dark(s);let q=c,i=0;while(far(q,b)<108&&i++<10){const[h,t,l]=hsl(q);q=hex([h,t,dk?Math.min(92,l+5):Math.max(26,l-5)])}return q};
function title(x,t,cx,cy,w,h,s,k0=0){if(!t||s.ts==='none')return;/* 0 = 제목 왼쪽, 1 = 오른쪽 */const o=[0,1].filter(i=>M[s.orn[i]]);if(!o.length)return letters(x,t,cx,cy,w,h,s,s.ts,k0);
 // 글자가 실제로 그려질 크기를 먼저 재고, 장식을 글자 높이에 맞춘다
 const ls=s.ts==='tile'?.34:s.ts==='cut'?(s.dense?-.015:.12):.02,side=Math.min(h*.9,w*.13)*o.length*1.2,fit=W=>{x.save();x.font=font(s.tf||s.lf,h);const a=[...t].reduce((q,c)=>q+x.measureText(c).width+h*ls,0);x.restore();return a>W?h*W/a:h},px=fit(w-side),oz=px*.9;if(o.length===1)cx+=(o[0]?-1:1)*oz*.53;const W0=letters(x,t,cx,cy,w-side,h,s,s.ts,k0),P0=s.fcs||palOf(s),L=lpOf(s);
 o.forEach(i=>{const k=s.orn[i],a=(i?1:-1)*(W0/2+oz*.56);x.save();x.translate(cx+a,cy);x.rotate((i?.08:-.08)*s.tilt);const c=ORN1.includes(k)?inkC(P0[(s.fcs?i:s.seed+i*3)%P0.length],s):'',y=oz*.05;x.drawImage(motif(k,oz,s.texAll,'orig',c,L[(s.seed+i)%L.length],0),-oz*.75,-oz*.75-y,oz*1.5,oz*1.5);x.restore()});return W0+oz*1.05*o.length}
const EN=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const mname=(m,s)=>s.lang==='none'?'':s.lang==='full'?FULLM[m-1]:s.lang==='en'?EN[m-1]:s.lang==='hanja'?m+'月':s.lang==='num'?''+m:m+'월';
function label(x,t,X,Y,px,s,m){ // 가운데 기준
 if(s.lpen){x.save();x.translate(X+px*.55,Y+px*.35);x.rotate(((m*37%10)/10-.6)*.22);x.font=font('gaegu',px*1.25);x.textAlign='center';x.textBaseline='middle';x.fillStyle=x.strokeStyle=dark(s)?'#fff8e8':'#1f1b1c';x.lineWidth=px*.05;x.lineJoin='round';x.strokeText(t,0,0);x.fillText(t,0,0);x.restore();return}
 const P0=seen(s,palOf(s)),L=lpOf(s);let ci=(m*3+s.seed)%P0.length;const bc=colOf(s,m)||M[s.pick[m-1]][3].find(p=>p[2]==='b')[1];for(let k=0;k<P0.length&&(P0[ci]===bc||(dark(s)?hsl(P0[ci])[2]<36:hsl(P0[ci])[2]>79));k++)ci=(ci+1)%P0.length;
 const LC=s.lbm?deep(bc,s.bg):P0[ci],LK2=s.lbm?'plain':L[(m+s.seed)%L.length];x.save();x.translate(X,Y);x.rotate(((m*37%10)/10-.62)*.26*s.tilt);x.font=font(s.lf,px);x.textAlign='left';x.textBaseline='alphabetic';
 const st=s.ts==='none'||s.ts==='tile'?'cut':s.ts,w=x.measureText(t).width;let q=-w/2;if(w>px*2.1){x.scale(px*2.1/w,px*2.1/w)}
 if(st==='cut')for(const c of t){const cw=x.measureText(c).width;x.save();x.translate(q+cw/2,0);cutGlyph(x,c,px,m,s,LC,LK2);x.restore();q+=cw+px*.03}
 else{const e=x.measureText('2'),b=(e.actualBoundingBoxAscent-e.actualBoundingBoxDescent)/2;x.lineJoin='round';x.lineWidth=px*.2;x.strokeStyle=st==='marker'?'#2d2427':dark(s)?BG[s.bg][1]:'#fffefb';x.strokeText(t,-w/2,b);x.fillStyle=st==='marker'?P0[ci]:dark(s)?'#fff8e8':s.ink;x.fillText(t,-w/2,b)}
 x.restore()}
const DECO={mix:['섞어서',['heart','star','spark','clover','flower','cherry','bow']],heart:['하트',['heart']],star:['별·반짝',['star','spark']],flower:['꽃·클로버',['flower','clover']],button:['단추',['button']]};
const BIT={heart:['하트','#e2508a'],star:['별','#f2c244'],spark:['반짝','#f2c244'],flower:['꽃','#f58aa8'],clover:['클로버','#4a9a5c'],button:['단추','#5b9fe0'],dot:['동그라미','#f2c244'],tape:['마스킹테이프','#f58aa8'],smile:['스마일','#f2c244']};
const bitPath={heart:evPath.heart,star:evPath.star,clover:evPath.clover,spark:()=>'M0 -1.25Q.12 -.16 .95 0Q.12 .16 0 1.25Q-.12 .16 -.95 0Q-.12 -.16 0 -1.25Z',flower:()=>pol(0,0,1.15,6,.5),dot:()=>C(0,0,1),button:()=>C(0,0,1),smile:()=>C(0,0,1),tape:()=>'M-2 -.3L-1.93 -.2L-2 -.1L-1.93 0L-2 .1L-1.93 .2L-2 .3H2L1.93 .2L2 .1L1.93 0L2 -.1L1.93 -.2L2 -.3Z'};
function bit(x,k,r,c,pk,s){ // 무늬 조각. r = 반지름
 if(M[k]){const z=r*2.4;x.drawImage(motif(k,z,s.texAll,'orig',c,pk,1,null,M[k][1]==='손오림'?1:0),-z*.75,-z*.75,z*1.5,z*1.5);return}
 const p=path(bitPath[k]()),h=hsl(c),ln=s.texAll==='line';x.save();x.scale(r,r);
 if(ln){x.fillStyle='#fff';x.fill(p);x.strokeStyle='#3a3336';x.lineWidth=.12;x.lineJoin='round';x.stroke(p)}
 else{x.save();x.shadowColor='rgba(60,35,30,.25)';x.shadowBlur=r*.08;x.shadowOffsetY=r*.04;x.fillStyle=c;x.globalAlpha=k==='tape'?.86:1;x.fill(p);x.restore();x.save();x.clip(p);if(k==='tape')x.globalAlpha=.8;const u=r/11;x.scale(1/11,1/11);patFill(x,pk,h,u,[-30,-30,60,60]);grainFill(x,.22,.5,[-30,-30,60,60]);x.restore()}
 if(k==='flower'){x.fillStyle=h[0]>35&&h[0]<60?'#fff':'#f7d24a';x.beginPath();x.arc(0,0,.4,0,7);x.fill()}
 if(k==='button'){x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.12;x.beginPath();x.arc(0,0,.75,0,7);x.stroke();x.fillStyle='rgba(50,30,30,.7)';for(const q of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.beginPath();x.arc(q[0]*.24,q[1]*.24,.12,0,7);x.fill()}}
 if(k==='smile'){x.fillStyle=x.strokeStyle='#3a2a2c';x.beginPath();x.arc(-.33,-.15,.11,0,7);x.fill();x.beginPath();x.arc(.33,-.15,.11,0,7);x.fill();x.lineWidth=.11;x.lineCap='round';x.beginPath();x.arc(0,.08,.4,.4,2.74);x.stroke()}
 x.restore()}
function deco(x,W,H,s,avoid){
 if(!s.dn)return;const r=rnd(s.seed*977+13),u=Math.min(W,H)/100,n=[0,9,22,48][s.dn],ks=DECO[s.dk][1],put=[],P0=palOf(s),L=lpOf(s);
 for(let t=0;t<n*70&&put.length<n;t++){const R0=u*(1.5+r()*(s.dn>2?1:1.7))*(t>n*35?.62:1),X=r()*(W-5*u)+2.5*u,Y=r()*(H-5*u)+2.5*u;if(avoid.some(a=>X+R0*.7>a[0]&&X-R0*.7<a[0]+a[2]&&Y+R0*.7>a[1]&&Y-R0*.7<a[1]+a[3])||put.some(p=>Math.hypot(p[0]-X,p[1]-Y)<(p[2]+R0)*(s.dn<2?4:1.7)))continue;put.push([X,Y,R0]);
  x.save();x.translate(X,Y);x.rotate(r()*.9-.45);bit(x,ks[r()*ks.length|0],R0,P0[r()*P0.length|0],L[r()*L.length|0],s);x.restore()}}
// 날짜에 붙인 스티커는 그 날짜 숫자와 같은 비율로 커지고 작아진다. rr = 마지막으로 맞춘 숫자 반지름(가로·세로 비율)
const ATZ=1.04;
function fitAt(o,W,H){const p=o.at&&dpos.find(q=>q[0]===o.at[0]&&q[1]===o.at[1]);if(!p)return o;const rr=[p[4]/W,p[4]/H],r=Math.max(...rr),q={...o,rr,fz:2};if(Array.isArray(o.rr)&&o.rr[0]>0&&o.rr[1]>0){q.z=o.z*r/Math.max(...o.rr);q.dx=o.dx*rr[0]/o.rr[0];q.dy=o.dy*rr[1]/o.rr[1]}else if(o.z/r>1.6||o.z/r<.4)q.z=r*(o.dx||o.dy?.7:ATZ);/* 예전에 크게 붙은 것은 알맞은 크기로 한 번만 줄인다. 그 뒤 직접 키운 크기는 그대로 둔다 */if(o.fz!==2&&q.z/r>1.1)q.z=r*(q.dx||q.dy?.9:ATZ);q.x=p[2]/W+q.dx;q.y=p[3]/H+q.dy;return q}
function stickers(x,W,H,s,pg,live){for(const o0 of s.stk)if(onPg(s,o0,pg)){if(o0.at&&!o0.dx&&!o0.dy&&under(s,pg,...o0.at)===o0)continue;const o=live?fitAt(o0,W,H):o0,u=Math.min(W,H),ox=o.x,oy=o.y;x.save();x.translate(ox*W,oy*H);x.rotate(o.a||0);if(o.k==='text')letters(x,o.t,0,0,9e9,o.z*u,s,o.st,o.n||0,o.f);else if(o.k==='photo'){const im=PH.get(o.i),q=im?im.naturalHeight/im.naturalWidth:1,w=2*o.z*u,h=w*(o.fr==='circle'||o.fr==='heart'?1:o.fr==='pola'?q*.9+.18:q),S=slots.length;x.rotate(.028*s.tilt);photo(x,{...s,fcs:0,ph:{q:{i:o.i}}},'q',-w/2,-h/2,w,h,o.fr,0,1);slots.length=S}else bit(x,o.k,o.z*u,o.c,o.p,s);x.restore()}}
function tape(x,W,s){if(!s.tape)return;if(PAD){const b=PAD;PAD=null;x.save();x.translate(-b[0],0);tape(x,b[4],s);x.restore();PAD=b;return}const h=W*.028,P0=palOf(s),c=hsl(P0[(s.seed+2)%P0.length]),u=h/9;x.save();x.scale(u,u);x.fillStyle=css(c);x.fillRect(0,0,W/u,9);patFill(x,['ging','strip','dot','daisy'][s.seed%4],c,u,[0,0,W/u,9]);x.restore()}
// ---------- 한 장 그리기 ----------
let hits=[],PAD=null;
const texOf=(s,m)=>s.tex[m]||s.texAll,colOf=(s,m)=>s.pal==='real'&&!s.lock[m]&&!s.own[m]?'':s.col[m]||'',patOf=(s,m)=>s.pat[m]||'dot';
Object.defineProperty(M,'phcard',{enumerable:false,value:['사진 카드','사진 카드',[11,69,98,45],[['M5 4L60 2L116 5L118 60L115 117L60 118L4 116L2 60Z','#fbe7ab','b']]]});
function phCard(x,s,m,sz,nums,wd){const u=sz/120,P0=palOf(s),none=s.num==='none',c=none?'#fff8e6':tintOf(s,m)[0]||'#fbe7ab';x.drawImage(motif('phcard',sz,texOf(s,m)==='line'?'line':'paper','orig',c,none?'plain':patOf(s,m),0,null,1),-sz*.25,-sz*.25,sz*1.5,sz*1.5);
 const f=s.ph[m+'-mo'],im=PH.get(f.i),w=86*u,h=58*u,X=17*u,Y=8*u;x.save();x.shadowColor='rgba(60,35,30,.28)';x.shadowBlur=u*2;x.shadowOffsetY=u*.8;x.fillStyle='#fffefa';x.fillRect(X-2.4*u,Y-2.4*u,w+4.8*u,h+4.8*u);x.restore();x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();if(im)cover(x,im,X,Y,w,h,f);else{x.fillStyle='#e9e4da';x.fillRect(X,Y,w,h)}x.restore();if(nums)numbers(x,'phcard',sz,s.y,m,s,wd)}
function place(x,s,m,X,Y,sz,nums,wd){const r=rnd(m*91+7),id=s.pick[m-1];if(s.ph[m+'-mo']){x.save();x.translate(X+sz/2,Y+sz/2);x.rotate((r()-.5)*.1*s.tilt);x.scale(.97,.97);x.translate(-sz/2,-sz/2);phCard(x,s,m,sz,nums,wd);x.restore();return}x.save();x.translate(X+sz/2,Y+sz/2);x.rotate((r()-.5)*.1*s.tilt);x.translate(-sz/2,-sz/2);x.drawImage(motif(id,sz,texOf(s,m),s.tone+(s.mix==='plain'&&s.dense?'!':''),colOf(s,m),patOf(s,m),s.face,s.ph[m+'-in'],s.hand),-sz*.25,-sz*.25,sz*1.5,sz*1.5);if(nums)numbers(x,id,sz,s.y,m,s,wd);else if(s.lin){const g=M[id][2],v=VT(M[id]),t=ltxt(m,s),U=sz/120;let px=Math.min(g[3]*.5,26)*U;x.font=font(s.lf,px);const w=x.measureText(t).width,mw=g[2]*v*U;if(w>mw){px*=mw/w;x.font=font(s.lf,px)}x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=px*.2;x.strokeStyle='rgba(255,255,255,.85)';const X0=(60+(g[0]+g[2]/2-60)*v)*U,Y0=(119+(g[1]+g[3]/2-119)*v)*U;x.strokeText(t,X0,Y0);x.fillStyle=s.ink;x.fillText(t,X0,Y0)}x.restore()}
const bgOf=(s,m)=>isY12(s)?y12k(s,m).bg:BG[(s.mbg||{})[m]]?s.mbg[m]:s.bg;
// 제목은 정해진 자리에서 사용자가 옮긴 만큼 움직인다
function moved(x,s,key,cx,cy,bw,bh,W,H,fn){const t=(s.tp||{})[key]||{},X=cx+(t.x||0)*(PAD?PAD[4]:W),Y=cy+(t.y||0)*(PAD?PAD[5]:H),z=1+(t.z||0);x.save();x.translate(X,Y);x.scale(z,z);x.translate(-cx,-cy);const w=fn();x.restore();TBX=[X,Y,Math.min(bw,w||bw)*z/2,bh*z/2]}
function drawYear(x,W,H,s,size){
 s={...s,fcs:tintYear(s)};
 background(x,W,H,s);hits=[];const wd0=W>H*1.12,an=s.au?cntPh(s,'y'):0,np=an||{y2:2,y3:3,photo:1}[s.yl]||0,yp=np>0,big=!an&&s.yl==='photo',cols=an>6&&wd0?3:wd0||yp?4:3,rows=12/cols,phone=size.phone,mx=W*(phone?.03:.045),top=H*(phone?.22+(s.phy||0)/100:0)+(s.tape?W*.028:0),bot=H*(phone?.1:.02);
 const evl=s.evl&&s.events.length?Math.min(W,H)*.045:0,th=s.ts==='none'?H*.02:Math.min(W*.2,H*(cols===4?.17:.135)),pw=yp&&wd0?W*(big?.31:an>12?.46:an>6?.42:an>3?.34:an===1?.3:.27):0,ph0=yp&&!wd0?H*(an?(an===1?.26:an===2?.22:an===3?.18:an<7?.3:an<13?.36:.42)*(phone?.75:1):big?(phone?.2:.27):phone?.14:(s.pr==='auto'||s.pr==='43')&&np===3?.17:.22):0,ph=yp&&!wd0&&!phone&&s.au?photoRow(s,an,W,H,ph0):ph0,ox=big?pw:0,tx=big?W/2:(W-pw)/2,cw=(W-2*mx-pw)/cols,ch=(H-top-bot-evl-th-ph)/rows,sz=(s.dense?Math.min(cw*.985,ch*.96):Math.min(cw*.93,ch*.87))*s.osize,ls=sz*(s.lpen?.2:.28),jr=rnd(s.seed*31+5);
 const cell=[],av=[],pr=big?(wd0?[mx,top+th+H*.02,pw-W*.015,H-top-th-bot-evl-H*.06]:[W*.1,top+th,W*.8,ph*.94]):wd0?[W-mx*.6-pw,top+H*.03,pw,H-top-bot-H*.04]:[W*.05,top+th-H*.004,W*.9,ph*.98];if(yp)av.push(pr);for(let i=0;i<12;i++){const cx=mx+ox+cw*(i%cols+.5),y0=top+th+ph+ch*(i/cols|0),X=cx-sz/2+(s.dense?(jr()-.5)*sz*.07:0),Y=y0+(ch-sz)*.62+(s.dense?(jr()-.5)*sz*.06:0);cell.push([X,Y]);av.push([X-sz*.06,Y-sz*.05,sz*1.1,sz*1.06]);hits.push([mx+ox+cw*(i%cols),y0,cw,ch,i+1])}
 const T=s.title||String(s.y);if(s.ts!=='none')av.push([tx-(W-pw)*.34,top,(W-pw)*.68,th]);deco(x,W,H,s,av);tape(x,W,s);
 if(s.ts!=='none')moved(x,s,'y',tx,top+th*(s.dense?.58:.55),(W-pw)*.9,th*.86,W,H,()=>title(x,T,tx,top+th*(s.dense?.58:.55),(W-pw)*(s.dense?.9:.84),th*(s.dense?.92:.66),s));
 if(big)photo(x,s,'y-0',...pr,s.fr,s.seed%2,s.bf?0:1);else if(yp)(an?photosAuto:photos)(x,s,[...Array(np)].map((_,i)=>'y-'+i),pr);
 cell.forEach(([X,Y],i)=>place(x,s,i+1,X,Y,sz,1,s.wdY));
 cell.forEach(([X,Y],i)=>{if(s.lin)return;const t=mname(i+1,s),lp=t.length>2?ls*.72:ls;label(x,t,X+sz*(t.length>2?.13:t.length>1?.09:.04),Y+sz*.09,lp,s,i+1)});
 if(evl){const t=[...s.events].sort((a,b)=>a.m*40+a.d-b.m*40-b.d).map(e=>`${e.m}.${e.d} ${e.t}`).join('   ');x.save();x.textAlign='center';x.textBaseline='middle';let px=evl*.42;x.font=font(s.lf,px);const w=x.measureText(t).width;if(w>W*.92)x.font=font(s.lf,px*W*.92/w);x.fillStyle=dark(s)?'#fff8e8':s.ink;x.fillText(t,W/2,H-bot-evl*.5);x.restore()}}
function drawMonth(x,W,H,s,m,size){
 s={...s,bg:bgOf(s,m),fr:FR[(s.mfr||{})[m]]?s.mfr[m]:s.fr};s.fcs=tintOf(s,m);s.lang=s.mlang||(s.lang==='num'?'ko':s.lang);
 background(x,W,H,s);hits=[[0,0,W,H,m]];const phone=size.phone,wide=W>H*1.12,u=Math.min(W,H),top=H*(phone?.22+(s.phy||0)/100:.02)+(s.tape?W*.028:0),bot=H*(phone?.12:.025),n=mname(m,s),t=s.title||String(s.y);
 const an=s.au?cntPh(s,m):0,NP=an||{p1:1,p2:2,p3:3}[s.ml],list=[];for(let d=1;d<=new Date(s.y,m,0).getDate();d++){const h=s.hol&&HOL[s.y]?.[m+'-'+d];if(h)list.push([d,h,'#e02f3c']);s.events.filter(e=>e.m===m&&e.d===d).forEach(e=>list.push([d,e.t,EV[e.i][1]]))}
 const ink=dark(s)?'#fff8e8':s.ink,line=dark(s)?'rgba(255,255,255,.4)':'rgba(80,50,45,.28)';
 const nn=n,head=(cx,y,w,h)=>moved(x,s,'m',cx,y+h*.5,w,h*.92,W,H,()=>{const solo=!nn,own=!!s.title,S0={...s,osn:t.length,ts:s.mpen||s.ts==='none'?'plain':s.ts,...(s.mpen?{tf:'gaegu',ink:'#1f1b1c'}:{})};
  if(own&&!solo&&[...(t+nn)].length>10){const a=title(x,t,cx,y+h*.27,w,h*.4,{...S0,orn:[],ostar:s.mstar},m),b=title(x,nn,cx,y+h*.73,w,h*.46,{...S0,ostar:0},m+3);return Math.max(a||0,b||0)}
  const one=solo||own||nn.length<(NP?4:3);const w1=title(x,solo?t:one?t+(s.lang==='num'?'   ':' ')+nn:nn,cx,y+h*(one?.52:.4),w,h*(one?.62:.58),{...S0,ostar:one?s.mstar:0},m);
  if(!one){x.save();x.font=font(s.lf,h*.17);x.textAlign='center';x.textBaseline='middle';x.fillStyle=ink;x.fillText(s.mstar?t.replace('0','★'):t,cx,y+h*.87,w);x.restore()}return one?w1:w});
 const memo=(X,Y,w,h)=>{const lh=u*.055,k=Math.floor(h/lh);if(k<1)return;x.save();x.strokeStyle=line;x.lineWidth=u*.0022;x.setLineDash([u*.008,u*.007]);x.textBaseline='alphabetic';for(let i=0;i<k;i++){const y=Y+lh*(i+1);for(let c=0;c<(list.length>k?2:1);c++){const e=list[i+c*k],w0=w,X0=X;if(!e)continue;const two=list.length>k;{const X=X0+(c?w0/2:0),w=two?w0/2:w0;x.fillStyle=e[2];x.beginPath();x.arc(X+u*.012,y-lh*.3,u*.009,0,7);x.fill();x.fillStyle=ink;x.textAlign='left';x.font=font(s.lf,lh*.52);x.fillText(`${e[0]}일 ${e[1]}`,X+u*.034,y-lh*.13,w-u*.04)}}if(s.memo){x.beginPath();x.moveTo(X,y);x.lineTo(X+w,y);x.stroke()}}x.restore()};
 const adj=(X,Y,w,h,fn)=>{const G=s.ng[m]||{};x.save();if(G.x||G.y||G.z||G.a){const cx=X+w/2,cy=Y+h/2,z=1+(G.z||0)/100;x.translate(cx+(G.x||0)*u/120,cy+(G.y||0)*u/120);x.rotate((G.a||0)*Math.PI/180);x.scale(z,z);x.translate(-cx,-cy)}fn();x.restore()};
 const table=(X,Y,w,h)=>adj(X,Y,w,h,()=>table_(X,Y,w,h)),table_=(X,Y,w,h)=>{const nd=new Date(s.y,m,0).getDate(),f=(new Date(s.y,m-1,1).getDay()-s.start+7)%7,rows=Math.ceil((f+nd)/7),hh=h*.09,cw=w/7,ch=(h-hh)/rows,over={r:rnd(m),m,c:bodyOf(s,m)},r=Math.min(cw,ch)*.2*s.nsize;x.save();x.fillStyle=dark(s)?'rgba(255,255,255,.93)':'rgba(255,255,255,.72)';x.fillRect(X,Y+hh,w,h-hh);x.strokeStyle='rgba(80,50,45,.32)';x.lineWidth=u*.0022;x.beginPath();for(let i=0;i<=7;i++){x.moveTo(X+cw*i,Y+hh);x.lineTo(X+cw*i,Y+h)}for(let i=0;i<=rows;i++){x.moveTo(X,Y+hh+ch*i);x.lineTo(X+w,Y+hh+ch*i)}x.stroke();x.textAlign='center';x.textBaseline='middle';
  if(s.wdM)for(let i=0;i<7;i++){const q=(i+s.start)%7;x.font=font(s.nf,hh*.6);x.fillStyle=q===0&&s.sun?'#e02f3c':q===6&&s.sat?(dark(s)?'#8fc0ff':'#2f6fd0'):ink;x.fillText(s.lang==='en'?['SUN','MON','TUE','WED','THU','FRI','SAT'][q]:WD[q],X+cw*(i+.5),Y+hh*.52)}
  for(let d=1;d<=nd;d++){const k=f+d-1,cx=X+cw*(k%7),cy=Y+hh+ch*(k/7|0),inf=ds(s,s.y,m,d),ev=s.events.find(e=>e.m===m&&e.d===d);sticker(x,cx+r*1.35,cy+r*1.35,r,d,s,inf,ev,over);const tx=[inf.h,ev&&ev.t].filter(Boolean);tx.forEach((q,i)=>{x.textAlign='left';x.textBaseline='alphabetic';x.font=font(s.lf,Math.min(cw*.17,ch*.19));x.fillStyle=i===0&&inf.h?'#c9303c':'#3a3033';x.fillText(q,cx+cw*.07,cy+ch*.93-(tx.length-1-i)*ch*.2,cw*.88)})}x.restore()};
 const mx=W*.06,B=H-top-bot;const free7=(X,Y,w,h)=>adj(X,Y,w,h,()=>free7_(X,Y,w,h)),free7_=(X,Y,w,h)=>{const nd=new Date(s.y,m,0).getDate(),f=(new Date(s.y,m-1,1).getDay()-s.start+7)%7,rows=Math.ceil((f+nd)/7)+(s.wdM?.75:0),c=Math.min(w/7,h/rows),x0=X+(w-c*7)/2,over={r:rnd(m),m,c:bodyOf(s,m)};if(s.wdM)for(let i=0;i<7;i++){const q=(i+s.start)%7;x.font=font(s.nf,c*.42);x.textAlign='center';x.textBaseline='middle';x.fillStyle=q===0&&s.sun?'#d42434':q===6&&s.sat?'#2f6fd0':ink;x.fillText(s.lang==='en'?'SMTWTFS'[q]:WD[q],x0+c*(i+.5),Y+c*.35)}for(let d=1;d<=nd;d++){const k=f+d-1;sticker(x,x0+c*(k%7+.5),Y+c*((s.wdM?.75:0)+(k/7|0)+.5),c*.4*s.nsize,d,s,ds(s,s.y,m,d),s.events.find(e=>e.m===m&&e.d===d),over)}};
 const T=(a)=>{deco(x,W,H,s,a);tape(x,W,s)};
 const OP=an?0:{op1:1,op2:2,op4:4,full:1}[s.ml];
 if(OP){const nums=(X,Y,w,h)=>s.pn?table(X,Y,w,h):free7(X,Y,w,h);
  if(s.ml==='full'){photo(x,s,m+'-0',...(PAD?[-PAD[0],-PAD[1],PAD[4],PAD[5]]:[0,0,W,H]),'bleed',m,1);const c=wide?[W*.54,H*.09,W*.41,H*.82]:[W*.07,top+B*(phone?.36:.48),W*.86,B*(phone?.6:.49)];x.save();x.shadowColor='rgba(40,25,20,.35)';x.shadowBlur=u*.03;x.fillStyle=BG[s.bg][1];x.globalAlpha=.93;x.beginPath();x.roundRect(...c,u*.035);x.fill();x.restore();deco(x,W,H,s,[c]);const h0=Math.min(c[3]*.24,c[2]*.24);head(c[0]+c[2]/2,c[1]+c[3]*.03,c[2]*.9,h0);nums(c[0]+c[2]*.06,c[1]+c[3]*.05+h0,c[2]*.88,c[3]*.91-h0);tape(x,W,s);return}
  const A=wide?[W*.04,top+B*.05,W*.45,B*.9]:[W*.07,top+B*.02,W*.86,B*(OP===4?.5:.44)],hh=wide?B*.24:Math.min(B*.13,W*.2),N=wide?[W*.53,top+B*.04,W*.43,B*.92]:[W*.07,A[1]+A[3]+B*.012,W*.86,B*(OP===4?.47:.53)],c=OP===1?1:OP===2&&wide?1:2,r=OP/c,g=u*.045;T([A,N]);
  {const w=(A[2]-g*(c-1))/c,h=(A[3]-g*(r-1))/r,rows=[];for(let i=0;i<OP;i++)(rows[i/c|0]||(rows[i/c|0]=[])).push([A[0]+(w+g)*(i%c),A[1]+(h+g)*(i/c|0),w,h]);zig(rows,A,zigOf(s,m)).flat().forEach((b,i)=>photo(x,s,m+'-'+i,...b,s.fr,i+m,1))}
  head(N[0]+N[2]/2,N[1],N[2]*.9,hh);nums(N[0]+(s.pn?0:N[2]*.03),N[1]+hh+B*.01,N[2]*(s.pn?1:.94),N[3]-hh-B*.02);return}
 if(NP){const K0=[...Array(NP)].map((_,i)=>m+'-'+i);let A,sz,X,Y,HD;
  if(wide){const hh=Math.min(B*.23,W*.13),lw=W*(NP===1?.55:NP<4?.52:NP<7?.48:.43);sz=Math.min(lw*.94,(B-hh)*.95)*Math.min(1,s.osize);X=W*.025+(lw-sz)/2;Y=top+hh+(B-hh-sz)/2;A=[W*.025+lw+W*.01,top+B*.02,W-lw-W*.055,B*.96];T([[X-sz*.03,Y,sz*1.06,sz],A,[W*.02,top,lw,hh]]);HD=()=>head(W*.025+lw/2,top+B*.01,lw*.94,hh)}
  else{const hh=Math.min(B*.15,W*.22);sz=Math.min(W*.84,B*(NP===1?.46:NP<4?.48:NP<7?.42:.36))*Math.min(1.05,s.osize);X=(W-sz)/2;Y=top+hh;A=[W*.05,Y+sz+B*.015,W*.9,B-hh-sz-B*.02];T([[X,Y,sz,sz],A,[W*.05,top,W*.9,hh]]);HD=()=>head(W/2,top,W*.88,hh)}
  (an?photosAuto:photos)(x,s,K0,A);place(x,s,m,X,Y,sz,1,s.wdM);HD();return}
 if(wide){
  if(s.ml==='under'){const lw=W*.42,sz=Math.min(lw,B*.66)*s.osize,X=mx*.5+(lw-sz)/2,Y=top+B*.3+(B*.68-sz)/2,g=[W*.5,top+B*.08,W*.46,B*.84];T([[X,Y,sz,sz],g,[0,top,W*.48,B*.32]]);head(mx*.5+lw/2,top+B*.03,lw,B*.24);place(x,s,m,X,Y,sz,0);free7(...g)}
  else if(s.ml==='grid'){const lw=W*.32,sz=Math.min(lw,B*.56)*s.osize,X=mx*.6+(lw-sz)/2,Y=top+B*.4;const g=[mx*.6+lw+W*.03,top+B*.03,W-lw-mx*1.2-W*.03,B*.94];T([[X,Y,sz,sz],g,[mx*.6,top,lw,B*.34]]);head(mx*.6+lw/2,top+B*.04,lw*.9,B*.3);place(x,s,m,X,Y,sz,0);table(...g)}
  else{const sz=Math.min(B*.92,W*.6)*Math.min(1,s.osize),X=W*.36+(W*.61-sz)/2,Y=top+(B-sz)/2,lw=W*.27;T([[X,Y,sz,sz],[mx,top,lw,B]]);head(mx+lw/2,top+B*.05,lw,B*.34);place(x,s,m,X,Y,sz,1,s.wdM);memo(mx,top+B*.44,lw,B*.5)}}
 else{
  const hh=Math.min(H*.17,W*.27);
  if(s.ml==='under'){const sz=Math.min(W*.8,(B-hh)*.52)*Math.min(1.1,s.osize),X=(W-sz)/2,Y=top+hh+B*.01,gy=Y+sz+B*.025,g=[W*.09,gy,W*.82,H-bot-gy-B*.01];T([[X,Y,sz,sz],[W*.01,top,W*.98,hh],g]);head(W/2,top,W*.88,hh);place(x,s,m,X,Y,sz,0);free7(...g)}
  else if(s.ml==='grid'){const sz=Math.min(W*.5,B*.34)*s.osize,g0=top+Math.max(hh,sz)+B*.05,sq=W*.9,g=[W*.05,g0,W*.9,Math.min(H-bot-g0-H*.01,W*1.12)];T([[W*.05,top,W*.9,g0-top],g]);head(W*.27,top+(g0-top-hh)/2,W*.38,hh);place(x,s,m,W*.71-sz/2,top+(g0-top-sz)/2,sz,0);table(...g)}
  else{const rest=B-hh,sz=Math.min(W*.88,rest*.96)*Math.min(1,s.osize),free=rest-sz,big=free>u*.17,X=(W-sz)/2,Y=top+hh+(big?free*.12:free/2);T([[X,Y,sz,sz],[W*.01,top,W*.98,hh],...(big?[[mx,Y+sz,W-2*mx,H]]:[])]);head(W/2,top,W*.88,hh);place(x,s,m,X,Y,sz,1,s.wdM);if(big)memo(mx*1.4,Y+sz+u*.03,W-2.8*mx,H-bot-Y-sz-u*.05)}}}
// 오프린트미 탁상 캘린더: 만드는 크기 = 종이 + 사방 재단 여백 1mm. pr = 안전 여백(mm), 위쪽은 스프링 자리 12mm
const SIZE={a4:['A4','210×297',210,297],a3:['A3','297×420',297,420],a5:['A5','148×210',148,210],b5:['B5','182×257',182,257],post:['엽서','100×148',100,148],wide:['와이드','420×210',210,420],desk:['탁상','200×150',150,200],sq:['정사각','2048px',2048,2048,1],phone:['폰 배경','1290×2796',1290,2796,1,1],pc:['PC 배경','2560×1440',1440,2560,1],opw:['와이드','종이 260×160',262,162,0,0,10],opb:['베이직 가로','종이 208×148',210,150,0,0,10],opv:['베이직 세로','종이 148×208',150,210,0,0,10],opm:['미니','종이 88×113',90,115,0,0,8],pa4:['A4','210×297',212,299,0,0,20,1],pa3:['A3','297×420',299,422,0,0,20,1],pa2:['A2','420×594',422,596,0,0,30,1],pa1:['A1','594×840',596,842,0,0,50,1],pb4:['B4','240×347',242,349,0,0,20,1],pb3:['B3','347×500',349,502,0,0,30,1],pb2:['B2','500×720',502,722,0,0,40,1],wlo:['오리지널','종이 300×440',302,442,0,0,10,0,20,15],wll:['라지','종이 421×617',423,619,0,0,10,0,20,15],my:['직접','mm 입력',0,0]};
const OPS=['opw','opb','opv','opm'],isOP=s=>OPS.includes(s.size);
// 오프린트미 포스터: 만드는 크기 = 종이 + 재단 여백 1mm, 스프링 자리 없음, 세로·가로 모두
const PPS=['pa4','pa3','pa2','pa1','pb4','pb3','pb2'],isPP=s=>PPS.includes(s.size);
// 오프린트미 벽걸이: 위쪽 스프링 10mm. 안전 영역은 위 20·아래 15mm로 넉넉히 잡는다
const WLS=['wlo','wll'],isWL=s=>WLS.includes(s.size),isCal=s=>isOP(s)||isWL(s);
function dims(s){const z=SIZE[s.size];let w=z[2],h=z[3],px=!!z[4];if(s.size==='my'){w=s.cw;h=s.ch}else if(z[5]||z[6]&&!z[7]){}else if(s.size==='pc'||s.size==='desk'||s.size==='wide'){if(s.ori==='l')[w,h]=[h,w]}else if(s.ori==='l')[w,h]=[h,w];return{w,h,px,phone:!!z[5],pr:z[6],top:z[8]||(z[7]?z[6]:12),bot:z[9]||z[6]}}
// 그림·글자가 들어가는 안쪽 자리. 배경은 바깥 재단 여백까지 그대로 이어 그린다
// 오브제 크기의 실제 최대값(배치마다 다름). 그림이 없는 배치는 0
const objCap=(s,m)=>{if(s.mode==='year')return 1.15;const d=dims(s),b=d.pr?inBox(d,d.w,d.h):[0,0,d.w,d.h],wide=b[2]>b[3]*1.12,an=s.au?cntPh(s,m):0;if(!an&&['op1','op2','op4','full'].includes(s.ml))return 0;if(an||['p1','p2','p3'].includes(s.ml))return wide?1:1.05;return s.ml==='grid'?1.15:s.ml==='under'?(wide?1.15:1.1):1};
const inBox=(d,W,H)=>{const k=W/d.w,f=d.pr,w=d.w-2-2*f;return[(1+f)*k,(1+d.top)*k,w*k,(d.h-2-d.top-d.bot)*k,W,H]};
// 연력 12장: 달마다 한 쪽, 쪽마다 1년 연력. s.y12 = 12달의 연력 디자인
const isY12=s=>s.mode==='month'&&Array.isArray(s.y12)&&s.y12.length===13,y12k=(s,m)=>s.y12[m?m-1:12];
// 날짜에 붙인 스티커(기념일)는 연력 12장의 모든 장에 나온다
const onPg=(s,o,p)=>o.pg===p||p!=='y'&&p!==0&&!!o.at&&isY12(s);
function yPage(s,m){const k=y12k(s,m),q=fromKit({...s,y12:[],mode:'year'},k,''),ph={},t=new RegExp('^'+m+'-(\\d+)$');for(const a in s.ph){const e=t.exec(a);if(e)ph['y-'+e[1]]=s.ph[a]}
 return{...q,orn:s.orn,title:s.title,size:s.size,ori:s.ori,ph,tp:{y:(s.tp||{}).m},pz:{y:(s.pz||{})[m]},stk:s.stk.filter(o=>onPg(s,o,m)).map(o=>({...o,pg:'y'})),m,cov:m?null:s}}
// 표지: 달력 없이 제목과, 12장에 넣은 사진을 모두 모은 콜라주. 사진은 그 장에서 쓰던 틀·자르기·확대 그대로
const covPh=s=>{const o=[],seen=new Set();for(let m=1;m<=12;m++){const n=cntPh(s,m);if(!n)continue;const q=yPage(s,m),fcs=tintYear(q);for(let i=0;i<n;i++){const k='y-'+i,f=q.ph[k];if(seen.has(f.i))continue;seen.add(f.i);const im=PH.get(f.i),r=im?im.naturalWidth/im.naturalHeight:4/3,a=cropOf(q,k)||(r>1.12?4/3:r<.9?3/4:1),fr=frOf(q,k,i),[ow,oh]=foOf(fr);o.push({q:{...q,fcs,bg:y12k(s,0).bg,pr:a===1?'11':a>1?'43':'34'},k,i,fr,c:ow/(1/a+oh)})}}return o};
function collage(x,L,A){const n=L.length,pre=[0];L.forEach(q=>pre.push(pre[pre.length-1]+q.c));let best=null;
 for(let r=1;r<=n;r++){const D=[...Array(r+1)].map(()=>Array(n+1).fill(1e9)),B=D.map(a=>a.map(()=>0)),avg=pre[n]/r;D[0][0]=0;
  for(let a=1;a<=r;a++)for(let j=a;j<=n;j++)for(let i=a-1;i<j;i++){const v=D[a-1][i]+(pre[j]-pre[i]-avg)**2;if(v<D[a][j]){D[a][j]=v;B[a][j]=i}}
  const R=[];for(let a=r,j=n;a>0;a--){R.unshift([B[a][j],j]);j=B[a][j]}
  let hs=R.map(([i,j])=>A[2]/(pre[j]-pre[i]));const cap=Math.min(...hs)*1.4;hs=hs.map(h=>Math.min(h,cap));const k=Math.min(1,A[3]/hs.reduce((a,b)=>a+b,0));hs=hs.map(h=>h*k);
  let g=0,mi=1e9;R.forEach(([i,j],e)=>{for(let z=i;z<j;z++){const w=hs[e]*hs[e]*L[z].c;g+=w;mi=Math.min(mi,w)}});const sc=g*.6+mi*n*.4;if(!best||sc>best.sc)best={sc,R,hs}}
 const{R,hs}=best,tot=hs.reduce((a,b)=>a+b,0),gap=Math.min((A[3]-tot)/(R.length+1),hs[0]*.16),rd=rnd(n*17+3),P=[];let Y=A[1]+(A[3]-tot-gap*(R.length-1))/2;
 R.forEach(([i,j],e)=>{const h=hs[e],w=(pre[j]-pre[i])*h,sp=Math.min((A[2]-w)/(j-i+1),h*.16);let X=A[0]+(A[2]-w-sp*(j-i-1))/2;for(let z=i;z<j;z++){const cw=L[z].c*h;P.push([L[z],X,Y,cw,h,(rd()-.5)*.09,(rd()-.5)*h*.05,z]);X+=cw+sp}Y+=h+gap});
 P.sort((a,b)=>(a[7]*7)%n-(b[7]*7)%n).forEach(([q,X,Y,w,h,a,dy,z])=>{x.save();x.translate(X+w/2,Y+h/2+dy);x.rotate(a);photo(x,q.q,q.k,-w/2,-h/2,w,h,q.fr,q.i+z%2);x.restore()})}
function drawCover(x,W,H,s){s={...s,fcs:tintYear(s)};background(x,W,H,s);hits=[];const th=s.ts==='none'?H*.03:Math.min(W*.24,H*.16),cy=H*.025+th*.52,A=[W*.055,th+H*.045,W*.89,H*.925-th],L=covPh(s.cov);
 deco(x,W,H,s,[[W*.1,0,W*.8,th+H*.03],A]);tape(x,W,s);if(s.ts!=='none')moved(x,s,'y',W/2,cy,W*.9,th*.86,W,H,()=>title(x,s.title||String(s.y),W/2,cy,W*.88,th*.8,s));
 if(L.length)collage(x,L,A);else if(!FULL){x.save();x.fillStyle=dark(s)?'#fff8e8':'#5d544e';x.textAlign='center';x.textBaseline='middle';x.font=`${Math.min(W,H)*.042}px Jua,sans-serif`;x.fillText('12장에 사진을 넣으면',W/2,A[1]+A[3]*.42);x.fillText('여기에 모두 모여요',W/2,A[1]+A[3]*.42+Math.min(W,H)*.06);x.restore()}slots=[]}
function render(s,m,maxW,full){
 if(isY12(s)){const c=render(yPage(s,m),m,maxW,full);hits=[];for(const q of slots)q[0]=String(q[0]).replace(/^y-/,m+'-');return c}
 slots=[];dpos=[];TBX=null;CPG=s.mode==='year'?'y':m;FULL=full;const d=dims(s);let k=full?(d.px?1:300/25.4):maxW/d.w;const cap=(isPP(s)||isWL(s))&&typeof matchMedia==='function'&&matchMedia('(pointer:fine)').matches?(isPP(s)?40e6:24e6):15.5e6;if(full&&d.w*d.h*k*k>cap)k=Math.sqrt(cap/(d.w*d.h));const c=mk(d.w*k,d.h*k),x=c.getContext('2d');const go=(w,h)=>s.cov?drawCover(x,w,h,s):s.mode==='year'?drawYear(x,w,h,s,d):drawMonth(x,w,h,s,m,d);
 if(d.pr){const b=inBox(d,c.width,c.height);PAD=b;x.save();x.translate(b[0],b[1]);try{go(b[2],b[3])}finally{PAD=null}x.restore();for(const q of slots){q[1]+=b[0];q[2]+=b[1]}for(const q of hits){q[0]+=b[0];q[1]+=b[1]}if(TBX){TBX[0]+=b[0];TBX[1]+=b[1]}}else go(c.width,c.height);if(full)stickers(x,c.width,c.height,s,s.mode==='year'?'y':m,1);c.dpi=d.px?0:k*25.4;return c}

// ---------- 상태 기본값 ----------
const LOOK={ // 한 번에 바꾸는 느낌
 bakery:['동네 빵집','bread',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'bake',mix:'shop',nc:'semi',nf:'jua',lf:'jua',bg:'cream',ink:'#3b2a22',tilt:1.4,osize:1.05}],
 collage:['색종이 콜라주','season',{texAll:'paper',pal:'bold',mix:'all',num:'circle',nc:'white',nf:'sans',lf:'round',bg:'white',ts:'cut',dn:1,dk:'mix',face:0,ink:'#241f22',tilt:1}],
 shop:['땡땡이 문방구','paper',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'shop',nc:'semi',nf:'sans',lf:'round',bg:'snow',ink:'#1d1a1b',tilt:1.6,osize:1.06}],
 lilac:['라일락 도화지','paper2',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'shop',nc:'semi',nf:'sans',lf:'round',bg:'lila',ink:'#1d1a1b',tilt:1.6,osize:1.04}],
 mocha:['모카 핑크','paper3',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,num:'none',pal:'mocha',mix:'mocha',nc:'white',nf:'gaegu',lf:'gaegu',tf:'round',nsize:1.22,bg:'snow',ink:'#2f2527',tilt:1.4,osize:1.05,tone:'mocha',ostar:1,halo:0,lin:1,lang:'full',wdY:1}],
 marker:['마커 손글씨','paper2',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'candy',mix:'shop',nc:'past',nf:'gaegu',lf:'gaegu',tf:'round',nsize:1.06,bg:'snow',ink:'#1d1a1b',tilt:1.8,osize:1.05,lpen:1}],
 vil:['지붕 마을','vil',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,num:'none',pal:'candy',mix:'plain',nc:'white',nf:'sans',lf:'round',bg:'snow',ink:'#33292b',tilt:1.2,osize:.98,halo:0,wdY:1}],
 snackp:['분식집 체크','paper4',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'shop',nc:'white',nf:'sans',lf:'round',bg:'rging',ink:'#1d1a1b',tilt:1.6,osize:1.03}],
 zoo:['동물 도화지','paper5',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'shop',nc:'semi',nf:'sans',lf:'round',bg:'butter',ink:'#1d1a1b',tilt:1.6,osize:1.03}],
 school:['교실 게시판','paper8',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'shop',nc:'white',nf:'gaegu',lf:'gaegu',tf:'round',nsize:1.06,bg:'grid',ink:'#1d1a1b',tilt:1.6,osize:1.03,lpen:1}],
 garden:['꽃무늬 정원','paper7',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'garden',nc:'semi',nf:'sans',lf:'round',bg:'mint',ink:'#1d1a1b',tilt:1.6,osize:1.03,ostar:0}],
 retrop:['빈티지 소품','paper6',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'old',mix:'shop',nc:'white',nf:'sans',lf:'round',bg:'kraft',ink:'#2a211d',tilt:1.6,osize:1.03,tone:'vintage'}],
 nightp:['까만 도화지','paper7',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'shop',nc:'past',nf:'gaegu',lf:'gaegu',tf:'round',nsize:1.06,bg:'black',ink:'#1d1a1b',tilt:1.6,osize:1.03,lpen:1,ostar:1}],
 cotton:['솜사탕 파스텔','paper5',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,num:'none',pal:'candy',mix:'mocha',nc:'white',nf:'gaegu',lf:'gaegu',tf:'round',nsize:1.22,bg:'snow',ink:'#3a3033',tilt:1.4,osize:1.03,tone:'cotton',halo:0,lin:1,lang:'en',wdY:1}],
 feltp:['펠트 공작','paper4',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,texAll:'felt',pal:'shop',mix:'shop',nc:'white',nf:'gaegu',lf:'round',nsize:1.04,bg:'grayb',ink:'#1d1a1b',tilt:1.8,osize:1.02,ostar:1}],
 crayp:['크레파스 스케치북','paper8',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,texAll:'crayon',num:'none',pal:'shop',mix:'plain',nc:'white',nf:'gaegu',lf:'gaegu',tf:'round',nsize:1.2,bg:'snow',ink:'#1d1a1b',tilt:1.6,osize:1.03,lpen:1,wdY:1}],
 monop:['흑백에 빨강','paper6',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'mono',mix:'shop',nc:'white',nf:'sans',lf:'round',bg:'snow',ink:'#1d1a1b',tilt:1.6,osize:1.03,tone:'monor'}],
 xmas:['크리스마스','xmas',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'xmas',mix:'shop',nc:'white',nf:'sans',lf:'round',bg:'xgreen',ink:'#1d1a1b',tilt:1.6,osize:1.02,ostar:1}],
 hallo:['할로윈','hallo',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'hallo',mix:'shop',nc:'semi',nf:'sans',lf:'round',bg:'hviol',ink:'#1d1a1b',tilt:1.8,osize:1.02}],
 chu:['추석','chu',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'hanb',mix:'mocha',nc:'white',nf:'gaegu',lf:'gaegu',tf:'round',nsize:1.06,bg:'hanji',ink:'#2a211d',tilt:1.4,osize:1.02,lpen:1}],
 seol:['설날','seol',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'hanb',mix:'shop',nc:'white',nf:'sans',lf:'round',bg:'hred',ink:'#1d1a1b',tilt:1.5,osize:1.02}],
 sea:['여름 바다','sea',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'soda',mix:'shop',nc:'semi',nf:'sans',lf:'round',bg:'sea',ink:'#1d1a1b',tilt:1.6,osize:1.02}],
 picnic:['봄 소풍','picnic',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'spring',mix:'shop',nc:'white',nf:'sans',lf:'round',bg:'gging',ink:'#1d1a1b',tilt:1.6,osize:1.02}],
 grad:['졸업·입학','grad',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'grad',mix:'shop',nc:'white',nf:'sans',lf:'round',bg:'navy',ink:'#1d1a1b',tilt:1.5,osize:1.02,ostar:1}],
 year:['사계절 한 해','year',{texAll:'paper',num:'circle',ts:'cut',dn:0,dk:'star',orn:[],face:1,nat:1,hand:1,dense:1,pal:'shop',mix:'shop',nc:'semi',nf:'sans',lf:'round',bg:'snow',ink:'#1d1a1b',tilt:1.6,osize:1.02}],
 mong:['몽실이 색종이','mong',{texAll:'paper',pal:'milk',mix:'plain',num:'circle',nc:'match',nhc:'#e0564f',nf:'round',lf:'round',bg:'milk',ts:'cut',dn:0,dk:'star',orn:[],face:1,ink:'#4a3c3a',tilt:1,osize:1.1,lbm:1,nat:1}],
 mongf:['몽실이 펠트','mong',{texAll:'wool',pal:'milk',mix:'plain',num:'circle',nc:'match',nhc:'#e0564f',nf:'round',lf:'round',bg:'snow',ts:'cut',dn:0,dk:'star',orn:[],face:1,ink:'#4a3c3a',tilt:1,osize:1.1,lbm:1,nat:1}],
 cos:['변장 동물','cos',{texAll:'paper',pal:'real',mix:'cute',num:'circle',nc:'white',nf:'round',lf:'jua',bg:'snow',ts:'cut',dn:1,dk:'heart',orn:['heart','daisy'],face:1,ink:'#4f3b40',tilt:1}],
 nap:['꿈나라 잠꾸러기','nap',{texAll:'paper',pal:'real',mix:'cute',num:'circle',nc:'white',nf:'round',lf:'jua',bg:'lilac',ts:'cut',dn:1,dk:'star',orn:['cloud','star'],face:1,ink:'#4a4260',tilt:1}],
 robo:['말랑 로봇단','robo',{texAll:'paper',pal:'real',mix:'cute',num:'circle',nc:'white',nf:'round',lf:'round',bg:'sky',ts:'cut',dn:1,dk:'star',orn:['star','heart'],face:1,ink:'#34405a',tilt:1}],
 doodle:['말랑 낙서단','doodle',{texAll:'paper',pal:'real',mix:'plain',num:'circle',nc:'white',nf:'gaegu',lf:'jua',bg:'snow',ts:'cut',dn:1,dk:'heart',face:1,ink:'#5a3f3a',tilt:1}],
 toy:['도트 펫 게임기','toy',{texAll:'paper',pal:'real',mix:'dots',num:'none',nc:'white',nf:'pixel',lf:'pixel',bg:'sky',ts:'cut',dn:1,dk:'star',face:1,ink:'#2f3d2c',tilt:1}],
 village:['숲마을 주민','village',{texAll:'paper',pal:'real',mix:'picnic',num:'circle',nc:'white',nf:'round',lf:'round',bg:'mint',ts:'cut',dn:1,dk:'flower',face:1,ink:'#4a3a30',tilt:1}],
 wonky:['삐뚤 친구들','wonky',{texAll:'paper',pal:'real',mix:'accent',num:'circle',nc:'white',nf:'gaegu',lf:'round',bg:'cream',ts:'cut',dn:1,dk:'star',face:1,ink:'#241f22',tilt:2}],
 pet:['꼬물 펫','pet',{texAll:'paper',pal:'bold',mix:'dots',num:'circle',nc:'white',nf:'gaegu',lf:'round',bg:'cream',ts:'cut',dn:0,dk:'star',face:1,ink:'#241f22'}],
 mallang:['말랑 먹보','mallang',{texAll:'felt',pal:'real',mix:'plain',num:'circle',nc:'match',nf:'round',lf:'round',bg:'pink',ts:'cut',dn:1,dk:'heart',face:1,ink:'#4a3a3c'}],
 island:['섬마을 생활','island',{texAll:'paper',pal:'real',mix:'picnic',num:'circle',nc:'white',nf:'round',lf:'round',bg:'mint',ts:'cut',dn:1,dk:'flower',face:1,ink:'#33403a'}],
 felt:['펠트 인형','animal',{texAll:'felt',pal:'candy',mix:'plain',num:'circle',nc:'match',nf:'round',lf:'round',bg:'snow',ts:'cut',dn:1,dk:'star',face:1,ink:'#4a3a3c'}],
 quilt:['바느질 이불','thing',{texAll:'stitch',pal:'old',mix:'flower',num:'circle',nc:'white',nf:'gaegu',lf:'jua',bg:'cream',ts:'cut',dn:1,dk:'button',face:0,ink:'#4a3530'}],
 pinkdot:['분홍 스티커','snack',{texAll:'paper',pal:'bold',mix:'dots',num:'circle',nc:'pink',nf:'sans',lf:'round',bg:'white',ts:'cut',dn:1,dk:'star',face:0,ink:'#241f22'}],
 modern:['민무늬 모던','fruit',{texAll:'paper',pal:'bold',mix:'plain',num:'circle',nc:'black',nf:'sans',lf:'round',bg:'snow',ts:'cut',dn:0,dk:'mix',face:0,ink:'#241f22'}],
 crayon:['색연필 낙서','season',{texAll:'crayon',pal:'real',mix:'plain',num:'circle',nc:'white',nf:'gaegu',lf:'gaegu',bg:'snow',ts:'marker',dn:1,dk:'heart',face:1,ink:'#2d2427'}],
 knit:['겨울 뜨개','animal',{texAll:'knit',pal:'xmas',mix:'plain',num:'circle',nc:'white',nf:'round',lf:'round',bg:'cream',ts:'cut',dn:1,dk:'star',face:1,ink:'#4a2a2a'}],
 water:['수채 엽서','fruit',{texAll:'water',pal:'real',mix:'plain',num:'circle',nc:'clear',nf:'melody',lf:'melody',bg:'snow',ts:'plain',dn:1,dk:'flower',face:0,ink:'#4b4a52'}],
 pixel:['픽셀 오락실','retro',{texAll:'pixel',pal:'real',mix:'plain',num:'square',nc:'white',nf:'pixel',lf:'pixel',bg:'sky',ts:'marker',dn:0,dk:'star',face:1,ink:'#2d2a3a'}],
 line:['색칠 도안','season',{texAll:'line',pal:'bold',mix:'plain',num:'circle',nc:'white',nf:'sans',lf:'round',bg:'snow',ts:'cut',dn:1,dk:'mix',face:1,ink:'#241f22'}]
};
const DEF=()=>({v:1,alt:{},y12:[],bsz:'a4',pz:{},bk:'grid',au:0,tp:{},mlang:'',mpen:0,mstar:0,mbg:{},mfr:{},frm:[],hand:0,dense:0,tone:'orig',ostar:0,halo:1,lin:0,lpen:0,tf:'',lbm:0,nat:0,look:'collage',mode:'year',y:2027,m:1,size:'a4',ori:'p',cw:210,ch:297,pick:[...SETS.season[1]],set:'season',seed:4,
 col:{1:'#5b9fe0',2:'#e2508a',3:'#7cc7b5',4:'#f58aa8',5:'#f2c244',6:'#d9343f',7:'#3f6fcb',8:'#e5484d',9:'#8b73cc',10:'#ee8a3a',11:'#86552f',12:'#4a9a5c'},
 pat:{1:'dot',2:'heart',3:'daisy',4:'big',5:'conf',6:'dot',7:'flor',8:'dot',9:'strip',10:'ging',11:'leo',12:'star'},
 ph:{},yl:'basic',fr:'tape',pr:'auto',pn:0,nm:{},ncc:'#8b73cc',ntc:'',nhc:'',tex:{},lock:{},own:{},ng:{},my:{},...LOOK.collage[2],title:'',orn:['strawberry','daisy'],lang:'num',nsize:1,arr:'grid',start:0,sun:1,sat:0,hol:1,wdY:0,wdM:1,tilt:1,osize:1,ml:'in',memo:1,evl:0,tape:0,phy:0,events:[],stk:[]});
