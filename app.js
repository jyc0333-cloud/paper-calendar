{
const $=q=>document.querySelector(q),el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const KEY='yeonlyeok-v1';let s=DEF(),undo=[],tab='kit',sel=-1,evi='heart',ready=0;
const load=o=>{s={...DEF(),...o};if(Array.isArray(s.y12)&&s.y12.length===12){const N=rand12();s.y12=N.map((q,i)=>s.y12[i]&&/c/.test(s.y12[i].id)?s.y12[i]:q);s.kit='z9'};if(!(Array.isArray(s.y12)&&s.y12.length===13&&s.y12.every(k=>k&&LOOK[k.l]&&BG[k.bg]&&NPH[k.lay]&&Array.isArray(k.p))))s.y12=[];if(s.ml==='p4')s.ml='op4';for(const k in M)if(M[k].my)delete M[k];for(const k in s.my)addMy(k);s.pick=s.pick.map((k,i)=>M[k]?k:SETS.season[1][i]);s.stk=s.stk.filter(o=>o.k==='text'||o.k==='photo'||M[o.k]||BIT[o.k])};
const addMy=(k,q=s.my[k])=>{M[k]=[q.n,'내가 오린 것',q.g,q.p.map(p=>[p.d,p.c,'b',0,p.p])];M[k].my=1};
const boot=d=>{let o=d&&d.s;if(!o)try{o=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}if(o)load(o);else s=fromKit(s,KITS[0],'k0');ky=s.mode==='year'?1:0;loadPh();start()};
let saveT;const persist=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}},300)};
const snap=()=>{undo.push(JSON.stringify(s));if(undo.length>60)undo.shift();$('#undo').disabled=false};
const set=(o,keep)=>{if(!keep)snap();Object.assign(s,o);after()};
const m0=()=>{if(!s.m&&!isY12(s))s.m=1};
const after=()=>{m0();persist();draw();panel()};
// ---------- 사진 보관 (이 기기 안에만) ----------
let dbp=null;const db=()=>dbp||(dbp=new Promise((ok,no)=>{const q=indexedDB.open('yeonlyeok',1);q.onupgradeneeded=()=>q.result.createObjectStore('ph');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}));
const tx=async(m,f)=>{try{const d=await db();return await new Promise((ok,no)=>{const q=f(d.transaction('ph',m).objectStore('ph'));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}catch(e){return null}};
const toImg=b=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(b)});
const phIds=()=>[...new Set([...Object.values(s.ph).map(p=>p.i),...s.stk.filter(o=>o.k==='photo').map(o=>o.i)])];
async function loadPh(){let n=0;for(const i of phIds())if(!PH.has(i)){const b=await tx('readonly',t=>t.get(i));if(b)try{PH.set(i,await toImg(b));n++}catch(e){}}if(n){draw();panel()}}
async function addPhoto(f){const im=await toImg(f),k=Math.min(1,1700/Math.max(im.naturalWidth,im.naturalHeight)),c=mk(im.naturalWidth*k,im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.9)),id='p'+Date.now().toString(36)+(Math.random()*1e4|0);PH.set(id,await toImg(b));tx('readwrite',t=>t.put(b,id));return id}
const NMAX=()=>s.mode==='year'?20:12,pfx=()=>s.mode==='year'?'y':''+s.m;
// 이 쪽 사진을 0번부터 빈 칸 없이 당긴다
const packPh=p=>{const K=Object.keys(s.ph).filter(k=>k.startsWith(p+'-')&&/^\d+$/.test(k.slice(p.length+1))).sort((a,b)=>+a.slice(p.length+1)-+b.slice(p.length+1)),V=K.map(k=>s.ph[k]);K.forEach(k=>delete s.ph[k]);V.forEach((v,i)=>s.ph[p+'-'+i]=v);return V.length};
let sc='all',ms=0,px=null,want=null;
// ---------- 사진끼리 자리 바꾸기 ----------
const pgN=m=>isY12(s)?m?m+'번째 장':'표지':m+'월';const phMon=k=>k[0]==='y'?'':isY12(s)?k.split('-')[0]==='0'?'표지':k.split('-')[0]+'장':k.split('-')[0]+'월',phList=all=>{const y=s.mode==='year',R=k=>{const[p,q]=k.split('-');return(p==='y'?0:+p)*1000+(/^\d+$/.test(q)?+q:900)};return Object.keys(s.ph).filter(k=>y?/^y-\d+$|-(mo|in)$/.test(k):/^\d+-/.test(k)&&(all||k.startsWith(s.m+'-'))).sort((a,b)=>R(a)-R(b))};
const tapPh=k=>{if(px&&!s.ph[px])px=null;if(!px||px===k){px=px?null:k;panel();overlay();if(px){const e=$('.strip'),P=$('#panel'),b=tab==='kit'&&$('.kbar');if(e)P.scrollTop+=e.getBoundingClientRect().top-P.getBoundingClientRect().top-(b?b.offsetHeight:40)}return}snap();const t=s.ph[px];s.ph[px]=s.ph[k];s.ph[k]=t;const A=phMon(px),B=phMon(k);px=null;after();note(A!==B&&A&&B?`${A} 사진과 ${B} 사진의 자리를 바꿨어요.`:'두 사진의 자리를 바꿨어요.')};
const dropPh=k=>{const[p,q]=k.split('-');delete s.ph[k];if(/^\d+$/.test(q)){packPh(p);s.au=1}};
// 사진 자르기: 하나를 눌렀으면 그 사진만, 아니면 지금 화면의 사진 모두
const cropKeys=()=>px?(/-\d+$/.test(px)?[px]:[]):Object.keys(s.ph).filter(k=>new RegExp('^'+(s.mode==='year'?'y':s.m)+'-\\d+$').test(k));
const cropUI=()=>{const K=cropKeys();if(!K.length)return'';const v=s.ph[K[0]].r||'',eq=K.every(k=>(s.ph[k].r||'')===v),f=s.ph[K[0]];return`<div class="crop"><b>${px?'이 사진 자르기':'사진 모두 자르기'}</b><div class="opts" style="--n:4">${[['','원본대로'],['11','정사각형'],['34','세로'],['43','가로']].map(q=>`<button type="button" data-crop="${q[0]}" aria-pressed="${eq&&q[0]===v}">${q[1]}</button>`).join('')}</div>${px?range('p-z-'+px,'확대',f.z,0,200,2)+range('p-x-'+px,'좌우',f.x,-50,50,1)+range('p-y-'+px,'위아래',f.y,-50,50,1):''}</div>`};
const strip=()=>{if(px&&!s.ph[px])px=null;const L=phList(!!px);if(!L.length)return'';const from=px&&px.split('-')[0],mv=px&&s.mode==='month'&&+from!==s.m&&cntPh(s,s.m)<12;
 return`<div class="strip${px?' on':''}">${L.map((k,i)=>{const im=PH.get(s.ph[k].i),n=phMon(k);return`<div><button type="button" class="t" data-tp="${k}" aria-pressed="${k===px}" aria-label="${n} ${i+1}번째 사진">${im?`<img src="${im.src}" alt="">`:i+1}${n&&(px||s.mode==='year')?`<i>${n}</i>`:''}</button>${px?'':`<button type="button" class="x" data-drop="${k}" aria-label="${n} ${i+1}번째 사진 빼기"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>`}</div>`}).join('')}</div>`
 +(px?`<p><b>자리를 바꿀 다른 사진을 눌러 주세요.</b> ${s.mode==='year'?'위 목록이나 미리보기에서 누르면 돼요.':'다른 달 사진을 눌러도 돼요.'}</p><div class="opts" style="--n:${mv?4:3}">${mv?`<button type="button" data-mvhere>${pgN(s.m)}로<br>옮기기</button>`:''}<button type="button" data-ph="${px}">새 사진으로</button><button type="button" data-drop="${px}">빼기</button><button type="button" data-tp="${px}">취소</button></div>`:`<p>사진을 누른 다음 다른 사진을 누르면 서로 자리가 바뀌어요. 얼굴이 잘리면 그 사진을 눌러 보이는 곳을 옮겨 주세요.</p>`)+cropUI()};const file=$('#file');const pick=w=>{want=w;file.multiple=['all','fill','deal'].includes(w.t);file.value='';file.click()};
file.onchange=async()=>{const fs=[...file.files];if(!fs.length||!want)return;const w=want;try{const ids=[];const room=w.t==='fill'?NMAX()-Object.keys(s.ph).filter(k=>new RegExp('^'+pfx()+'-\\d+$').test(k)).length:0;if(w.t==='fill'&&room<1){note(`사진은 ${NMAX()}장까지 넣을 수 있어요.`);return}const lim=w.t==='fill'?room:w.t==='deal'?48:12;if(fs.length>3)note('사진을 넣는 중이에요…');for(const f of fs.slice(0,lim))ids.push(await addPhoto(f));
  if(w.t==='st'){addSt({k:'photo',i:ids[0],z:.14,fr:'pola'});return}
  if(w.t==='fill'){snap();const p=pfx();let n=packPh(p);ids.forEach(i=>s.ph[p+'-'+n++]={i,x:0,y:0,z:0});s.au=1;after();note(fs.length>ids.length?`${NMAX()}장까지 넣을 수 있어서 앞의 ${ids.length}장만 넣었어요.`:`사진 ${n}장에 맞춰 배치했어요.`);return}
  if(w.t==='deal'){snap();for(const k in s.ph)if(/^[1-9]\d?-\d+$/.test(k))delete s.ph[k];const N=ids.length,c={};ids.forEach((i,q)=>{const m=N<=12?q+1:Math.floor(q*12/N)+1,n=c[m]=(c[m]||0)+1;s.ph[m+'-'+(n-1)]={i,x:0,y:0,z:0}});s.au=1;after();note(N<12?`1월부터 ${N}월까지 한 장씩 넣었어요.`:`사진 ${N}장을 12달에 나눠 넣었어요.`);return}
  snap();if(w.t==='all')ids.forEach((i,n)=>{const m=ids.length===1?s.m:n+1;s.ph[m+(s.mode==='year'||['in','under','grid'].includes(s.ml)?'-in':'-0')]={i,x:0,y:0,z:0}});else{s.ph[w.k]={i:ids[0],x:0,y:0,z:0};px=null;if(w.k.endsWith('-mo'))delete s.ph[w.k.replace('-mo','-in')]}if(tab!=='month'&&tab!=='kit')tab='photo';after()}catch(e){note('이 사진은 열 수 없어요. JPG나 PNG로 골라 주세요.')}};
let noteT;const note=t=>{$('#note').textContent=t;$('#note').hidden=false;clearTimeout(noteT);noteT=setTimeout(()=>$('#note').hidden=true,3500)};
// ---------- 미리보기 ----------
// 눌렀는데 그림이 그대로면 고장이 아니라는 걸 알려 준다
let chk=null;const pix=()=>{const d=base.getContext('2d').getImageData(0,0,base.width,base.height).data,t=top_.getContext('2d').getImageData(0,0,top_.width,top_.height).data;let h=base.width*7+base.height;for(let i=0;i<d.length;i+=4)h=(h*31+d[i]+d[i+1]*3+d[i+2]*7+t[i]*5+t[i+1]+t[i+3])|0;return h};
let drag=null,TB=null,DP=[],tsel=0,stw='auto',stc=false,sday=0;const base=$('#base'),top_=$('#top'),paper=$('#paper');let raf=0,css0=[0,0];
const tkey=()=>s.mode==='year'?'y':'m';
const pg=()=>s.mode==='year'?'y':s.m;
function fit(){const st=$('#stage'),d=dims(s),cs=getComputedStyle(st),W=st.clientWidth-parseFloat(cs.paddingLeft)*2,H=st.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),M=[$('#mprev'),$('#mnext')];let k=Math.min(W/d.w,H/d.h);
 // 달 넘김 버튼이 달력을 덮으면 달력 아래로 내린다
 const lap=s.mode==='month'&&(st.clientWidth-d.w*k)/2<56;if(lap)k=Math.min(W/d.w,(H-50)/d.h);css0=[d.w*k,d.h*k];paper.style.width=css0[0]+'px';paper.style.height=css0[1]+'px';paper.style.marginBottom=lap?'50px':'';const r=paper.getBoundingClientRect(),q=st.getBoundingClientRect();
 M.forEach((b,i)=>{b.style.top=lap?r.bottom-q.top+6+'px':'';b.style.left=lap?`calc(50% ${i?'+ 8px':'- 52px'})`:'';b.style.right=lap?'auto':''})}
function draw(){m0();cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{fit();const k=Math.min(3,Math.max(2,devicePixelRatio||1)),c=render(s,s.m,Math.min(1500,css0[0]*k));base.width=c.width;base.height=c.height;base.getContext('2d').drawImage(c,0,0);TB=TBX&&[TBX[0]/base.width,TBX[1]/base.height,TBX[2]/base.width,TBX[3]/base.height];DP=dpos.map(q=>[q[0],q[1],q[2]/base.width,q[3]/base.height,q[4]/Math.min(base.width,base.height)]);if(!drag)for(const o of s.stk)if(o.at&&onPg(s,o,pg()))Object.assign(o,fitAt(o,base.width,base.height));c.width=0;overlay();if(chk){const k=chk;chk=null;if(k.s!==JSON.stringify(s)&&(k.pic&&k.own||k.h===pix())&&$('#note').hidden)note(k.pic?'이 배치에는 그림이 없어서 달라지는 게 없어요. ‘배치·사진’에서 그림이 있는 배치를 골라 주세요.':'지금 화면에서는 달라지는 게 없는 설정이에요.')}$('#where').textContent=s.mode==='year'?s.y+'년 연력':s.y+'년 '+(isY12(s)?'연력 · ':'')+pgN(s.m);$('#mprev').hidden=$('#mnext').hidden=s.mode==='year'})}
const R0=o=>{const u=Math.min(...css0);if(o.k==='text'){const w=[...o.t].length*o.z*u*.55+o.z*u*.3;return[w,o.z*u*.72]}if(o.k==='photo'){const im=PH.get(o.i),q=o.fr==='circle'||o.fr==='heart'||!im?1:im.naturalHeight/im.naturalWidth;return[o.z*u*1.06,o.z*u*(q+.06)]}return[o.z*u*(o.k==='tape'?2.1:1.25),o.z*u*(o.k==='tape'?.6:1.25)]};
// 오프린트미 크기일 때만 보이는 재단선·스프링 자리. 저장 파일에는 그리지 않는다
function guide(x){const d=dims(s);if(!d.pr)return;const k=top_.width/d.w,W=d.w,H=d.h;x.save();x.scale(k,k);if(!isPP(s)){x.fillStyle='rgba(255,255,255,.34)';x.fillRect(0,0,W,isWL(s)?11:13);const n=Math.round((W-12)/8);for(let i=0;i<=n;i++){const X=6+(W-12)*i/n;x.fillStyle='rgba(50,55,65,.5)';x.beginPath();x.roundRect(X-1.3,4.4,2.6,3.4,.7);x.fill();x.strokeStyle='rgba(50,55,65,.5)';x.lineWidth=.7;x.beginPath();x.moveTo(X,0);x.lineTo(X,5);x.stroke()}}
 x.strokeStyle='rgba(40,90,160,.75)';const lw=Math.min(W,H)/430;x.lineWidth=lw;x.setLineDash([lw*6,lw*4.5]);x.strokeRect(1,1,W-2,H-2);x.setLineDash([]);x.strokeStyle='rgba(224,47,60,.55)';x.lineWidth=lw*.85;x.strokeRect(1+d.pr,1+d.top,W-2-2*d.pr,H-2-d.top-d.bot);x.restore()}
function overlay(){top_.width=base.width;top_.height=base.height;const x=top_.getContext('2d');guide(x);stickers(x,top_.width,top_.height,s,pg());const k=top_.width/css0[0],o=s.stk[sel];const b=$('#sbox');
 if(o&&onPg(s,o,pg())){const[w,h]=R0(o).map(v=>Math.max(v,24));b.hidden=false;$('#sdel').hidden=false;b.style.cssText=`left:${o.x*css0[0]-w}px;top:${o.y*css0[1]-h}px;width:${2*w}px;height:${2*h}px;transform:rotate(${o.a||0}rad)`}else if(tsel&&TB&&!o){const w=TB[2]*css0[0],h=TB[3]*css0[1];b.hidden=false;$('#sdel').hidden=true;b.style.cssText=`left:${TB[0]*css0[0]-w}px;top:${TB[1]*css0[1]-h}px;width:${2*w}px;height:${2*h}px`}else b.hidden=true;
 if(px&&(tab==='kit'||tab==='photo')){const q=slots.find(q=>q[0]===px)||(s.mode==='year'&&/-(mo|in)$/.test(px)?['',...hits[+px.split('-')[0]-1]]:null);if(q){x.strokeStyle='#d62f3f';x.lineWidth=4*k;x.beginPath();x.roundRect(q[1],q[2],q[3],q[4],8*k);x.stroke()}}
 if((tab==='month'||tab==='kit'&&ms&&!px)&&s.mode==='year'){const h=hits[s.m-1];if(h){x.strokeStyle='#d62f3f';x.lineWidth=2*k;x.setLineDash([7*k,5*k]);const p=3*k;x.beginPath();x.roundRect(h[0]+p,h[1]+p,h[2]-2*p,h[3]-2*p,10*k);x.stroke()}}}
let tapSlot=null;const pos=e=>{const r=paper.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
paper.addEventListener('pointerdown',e=>{if(e.target.closest('#sdel'))return;const[x,y]=pos(e),o=s.stk[sel];
 if(e.target.closest('#ssize')&&o){snap();const dx=(x-o.x)*css0[0],dy=(y-o.y)*css0[1];drag={t:'z',d:Math.hypot(dx,dy),z:o.z,a:(o.a||0)-Math.atan2(dy,dx)}}
 else if(e.target.closest('#ssize')&&tsel&&TB){snap();const k=tkey(),t={...(s.tp[k]||{})};drag={t:'Z',k,z:1+(t.z||0),d:Math.hypot((x-TB[0])*css0[0],(y-TB[1])*css0[1])}}
 else{let hit=-1;for(let i=s.stk.length-1;i>=0;i--){const q=s.stk[i];if(!onPg(s,q,pg()))continue;const dx=(x-q.x)*css0[0],dy=(y-q.y)*css0[1],a=-(q.a||0),[w,h]=R0(q);if(Math.abs(dx*Math.cos(a)-dy*Math.sin(a))<Math.max(w,20)&&Math.abs(dx*Math.sin(a)+dy*Math.cos(a))<Math.max(h,20)){hit=i;break}}
  if(hit>=0){snap();sel=hit;stc=true;drag={t:'m',x:x-s.stk[hit].x,y:y-s.stk[hit].y};if(tab!=='sticker')go('sticker');else panel()}
  else if(TB&&!px&&Math.abs(x-TB[0])<TB[2]&&Math.abs(y-TB[1])<TB[3]){if(sel>=0)sel=-1;const k=tkey(),t=s.tp[k]||{};tsel=1;snap();drag={t:'T',k,x:x-(t.x||0),y:y-(t.y||0),mv:0}}
  else{if(tsel&&tab!=='title'){tsel=0;overlay()}if(sel>=0){sel=-1;overlay();panel();return}
   if(tab==='sticker'){const u=Math.min(...css0);let b=null,bd=1e9;for(const q of DP){const r=Math.hypot((x-q[2])*css0[0],(y-q[3])*css0[1]);if(r<bd){bd=r;b=q}}if(b&&bd<Math.max(16,b[4]*u*1.6)){if(isY12(s))sdm=b[0];else s.m=b[0];sday=b[1];stw='date';panel();overlay()}return}const sl=slots.slice().reverse().find(q=>x*base.width>=q[1]&&x*base.width<q[1]+q[3]&&y*base.height>=q[2]&&y*base.height<q[2]+q[4]);tapSlot=null;if(sl&&!hits.some(h=>s.mode==='year'&&x*base.width>=h[0]&&x*base.width<h[0]+h[2]&&y*base.height>=h[1]&&y*base.height<h[1]+h[3])){tapSlot=sl[0];return}const c=base.width;const h=hits.findIndex(h=>x*c>=h[0]&&x*c<h[0]+h[2]&&y*base.height>=h[1]&&y*base.height<h[1]+h[3]);if(h>=0&&s.mode==='year'){s.m=hits[h][4];og=null;const q=[s.m+'-mo',s.m+'-in'].find(k=>s.ph[k]);if(q&&(tab==='kit'||tab==='photo')){ms=1;tapSlot=q;return}go('month')}else if(s.mode==='month')go('month')}}
 overlay();if(drag){paper.setPointerCapture(e.pointerId);e.preventDefault()}});
paper.addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=pos(e),o=s.stk[sel];
 if(drag.t==='T'||drag.t==='Z'){const t={...(s.tp[drag.k]||{})};if(drag.t==='T'){t.x=Math.max(-.9,Math.min(.9,x-drag.x));t.y=Math.max(-.95,Math.min(.95,y-drag.y))}else t.z=Math.max(-.7,Math.min(1.6,drag.z*Math.hypot((x-TB[0])*css0[0],(y-TB[1])*css0[1])/drag.d-1));drag.mv=1;s.tp={...s.tp,[drag.k]:t};draw();return}
 if(!o)return;if(drag.t==='m'){if(o.at&&!o.dx&&!o.dy){o.dx=1e-6;draw()}o.x=Math.min(1,Math.max(0,x-drag.x));o.y=Math.min(1,Math.max(0,y-drag.y))}else{const dx=(x-o.x)*css0[0],dy=(y-o.y)*css0[1];o.z=Math.min(.6,Math.max(.008,drag.z*Math.hypot(dx,dy)/drag.d));o.a=drag.a+Math.atan2(dy,dx);if(o.at&&!o.dx&&!o.dy)draw()}overlay()});
paper.addEventListener('click',()=>{const k=tapSlot;tapSlot=null;if(!k)return;if(s.ph[k]&&(tab==='kit'||tab==='photo'))tapPh(k);else if(s.ph[k])go('photo');else if(tab==='kit'&&!s.ph[k])pick({t:'fill'});else pick({k})});
const end=()=>{if(drag){const g=drag,o=s.stk[sel];drag=null;if(g.t==='T'&&!g.mv){undo.pop();$('#undo').disabled=!undo.length}if(o&&o.at&&g.t==='m'){const p=DP.find(q=>q[0]===o.at[0]&&q[1]===o.at[1]);if(p){o.dx=o.x-p[2];o.dy=o.y-p[3];if(Math.hypot(o.dx*css0[0],o.dy*css0[1])<p[4]*Math.min(...css0)*.7&&!s.stk.some(k=>k!==o&&k.pg===o.pg&&k.at&&k.at+''===o.at+''&&!k.dx&&!k.dy))o.dx=o.dy=0}draw()}persist();if(g.t==='T'||g.t==='Z'){draw();if(tab==='title')panel()}}};paper.addEventListener('pointerup',end);paper.addEventListener('pointercancel',end);
$('#sdel').onclick=()=>{snap();s.stk.splice(sel,1);sel=-1;after()};
// ---------- 섞기 ----------
const pickR=a=>a[Math.random()*a.length|0];
const SEASON=['xmas','hallo','chu','seol','sea','picnic','grad'],onlyS=new Set(SEASON.flatMap(k=>SETS[k][1]).filter(k=>!['paper','paper2','paper3','paper4','paper5','paper6','paper7','paper8'].some(p=>SETS[p][1].includes(k))));
function shuffle(what){snap();s.seed=1+(Math.random()*9999|0);const all=SEASON.includes(s.set)?[...SETS[s.set][1]]:Object.keys(M).filter(k=>!onlyS.has(k)&&(s.set==='vil'?/^hv\d/.test(k):!/^hv\d/.test(k))&&(s.set&&s.set!=='any'?SETS[s.set][1].includes(k)||SETS[s.set][1].some(q=>M[q][1]===M[k][1]&&M[k][1]!=='계절'):true)),P0=palOf(s),L=MIX[s.mix][1];
 const used=new Set(s.pick.filter((k,i)=>s.lock[i+1]));
 for(let m=1;m<=12;m++){if(s.lock[m])continue;const near=[m-1,m-3];
  if(what!=='color'){let k,t=0;do k=pickR(all);while(used.has(k)&&t++<80);used.add(k);s.pick[m-1]=k;delete s.ng[m]}
  if(what!=='shape'){recolor(m,P0,L,near)}}
 if(what!=='shape')s.orn=[pickR(['strawberry','heart','tomato','apple','clover','bow','cherry','lemon']),pickR(['daisy','star','blossom','clover','mushroom','sun'])];
 after()}
function recolor(m,P0,L,near){let c,p,t=0;do c=pickR(P0);while(near.some(n=>s.col[n]===c)&&t++<30);t=0;do p=pickR(L);while(near.some(n=>s.pat[n]===p)&&t++<12);s.col[m]=c;s.pat[m]=p;delete s.own[m];delete s.tex[m]}
const recolorAll=()=>{for(let m=1;m<=12;m++)if(!s.lock[m])recolor(m,palOf(s),MIX[s.mix][1],[m-1,m-3])};
// ---------- 분류 ----------
const LG=[['시즌',['year','seol','grad','picnic','sea','hallo','chu','xmas']],['손오림',['bakery','shop','marker','lilac','nightp','snackp','zoo','garden','school','retrop','vil']],['캐릭터',['mong','mongf','cos','nap','robo','doodle','toy','village','wonky','pet','mallang','island']],['색감',['collage','mocha','cotton','monop','pinkdot','modern']],['재질',['feltp','felt','quilt','knit','crayp','crayon','water','pixel','line']]];
const SG=[['시즌',['year','seol','grad','picnic','sea','hallo','chu','xmas']],['손오림',['paper','paper2','paper3','paper4','paper5','paper6','paper7','paper8','vil','bread','breadp']],['캐릭터',['mong','cos','nap','robo','doodle','toy','village','wonky','pet','mallang','island']],['기본',['season','mood','fruit','animal','snack','thing','retro']]];
const PG={시즌:['seol','grad','picnic','sea','hallo','chu','xmas'].map(k=>[SETS[k][0],SETS[k][1]]),손오림:[['문방구','paper'],['놀이터','paper2'],['티타임','paper3'],['간식','paper4'],['동물','paper5'],['소품','paper6'],['자연','paper7'],['학교','paper8'],['지붕 집','vil'],['빵집','bread'],['빵 친구들','breadp']].map(p=>[p[0],p[1]==='bread'?[...SETS.bread[1],'brSobo','brToast','brMuff','brTart']:SETS[p[1]][1]]),캐릭터:['mong','cos','nap','robo','doodle','toy','village','wonky','pet','mallang','island'].map(k=>[SETS[k][0],SETS[k][1]]),기본:['계절','동물','과일','간식','소품','레트로'].map(c=>[c,Object.keys(M).filter(k=>M[k][1]===c)])};
const lgOf=k=>(LG.find(g=>g[1].includes(k))||LG[0])[0],pgOf=k=>{if(M[k].my)return['내 것',''];for(const g in PG){const q=PG[g].find(p=>p[1].includes(k));if(q)return[g,q[0]]}return['기본','계절']};
let lg='',sg='',og=null,ng=['조각',''],more=false;
// 오브제 고르기: 큰 묶음 → 주제 → 그림
const picker=(id,cur,attr,sel)=>{const my=Object.keys(s.my),G=[...(id==='st'?['조각']:[]),...Object.keys(PG),...(my.length?['내 것']:[])],sub=PG[cur[0]],L=cur[0]==='조각'?Object.keys(BIT):cur[0]==='내 것'?my:(sub.find(p=>p[0]===cur[1])||sub[0])[1];
 return `<div class="opts grp" style="--n:${G.length}">${G.map(g=>`<button type="button" data-pg="${id}" data-g="${g}" aria-pressed="${cur[0]===g}">${g}</button>`).join('')}</div>${sub?`<div class="scroll row">${sub.map((p,i)=>`<button type="button" data-ps="${id}" data-g="${p[0]}" aria-pressed="${cur[1]===p[0]||!sub.some(q=>q[0]===cur[1])&&!i}">${p[0]}</button>`).join('')}</div>`:''}<div class="thumbs">${L.filter(k=>M[k]||BIT[k]).map(k=>`<button type="button" data-${attr}="${k}" aria-pressed="${k===sel}"><canvas width="130" height="130"></canvas><span>${(M[k]||BIT[k])[0]}</span></button>`).join('')}</div>`};
// ---------- 완성 세트 ----------
const RK='yeonlyeok-sets';let rk=[];try{rk=JSON.parse(localStorage.getItem(RK)||'[]').filter(k=>LOOK[k.l]&&BG[k.bg]&&k.p.every(q=>M[q]))}catch(e){}
let ky=1;const nph=()=>NPH[s.mode==='year'?s.yl:s.ml]||0,kitOf=id=>!id?null:id[0]==='r'?rk.find(k=>k.id===id):KITS[+id.slice(1)];
const moreKits=n=>{const N=[];while(N.length<n){const k=randKit(ky,N.slice(-4));k.id='r'+Date.now().toString(36)+N.length;N.push(k)}rk=[...N,...rk];for(const y of[true,false]){const o=rk.filter(k=>kitYear(k)===y);if(o.length>24){const x=new Set(o.slice(24));rk=rk.filter(k=>!x.has(k))}}try{localStorage.setItem(RK,JSON.stringify(rk))}catch(e){}return N};
// 같은 그림·느낌의 연력 ↔ 월 달력 짝 찾기
const twin=(id,y)=>{const k=id&&kitOf(id),L=KITS.map((q,i)=>[q,i]).filter(q=>kitYear(q[0])===!!y),f=k&&(L.find(q=>q[0].p===k.p)||L.find(q=>q[0].l===k.l));return(f||L[0])[1]};
const useKit=id=>{px=null;const k=kitOf(id);if(!k)return;snap();sel=-1;s=fromKit(s,k,id);after();if(!kitYear(k))note('1월부터 12월까지 12달이 모두 만들어졌어요.')};
const kc=new Map();function card(id){const k=kitOf(id),q={...fromKit(s,k,id),stk:[],size:'a4'},y=kitYear(k),key=[id,s.y,s.m,s.start,s.title,s.events.length,Object.entries(q.ph).filter(([a])=>a.startsWith(y?'y-':s.m+'-')||y&&/-(mo|in)$/.test(a)).map(([a,f])=>a+Object.values(f)+PH.has(f.i)),fontsOk].join();let c=kc.get(key);if(!c){const h=hits,l=slots;c=render(q,s.m,k.ori==='p'?300:400,0);hits=h;slots=l;kc.set(key,c);if(kc.size>64)kc.delete(kc.keys().next().value)}return c}
// 12장짜리 세트 카드: 12달을 한 장에 모아 보여 준다. 한 쪽씩 나눠 그려 화면이 멈추지 않게 한다
const gc=new Map(),set12=id=>use12(s,mk12([11,27,35,52][+id.slice(1)]),id);
function yearCard(id){const z=id[0]==='z',k=z?null:kitOf(id),q={...(z?set12(id):fromKit(s,k,id)),stk:[],size:'a4'},key=[id,s.y,s.start,s.title,q.ori,s.events.length,Object.entries(q.ph).filter(([a])=>/^\d/.test(a)).map(([a,f])=>a+Object.values(f)+PH.has(f.i)),JSON.stringify(q.pz||{}),fontsOk].join();let g=gc.get(key);if(!g){const p=q.ori==='p',C=p?4:3,w=p?92:124,h=p?130:88,c=mk(C*w+(C-1)*6,12/C*h+(12/C-1)*6);g={c,n:0,step:()=>{const i=g.n++,K=[hits,slots,dpos,TBX];q.m=i+1;const m=render(q,i+1,w*1.5,0);[hits,slots,dpos,TBX]=K;c.getContext('2d').drawImage(m,(i%C)*(w+6),(i/C|0)*(h+6),w,h)}};gc.set(key,g);if(gc.size>48)gc.delete(gc.keys().next().value)}return g}
let fontsOk=0;
const ph12=()=>[...Array(12)].reduce((a,_,i)=>a+cntPh(s,i+1),0),kph=k=>kitYear(k)?cntPh(s,'y'):ph12();
const cards=L=>`<div class="kits">${L.map(([id,k])=>`<button type="button" data-kit="${id}" aria-pressed="${s.kit===id}"><canvas width="400" height="400"></canvas><b>${k.n}</b><span>${k.ori==='p'?'세로':'가로'}${kitYear(k)?'':' · 12달'}${kph(k)?' · 내 사진 '+kph(k)+'장':''}</span></button>`).join('')}</div>`;
// ---------- 조각 UI ----------
const chips=(id,items,cur,cols)=>`<div class="opts" data-set="${id}" style="--n:${cols}">${items.map(([k,n])=>`<button type="button" data-v="${k}" aria-pressed="${String(k)===String(cur)}">${n}</button>`).join('')}</div>`;
const ent=o=>Object.entries(o).map(([k,v])=>[k,v[0]]);
const tog=(id,n)=>`<button type="button" class="tog" data-tog="${id}" aria-pressed="${!!s[id]}">${n}</button>`;
const range=(id,n,v,a,b,st)=>`<label class="rng"><span>${n}</span><input type="range" id="r-${id}" data-range="${id}" min="${a}" max="${b}" step="${st}" value="${v}"></label>`;
const colors=(id,cur,extra='')=>`<div class="cols" data-col="${id}">${extra}${[...new Set([...palOf(s),...PALS.bold[1],'#f7f1e4','#26242a'])].map(c=>`<button type="button" data-c="${c}" style="--c:${c}" aria-label="색 ${c}" aria-pressed="${c===cur}"></button>`).join('')}<label class="any" title="다른 색"><input type="color" id="c-${id}" value="${/^#.{6}$/.test(cur||'')?cur:'#5b9fe0'}"><span>＋</span></label></div>`;
const pats=(id,cur,c)=>`<div class="pats" data-pat="${id}">${Object.entries(PATS).map(([k,n])=>`<button type="button" data-p="${k}" data-pc="${c}" aria-pressed="${k===cur}"><canvas width="104" height="104"></canvas><span>${n}</span></button>`).join('')}</div>`;
const H=t=>`<h3>${t}</h3>`;
const scope=()=>s.mode==='month'?`<div class="opts" style="--n:2"><button type="button" data-sc="all" aria-pressed="${sc==='all'}">12달 모두</button><button type="button" data-sc="one" aria-pressed="${sc==='one'}">${s.m}월만</button></div>`:'';
const opn=()=>isOP(s)?'오프린트미 탁상 ':isWL(s)?'오프린트미 벽걸이 ':isPP(s)?'오프린트미 포스터 ':'';
const sizeBox=y=>`<details class="opd" ${isCal(s)||isPP(s)?'open':''}><summary>만들 크기: ${opn()}${SIZE[s.size][0]}</summary>${chips('size',[['a4','A4<small>210×297</small>']],s.size,1)}${y?'<b class="sb">오프린트미 포스터</b>'+ppBox():''}<b class="sb">오프린트미 벽걸이 달력</b>${wlBox()}<b class="sb">오프린트미 탁상 캘린더</b>${opBox()}</details>`;
const szc=([k,v])=>[k,`${v[0]}<small>${v[1]}</small>`];
const ppBox=()=>chips('size',PPS.map(k=>szc([k,SIZE[k]])),s.size,4)+(isPP(s)?`<p>재단 여백 1mm까지 넣어 ${dims(s).w}×${dims(s).h}mm로 저장돼요. 미리보기의 점선은 잘리는 선, 빨간 선은 안전선이에요. 이 선은 저장한 파일에 나오지 않아요. 저장 창에서 인쇄용 PDF를 받아 오프린트미에 올리면 돼요.</p>`:'');
const opBox=()=>chips('size',OPS.map(k=>szc([k,SIZE[k]])),s.size,2)+(isOP(s)?`<p>받침대를 뺀 종이 크기예요. 재단 여백 1mm까지 넣어 ${SIZE[s.size][2]}×${SIZE[s.size][3]}mm로 저장돼요. 미리보기의 점선은 잘리는 선, 빨간 선은 안전선이에요. 스티커와 제목은 빨간 선 안에 두세요. 이 선과 스프링 표시는 저장한 파일에 나오지 않아요.</p>`:'')+`<div class="opts" style="--n:1"><button type="button" data-od="op">탁상 25쪽 만들기</button></div>`;
const wlBox=()=>chips('size',WLS.map(k=>szc([k,SIZE[k]])),s.size,2)+(isWL(s)?`<p>재단 여백 1mm까지 넣어 ${dims(s).w}×${dims(s).h}mm로 저장돼요. 미리보기의 점선은 잘리는 선, 빨간 선은 안전선이에요. 이 선과 스프링 표시는 저장한 파일에 나오지 않아요.</p>`:'')+`<div class="opts" style="--n:1"><button type="button" data-od="wl">벽걸이 13쪽 만들기</button></div>`;
const oszT=()=>{const c=objCap(s,s.m),p=Math.round(Math.min(c,s.osize)/c*100);return p>=100?'최대':p+'%'};
const osz=()=>{const c=objCap(s,s.m);return c?`<label class="rng"><span>오브제 크기</span><input type="range" id="r-osize" data-range="osize" min="0.4" max="${c}" step="0.01" value="${Math.min(c,s.osize)}"><output id="osv">${oszT()}</output></label>`:`<p>지금 배치에는 그림이 없어서 오브제 크기를 바꿀 수 없어요.</p>`};
// 사진이 두 장 이상 놓이는 화면에서만 보이는 지그재그 슬라이드
const phN=()=>{const y=s.mode==='year',an=s.au?cntPh(s,y?'y':s.m):0;return an||(isY12(s)?NPH[y12k(s,s.m).lay]:y?{y2:2,y3:3}[s.yl]:{p1:1,p2:2,p3:3,op1:1,op2:2,op4:4}[s.ml])||0};
const zln=q=>`<svg viewBox="0 0 20 24" width="18" height="22" aria-hidden="true"><path d="${q}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
const zigUI=()=>!phN()?'':`<label class="rng zg"><span>사진 배치</span>${zln('M5 4L15 20')}<input type="range" id="r-pz" data-range="pz" min="-1" max="1" step="0.05" value="${zigOf(s,pg())}" aria-label="사진 지그재그 배치">${zln('M15 4L5 20')}</label><p>${phN()>1?'가운데는 일렬, 양쪽 끝으로 갈수록 지그재그가 돼요.':'양쪽 끝으로 밀면 사진 자리가 바뀌어요.'}</p>${s.mode==='month'?'<div class="opts" style="--n:1"><button type="button" data-pzall>이 사진 배치를 12달에 똑같이</button></div>':''}`;
// 종류(연력·월 달력·연력 12장)를 오갈 때: 사진·기념일·스티커·제목은 함께 가고, 각 종류의 디자인은 따로 기억해 둔다
const SHARE=['ph','stk','events','title','orn','pz','y','m','start','my','alt','sun','sat','hol'],kind=()=>isY12(s)?'z':s.mode==='year'?'y':'m';
const keepAlt=()=>{const q={};for(const k in s)if(!SHARE.includes(k))q[k]=s[k];s.alt={...s.alt,[kind()]:JSON.parse(JSON.stringify(q))}};
const backAlt=t=>{const q=(s.alt||{})[t];if(!q||q.mode!==(t==='y'?'year':'month')||!SIZE[q.size]||!Array.isArray(q.pick)||!BG[q.bg])return false;const keep={};for(const k of SHARE)keep[k]=s[k];load({...JSON.parse(JSON.stringify(q)),...keep});return true};
const kyBar=v=>`<div class="opts grp" style="--n:3">${[[1,'1년 연력'],[0,'월 달력'],[12,'연력 12장']].map(q=>`<button type="button" data-ky="${q[0]}" aria-pressed="${v===q[0]}">${q[1]}</button>`).join('')}</div>`;
// 연력 12장: 한 쪽에 연력 한 장씩, 12쪽이 한 세트
const kit12=()=>{const m=s.m,n=cntPh(s,m),cur=y12k(s,m),Y=KITS.map((k,i)=>['k'+i,k]).filter(q=>kitYear(q[1]));
 return `<div class="kbar"><div class="opts" style="--n:2">${m?`<button type="button" class="hot" data-fill>${pgN(m)} 사진 ${n?'더 ':''}넣기</button>`:covPh(s).length?'<button type="button" class="hot" data-y12all>한눈에 보기</button>':'<button type="button" class="hot" data-deal>사진 여러 장 넣기</button>'}<button type="button" class="sv" data-save>저장하기</button></div></div>`
 +(!m?`<p>${covPh(s).length?`12장에 넣은 사진 ${covPh(s).length}장이 표지에 모두 모여 있어요. `:'12장에 사진을 넣으면 표지에 모두 모여요. '}사진을 바꾸거나 자르면 표지도 같이 바뀌어요. 표지에는 달력 없이 제목만 들어가요.</p>`:strip()||`<p>한 쪽에 연력이 한 장씩, 12장이 한 세트예요. 표지에는 12장에 넣은 사진이 모두 모여요. 쪽마다 사진을 따로 넣을 수 있어요.</p>`)+(m?zigUI():'')+kyBar(12)
 +(['phone','sq','my',...OPS,...WLS].includes(s.size)?'':chips('ori',[['p','세로'],['l','가로']],s.ori,2))+sizeBox(0)
 +H('몇 번째 장')+`<div class="opts" style="--n:1"><button type="button" data-m="0" aria-pressed="${!m}">표지</button></div>`+months()+`<div class="opts" style="--n:1"><button type="button" data-y12all>표지와 12장 한눈에 보기</button></div><div class="opts" style="--n:1"><button type="button" class="pk" data-deal>사진 여러 장을 12장에 나눠 넣기</button></div>`
 +`<label class="fld"><span>제목</span><input type="text" id="ttl" maxlength="18" placeholder="${s.y}"></label>`
 +H('연력 12장 세트')+`<div class="kits">${Y12S.map((q,i)=>`<button type="button" data-z12="z${i}" aria-pressed="${s.kit==='z'+i}"><canvas width="400" height="400"></canvas><b>${q}</b><span>12장${ph12()?' · 내 사진 '+ph12()+'장':''}</span></button>`).join('')}</div><div class="opts" style="--n:1;margin-top:12px"><button type="button" class="pk" data-r12>시즌 맞춰 랜덤으로 12장 뽑기</button></div>`
 +H(m?pgN(m)+'만 바꾸기':'표지 배경과 제목 색 바꾸기')+(m?'':'<p>고른 세트의 배경과 제목 색이 표지에 들어가요.</p>')+`<div class="kits">${Y.map(([id,k])=>`<button type="button" data-yk="${id}" aria-pressed="${cur.n===k.n}"><canvas width="400" height="400"></canvas><b>${k.n}</b><span>${m?'이 장에 넣기':'표지에 쓰기'}</span></button>`).join('')}</div>`};
const P_={
kit:()=>{if(isY12(s))return kit12();const y=s.mode==='year',p=pfx(),n=cntPh(s,p),m=s.m,R=rk.filter(k=>kitYear(k)===!!ky).map(k=>[k.id,k]),F=KITS.map((k,i)=>['k'+i,k]).filter(q=>kitYear(q[1])===!!ky).sort((p,q)=>/^bread/.test(q[1].t)-/^bread/.test(p[1].t)),mo=s.ph[m+'-mo'],inn=s.ph[m+'-in'],on=!y||ms;
 const pool=[...new Set([...((kitOf(s.kit||'')||{}).p||s.pick),...s.pick,...SETS.paper5[1],...SETS.paper4[1],...SETS.paper7[1]])].filter(k=>M[k]&&!M[k].my).slice(0,36);
 return `<div class="kbar"><div class="opts" style="--n:2"><button type="button" class="hot" data-fill>${y?'':m+'월 '}사진 ${n?'더 ':''}넣기</button><button type="button" class="sv" data-save>저장하기</button></div></div>`
 +(strip()||`<p>세트를 고르고 사진을 원하는 만큼 넣으면 장수에 맞춰 자동으로 배치돼요. ${y?'20':'한 달에 12'}장까지 넣을 수 있어요.</p>`)+zigUI()
 +kyBar(ky?1:0)
 +(y===!!ky&&!['phone','sq','my',...OPS,...WLS].includes(s.size)?chips('ori',[['p','세로'],['l','가로']],s.ori,2):'')
 +(y!==!!ky?'':sizeBox(y))
 +(ky?'':months()+`<div class="opts" style="--n:1"><button type="button" data-y12all>12달 한눈에 보기</button></div><div class="opts" style="--n:1"><button type="button" class="pk" data-deal>사진 여러 장을 12달에 나눠 넣기</button></div>`)
 +(y===!!ky?`<section id="msec"><h3>${on?m+'월만 바꾸기':'원하는 달만 바꾸기'}</h3>${y?`<div class="months">${[...Array(12)].map((_,i)=>`<button type="button" data-ms="${i+1}" aria-pressed="${!!ms&&m===i+1}">${i+1}</button>`).join('')}</div>`:''}`
 +(on?`<div class="opts" style="--n:3"><button type="button" class="hot" data-ph="${m}-mo">${mo||inn?'새 사진으로':'사진으로 바꾸기'}</button><button type="button" data-swap>그림 섞기</button><button type="button" data-orig>처음 그림으로</button></div>${y?'':`<div class="opts" style="--n:2"><button type="button" data-nbg>배경 바꾸기</button><button type="button" data-nfr>사진 틀 바꾸기</button></div>`}${mo||inn?`<div class="opts" style="--n:3"><button type="button" data-pshape="mo" aria-pressed="${!!mo}">사진 카드</button><button type="button" data-pshape="in" aria-pressed="${!mo}">그림 모양대로</button><button type="button" data-tp="${m}-${mo?'mo':'in'}">자리 바꾸기</button></div>`:''}<div class="scroll row pks">${pool.map(k=>`<button type="button" data-pick="${k}" aria-pressed="${!mo&&!inn&&k===s.pick[m-1]}"><canvas width="130" height="130"></canvas><span></span></button>`).join('')}</div>`:`<p>달 번호나 미리보기의 그림을 누르면 그 달만 사진이나 다른 그림으로 바꿀 수 있어요.</p>`)+`</section>`:'')
 +`<div class="opts" style="--n:1;margin-top:18px"><button type="button" class="pk" data-rk>랜덤 세트 6개 뽑기</button></div>`
 +(R.length?H('새로 뽑은 세트')+cards(R):'')+H('추천 완성 세트')+cards(F)},
look:()=>{const cur=lg||lgOf(s.look),g=LG.find(q=>q[0]===cur),cs=sg||(SG.find(q=>q[1].includes(s.set))||SG[0])[0];
 return `<div class="opts grp first" style="--n:${LG.length}">${LG.map(q=>`<button type="button" data-lg="${q[0]}" aria-pressed="${q[0]===cur}">${q[0]}</button>`).join('')}</div><div class="thumbs chr">${g[1].map(k=>`<button type="button" data-look="${k}" aria-pressed="${s.look===k}"><canvas width="230" height="230"></canvas><span>${LOOK[k][0]}</span></button>`).join('')}</div>`
 +H('새로 섞기')+`<p>누를 때마다 새로 섞여요. 마음에 드는 달은 미리보기에서 눌러 잠가 두세요.</p><div class="opts" style="--n:3"><button type="button" class="hot" data-shuf="all">모두 섞기</button><button type="button" data-shuf="color">색·무늬만</button><button type="button" data-shuf="shape">모양만</button></div>`
 +`<button type="button" class="more" data-more aria-expanded="${more}">그림 묶음·색·무늬 바꾸기<svg viewBox="0 0 16 16"><path d="${more?'M3 11l5-5 5 5':'M3 5l5 5 5-5'}"/></svg></button>`
 +(more?H('그림 묶음')+`<div class="opts grp" style="--n:${SG.length}">${SG.map(q=>`<button type="button" data-sg="${q[0]}" aria-pressed="${q[0]===cs}">${q[0]}</button>`).join('')}</div>`+chips('set',SG.find(q=>q[0]===cs)[1].map(k=>[k,SETS[k][0].replace('손오림 ','')]),s.set,3)+chips('set',[['any','모든 그림에서 섞기']],s.set,1)
 +H('색 조합')+`<div class="pals">${Object.entries(PALS).map(([k,v])=>`<button type="button" data-pal="${k}" aria-pressed="${s.pal===k}"><i>${(v[1]||['#f0505a','#ffdc48','#93c95a','#ff9f38','#8456ad']).slice(0,5).map(c=>`<b style="background:${c}"></b>`).join('')}</i><span>${v[0]}</span></button>`).join('')}</div>`
 +H('무늬 조합')+chips('mix',ent(MIX),s.mix,3):'')},
month:()=>{const m=s.m,nd=new Date(s.y,m,0).getDate(),f=(new Date(s.y,m-1,1).getDay()-s.start+7)%7,g=s.ng[m]||{},ev=s.events.filter(e=>e.m===m).sort((a,b)=>a.d-b.d);
 return `<div class="months">${[...Array(12)].map((_,i)=>`<button type="button" data-m="${i+1}" aria-pressed="${m===i+1}">${i+1}${s.lock[i+1]?'<svg viewBox="0 0 12 12"><path d="M3.5 5V3.5a2.5 2.5 0 0 1 5 0V5M2.5 5h7v5.5h-7z"/></svg>':''}</button>`).join('')}</div>
 <div class="opts" style="--n:3"><button type="button" class="tog" data-lock aria-pressed="${!!s.lock[m]}">${s.lock[m]?'잠금 풀기':'이 달 잠그기'}</button><button type="button" data-one>이 달만 섞기</button><button type="button" class="hot" data-cut>직접 오리기</button></div>${phRow(m+'-in','오브제 모양 안에 사진')}`
 +H(m+'월 그림')+picker('m',og||pgOf(s.pick[m-1]),'pick',s.pick[m-1])
 +(M[s.pick[m-1]].my?'':H('종이 색')+colors('body',colOf(s,m),`<button type="button" data-c="" class="none" aria-pressed="${!colOf(s,m)}">원래</button>`)+H('무늬')+pats('body',patOf(s,m),bodyOf(s,m)))
 +H('이 달만 다른 질감')+chips('mtex',[['','전체와 같게'],...Object.entries(TEX)],s.tex[m]||'',3)
 +H('기념일')+`<p>날짜를 누르면 표시돼요. 다시 누르면 지워져요.</p>${chips('evi',ent(EV),evi,4)}<div class="days">${[0,1,2,3,4,5,6].map(i=>`<i>${WD[(i+s.start)%7]}</i>`).join('')}${'<u></u>'.repeat(f)}${[...Array(nd)].map((_,i)=>{const e=ev.find(e=>e.d===i+1),q=ds(s,s.y,m,i+1);return`<button type="button" data-d="${i+1}" class="${q.red?'red':''}" aria-pressed="${!!e}" ${e?`style="--c:${EV[e.i][1]}"`:''}>${i+1}</button>`}).join('')}</div>${ev.map(e=>`<label class="fld"><span>${e.d}일</span><input type="text" id="ev-${m}-${e.d}" data-ev="${e.d}" maxlength="16" placeholder="이름 (예: 졸업식)"></label>`).join('')}`
 +H('이 달 숫자 스티커 색')+colors('nmo',s.nm[m]||'',`<button type="button" data-c="" class="none" aria-pressed="${!s.nm[m]}">같게</button>`)+H('숫자판 위치')+range('g-x','좌우',g.x||0,-40,40,1)+range('g-y','위아래',g.y||0,-40,40,1)+range('g-z','크기',g.z||0,-40,50,1)+range('g-a','기울기',g.a||0,-25,25,1)},
tex:()=>H('질감')+`<div class="thumbs">${Object.entries(TEX).map(([k,n])=>`<button type="button" data-tex="${k}" aria-pressed="${s.texAll===k}"><canvas width="150" height="150"></canvas><span>${n}</span></button>`).join('')}</div>`
 +H('배경 종이')+scope()+`<div class="thumbs">${Object.entries(BG).map(([k,n])=>`<button type="button" data-bg="${k}" aria-pressed="${(s.mode==='month'?bgOf(s,s.m):s.bg)===k}"><canvas width="130" height="90"></canvas><span>${n[0]}</span></button>`).join('')}</div>`
 +H('손맛')+chips('tilt',[[0,'반듯하게'],[1,'살짝 삐뚤'],[2,'많이 삐뚤']],s.tilt,3)+`<div class="opts" style="--n:2">${tog('hand','가위로 오린 자국')}${tog('dense','꽉 차게 겹치기')}</div><div class="opts" style="--n:2">${tog('face','동물·간식 얼굴')}${tog('tape','위쪽 테이프')}</div>`,
num:()=>H('숫자 스티커 색')+colors('nbg',s.nc==='own'?s.ncc:'')+`<div style="height:10px"></div>`+chips('nc',ent(NC).filter(q=>q[0]!=='own'),s.nc,4)+`<p>달마다 다른 색을 쓰려면 ‘이 달’ 탭에서 골라요.</p>`+H('숫자 글자 색')+colors('ntx',s.ntc,`<button type="button" data-c="" class="none" aria-pressed="${!s.ntc}">자동</button>`)+H('일요일·공휴일 색')+colors('nho',s.nhc,`<button type="button" data-c="" class="none" aria-pressed="${!s.nhc}">자동</button>`)+H('스티커 모양')+chips('num',ent(NS),s.num,3)+H('숫자 글꼴')+fonts('nf')
 +H('숫자 배치')+chips('arr',[['grid','요일에 맞춰'],['shape','모양 따라 채우기']],s.arr,2)+range('nsize','스티커 크기',s.nsize,.7,1.25,.05)
 +H('날짜 표시')+`<div class="opts" style="--n:3">${tog('sun','일요일 빨강')}${tog('sat','토요일 파랑')}${tog('hol','공휴일 빨강')}</div><div class="opts" style="--n:2"><button type="button" class="tog" data-tog="${s.mode==='year'?'wdY':'wdM'}" aria-pressed="${!!s[s.mode==='year'?'wdY':'wdM']}">요일 글자</button><button type="button" class="tog" data-mon aria-pressed="${s.start===1}">월요일부터</button></div><p>공휴일은 2027~2031년 대체공휴일까지 들어 있어요. 선거일과 임시공휴일은 기념일로 넣어 주세요.</p>`,
title:()=>H('제목')+`<label class="fld"><span>글자</span><input type="text" id="ttl" maxlength="18" placeholder="${s.y}"></label><p>${s.mode==='month'?'월 달력에서는 ‘럭키세븐 1월’처럼 달 이름 앞에 붙어요. ':''}미리보기에서 제목을 끌어 옮기고, 모서리 버튼으로 크기를 바꿔요.</p>${s.tp[tkey()]?`<div class="opts" style="--n:1"><button type="button" data-treset>제목을 처음 자리로</button></div>`:''}`+H('글자 스타일')+chips('ts',[['cut','무늬 색종이'],['tile','글자 조각'],['marker','마커'],['plain','손글씨'],['none','제목 없음']],s.ts,3)+H('제목·달 글꼴')+fonts('lf')
 +H('달 이름')+chips('lang',[['num','1'],['ko','1월'],['en','JAN'],['full','JANUARY'],['hanja','1月'],['none','없음']],s.mode==='month'?s.mlang||(s.lang==='num'?'ko':s.lang):s.lang,3)+`<div class="opts" style="--n:3">${tog(s.mode==='month'?'mpen':'lpen','검정 마커로')}${tog('lin','그림 안에 쓰기')}${tog(s.mode==='month'?'mstar':'ostar','0 대신 별')}</div>`
 +H('제목 양옆 장식')+[0,1].map(i=>`<div class="scroll row orn" data-orn="${i}" role="group" aria-label="제목 ${i?'오른쪽':'왼쪽'} 장식"><span class="lr">${i?'오른쪽':'왼쪽'}</span><button type="button" data-o="" aria-pressed="${!s.orn[i]}">없음</button>${['strawberry','daisy','heart','star','bow','cherry','clover','tomato','lemon','mushroom','rabbit','cat','robot','pxheart'].map(k=>`<button type="button" data-o="${k}" class="im" aria-label="${M[k][0]}" aria-pressed="${s.orn[i]===k}"><canvas width="80" height="80"></canvas></button>`).join('')}</div>`).join('')+H('빈 곳 장식')+chips('dn',[[0,'없음'],[1,'조금'],[2,'보통'],[3,'가득']],s.dn,4)+chips('dk',ent(DECO),s.dk,5)+`<div class="opts" style="--n:1"><button type="button" data-re>장식 다시 뿌리기</button></div>`,
sticker:()=>{const o=s.stk[sel];return (o?H('고른 스티커')+`<div class="opts" style="--n:4"><button type="button" data-so="copy">복제</button><button type="button" data-so="up">맨 위로</button><button type="button" data-so="down">맨 아래로</button><button type="button" data-so="del">지우기</button></div>`+(o.k==='text'?`<label class="fld"><span>글자</span><input type="text" id="stx" maxlength="24"></label>${chips('sst',[['cut','무늬'],['tile','조각'],['marker','마커'],['plain','손글씨']],o.st,4)}${fonts('sf',o.f)}<div class="opts" style="--n:1"><button type="button" data-so="re">글자 색 바꾸기</button></div>`:o.k==='photo'?chips('sfr',Object.entries(FR),o.fr,3):`<button type="button" class="more" style="margin-top:0" data-stc aria-expanded="${stc}">색·무늬 바꾸기<svg viewBox="0 0 16 16"><path d="${stc?'M3 11l5-5 5 5':'M3 5l5 5 5-5'}"/></svg></button>`+(stc?`<div style="height:10px"></div>`+colors('stk',o.c)+pats('stk',o.p,o.c||'#e2508a'):'')):'')
 +(isY12(s)&&!s.m?'<p>표지에는 날짜가 없어서 빈 자리에 붙어요.</p>':H('붙일 곳')+`<div class="opts" style="--n:2"><button type="button" data-stw="auto" aria-pressed="${stw==='auto'}">빈 자리에 자동으로</button><button type="button" data-stw="date" aria-pressed="${stw==='date'}">날짜에 붙이기</button></div>`+(stw==='date'?`<p>${sday?`<b>${smo()}월 ${sday}일</b>에 붙여요.${isY12(s)?' 12장 모두에 나와요.':''} 아래에서 스티커를 누르면 숫자 뒤에 깔려요.`:'날짜를 고르거나 미리보기에서 날짜를 눌러 주세요.'}</p>${s.mode==='year'?months():isY12(s)?smonths():''}<div class="days">${[0,1,2,3,4,5,6].map(i=>`<i>${WD[(i+s.start)%7]}</i>`).join('')}${'<u></u>'.repeat((new Date(s.y,smo()-1,1).getDay()-s.start+7)%7)}${[...Array(new Date(s.y,smo(),0).getDate())].map((_,i)=>{const q=ds(s,s.y,smo(),i+1);return`<button type="button" data-sday="${i+1}" class="${q.red?'red':''}" aria-pressed="${sday===i+1}" style="--c:#f6cb3c">${i+1}</button>`}).join('')}</div>`:`<p>그림과 사진을 피해 빈 자리에 붙여요. 붙인 뒤 미리보기에서 끌어 옮길 수 있어요.</p>`))
 +H('스티커 넣기')+picker('st',ng,'st','') +H('글자 넣기')+`<form id="tf" class="fld"><input type="text" id="ntx" maxlength="24" placeholder="예: 우리 반의" aria-label="넣을 글자"><button type="submit" class="hot">넣기</button></form>`
 +H('사진')+`<div class="opts" style="--n:1"><button type="button" data-phst>사진 스티커 넣기</button></div>`},
cut:()=>{const my=Object.keys(s.my);return H('색종이 골라 직접 오리기')+`<p>① 색종이 색과 무늬를 고르고 ② 손가락으로 모양을 그려 오리고 ③ 다른 색 종이를 또 오려 겹쳐 붙여요. 색은 조각마다 다르게, 몇 가지든 쓸 수 있어요.</p>${months()}<div class="opts" style="--n:1"><button type="button" class="hot" data-new>${s.m}월 오브제 새로 만들기</button></div>`+(my.length?H('내가 만든 오브제'):'')+my.map(k=>`<div class="mine"><button type="button" data-pick="${k}" aria-label="${s.m}월에 붙이기"><canvas width="130" height="130"></canvas><span></span></button><div class="opts" style="--n:2"><button type="button" data-my="put" data-k="${k}">${s.m}월에 붙이기</button><button type="button" data-my="edit" data-k="${k}">고치기</button><button type="button" data-my="st" data-k="${k}">스티커로 넣기</button><button type="button" data-my="del" data-k="${k}">지우기</button></div></div>`).join('')},
photo:()=>{const y=s.mode==='year',m=s.m,n=(y?{y2:2,y3:3,photo:1}[s.yl]:{p1:1,p2:2,p3:3,op1:1,op2:2,op4:4,full:1}[s.ml])||0,nw=y?/^y\d/.test(s.yl):/^p\d/.test(s.ml);return chips('mode',[['year','연력'],['month','월 달력']],s.mode,2)+(phList(1).length>1?H('사진 자리 바꾸기')+strip():'')+(phN()?H('사진 위치')+zigUI():'')
 +H('배치')+(y?lay('yl',[['basic','12달만','y'],['y2','12달 + 사진 2장','y2'],['y3','12달 + 사진 3장','y3'],['photo','큰 사진 + 12달','yp']],s.yl):lay('ml',[['in','그림 속 숫자','in'],['under','그림 아래 숫자','un'],['grid','그림 + 쓰기 칸','gr'],['p1','그림 + 사진 1장','p1'],['p2','그림 + 사진 2장','p2'],['p3','그림 + 사진 3장','p3'],['op1','사진 1장 + 숫자','o1'],['op2','사진 2장 + 숫자','o2'],['op4','사진 4장 + 숫자','o4'],['full','사진 배경','fu']],s.ml))
 +(n?(['phone','sq',...OPS,...WLS].includes(s.size)?'':chips('ori',[['l','가로로 넓게'],['p','세로로 길게']],s.ori,2))+(!y&&!nw&&n?`<div class="opts" style="--n:1">${tog('pn','쓰기 칸으로 바꾸기')}</div>`:'')+H('사진 넣기')+(y?'':months())+[...Array(n)].map((_,i)=>phRow((y?'y':m)+'-'+i,n>1?'사진 '+(i+1):'사진')).join('')+(!nw?'':H('사진 비율')+chips('pr',[['auto','배치에 맞춰'],['43','4:3 가로'],['34','3:4 세로'],['11','1:1'],['img','사진 원본에 맞춰']],s.pr,3))+(s.ml==='full'&&!y?'':H('사진 틀')+scope()+chips('fr',Object.entries(FR),y?(s.frm.length?'':s.fr):s.mfr[m]||s.fr,3)):y?'':H('사진 넣기')+months()+phRow(m+'-in',m+'월 오브제 모양 안에 사진'))
 +(!y?`<div class="opts" style="--n:1;margin-top:12px"><button type="button" data-all12>12달 사진 한 번에 넣기</button></div>`:!n?`<div class="opts" style="--n:1;margin-top:12px"><button type="button" data-all12>12달 오브제 모양 안에 사진 채우기</button></div>`:'')
 +`<div class="opts" style="--n:1"><button type="button" data-phst>사진 스티커 넣기</button></div><p>한 번에 고르면 1월부터 순서대로 들어가요. 사진은 이 기기에만 저장돼요.</p>`+(Object.keys(s.ph).length?`<div class="opts" style="--n:1"><button type="button" data-phclr>넣은 사진 모두 빼기</button></div>`:'')},
size:()=>H('종류')+chips('mode',[['year','연력 (1년)'],['month','월 달력 (1달)']],s.mode,2)+H('연도')+chips('y',[2027,2028,2029,2030,2031].map(y=>[y,y]),s.y,5)
 +(s.mode==='month'?H('월')+chips('m',[...Array(12)].map((_,i)=>[i+1,i+1+'월']),s.m,6)+(s.ml==='in'?`<div class="opts" style="--n:1">${tog('memo','메모 줄 넣기')}</div>`:''):s.events.length?`<div class="opts" style="--n:1">${tog('evl','기념일 이름을 아래에 적기')}</div>`:'')
 +H('크기')+chips('size',Object.entries(SIZE).filter(([k])=>!OPS.includes(k)&&!PPS.includes(k)&&!WLS.includes(k)).map(szc),s.size,3)+H('오프린트미 포스터')+ppBox()+H('오프린트미 벽걸이 달력')+wlBox()+H('오프린트미 탁상 캘린더')+opBox()+(s.size==='my'?`<div class="two"><label class="fld"><span>가로</span><input type="number" id="cw" min="40" max="1200" inputmode="numeric"></label><label class="fld"><span>세로</span><input type="number" id="ch" min="40" max="1200" inputmode="numeric"></label></div>`:'')
 +(['phone','sq','my',...OPS,...WLS].includes(s.size)?'':H('방향')+chips('ori',[['p','세로'],['l','가로']],s.ori,2))+(s.size==='phone'?range('phy','위아래 위치',s.phy,-18,16,1):'')+osz()
};
const smonths=()=>`<div class="months">${[...Array(12)].map((_,i)=>`<button type="button" data-sdm="${i+1}" aria-pressed="${smo()===i+1}" aria-label="${i+1}월 날짜">${i+1}</button>`).join('')}</div>`;
const months=()=>`<div class="months">${[...Array(12)].map((_,i)=>`<button type="button" data-m="${i+1}" aria-pressed="${s.m===i+1}">${i+1}</button>`).join('')}</div>`;
const phRow=(k,n)=>{const f=s.ph[k];return`<div class="ph"><div class="opts" style="--n:${f?2:1}"><button type="button" class="${f?'':'pk'}" data-ph="${k}">${f?n+' 바꾸기':'＋ '+n+' 넣기'}</button>${f?`<button type="button" data-phx="${k}">사진 빼기</button>`:''}</div>${f?range('p-z-'+k,'확대',f.z,0,200,2)+range('p-x-'+k,'좌우',f.x,-50,50,1)+range('p-y-'+k,'위아래',f.y,-50,50,1):''}</div>`};
const YG=[0,1,2].flatMap(j=>[0,1,2,3].map(i=>`<circle cx="${7+i*9}" cy="${13+j*10}" r="3.600"/>`)).join('');
const LN='<path d="M7 32H33M7 38H33M7 44H33"/>',PR=(...p)=>p.map(q=>`<rect class="p" x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}"/>`).join('');
const LI={o1:PR([5,4,30,20])+LN,o2:PR([4,5,15,18],[21,5,15,18])+LN,o4:PR([4,4,15,9],[21,4,15,9],[4,15,15,9],[21,15,15,9])+LN,fu:PR([2,1,36,48])+'<rect class="w" x="6" y="26" width="28" height="20"/><path d="M10 32H30M10 37H30M10 42H30"/>',y:'<rect x="4" y="4" width="32" height="5"/>'+[0,1,2,3].flatMap(j=>[0,1,2].map(i=>`<circle cx="${9+i*11}" cy="${16+j*10}" r="4"/>`)).join(''),yp:'<rect class="p" x="4" y="9" width="32" height="15"/><rect x="10" y="3" width="20" height="4"/>'+[0,1,2].flatMap(j=>[0,1,2,3].map(i=>`<circle cx="${8+i*8}" cy="${30+j*8}" r="3"/>`)).join(''),in:'<rect x="8" y="4" width="24" height="5"/><circle cx="20" cy="28" r="15"/>',un:'<rect x="8" y="4" width="24" height="4"/><circle cx="20" cy="19" r="9"/><path d="M7 34H33M7 39H33M7 44H33"/>',gr:'<circle cx="28" cy="12" r="8"/><rect x="4" y="9" width="12" height="5"/><path d="M5 24H35V46H5ZM5 31H35M5 38H35M15 24V46M25 24V46"/>',p1:'<circle cx="16" cy="22" r="11"/><rect class="p" x="33" y="12" width="17" height="21"/>',p2:'<circle cx="16" cy="22" r="11"/><rect class="p" x="34" y="5" width="14" height="15"/><rect class="p" x="34" y="23" width="14" height="15"/>',p3:'<circle cx="15" cy="22" r="10"/><rect class="p" x="30" y="6" width="10" height="14"/><rect class="p" x="43" y="6" width="10" height="14"/><rect class="p" x="36" y="24" width="10" height="14"/>',y2:YG+'<rect class="p" x="40" y="6" width="13" height="14"/><rect class="p" x="40" y="23" width="13" height="14"/>',y3:YG+'<rect class="p" x="42" y="4" width="10" height="10"/><rect class="p" x="42" y="17" width="10" height="10"/><rect class="p" x="42" y="30" width="10" height="10"/>'};
const VP={y2:PR([5,9,14,10],[21,9,14,10]),y3:PR([3,10,10,8],[15,10,10,8],[27,10,10,8]),p1:PR([9,32,22,15]),p2:PR([4,34,15,11],[21,34,15,11]),p3:PR([7,32,11,7],[22,32,11,7],[14.5,41,11,7])};for(const k in VP)LI['v'+k]='<rect x="10" y="3" width="20" height="4"/>'+VP[k]+(k[0]==='y'?[0,1,2].flatMap(j=>[0,1,2,3].map(i=>`<circle cx="${8+i*8}" cy="${27+j*8.5}" r="3.2"/>`)).join(''):'<circle cx="20" cy="20" r="10"/>');
const lay=(id,L,cur)=>`<div class="lay" data-set="${id}">${L.map(([k,n,i])=>[k,n,k===cur&&s.ori==='p'&&LI['v'+i]?'v'+i:i]).map(([k,n,i])=>`<button type="button" data-v="${k}" aria-pressed="${k===cur}"><svg class="${/^(p|y)\d/.test(i)?'wd':''}" viewBox="${/^(p|y)\d/.test(i)?'0 0 56 44':'0 0 40 50'}">${LI[i]}</svg><span>${n}</span></button>`).join('')}</div>`;
const fonts=(id,cur)=>`<div class="opts ft" data-set="${id}" style="--n:4">${Object.entries(NF).map(([k,v])=>`<button type="button" data-v="${k}" aria-pressed="${k===(cur||s[id])}" style="font-family:'${v[0]}';font-weight:${v[2]||400}">${id==='nf'?'1 2 3':v[1]}</button>`).join('')}</div>`;
let job=0;
function thumbs(){const J=++job,Q=[],P0=palOf(s);
 const put=(c,f)=>Q.push(()=>{const x=c.getContext('2d');f(x,c.width,c.height)}),mot=(c,k,t,col,p,fc,tn='orig',hd=0)=>put(c,(x,w,h)=>{const z=Math.min(w,h)*.8,g=motif(k,z,t,tn,col,p,fc,null,hd);x.drawImage(g,(w-g.width)/2,(h-g.height)/2)});
 $('#panel').querySelectorAll('canvas').forEach(c=>{const b=c.parentNode,d=b.dataset;
  const kid=d.kit||d.z12||d.yk;if(kid){const G=d.z12||!d.yk&&!kitYear(kitOf(kid)||{lay:''})?yearCard(kid):null;if(G)for(let i=G.n;i<12;i++)Q.push(()=>{if(G.n<12)G.step()});const f=()=>{const x=c.getContext('2d'),g=G?G.c:card(kid),k=376/Math.max(g.width,g.height),w=g.width*k,h=g.height*k;x.clearRect(0,0,400,400);x.save();x.shadowColor='rgba(20,64,95,.28)';x.shadowBlur=9;x.shadowOffsetY=3;x.drawImage(g,(400-w)/2,(400-h)/2,w,h);x.restore()};Q.push(f);return}
  if(d.look){const L=LOOK[d.look],q=L[2],k={bakery:'brCrois',collage:'cat',felt:'bear',quilt:'sock',pinkdot:'cake',modern:'apple',crayon:'chick',knit:'rabbit',water:'peach',pixel:'pxghost',picnic:'qbask',grad:'jcap',xmas:'xsanta',hallo:'wghost',chu:'kmoon',seol:'sbok',sea:'ucrab',year:'hbutt',shop:'hpudding',snackp:'hramen',zoo:'hfrog2',school:'hrobo',garden:'htul',nightp:'hmoon',retrop:'htv',cotton:'hrabbit',feltp:'hdonut',crayp:'hschoo',monop:'hcam',marker:'hocto',lilac:'hfish',mocha:'hmug',vil:'hv5',mong:'mbunny',mongf:'mbear',cos:'cbunny',nap:'nkitty',robo:'rkitty',doodle:'dham',toy:'tcat',village:'vfox',wonky:'wcroc',pet:'pjelly',mallang:'mmandu',island:'ibutterfly',line:'pumpkin'}[d.look];mot(c,k,q.texAll,q.pal==='real'||q.nat?'':PALS[q.pal][1][{collage:8,felt:1,quilt:0,pinkdot:1,modern:0,knit:1}[d.look]||0],{all:'strip',flower:'flor',dots:'dot'}[q.mix]||(q.mix==='shop'?'dd':'plain'),q.face,q.tone||'orig',q.hand)}
  if(d.pick&&M[d.pick]){const own=d.pick===s.pick[s.m-1];b.lastChild.textContent=M[d.pick][0];mot(c,d.pick,texOf(s,s.m),colOf(s,s.m),patOf(s,s.m),s.face,s.tone,s.hand)}
  if(d.tex)mot(c,s.pick[s.m-1],d.tex,colOf(s,s.m),patOf(s,s.m),s.face);
  if(d.bg)put(c,(x,w,h)=>background(x,w*1,h*1,{...s,bg:d.bg}));
  if(d.o)mot(c,d.o,s.texAll,s.pal==='real'?'':P0[2%P0.length],'dot',0);
  if(d.p)put(c,(x,w)=>{x.fillStyle=d.pc;x.fillRect(0,0,w,w);const u=3.4;x.scale(u,u);patFill(x,d.p,hsl(d.pc),u,[0,0,60,60])});
  if(d.st)put(c,(x,w,h)=>{x.translate(w/2,h/2);bit(x,d.st,BIT[d.st]?w*(d.st==='tape'?.22:.32):w*.34,BIT[d.st]?BIT[d.st][1]:'',{heart:'dot',flower:'plain',bow:'ging',star:'glit'}[d.st]||'dot',s)})});
 const run=()=>{if(J!==job)return;const t=performance.now();while(Q.length&&performance.now()-t<12)Q.shift()();if(Q.length)requestAnimationFrame(run)};requestAnimationFrame(run)}
let lastTab='';
// 연력 12장에서는 쪽마다 세트 디자인을 쓰므로 통하지 않는 메뉴는 숨긴다
const Y12T=['kit','sticker','size'];
function panel(){if(isY12(s)&&!Y12T.includes(tab))tab='kit';document.querySelectorAll('#tabs button').forEach(b=>b.hidden=isY12(s)&&!Y12T.includes(b.dataset.t));const p=$('#panel'),y=p.scrollTop,wy=scrollY,xs=[...p.querySelectorAll('.scroll')].map(e=>e.scrollLeft);p.innerHTML=P_[tab]();document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab));
 const o=s.stk[sel],v={ttl:s.title,cw:s.cw,ch:s.ch,stx:o&&o.t};for(const k in v){const e=$('#'+k);if(e)e.value=v[k]??''}
 p.querySelectorAll('[data-ev]').forEach(i=>{i.value=s.events.find(e=>e.m===s.m&&e.d===+i.dataset.ev).t||''});
 if(lastTab===tab){p.scrollTop=y;p.querySelectorAll('.scroll').forEach((e,i)=>e.scrollLeft=xs[i]||0)}else p.scrollTop=0;lastTab=tab;thumbs()}
let free=0;
const setFree=v=>{free=v;$('#app').classList.toggle('simple',!v);document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.free===v));dispatchEvent(new Event('resize'))};
const toMonth=()=>{ms=1;panel();overlay();const e=$('#msec');if(e){const P=$('#panel'),b=$('.kbar');P.scrollTop+=e.getBoundingClientRect().top-P.getBoundingClientRect().top-(b?b.offsetHeight:0)}};
$('#mode').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=+b.dataset.free;setFree(v);if(v){if(tab==='kit')go('look')}else go('kit')};
const go=t=>{if(isY12(s)&&!Y12T.includes(t))t='kit';if(!free&&t!=='kit'){if(t==='month'){tab='kit';ky=s.mode==='year'?1:0;return toMonth()}if(t==='look')t='kit';else setFree(1)}px=null;if(t!=='sticker')sel=-1;tsel=t==='title'?1:0;tab=t;panel();overlay();const b=$(`#tabs [data-t=${t}]`),r=$('#tabs');r.scrollLeft=b.offsetLeft-r.clientWidth/2+b.offsetWidth/2};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
const setCol=(g,c)=>{if(g==='body'){s.col[s.m]=c;s.own[s.m]=1}else if(g==='nbg'){if(s.num==='none')s.num='circle';s.nc='own';s.ncc=c}else if(g==='ntx')s.ntc=c;else if(g==='nho')s.nhc=c;else if(g==='nmo'){if(c&&s.num==='none')s.num='circle';if(c)s.nm[s.m]=c;else delete s.nm[s.m]}else if(s.stk[sel])s.stk[sel].c=c};
// 배경만 그린 것과 비교해 아무것도 없는 자리를 찾는다. 없으면 조금씩 줄여서 다시 찾는다
function freeSpot(o){const W0=280,keep=[hits,slots,dpos,TBX],g=render(s,s.m,W0,0);[hits,slots,dpos,TBX]=keep;const W=g.width,H=g.height,b=mk(W,H),y=b.getContext('2d');const Z=dims(s),bx=Z.pr?inBox(Z,W,H):null;background(y,W,H,{...s,bg:s.mode==='month'?bgOf(s,s.m):s.bg});const q=g.getContext('2d');stickers(q,W,H,s,pg());const A=q.getImageData(0,0,W,H).data,B=y.getImageData(0,0,W,H).data,I=new Int32Array((W+1)*(H+1));
 for(let j=0;j<H;j++){let r=0;for(let i=0;i<W;i++){const k=(j*W+i)*4;if(bx&&(i<bx[0]||j<bx[1]||i>bx[0]+bx[2]||j>bx[1]+bx[3])||Math.abs(A[k]-B[k])+Math.abs(A[k+1]-B[k+1])+Math.abs(A[k+2]-B[k+2])>42)r++;I[(j+1)*(W+1)+i+1]=I[j*(W+1)+i+1]+r}}
 const sum=(a,c,e,f)=>I[f*(W+1)+e]-I[c*(W+1)+e]-I[f*(W+1)+a]+I[c*(W+1)+a],z0=o.z,sc=Math.min(W,H)/Math.min(...css0);let best=null;
 for(const k of[1,.85,.7,.58,.48,.4]){const[w,h]=R0({...o,z:z0*k}).map(v=>v*sc*1.08);if(w*2>W||h*2>H)continue;for(let Y=h+3;Y<H-h-3;Y+=3)for(let X=w+3;X<W-w-3;X+=3){const a=X-w|0,c=Y-h|0,e=X+w|0,f=Y+h|0,n=sum(a,c,e,f);if(n>(e-a)*(f-c)*.012)continue;const m=3,out=sum(Math.max(0,a-m*3),Math.max(0,c-m*3),Math.min(W,e+m*3),Math.min(H,f+m*3)),sv=-out/((e-a)*(f-c))-Math.abs(Y/H-.5)*.05+Math.random()*.15;if(!best||sv>best.v)best={v:sv,x:X/W,y:Y/H,z:z0*k}}if(best)break}
 return best?{x:best.x,y:best.y,z:best.z}:{x:.5,y:.95-R0(o)[1]/css0[1]}}
let sdm=0;const smo=()=>isY12(s)?sdm||s.m||1:s.m;
const addSt=o=>{snap();stc=false;let P;if(stw==='date'&&(s.m||!isY12(s))&&o.k!=='photo'&&o.k!=='text'){const q=DP.find(q=>q[0]===smo()&&q[1]===sday);if(!q){undo.pop();$('#undo').disabled=!undo.length;note('스티커를 붙일 날짜를 먼저 골라 주세요.');return}const u=Math.min(...css0),r=q[4],n=s.stk.filter(k=>onPg(s,k,pg())&&k.at&&k.at[0]===smo()&&k.at[1]===sday).length,a=[0,-.75,-2.4,.75,2.4][n%5],dx=n?Math.cos(a)*r*1.1*u/css0[0]:0,dy=n?Math.sin(a)*r*1.1*u/css0[1]:0;P={fz:2,z:r*(n?.7:ATZ),at:[smo(),sday],...(isY12(s)?{pg:smo()}:{}),dx,dy,x:q[2]+dx,y:q[3]+dy,a:0}}else P=freeSpot(o);s.stk.push({pg:pg(),a:Math.random()*.24-.12,...o,...P});sel=s.stk.length-1;after()};
$('#panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.type==='submit')return;const d=b.dataset,o=s.stk[sel],m=s.m,grp=b.parentNode.dataset;
 if('v'in d){const id=grp.set;let v=d.v;if(['y','m','tilt','dn'].includes(id))v=+v;
  if(id==='evi'){evi=v;panel();return}
  if(id==='mtex'){snap();if(v)s.tex[m]=v;else delete s.tex[m];after();return}
  if(id==='sst'||id==='sf'){snap();o[id==='sst'?'st':'f']=v;overlay();after();return}
  if(id==='sfr'){snap();o.fr=v;overlay();after();return}
  if(id==='mix'){snap();s.mix=v;recolorAll();after();return}
  if(id==='set'){snap();s.set=v;if(v!=='any')s.pick=s.pick.map((k,i)=>s.lock[i+1]?k:SETS[v][1][i]);after();if(v==='any'){const z=undo[undo.length-1];shuffle('shape');undo.pop();undo[undo.length-1]=z}return}
  if(id==='size'&&PPS.includes(v)&&!isPP(s))s.bsz=s.size;
  const lx=id==='ml'||id==='yl'?{au:0,...(id==='yl'&&s.bf?{bf:0,pr:'auto'}:{})}:{};if((id==='ml'||id==='yl')&&!['phone','sq'].includes(s.size)){const N=k=>/^[py]\d/.test(k);sel=-1;set({...lx,[id]:v,ori:N(v)?'l':N(s[id])?'p':s.ori});return}
  if(id==='fr'){if(s.mode==='month'&&sc==='one'){snap();s.mfr[m]=v;after()}else set({fr:v,mfr:{},frm:[]});return}
  if(id==='mode')sel=-1;
  if(id==='dk'){set({dk:v,dn:s.dn||1});return}
  if(id==='lang'&&s.mode==='month'){set({mlang:v});return}
  if(id==='lf'){set({lf:v,tf:''});return}
  if(id==='nc'){set({nc:v,ntc:'',num:s.num==='none'?'circle':s.num});return}
  set({...lx,[id]:v});return}
 if(d.kit)return useKit(d.kit);if('fill'in d)return pick({t:'fill'});if('save'in d)return $('#save').click();
 if(d.sdm){sdm=+d.sdm;panel();return}
 if(d.ky==='12'){if(!isY12(s)){px=null;snap();sel=-1;keepAlt();if(!backAlt('z')||!isY12(s))s=use12(s,rand12(),'z9');ky=0;after();note('연력 12장이 한 세트로 만들어졌어요.')}return}
 if(d.ky&&isY12(s)){if(!s.m)s.m=1;ky=+d.ky;ms=0;px=null;const was=JSON.stringify(s);keepAlt();if(backAlt(ky?'y':'m')){sel=-1;undo.push(was);$('#undo').disabled=false;after()}else useKit('k'+twin('',ky));return}
 if(d.z12){px=null;snap();sel=-1;s=set12(d.z12);after();note('연력 12장을 모두 바꿨어요.');return}
 if('r12'in d){px=null;snap();sel=-1;s=use12(s,rand12(),'z9');after();note('연력 12장을 새로 뽑았어요.');return}
 if(d.yk){const k=KITS[+d.yk.slice(1)];snap();s.y12=s.y12.map((q,i)=>i===(s.m?s.m-1:12)?{id:'ry'+s.m+'c'+Date.now().toString(36),n:k.n,t:k.t,l:k.l,bg:k.bg,lay:k.lay==='photo'?'y3':k.lay,ori:'p',fr:k.fr,p:k.p,sd:k.sd}:q);after();note(`${s.m?s.m+'번째 장을':'표지를'} ‘${k.n}’ 연력으로 바꿨어요.`);return}
 if(d.ky){ky=+d.ky;ms=0;if((s.mode==='year')!==!!ky){useKit('k'+twin(s.kit||'',ky))}else panel();return}if('rk'in d){const N=moreKits(6);useKit(N[0].id);const h=$('#panel').querySelector('h3');h&&h.scrollIntoView({block:'nearest'});note('새 세트 6개를 뽑았어요.');return}
 if(d.look){const L=LOOK[d.look];snap();Object.assign(s,{hand:0,dense:0,tone:'orig',ostar:0,halo:1,lin:0,lpen:0,tf:'',nsize:1,lang:'num',wdY:0,lbm:0,nat:0,osize:1,orn:['strawberry','daisy']},L[2],{tp:{},mlang:'',mpen:0,mstar:0,mbg:{},mfr:{},frm:[],look:d.look,set:L[1],nm:{},ntc:'',nhc:''});s.tex={};s.pick=s.pick.map((k,i)=>s.lock[i+1]?k:SETS[L[1]][1][i]);if(d.look==='collage'){const D=DEF();for(let i=1;i<=12;i++)if(!s.lock[i]){s.col[i]=D.col[i];s.pat[i]=D.pat[i]}}else if(L[2].nat){for(let i=1;i<=12;i++)if(!s.lock[i]){s.col[i]='';s.pat[i]=MIX[L[2].mix][1][i%MIX[L[2].mix][1].length]}}else recolorAll();after();return}
 if(d.shuf)return shuffle(d.shuf);
 if(d.pal){snap();s.pal=d.pal;recolorAll();after();return}
 if(d.m){s.m=+d.m;og=null;after();return}
 if('lock'in d){snap();s.lock[m]=!s.lock[m];after();return}
 if('one'in d){snap();const cur=PG[pgOf(s.pick[m-1])[0]],pool=(cur?cur.flatMap(p=>p[1]):Object.keys(M)),all=pool.filter(k=>!s.pick.includes(k));s.pick[m-1]=pickR(all.length?all:pool);recolor(m,palOf(s),MIX[s.mix][1],[m-1,m+1]);delete s.ng[m];after();return}
 if('cut'in d)return openCut();
 if('new'in d)return openCut([]);
 if(d.my){const k=d.k;if(d.my==='put'){snap();s.pick[m-1]=k;delete s.ng[m];after()}if(d.my==='edit')openCut(s.my[k].p,k);if(d.my==='st'){tab='sticker';addSt({k,z:.1,c:'',p:'plain'})}if(d.my==='del'){snap();s.my={...s.my};delete s.my[k];s.pick=s.pick.map((q,i)=>q===k?(SETS[s.set]||SETS.season)[1][i]:q);s.stk=s.stk.filter(q=>q.k!==k);delete M[k];sel=-1;after()}return}
 if(d.ms){ms=ms&&s.m===+d.ms?0:1;s.m=+d.ms;persist();panel();overlay();return}
 if('deal'in d)return pick({t:'deal'});if('pzall'in d){snap();const v=zigOf(s,s.m),o={...s.pz};for(let i=1;i<=12;i++)o[i]=v;s.pz=o;after();note('12달 사진 배치를 똑같이 맞췄어요.');return}
 if('stc'in d){stc=!stc;panel();return}if(d.stw){stw=d.stw;panel();return}if(d.sday){sday=+d.sday;panel();return}
 if('treset'in d){snap();s.tp={...s.tp};delete s.tp[tkey()];after();return}
 if(d.tp)return tapPh(d.tp);
 if(d.drop){snap();dropPh(d.drop);px=null;after();return}
 if('crop'in d){snap();for(const k of cropKeys()){const f={...s.ph[k]};if(d.crop)f.r=d.crop;else delete f.r;s.ph[k]=f}after();return}
 if('mvhere'in d){if(!px)return;snap();const t=s.ph[px];dropPh(px);const n=packPh(''+m);s.ph[m+'-'+n]=t;s.au=1;px=null;after();note(`${m}월로 옮겼어요.`);return}
 if('swap'in d){snap();delete s.ph[m+'-mo'];delete s.ph[m+'-in'];const g=pgOf(s.pick[m-1]),L=(PG[g[0]]||PG.손오림).flatMap(q=>q[1]).filter(k=>M[k]&&!s.pick.includes(k));s.pick[m-1]=pickR(L);delete s.ng[m];after();return}
 if('orig'in d){snap();delete s.ph[m+'-mo'];delete s.ph[m+'-in'];const q=(kitOf(s.kit||'')||{}).p||(SETS[s.set]||SETS.year)[1];s.pick[m-1]=q[m-1];delete s.ng[m];after();return}
 if(d.pshape){const o=d.pshape==='mo'?'in':'mo';if(s.ph[m+'-'+o]){snap();s.ph[m+'-'+d.pshape]=s.ph[m+'-'+o];delete s.ph[m+'-'+o];after()}return}
 if(d.ph)return pick({k:d.ph});if(d.phx){snap();delete s.ph[d.phx];after();return}
 if('phclr'in d)return set({ph:{}});if('all12'in d)return pick({t:'all'});if('phst'in d)return pick({t:'st'});
 if(d.lg){lg=d.lg;panel();return}if(d.sg){sg=d.sg;panel();return}if('more'in d){more=!more;panel();return}
 if(d.pg){const v=[d.g,PG[d.g]?PG[d.g][0][0]:''];d.pg==='st'?ng=v:og=v;panel();return}
 if(d.ps){d.ps==='st'?ng=[ng[0],d.g]:og=[(og||pgOf(s.pick[m-1]))[0],d.g];panel();return}
 if(d.pick){snap();if(tab==='kit'){delete s.ph[m+'-mo'];delete s.ph[m+'-in']}s.pick[m-1]=d.pick;delete s.ng[m];after();return}
 if('c'in d){snap();setCol(grp.col,d.c);after();return}
 if(d.p){snap();if(grp.pat==='body')s.pat[m]=d.p;else o.p=d.p;after();return}
 if(d.d){snap();const i=s.events.findIndex(q=>q.m===m&&q.d===+d.d);if(i>=0){if(s.events[i].i!==evi)s.events[i].i=evi;else s.events.splice(i,1)}else s.events.push({m,d:+d.d,i:evi,t:''});after();return}
 if(d.tex)return set({texAll:d.tex,tex:{}});if(d.bg){if(s.mode==='month'&&sc==='one'){snap();s.mbg[m]=d.bg;after();return}return set({bg:d.bg,mbg:{}})}
 if(d.sc){sc=d.sc;panel();return}
 if('nbg'in d){snap();const k=(kitOf(s.kit||'')),L=[...new Set([...BGS[k?moodOf(k):'bright'],...BGS.bright,...BGS.sweet])],c=bgOf(s,m);s.mbg[m]=L[(L.indexOf(c)+1)%L.length];after();return}
 if('nfr'in d){snap();const L=['tape','scal','stamp','pola','clip','corner','film','round','rect'],c=s.mfr[m]||s.fr;s.mfr[m]=L[(L.indexOf(c)+1)%L.length];after();return}
 if(d.tog)return set({[d.tog]:s[d.tog]?0:1});if('mon'in d)return set({start:s.start?0:1});
 if('o'in d){const q=[...s.orn];while(q.length<2)q.push('');q[+grp.orn]=d.o;return set({orn:q})}
 if('re'in d)return set({seed:s.seed+1});
 if(d.st){const c=BIT[d.st]?BIT[d.st][1]:'';addSt({k:d.st,z:BIT[d.st]?.05:.08,c,p:'dot'});return}
 if(d.so&&o){snap();const L=s.stk;if(d.so==='del'){L.splice(sel,1);sel=-1}if(d.so==='copy'){{const c={...o};delete c.at;L.push({...c,...freeSpot(c)})};sel=L.length-1}if(d.so==='up'){L.push(L.splice(sel,1)[0]);sel=L.length-1}if(d.so==='down'){L.unshift(L.splice(sel,1)[0]);sel=0}if(d.so==='re')o.n=(o.n||0)+1;after()}
});
let inT;const slow=()=>{clearTimeout(inT);inT=setTimeout(()=>{persist();draw()},120)};let armed=0;
$('#panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!free||['size','y','mode','m'].includes(b.parentNode.dataset.set)||'lock'in b.dataset||sel>=0)return;try{const g=b.parentNode.dataset;chk={own:tab==='month'&&('pick'in b.dataset||g.col==='body'||g.pat==='body'||g.set==='mtex'||'one'in b.dataset),h:pix(),s:JSON.stringify(s),pic:s.mode==='month'&&!(s.au&&cntPh(s,s.m))&&['op1','op2','op4','full'].includes(s.ml)&&['month','tex','size'].includes(tab)}}catch(e){}},true);
$('#panel').addEventListener('input',e=>{const t=e.target,d=t.dataset;if(!armed&&t.type!=='submit'){if(t.id!=='ntx')snap();armed=1}
 if(d.range){const v=+t.value;if(d.range.startsWith('p-'))s.ph[d.range.slice(4)][d.range[2]]=v;else if(d.range.startsWith('g-'))(s.ng[s.m]||(s.ng[s.m]={}))[d.range[2]]=v;else if(d.range==='pz')s.pz={...s.pz,[pg()]:Math.abs(v)<.08?0:v};else s[d.range]=v;slow()}
 if(t.id==='ttl'){s.title=t.value;slow()}
 if(t.id==='stx'&&s.stk[sel]){s.stk[sel].t=t.value||' ';overlay();persist()}
 if(t.id==='cw'||t.id==='ch'){const v=+t.value;if(v>=40&&v<=1200){s[t.id]=v;slow()}}
 if(d.ev){s.events.find(q=>q.m===s.m&&q.d===+d.ev).t=t.value;slow()}
 if(t.type==='color'){setCol(t.id.slice(2),t.value);t.id==='c-stk'?(draw(),persist()):slow()}});
$('#panel').addEventListener('change',()=>armed=0);
$('#panel').addEventListener('submit',e=>{e.preventDefault();const t=$('#ntx').value.trim();if(t)addSt({k:'text',t,z:.07,st:'tile',f:'jua',a:0})});
$('#undo').onclick=()=>{px=null;const q=undo.pop();if(q){sel=-1;load(JSON.parse(q));after()}$('#undo').disabled=!undo.length};
$('#shuf').onclick=()=>{if(isY12(s)){px=null;snap();sel=-1;s=use12(s,rand12(),'z9');after();return}if(tab==='kit'){ky=s.mode==='year'?1:0;useKit(moreKits(1)[0].id)}else shuffle('all')};
$('#mprev').onclick=()=>{s.m=isY12(s)?(s.m+12)%13:(s.m+10)%12+1;after()};$('#mnext').onclick=()=>{s.m=isY12(s)?(s.m+1)%13:s.m%12+1;after()};
// ---------- 직접 오리기 작업대 ----------
const cv=$('#cutcv');let cp=[],cc='#5b9fe0',ck='dot',ln=null,cs=-1,cmode='cut',ch=[],cid=null,cd=null;
const STAMP={동그라미:C(60,60,34),타원:E(60,60,50,34),네모:R(30,30,60,60,2),둥근네모:R(22,30,76,60,18),세모:RP(4,60,24,100,96,20,96),하트:M.heart[3][0][0],별:M.star[3][0][0],꽃:pol(60,60,44,6,.5),구름:M.cloud[3][0][0],귀:RP(5,60,30,82,84,38,84),물방울:M.pdrop[3][0][0],잎:'M20 60C34 22 86 22 100 60C86 98 34 98 20 60Z',눈:C(60,60,3.4),웃는입:'M50 56Q60 66 70 56Q74 58 71 61Q60 72 49 61Q46 58 50 56Z',볼터치:E(60,60,6,4)};
const ring=(q)=>{const n=q.length,md=(a,b)=>f2((a[0]+b[0])/2)+' '+f2((a[1]+b[1])/2);let d='M'+md(q[n-1],q[0]);q.forEach((p,i)=>d+='Q'+f2(p[0])+' '+f2(p[1])+' '+md(p,q[(i+1)%n]));return d+'Z'};
const box=q=>{const X=q.map(p=>p[0]),Y=q.map(p=>p[1]);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
const piece=(q,c,p)=>({q:q.map(v=>[f2(v[0]),f2(v[1])]),d:ring(q),c,p,b:box(q)});
const csnap=()=>{ch.push(JSON.stringify(cp));if(ch.length>40)ch.shift()};
function openCut(from,id){const k=s.pick[s.m-1];if(!from&&M[k].my){from=s.my[k].p;id=k}cp=(from||[]).map(p=>p.q?JSON.parse(JSON.stringify(p)):piece(outline(p.d).map(o=>[o[0],o[1]]),p.c,p.p));cid=id||null;ch=[];cs=-1;cmode='cut';$('#cuth').textContent=s.m+'월 색종이 오리기';cutUI();$('#cut').showModal();cutDraw();$('#cut').scrollTop=0}
const CC=['#d93a3f','#e87fa8','#f5a9c0','#fbd3de','#ee8a3a','#f7a94f','#f3c53c','#fbe7ab','#4b9b57','#8ccb74','#8fd0a8','#cfe8c4','#2f66a8','#5b9fe0','#6fbfe0','#cfe6f5','#7a5aa8','#b39ae0','#ded0f2','#8a5a3c','#d9a05f','#f0d9b8','#fffefb','#b9b6b2','#26242a'];
const cutCols=cur=>`<div class="cols" data-col="cut">${CC.map(c=>`<button type="button" data-c="${c}" style="--c:${c}" aria-label="색 ${c}" aria-pressed="${c===cur}"></button>`).join('')}<label class="any" title="다른 색"><input type="color" id="c-cut" value="${/^#.{6}$/.test(cur)?cur:'#5b9fe0'}"><span>＋</span></label></div>`;
// 아직 안 쓴 색으로 새 종이를 꺼낸다
const newSheet=()=>{const u=new Set(cp.map(p=>p.c)),L=['#f3c53c','#d93a3f','#5b9fe0','#8ccb74','#f5a9c0','#b39ae0','#ee8a3a','#fffefb','#8a5a3c','#26242a'];cc=L.find(c=>!u.has(c)&&c!==cc)||pickR(CC);cmode='cut';cs=-1};
function tray(){const t=$('#cuttray'),l=t.scrollLeft;t.hidden=!cp.length;t.innerHTML='<button type="button" class="new" data-sheet>＋ 다른 색 종이</button>'+cp.map((_,i)=>i).reverse().map(i=>`<button type="button" data-pc="${i}" aria-label="${i+1}번째 조각" aria-pressed="${i===cs}"><canvas width="104" height="104"></canvas></button>`).join('');
 t.querySelectorAll('[data-pc]').forEach(b=>{const p=cp[+b.dataset.pc],x=b.firstChild.getContext('2d'),q=p.b,k=92/Math.max(q[2]-q[0],q[3]-q[1],6);x.translate(52,52);x.scale(k,k);x.translate(-(q[0]+q[2])/2,-(q[1]+q[3])/2);x.save();x.clip(path(p.d));x.fillStyle=p.c;x.fillRect(-60,-60,240,240);patFill(x,p.p,hsl(p.c),k,[0,0,120,120]);x.restore();x.strokeStyle='#29313d55';x.lineWidth=1.6/k;x.stroke(path(p.d))});t.scrollLeft=l}
function cutUI(){tray();const P=cp[cs],col=P?P.c:cc,pt=P?P.p:ck;const a=$('#cutcol .cols'),b=$('#cutpat .pats'),la=a?a.scrollLeft:0,lb=b?b.scrollLeft:0;
 $('#cutlab').textContent=P?'고른 조각의 색과 무늬':cp.length?'다음에 오릴 색종이':'색종이 고르기';$('#cutcol').innerHTML=cutCols(col);$('#cutpat').innerHTML=pats('cut',pt,col);$('#cutpat').querySelectorAll('canvas').forEach(c=>{const x=c.getContext('2d'),u=3.4;x.fillStyle=col;x.fillRect(0,0,104,104);x.scale(u,u);patFill(x,c.parentNode.dataset.p,hsl(col),u,[0,0,60,60])});
 $('#cutcol .cols').scrollLeft=la;$('#cutpat .pats').scrollLeft=lb;
 document.querySelectorAll('[data-cm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cm===cmode));$('#cutstamps').hidden=cmode!=='cut';$('#cutedit').hidden=cmode!=='move';$('#cutedit').querySelectorAll('button').forEach(b=>b.disabled=cs<0);$('#cutmsg').textContent=cmode==='cut'?cp.length?'색을 고르고 또 오리면 그 색 조각이 위에 겹쳐 붙어요.':'종이 위에 한 번에 쭉 그으면 그 모양대로 오려져요.':cs<0?'옮기거나 바꿀 조각을 눌러 주세요.':'끌어서 옮겨요. 다른 색을 더 붙이려면 ‘다른 색 종이’를 눌러 주세요.';
 $('#cutundo').disabled=!ch.length;$('#cutok').disabled=!cp.length}
function cutDraw(){const x=cv.getContext('2d'),u=cv.width/120;x.setTransform(u,0,0,u,0,0);x._u=u;x._m=x.getTransform();x.globalAlpha=1;x.fillStyle='#f7f4ec';x.fillRect(0,0,120,120);grainFill(x,.3,.5);
 x.globalAlpha=ln?.5:cp.length?0:.32;if(x.globalAlpha){x.fillStyle=cc;x.fillRect(0,0,120,120);patFill(x,ck,hsl(cc),u,[0,0,120,120])}x.globalAlpha=1;
 cp.forEach((p,i)=>texPart(x,p.d,hsl(p.c),'b','paper',rnd(i+1),1,p.p));
 if(cmode==='move'&&cp[cs]){x.save();x.lineJoin='round';for(const[w,c,g]of[[1.9,'#fff',[]],[.9,'#29313d',[2.4,1.8]]]){x.setLineDash(g);x.lineWidth=w;x.strokeStyle=c;x.stroke(path(cp[cs].d))}x.restore()}
 if(cmode==='cut'&&cp.length&&!ln){x.save();x.beginPath();x.rect(0,0,120,120);x.rect(4,4,112,112);x.clip('evenodd');x.fillStyle=cc;x.fillRect(0,0,120,120);patFill(x,ck,hsl(cc),u,[0,0,120,120]);x.restore()}
 if(ln){x.lineJoin=x.lineCap='round';for(const[w,c]of[[2.2,'#fff'],[1,'#2b2527']]){x.lineWidth=w;x.strokeStyle=c;x.beginPath();ln.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()}
  const q=ln[ln.length-1],r=ln[Math.max(0,ln.length-6)],a=Math.atan2(q[1]-r[1],q[0]-r[0]);x.save();x.translate(...q);x.rotate(a);x.lineWidth=1.6;x.strokeStyle='#2b2527';x.fillStyle='#fff';for(const g of[-1,1]){x.beginPath();x.moveTo(5,g*2.6);x.lineTo(-6,-g*2.4);x.stroke();x.beginPath();x.arc(-9,-g*3.6,2.8,0,7);x.fill();x.stroke()}x.restore()}
 $('#cuthint').hidden=!!(cp.length||ln)}
const cpos=e=>{const r=cv.getBoundingClientRect();return[Math.min(120,Math.max(0,(e.clientX-r.left)/r.width*120)),Math.min(120,Math.max(0,(e.clientY-r.top)/r.height*120))]};
const mapP=(i,f)=>{const o=cp[i];cp[i]=piece(o.q.map(f),o.c,o.p)};
cv.addEventListener('pointerdown',e=>{const p=cpos(e);cv.setPointerCapture(e.pointerId);e.preventDefault();if(cmode==='move'){cs=-1;for(let i=cp.length-1;i>=0;i--){const b=cp[i].b,t=Math.max(0,4-Math.min(b[2]-b[0],b[3]-b[1])/2);if(probe.isPointInPath(path(cp[i].d),...p)||t&&p[0]>b[0]-t&&p[0]<b[2]+t&&p[1]>b[1]-t&&p[1]<b[3]+t){cs=i;break}}if(cs>=0){csnap();cd={p,q:cp[cs].q}}cutUI()}else ln=[p];cutDraw()});
cv.addEventListener('pointermove',e=>{const p=cpos(e);if(cd){const dx=p[0]-cd.p[0],dy=p[1]-cd.p[1],o=cp[cs];cp[cs]=piece(cd.q.map(v=>[v[0]+dx,v[1]+dy]),o.c,o.p);cutDraw();return}if(!ln)return;const q=ln[ln.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>1.3){ln.push(p);cutDraw()}});
const cend=()=>{if(cd){cd=null;p2.clear();cutUI();return}if(!ln)return;const q=ln;ln=null;const b=box(q);if(q.length>5&&(b[2]-b[0])*(b[3]-b[1])>8){csnap();cp.push(piece(q,cc,ck))}cutUI();cutDraw()};
cv.addEventListener('pointerup',cend);cv.addEventListener('pointercancel',cend);
$('#cutstamps').innerHTML=Object.entries(STAMP).map(([n,d])=>`<button type="button" data-stamp="${n}" aria-label="${n}"><svg viewBox="${/눈|입|볼/.test(n)?'44 48 32 26':'-4 -4 128 128'}"><path d="${d}"/></svg><span>${n}</span></button>`).join('');
$('#cut').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,P=cp[cs];
 if('sheet'in d)newSheet();else if(d.pc!==undefined&&!d.p){cmode='move';cs=+d.pc}
 else if('c'in d){if(P){csnap();P.c=d.c}else cc=d.c}else if(d.p){if(P){csnap();P.p=d.p}else ck=d.p}
 else if(d.cm){cmode=d.cm;cs=d.cm==='move'?cp.length-1:-1}
 else if(d.stamp){csnap();const dk={눈:'#26242a',웃는입:'#26242a',볼터치:'#f58aa8'}[d.stamp],o=outline(STAMP[d.stamp]).map(q=>[q[0],q[1]]);cp.push(piece(o,dk||cc,dk?'plain':ck));cmode='move';cs=cp.length-1}
 else if(d.ce&&P){csnap();const X=(P.b[0]+P.b[2])/2,Y=(P.b[1]+P.b[3])/2,rot=a=>q=>[X+(q[0]-X)*Math.cos(a)-(q[1]-Y)*Math.sin(a),Y+(q[0]-X)*Math.sin(a)+(q[1]-Y)*Math.cos(a)],sc=(k,l=k)=>q=>[X+(q[0]-X)*k,Y+(q[1]-Y)*l],k=d.ce;
  if(k==='s')mapP(cs,sc(.88));if(k==='b')mapP(cs,sc(1.14));if(k==='l')mapP(cs,rot(-.2));if(k==='r')mapP(cs,rot(.2));if(k==='f')mapP(cs,sc(-1,1));if(k==='c'){cp.push(piece(P.q.map(q=>[q[0]+8,q[1]+6]),P.c,P.p));cs=cp.length-1}if(k==='u'&&cs<cp.length-1){cp.splice(cs+1,0,cp.splice(cs,1)[0]);cs++}if(k==='d'&&cs>0){cp.splice(cs-1,0,cp.splice(cs,1)[0]);cs--}if(k==='x'){cp.splice(cs,1);cs=-1}}
 else return;cutUI();cutDraw()});
$('#cut').addEventListener('input',e=>{if(e.target.id==='c-cut'){if(cp[cs])cp[cs].c=e.target.value;else cc=e.target.value;cutDraw()}});$('#cut').addEventListener('change',()=>cutUI());
$('#cutundo').onclick=()=>{const q=ch.pop();if(q)cp=JSON.parse(q);cs=-1;cutUI();cutDraw()};$('#cutx').onclick=()=>$('#cut').close();
$('#cutok').onclick=()=>{snap();const m=s.m,id=cid||'my'+Date.now(),big=[...cp].sort((a,b)=>(b.b[2]-b.b[0])*(b.b[3]-b.b[1])-(a.b[2]-a.b[0])*(a.b[3]-a.b[1]))[0].b,w=Math.max(46,(big[2]-big[0])*.8),h=Math.max(36,Math.min(w*.8,(big[3]-big[1])*.76)),X=(big[0]+big[2]-w)/2,Y=(big[1]+big[3]-h)/2;s.my={...s.my,[id]:{n:cid&&s.my[cid]?s.my[cid].n:'내 오브제 '+(Object.keys(s.my).length+1),g:[X,Y,w,h].map(f2),p:cp}};fills.clear();addMy(id);s.pick[m-1]=id;delete s.ng[m];$('#cut').close();after();note(m+'월에 붙였어요.')};
// ---------- 저장 ----------
const blobOf=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
async function pdf(pages){ // JPEG 이미지를 담은 최소 PDF
 const E=new TextEncoder(),parts=[],off=[];let n=0;const add=b=>{if(typeof b==='string')b=E.encode(b);parts.push(b);n+=b.length},obj=(i,h,b)=>{off[i]=n;add(`${i} 0 obj\n${h}`);if(b){add('\nstream\n');add(b);add('\nendstream')}add('\nendobj\n')};
 add('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`);
 pages.forEach((p,i)=>{const a=3+i*3,c=E.encode(`q ${p.w.toFixed(2)} 0 0 ${p.h.toFixed(2)} 0 0 cm /I Do Q`);obj(a,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${p.w.toFixed(2)} ${p.h.toFixed(2)}]/Resources<</XObject<</I ${a+1} 0 R>>>>/Contents ${a+2} 0 R>>`);obj(a+1,`<</Type/XObject/Subtype/Image/Width ${p.pw}/Height ${p.ph}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.j.length}>>`,p.j);obj(a+2,`<</Length ${c.length}>>`,c)});
 const x=n,N=3+pages.length*3;add(`xref\n0 ${N}\n0000000000 65535 f \n${off.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${N}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
const page=async(q,m)=>{const c=render(q,m,0,1),d=dims(q),k=d.px?.24:72/25.4,j=new Uint8Array(await(await blobOf(c,'image/jpeg',.93)).arrayBuffer()),o={w:d.w*k,h:d.h*k,pw:c.width,ph:c.height,j};c.width=0;return o};
let dl=null,url='',rdy={},gen=0;const say=t=>$('#msg').textContent=t,wait=()=>new Promise(r=>setTimeout(r,40));
const mm=m=>String(m).padStart(2,'0');
// 파일 이름: 칸이 비어 있으면 기본 이름. 파일 이름에 못 쓰는 글자는 뺀다
let fnm='';try{fnm=localStorage.getItem('yeonlyeok-name')||''}catch(e){}
const cln=t=>t.normalize('NFC').replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g,'').replace(/\s+/g,' ').replace(/^[. ]+|[. ]+$/g,'').slice(0,40),
 ownN=()=>cln(fnm),defN=()=>s.mode==='year'?`${s.y} 연력`:`${s.y}년 달력`,
 fname=()=>isY12(s)?`${ownN()||s.y+'년 연력'} ${s.m?s.m+'번째 장':'표지'}`:s.mode==='year'?ownN()||defN():ownN()?`${ownN()} ${s.m}월`:`${s.y}년 ${s.m}월 달력`,
 aname=()=>ownN()||`${s.y}년 달력 12장`,mname=(i,x)=>`${ownN()||s.y+'년'} ${mm(i+1)}월.${x}`,
 wname=()=>ownN()?`${ownN()} 작업.json`:`${s.y}년 ${s.mode==='year'?'연력':'달력 12달'} 작업.json`,
 fnx=()=>{$('#fn').placeholder=defN();$('#fnx').textContent=(fnm.trim()&&cln(fnm)!==fnm.trim().replace(/\s+/g,' ')?'파일 이름에 쓸 수 없는 기호는 빼고 저장해요. ':'')+(s.mode==='year'?`‘${fname()}.jpg’로 저장돼요.`:`12달은 ‘${mname(0,'jpg')}’부터 ‘${mname(11,'jpg')}’까지, PDF 한 파일은 ‘${aname()}.pdf’로 저장돼요.`)};
$('#fn').oninput=e=>{fnm=e.target.value;try{localStorage.setItem('yeonlyeok-name',fnm)}catch(x){}fnx()};$('#fn').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)e.target.blur()};
// 파일 여러 개를 압축 없이 묶는다
const CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?c>>>1^0xedb88320:c>>>1;t[i]=c}return u=>{let c=-1;for(let i=0;i<u.length;i++)c=t[(c^u[i])&255]^c>>>8;return(c^-1)>>>0}})();
async function zip(files){const E=new TextEncoder(),out=[],dir=[];let off=0;const d=new Date(),tm=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,dt=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
 for(const[name,blob]of files){const n=E.encode(name),u=new Uint8Array(await blob.arrayBuffer()),c=CRC(u),h=(cen)=>{const b=new Uint8Array((cen?46:30)+n.length),v=new DataView(b.buffer);let p=0;const w2=x=>{v.setUint16(p,x,true);p+=2},w4=x=>{v.setUint32(p,x,true);p+=4};w4(cen?0x02014b50:0x04034b50);if(cen)w2(20);w2(20);w2(0x800);w2(0);w2(tm);w2(dt);w4(c);w4(u.length);w4(u.length);w2(n.length);w2(0);if(cen){w2(0);w2(0);w2(0);w4(0);w4(off)}b.set(n,p);return b};
  dir.push(h(1));const l=h(0);out.push(l,blob);off+=l.length+u.length}
 const cs=dir.reduce((q,b)=>q+b.length,0),e=new Uint8Array(22),v=new DataView(e.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,cs,true);v.setUint32(16,off,true);return new Blob([...out,...dir,e],{type:'application/zip'})}
const one=()=>document.querySelectorAll('#sv [data-dl]'),all=()=>document.querySelectorAll('#sv [data-all]');
const ALLN={jpg:'JPG 12장',png:'PNG 12장',pdfs:'PDF 12장 따로',pdf:'PDF 12장 한 파일'};
// 휴대폰 브라우저에서는 공유 창으로 사진 앱에 바로 넣을 수 있다
const canShare=f=>{try{return!window.claude&&matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:f})}catch(e){return false}};
// 창을 열면 지금 달을 먼저, 이어서 12달을 만들어 둔다. 버튼은 준비되는 대로 켜진다
// 오프린트미 순서: 표지, 1월 앞, 1월 뒤, … 12월 뒤
const coverOf=q=>({...q,mode:'year',yl:'basic'}),backOf=q=>q.bk==='same'?q:{...q,y12:[],ml:'grid',au:0,tp:{},ng:{},stk:q.stk.filter(o=>o.at&&o.k!=='photo')};
$('#sv').addEventListener('close',()=>draw());
// 가로 디자인을 세로 파일로: 그림을 시계 방향으로 90도 돌려 저장한다
let rot=0;try{rot=+localStorage.getItem('yeonlyeok-rot')||0}catch(e){}
const turnOn=q=>{const d=dims(q);return!!rot&&d.w>d.h},turned=(c,q)=>{if(!turnOn(q))return c;const t=mk(c.height,c.width),x=t.getContext('2d');x.translate(t.width,0);x.rotate(Math.PI/2);x.drawImage(c,0,0);c.width=0;return t};
$('#rt').onchange=()=>{rot=$('#rt').checked?1:0;try{localStorage.setItem('yeonlyeok-rot',rot)}catch(e){}$('#save').onclick()};
$('#save').onclick=async()=>{const yr=s.mode==='year',sv=$('#sv');if(!sv.open){sv.showModal();sv.scrollTop=0}const d0=dims(s),tn=turnOn(s),d=tn?{...d0,w:d0.h,h:d0.w}:d0;$('#rtb').hidden=d0.w<=d0.h;$('#rt').checked=!!rot;const g=++gen,q=JSON.parse(JSON.stringify(s));rdy={jl:[],pl:[]};$('#fn').value=fnm;fnx();$('#svinfo').textContent=`${yr?s.y+' 연력':s.y+'년 달력 12장'} · ${opn()}${SIZE[s.size][0]} ${d.w}×${d.h}${d.px?'px':'mm'}${tn?' (세로로 돌린 파일)':''}`;$('#allbox').hidden=yr;$('#oneh').hidden=yr;$('#oneh').textContent=pgN(s.m)+(isY12(s)?'만 저장':' 한 장만 저장');$('#im').hidden=true;
 one().forEach(b=>{b.disabled=true;b.classList.toggle('hot',yr)});all().forEach(b=>{b.disabled=true;b.textContent=ALLN[b.dataset.all]});$('#bar12').hidden=true;say('파일을 만드는 중이에요…');await wait();
 try{await loadPh();const c=turned(render(q,q.m,0,1),q),w=c.width,h=c.height,j=await blobOf(c,'image/jpeg',.94),p=await blobOf(c,'image/png');c.width=0;const k=d.px?.24:72/25.4,pg1={w:d.w*k,h:d.h*k,pw:w,ph:h};if(g!==gen)return;Object.assign(rdy,{png:p,jpg:j,pdf:await pdf([{...pg1,j:new Uint8Array(await j.arrayBuffer())}])});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(j);$('#im').src=url;$('#im').hidden=false;one().forEach(b=>b.disabled=false);
  if(yr){say('받을 파일 종류를 눌러 주세요.');return}
  $('#bar12').hidden=false;for(let m=1;m<=12;m++){$('#bar12').value=m-1;say(`12달을 만드는 중이에요… (${m}/12)`);await wait();if(g!==gen)return;if(m===q.m){rdy.jl.push(j);continue}const c=turned(render(q,m,0,1),q),b=await blobOf(c,'image/jpeg',.94);c.width=0;if(g!==gen)return;rdy.jl.push(b)}
  const L=[];for(const b of rdy.jl)L.push({...pg1,j:new Uint8Array(await b.arrayBuffer())});rdy.L=L;rdy.apdf=await pdf(L);rdy.sl=[];for(const p of L)rdy.sl.push(await pdf([p]));if(g!==gen)return;$('#bar12').hidden=true;all().forEach(b=>b.disabled=false);say('12달이 모두 준비됐어요. 받을 종류를 눌러 주세요.')
 }catch(e){if(g===gen){$('#bar12').hidden=true;one().forEach(b=>b.disabled=!rdy.jpg);say(rdy.jpg?'12달을 만들지 못했어요. 창을 닫고 다시 열어 주세요.':'파일을 만들지 못했어요. 창을 닫고 다시 열어 주세요.')}}};
$('#svx').onclick=()=>{gen++;$('#sv').close()};$('#sv').addEventListener('cancel',()=>gen++);
async function out(name,data){if(!window.claude){const l=document.createElement('a');l.href=URL.createObjectURL(data);l.download=name;l.click();return 1}if(!dl)dl=await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),6000))]);if(!dl)return 0;try{await dl.save({filename:name,data});return 1}catch(e){return -1}}
const done=(v,t,img)=>say(v===1?t:v===-1?'저장이 취소됐어요. 다시 누르면 받을 수 있어요.'+(img?' 아래 그림을 길게 눌러도 저장돼요.':''):img?'아래 그림을 길게 눌러 사진에 저장해 주세요.':'이 화면에서는 이 파일을 받을 수 없어요. Claude 앱이나 claude.ai에서 열어 주세요.');
$('#sv').addEventListener('click',async e=>{const b=e.target.closest('[data-dl],[data-all]');if(!b||b.disabled)return;const k=b.dataset.dl,A=b.dataset.all;
 if(k){if(!rdy[k])return;const im=k!=='pdf';done(await out(fname()+'.'+k,rdy[k]),im?'이미지를 저장했어요.':'PDF를 저장했어요. 인쇄할 때 ‘실제 크기’로 맞춰 주세요.',im);return}
 const base=aname();if(A==='pdf'){done(await out(base+'.pdf',rdy.apdf),'12달을 PDF 한 개로 저장했어요. 인쇄할 때 ‘실제 크기’로 맞춰 주세요.');return}
 if(A==='png'&&!rdy.apng){const g=gen;all().forEach(q=>q.disabled=true);$('#bar12').hidden=false;try{const q=JSON.parse(JSON.stringify(s));for(let m=1;m<=12;m++){$('#bar12').value=m-1;say(`PNG 12장을 만드는 중이에요… (${m}/12)`);await wait();if(g!==gen)return;if(m===q.m){rdy.pl.push(rdy.png);continue}const c=turned(render(q,m,0,1),q);rdy.pl.push(await blobOf(c,'image/png'));c.width=0}rdy.apng=1}catch(e){rdy.pl=[];if(g===gen)say('PNG를 만들지 못했어요. JPG 12장으로 받아 주세요.')}if(g!==gen)return;$('#bar12').hidden=true;all().forEach(q=>q.disabled=false);if(rdy.apng){b.textContent='PNG 12장 받기';say('PNG 12장이 준비됐어요. ‘PNG 12장 받기’를 눌러 주세요.')}return}
 const P=A==='pdfs',L=P?rdy.sl:A==='png'?rdy.pl:rdy.jl,F=L.map((q,i)=>new File([q],mname(i,P?'pdf':A),{type:P?'application/pdf':A==='png'?'image/png':'image/jpeg'}));
 if(canShare(F))try{await navigator.share({files:F});say('12장을 보냈어요.');return}catch(x){if(x.name==='AbortError'){say('취소했어요. 다시 누르면 저장할 수 있어요.');return}}
 done(await out(`${base} ${P?'PDF':A.toUpperCase()}.zip`,await zip(F.map(f=>[f.name,f]))),(P?'PDF 12장을':'이미지 12장을')+' 압축 파일 하나로 저장했어요. 파일을 누르면 12장이 풀려요.')});
$('#reset').onclick=()=>{snap();sel=-1;const l=undo;load({});undo=l;if(!free)s=fromKit(s,KITS[0],'k0'),ky=1,ms=0;$('#sv').close();go(free?'look':'kit');after()};
// ---------- 오프린트미 25쪽: 표지·앞면·뒷면에 파일을 넣어 합치기 ----------
const OD={size:'',m:1,f:[null,null,null],gen:0,pdf:null,busy:0},ODN=['표지','앞면','뒷면'],odSay=t=>$('#odp').textContent=t,idsOf=q=>[...new Set([...Object.values(q.ph).map(p=>p.i),...q.stk.filter(o=>o.k==='photo').map(o=>o.i)])];
// 다른 작업의 직접 오린 그림을 잠깐 바꿔 끼우고 그린 뒤 되돌린다(중간에 끊기지 않음)
const renderAs=(q,m,w,full)=>{const keep=Object.keys(M).filter(k=>M[k].my).map(k=>[k,M[k]]),K=[hits,slots,dpos,TBX];for(const[k]of keep)delete M[k];for(const k in q.my)addMy(k,q.my[k]);try{const c=render(q,m,w,full);OD.emp=slots.filter(t=>!q.ph[t[0]]||!PH.has(q.ph[t[0]].i)).length;if(!full)stickers(c.getContext('2d'),c.width,c.height,q,q.mode==='year'?'y':m,1);return c}finally{for(const k in q.my)delete M[k];for(const[k,v]of keep)M[k]=v;[hits,slots,dpos,TBX]=K}};
// 칸에 들어갈 작업 설정. 파일이 없으면 지금 작업에서 만든다
const odWork=i=>{const f=OD.f[i],q=JSON.parse(JSON.stringify(f?f.s:s));q.size=OD.size;if(i===0)return q.mode==='year'||isY12(q)?q:coverOf(q);const n={...q,mode:'month'};if(f||i===1)return n;if(OD.f[1]&&OD.f[1].s){const g={...JSON.parse(JSON.stringify(OD.f[1].s)),size:OD.size,mode:'month',bk:s.bk};return backOf(g)}return backOf(n)};
const sameBack=()=>!OD.f[2]&&(s.bk==='same'||OD.f[1]&&OD.f[1].imgs);
// 이미지 한 장을 종이에 맞춘다: 비율이 같으면 꽉 채우고, 다르면 안전 영역 안에 통째로 넣는다
const odFit=(im,w)=>{const d=dims({size:OD.size}),k=w/d.w,c=mk(d.w*k,d.h*k),x=c.getContext('2d'),W=c.width,H=c.height,iw=im.naturalWidth,ih=im.naturalHeight;x.imageSmoothingQuality='high';if(!odOff(im)){x.drawImage(im,0,0,W,H);return c}
 const p=mk(1,1).getContext('2d');p.drawImage(im,0,0,Math.max(1,iw*.02),Math.max(1,ih*.02),0,0,1,1);const q=p.getImageData(0,0,1,1).data;x.fillStyle=`rgb(${q[0]},${q[1]},${q[2]})`;x.fillRect(0,0,W,H);const X=(1+d.pr)*k,Y=13*k,bw=W-2*X,bh=H-Y-X,z=Math.min(bw/iw,bh/ih);x.drawImage(im,X+(bw-iw*z)/2,Y+(bh-ih*z)/2,iw*z,ih*z);return c};
const odOff=im=>{const d=dims({size:OD.size});return Math.abs(Math.log(im.naturalWidth/im.naturalHeight/(d.w/d.h)))>.02};
const freeImg=im=>URL.revokeObjectURL(im.src);
async function odCanvas(i,m,w,full){if(i===2&&sameBack())i=1;const f=OD.f[i];if(f&&f.imgs){const im=await toImg(f.imgs[i?m-1:0]);try{return odFit(im,full?dims({size:OD.size}).w*300/25.4:w)}finally{freeImg(im)}}const q=odWork(i);return renderAs(q,i===0&&isY12(q)?0:m,w,full)}
// 압축 파일·PDF를 풀어 이미지 목록으로
async function unzip(b){const u=new Uint8Array(await b.arrayBuffer()),v=new DataView(u.buffer),L=[];let e=u.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw 0;let p=v.getUint32(e+16,true);const n=v.getUint16(e+10,true);if(n>200)throw 0;
 for(let i=0;i<n;i++){const me=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),sk=nl+v.getUint16(p+30,true)+v.getUint16(p+32,true),o=v.getUint32(p+42,true),name=new TextDecoder().decode(u.subarray(p+46,p+46+nl));p+=46+sk;if(name.endsWith('/')||/(^|\/)(__MACOSX|\.)/.test(name))continue;
  const st=o+30+v.getUint16(o+26,true)+v.getUint16(o+28,true);let d=new Blob([u.subarray(st,st+cs)]);if(me===8)d=await new Response(d.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();else if(me)throw 0;L.push({n:name.split('/').pop(),b:d})}return L}
async function unpdf(b){const u=new Uint8Array(await b.arrayBuffer()),t=new TextDecoder('latin1').decode(u),R=/\/DCTDecode\/Length (\d+)>>\nstream\n/g,L=[];let m;while(m=R.exec(t)){const st=m.index+m[0].length;L.push(new Blob([u.subarray(st,st+ +m[1])],{type:'image/jpeg'}));R.lastIndex=st+ +m[1]}return L}
async function odExpand(L,deep){const o=[];for(const{n,b}of L){if(/\.zip$/i.test(n)&&!deep)o.push(...await odExpand(await unzip(b),1));else if(/\.pdf$/i.test(n)){const g=await unpdf(b);if(!g.length)throw'이 PDF에서는 그림을 꺼낼 수 없어요. 이 앱에서 받은 PDF나 이미지로 넣어 주세요.';g.forEach((q,i)=>o.push({n:g.length>1?`${i+1}월.jpg`:n,b:q}))}else if(/\.(jpe?g|png|webp|heic|heif)$/i.test(n)||/^image\//.test(b.type))o.push({n,b})}return o}
async function odLoad(i,files){const F=[...files].map(b=>({n:b.name.normalize('NFC'),b}));if(!F.length)return'';
 const js=F.find(f=>/\.json$/i.test(f.n)||f.b.type==='application/json');
 if(js){const R=parseWork(await js.b.text());if(!R)return`‘${js.n}’은 연력 작업 파일이 아니에요. ‘작업 내보내기’로 받은 파일을 골라 주세요.`;const q={...DEF(),...R.n};if(q.ml==='p4')q.ml='op4';let lost=0;
  const ok=k=>M[k]&&!M[k].my||q.my[k];q.pick=Array.isArray(q.pick)&&q.pick.length===12?q.pick.map((k,j)=>ok(k)?k:SETS.season[1][j]):DEF().pick;q.stk=q.stk.filter(o=>o&&(o.k==='text'||o.k==='photo'||ok(o.k)||BIT[o.k]));
  for(const id of idsOf(q))if(!PH.has(id))try{const w=await workPhoto((R.o.photos||{})[id]);if(w)PH.set(id,w[1]);else{const b=await tx('readonly',t=>t.get(id));if(b)PH.set(id,await toImg(b));else lost++}}catch(e){lost++}
  const was=OD.f[i];OD.f[i]={n:js.n,s:q,lost};try{renderAs(odWork(i),OD.m,200,0)}catch(e){OD.f[i]=was;return`‘${js.n}’ 파일이 망가져서 열지 못했어요.`}return''}
 let L;try{L=await odExpand(F)}catch(e){return typeof e==='string'?e:'압축 파일을 열지 못했어요. 이미지로 넣어 주세요.'}
 const need=i?12:1;if(L.length!==need)return !L.length?'넣을 수 있는 파일이 아니에요. 작업 파일, 이미지, 압축 파일, PDF를 골라 주세요.':i?`${ODN[i]}에는 12달이 모두 필요해요. 지금 고른 파일은 ${L.length}장이에요. 12장을 한꺼번에 고르거나 압축 파일을 넣어 주세요.`:`표지는 한 장만 넣을 수 있어요. 지금 고른 파일은 ${L.length}장이에요.`;
 const mo=L.map(q=>{const a=[...q.n.matchAll(/(\d{1,2})\s*월/g)].pop();return a?+a[1]:0});if(i&&new Set(mo).size===12&&mo.every(m=>m>0&&m<13))L=L.map((q,k)=>[mo[k],q]).sort((p,q)=>p[0]-q[0]).map(q=>q[1]);else L.sort((p,q)=>p.n.localeCompare(q.n,'ko',{numeric:true}));
 let off=0,low=0;for(const q of L){let im;try{im=await toImg(q.b)}catch(e){return`‘${q.n}’ 이미지를 열지 못했어요. JPG나 PNG로 넣어 주세요.`}OD.size&&(off+=odOff(im)?1:0,low=Math.max(low,im.naturalWidth<dims({size:OD.size}).w*150/25.4?1:0));freeImg(im)}
 OD.f[i]={n:F.length>1?F.length+'개 파일':F[0].n,imgs:L.map(q=>q.b),low};return''}
const odWall=()=>WLS.includes(OD.size),odN=()=>odWall()?13:25;
const odHead=()=>{$('#odo').textContent=odN()+'쪽 PDF 만들기';$('#odh').textContent=`오프린트미 ${odWall()?'벽걸이':'탁상'} ${odN()}쪽 만들기`;$('#odt').textContent=odWall()?'표지 1쪽과 1월부터 12월까지 12쪽이에요. 다음 해 연간달력은 오프린트미가 마지막 장에 자동으로 넣어 줘요.':'표지 1쪽과 12달 앞·뒤 24쪽이에요.';};
async function odShow(){const g=++OD.gen;OD.pdf=null;odHead();$('#odg').hidden=true;
 $('#ods').innerHTML=[...WLS,...OPS].map(k=>`<button type="button" data-os="${k}" aria-pressed="${k===OD.size}">${WLS.includes(k)?'벽걸이 ':'탁상 '}${SIZE[k][0]}<small>${SIZE[k][1]}</small></button>`).join('');$('#odm').innerHTML=[...Array(12)].map((_,i)=>`<button type="button" data-om="${i+1}" aria-pressed="${OD.m===i+1}" aria-label="${i+1}월 보기">${i+1}</button>`).join('');
 const w=document.querySelector('#od .opp');if(!w.children.length)w.innerHTML=ODN.map((n,i)=>`<figure data-oi="${i}"><canvas></canvas><figcaption>${n}</figcaption><small></small><button type="button" data-op="${i}">파일 넣기</button></figure>`).join('');
 w.style.setProperty('--c',odWall()?2:3);w.children[2].hidden=odWall();$('#odb').hidden=odWall()||!!OD.f[2]||!!(OD.f[1]&&OD.f[1].imgs);document.querySelectorAll('#odb [data-bk]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bk===(s.bk||'grid')));
 const W=[],ys=(odWall()?[0,1]:[0,1,2]).map(i=>OD.f[i]&&OD.f[i].imgs?0:odWork(i).y).filter(Boolean);if(new Set(ys).size>1)W.push('칸마다 연도가 달라요. 같은 해인지 확인해 주세요.');
 for(let i=0;i<(odWall()?2:3);i++){const f=OD.f[i],e=w.children[i],c=e.querySelector('canvas');e.querySelector('figcaption').textContent=i?`${OD.m}월${odWall()?' 쪽':' '+ODN[i]}`:'표지';e.querySelector('small').textContent=f?f.n:i===2&&OD.f[1]?'앞면 파일로':'지금 작업';e.querySelector('small').title=f?f.n:'';e.querySelector('button').textContent=f?'파일 빼기':'파일 넣기';
  if(f&&f.lost)W.push(`${ODN[i]} 파일에 사진 ${f.lost}장이 빠져 있어요.`);if(f&&f.low)W.push(`${ODN[i]} 이미지가 작아서 흐리게 인쇄될 수 있어요.`);if(f&&f.imgs){const im=await toImg(f.imgs[i?OD.m-1:0]);if(g!==OD.gen)return;if(odOff(im))W.push(`${ODN[i]} 이미지가 고른 크기와 비율이 달라 둘레에 여백이 생겨요. 작업 파일로 넣으면 크기에 맞춰져요.`);freeImg(im)}
  const r=await odCanvas(i,OD.m,360,0);if(g!==OD.gen)return;c.width=r.width;c.height=r.height;c.getContext('2d').drawImage(r,0,0)}
 $('#odw').textContent=W.join(' ')}
async function odOpen(t){if($('#sv').open){gen++;$('#sv').close()}if(isCal(s)&&(!t||isWL(s)===(t==='wl')))OD.size=s.size;else if(t==='wl'){if(!odWall())OD.size='wlo'}else if(!OD.size||t==='op'&&odWall())OD.size=dims(s).w>=dims(s).h?'opw':'opv';OD.m=s.m;$('#odn').value=fnm;$('#odn').placeholder=s.y+'년 달력';$('#od').showModal();$('#od').scrollTop=0;odSay('불러오는 중이에요…');$('#odo').disabled=true;odHead();await loadPh();odSay('');await odShow();$('#odo').disabled=false}
async function odPut(i,files){odSay('파일을 읽는 중이에요…');let e;try{e=await odLoad(i,files)}catch(x){e='파일을 읽지 못했어요. 다시 골라 주세요.'}odSay(e||'');await odShow()}
async function odMake(){if(OD.pdf){const v=await out(`${ownN()||s.y+'년 달력'} 오프린트미 ${odWall()?'벽걸이 ':''}${odN()}쪽.pdf`,OD.pdf);odSay(v===1?'저장했어요. 오프린트미에서 ‘내 디자인 업로드’로 올려 주세요.':v===-1?'저장이 취소됐어요. 다시 누르면 받을 수 있어요.':'이 화면에서는 이 파일을 받을 수 없어요. Claude 앱이나 claude.ai에서 열어 주세요.');return}
 const g=++OD.gen,B=[...document.querySelectorAll('#od button:not(#odx)')],lock=v=>{OD.busy=v;B.forEach(b=>b.disabled=v)};lock(true);$('#odg').hidden=false;let n=0,R=[],emp=0;const d=dims({size:OD.size}),k=72/25.4,one=async(i,m,t)=>{odSay(`${t} 만드는 중이에요… (${n+1}/${odN()})`);$('#odg').max=odN();$('#odg').value=n++;await wait();if(g!==OD.gen)throw 0;OD.emp=0;const c=await odCanvas(i,m,0,1);if(OD.emp)emp++;const p={w:d.w*k,h:d.h*k,pw:c.width,ph:c.height,j:new Uint8Array(await(await blobOf(c,'image/jpeg',.94)).arrayBuffer())};c.width=0;return p};
 try{R.push(await one(0,OD.m,'표지를'));for(let m=1;m<=12;m++){const f=await one(1,m,m+(odWall()?'월 쪽을':'월 앞면을'));R.push(f);if(odWall())continue;if(sameBack()){n++;R.push(f)}else R.push(await one(2,m,m+'월 뒷면을'))}OD.pdf=await pdf(R);$('#odo').textContent=odN()+'쪽 PDF 받기';odSay((emp?`사진을 넣지 않은 빈 칸이 ${emp}쪽에 있어요. 그대로 인쇄되니 확인해 주세요. `:'')+`${odN()}쪽이 준비됐어요. ‘${odN()}쪽 PDF 받기’를 눌러 주세요.`)}catch(x){if(g===OD.gen)odSay('PDF를 만들지 못했어요. 다시 눌러 주세요.')}
 lock(false);$('#odg').hidden=true}
$('#panel').addEventListener('input',e=>{if(e.target.id==='r-osize')$('#osv').textContent=oszT()});
let ag=0;async function all12(){const g=++ag,D=$('#yd'),B=$('#ydg'),y=isY12(s);$('#ydh').textContent=y?s.y+'년 표지와 연력 12장':s.y+'년 12달';$('#ydp').textContent=y?'누르면 그 장을 바로 고칠 수 있어요.':'달을 누르면 그 달을 바로 고칠 수 있어요.';const q=JSON.parse(JSON.stringify(s)),L=[...(y||isWL(s)||isOP(s)?[0]:[]),1,2,3,4,5,6,7,8,9,10,11,12];B.innerHTML=L.map(i=>`<button type="button" data-ym="${i}" aria-pressed="${s.m===i}"><canvas></canvas>${i?i+(y?'번째 장':'월'):'표지'}</button>`).join('');D.showModal();D.scrollTop=0;await loadPh();for(let n=0;n<L.length;n++){await wait();if(g!==ag||!D.open)return;const i=L[n],r=i||y?renderAs(q,i,420,0):renderAs(coverOf(q),q.m,420,0),c=B.children[n].firstChild;c.width=r.width;c.height=r.height;c.getContext('2d').drawImage(r,0,0)}}
$('#yd').addEventListener('click',e=>{const b=e.target.closest('[data-ym]');if(b){$('#yd').close();if(b.dataset.ym==='0'&&!isY12(s)){odOpen(isWL(s)?'wl':'op');return}s.m=+b.dataset.ym;px=null;sel=-1;after()}});$('#ydx').onclick=()=>$('#yd').close();
let odi=0;document.addEventListener('click',e=>{if(e.target.closest('[data-y12all]'))all12();const b=e.target.closest('[data-od]');if(b)odOpen(b.dataset.od)});
$('#odx').onclick=()=>{OD.gen++;$('#od').close()};$('#od').addEventListener('close',()=>{OD.gen++;draw()});$('#odo').onclick=odMake;$('#odn').oninput=e=>{fnm=e.target.value;try{localStorage.setItem('yeonlyeok-name',fnm)}catch(x){}};
$('#od').addEventListener('click',e=>{if(OD.busy)return;const b=e.target.closest('button'),c=e.target.closest('figure canvas');if(c&&!OD.f[+c.parentNode.dataset.oi]){odi=+c.parentNode.dataset.oi;$('#odf').value='';$('#odf').click();return}if(!b)return;const q=b.dataset;
 if(q.os){OD.size=q.os;odSay('');odShow()}else if(q.om){OD.m=+q.om;odShow()}else if(q.bk){s.bk=q.bk;after();odShow()}else if('op'in q){odi=+q.op;if(OD.f[odi]){OD.f[odi]=null;odSay('');odShow()}else{$('#odf').value='';$('#odf').click()}}});
$('#odf').onchange=()=>odPut(odi,$('#odf').files);
for(const t of['dragover','dragleave','drop'])$('#od').addEventListener(t,e=>{e.preventDefault();const f=e.target.closest&&e.target.closest('figure[data-oi]');document.querySelectorAll('#od .over').forEach(q=>q.classList.remove('over'));if(!f||OD.busy)return;if(t==='dragover')f.classList.add('over');if(t==='drop'&&e.dataTransfer.files.length)odPut(+f.dataset.oi,e.dataTransfer.files)});
// ---------- 작업 내보내기·불러오기 ----------
const wsay=t=>{const e=$('#wmsg');if(e)e.textContent=t};
const b64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
async function workFile(){await loadPh();const photos={};for(const i of phIds()){let b=await tx('readonly',t=>t.get(i));if(!b&&PH.has(i)){const m=PH.get(i),c=mk(m.naturalWidth,m.naturalHeight);c.getContext('2d').drawImage(m,0,0);b=await blobOf(c,'image/jpeg',.9)}if(b)photos[i]=await b64(b)}
 return new Blob([JSON.stringify({app:'yeonlyeok',v:1,s,sets:rk,photos})],{type:'application/json'})}
// 남이 준 파일일 수 있으므로 글자에서 태그가 될 문자를 바꾸고, 아는 항목만 받는다
const clean=v=>typeof v==='string'?(/url\s*\(/i.test(v)?'':v.replace(/[<>"`]/g,c=>({'<':'‹','>':'›','"':'”','`':'’'})[c])):Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>!/^__proto__$|[<>"`]/.test(k)).map(([k,q])=>[k,clean(q)])):v;
const sameKind=(a,b)=>Array.isArray(a)===Array.isArray(b)&&(typeof a===typeof b||typeof a!=='object'&&typeof b!=='object');
const okKit=k=>k&&/^r\w+$/.test(k.id)&&LOOK[k.l]&&BG[k.bg]&&NPH[k.lay]&&Array.isArray(k.p)&&k.p.length===12&&k.p.every(q=>M[q]&&!M[q].my)&&typeof k.n==='string'&&typeof k.sd==='number';
// 작업 파일 글자 → 아는 항목만 담은 설정
function parseWork(t){let o;try{o=JSON.parse(t)}catch(e){return null}if(!o||o.app!=='yeonlyeok'||!o.s||typeof o.s!=='object')return null;
 const D=DEF(),q=clean(o.s),n={};for(const k in q)if(k==='kit'||k==='bf'||k in D&&q[k]!==null&&sameKind(D[k],q[k]))n[k]=q[k];
 if(n.y12&&!((n.y12.length===12||n.y12.length===13)&&n.y12.every(okKit)))n.y12=[];if(n.y12&&n.y12.length===12){const h=new Set(n.y12.map(k=>k.t));let c=rand12()[12];for(let i=0;i<30&&h.has(c.t);i++)c=rand12()[12];n.y12=[...n.y12,c]}
 if(n.my)n.my=Object.fromEntries(Object.entries(n.my).filter(([k])=>/^my\w+$/.test(k)));return{o,n}}
const workPhoto=async d=>{const m=/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(d||'');if(!m)return null;const b=new Blob([Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0))],{type:'image/'+m[1]});return[b,await toImg(b)]};
async function openWork(f){const R=parseWork(await f.text());if(!R)return'이 파일은 연력 작업 파일이 아니에요. ‘작업 내보내기’로 받은 파일을 골라 주세요.';const{o,n}=R;
 const old=JSON.stringify(s),oldRk=rk,got=[];let lost=0;
 try{load(n);const h=hits,l=slots;render(s,s.m,260,0);hits=h;slots=l;
  for(const i of phIds()){if(PH.has(i))continue;const d=(o.photos||{})[i];if(!d){if(!await tx('readonly',t=>t.get(i)))lost++;continue}
   try{const w=await workPhoto(d);if(!w){lost++;continue}const b=w[0];PH.set(i,w[1]);got.push([i,b])}catch(e){lost++}}
  const K=Array.isArray(o.sets)?clean(o.sets).filter(okKit):[],H=new Set(rk.map(k=>k.id));rk=[...K.filter(k=>!H.has(k.id)),...rk];for(const y of[true,false]){const x=new Set(rk.filter(k=>kitYear(k)===y).slice(24));rk=rk.filter(k=>!x.has(k))}
  if(s.kit&&!kitOf(String(s.kit)))s.kit='';tab='kit';ky=s.mode==='year'?1:0;sel=-1;og=null;lg='';sg='';
  draw();panel()
 }catch(e){rk=oldRk;load(JSON.parse(old));draw();panel();return'파일이 망가져서 불러오지 못했어요. 지금 작업은 그대로 있어요.'}
 for(const[i,b]of got)await tx('readwrite',t=>t.put(b,i));
 undo.push(old);$('#undo').disabled=false;try{localStorage.setItem(RK,JSON.stringify(rk))}catch(e){}go('kit');after();gen++;$('#sv').close();note(lost?`불러왔어요. 사진 ${lost}장은 파일에 없어서 다시 넣어 주세요.`:'작업을 불러왔어요. 되돌리기를 누르면 이전 작업으로 돌아가요.');return''}
if($('#wout')){$('#wout').onclick=async()=>{const b=$('#wout');b.disabled=true;wsay('작업 파일을 만드는 중이에요…');try{const r=await out(wname(),await workFile());wsay(r===1?(s.mode==='year'?'':'1월부터 12월까지 ')+'작업 파일을 저장했어요. 이 파일을 불러오면 그대로 이어서 만들 수 있어요.':r===-1?'저장이 취소됐어요. 다시 누르면 받을 수 있어요.':'이 화면에서는 작업 파일을 받을 수 없어요. Claude 앱이나 claude.ai에서 열어 주세요.')}catch(e){wsay('작업 파일을 만들지 못했어요. 다시 눌러 주세요.')}b.disabled=false};
 $('#win').onclick=()=>{$('#wfile').value='';$('#wfile').click()};
 $('#wfile').onchange=async()=>{const f=$('#wfile').files[0];if(!f)return;wsay('불러오는 중이에요…');wsay(await openWork(f))};
 $('#save').addEventListener('click',()=>wsay(''))}
// ---------- 시작 ----------
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(draw,120)});
const T='0123456789.년월일요화수목금토 우리반의JANFEBMRPYULGSOCTVDW月';
function start(){if(ready)return;ready=1;panel();draw();Promise.allSettled(Object.values(NF).map(v=>document.fonts.load(`${v[2]||400} 24px "${v[0]}"`,T+s.title))).then(()=>{fontsOk=1;draw();thumbs()});document.fonts.addEventListener('loadingdone',()=>{clearTimeout(rs);rs=setTimeout(draw,150)});if(window.claude&&claude.use)claude.use('downloads').then(d=>dl=d).catch(()=>{})}
window.claude?.hot?.snapshot?.(()=>({s}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
window.__cal={setFree,get s(){return s},set,shuffle,go,render};
}
