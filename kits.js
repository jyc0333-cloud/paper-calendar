// ===== 완성 세트: 디자인·색·배치까지 정해 둔 것. 사진만 넣으면 된다 =====
// 그림은 1월~12월 순서: 그 달의 계절과 행사에 맞춘다
const TH={
 year:['사계절',['stteok','sbok','qspr','qbloss','jbouq','hrain','usurf','hmelon','kmoon','wpump','hleaf2','xglobe']],
 zoo:['동물 친구들',['hsheep','hpeng2','hchick2','hrabbit','hpig2','hfrog2','hwhale2','hturtle','hcat','howl','hhedg','xdeer']],
 snack:['달콤 간식',['hbung','hcandy','hstraw','hcupc','hcake','hsoda','hcone','hpop','hpudding','hdonut','hmug','xginger']],
 flower:['꽃밭',['hcact','jbouq','qspr','qbloss','htul','hclover','hlotus','hsunf','kcos','hmush','hleaf2','xwreath']],
 classr:['우리 반',['hbook2','jcap','jname','hpale','hball','humb','utube','hplan','hglob','jmedal','hpenc','hbell']],
 party:['생일 파티',['jpop','hheart','jballo','hcupc','hcake','hdonut','hcone','hsoda','hgift2','wpump','hcandy','xball']],
 trip:['여행',['srise','hcam','qshoe2','qballn','qmat','hglob','usurf','upalm','uboat','hhat','hmail','xglobe']],
 winter:['포근한 펠트',['hsnow','hmitt','hchick2','hrabbit','hbutt','hsnail','uslip','ufann','hbear','hmush','hsock2','xsock']],
 night:['밤하늘',['xflake','hmoon','hcat','hlamp','howl','humb','ustar','ujelly','kmoon','wbat','hhedg','xglobe']],
 cafe:['브런치 카페',['hmug','hcake','hegg','qsand','hvase','hlem','qjuice','hboba','htpot','hpudding','hbread','xginger']],
 fruit:['과일 가게',['hpine','hstraw','qjuice','qbask','htomato','hcher','hmelon','hgrap','kpear','kgam','kbam','hlem']],
 retro:['레트로 소품',['hclock','htpot','hvase','hcam','hguit','hrec','ufann','hhat','hmail','hlamp','hsock2','hgift2']],
 bunsik:['분식집',['smandu','hegg','qgim','qsand','hburger','hpizza','hdog','hpop','hrice','hcorn2','hbung','hramen']],
 mong:['몽실이',['msheep','meleph','mchick','mbunny','mcat','mfrog','mwhale','mseal','mbear','mfox','mhedge','mpeng']],
 vil:['지붕 마을',['hv1','hv2','hschoo','hv4','hv5','hv6','hv7','hv8','kgiwa','whaunt','hv11','hv12']],
 picnic:['사계절 소풍',['syeon','hmug','qspr','qbloss','qmat','qgim','hmelon','qjuice','qballn','qbask','hleaf2','htree']],
 grad:['졸업·입학',['jalbum','jcap','jname','junif','jbouq','jcase','hplan','jshoe','hpack','jmedal','hpenc','jballo']],
 bread:['빵집',SETS.bread[1]],
 breadp:['빵 친구들',SETS.breadp[1]],
 seol:['설날',SETS.seol[1]],
 sch:['새 학기',['hbook2','hnote','hschoo','hpale','hball','hcomp','hrobo','hglob','hclock','hbagg','hlunch','hbell']],
 spring:['봄 소풍',['qmat','hbutt','hlady','qgim','qbask','qbee','qjuice','qrain','qsand','qballn','qdand','qshoe2']],
 sea:['여름 바다',SETS.sea[1]],
 chu:['한가위',SETS.chu[1]],
 hallo:['할로윈',SETS.hallo[1]],
 xmas:['크리스마스',['xflake','hsnow','xcane','xwreath','hbell','xhat','xball','xdeer','xsock','xginger','xsanta','htree']]
};
// 컨셉마다 1월~12월 배경
const BGS={
 bake:['snowy','heartb','stripe','petal','cream','gging','mint','wave','plaid','maple','kraft','xpine'],
 bright:['snowy','heartb','sprout','petal','gging','rainy','wave','sunny','plaid','maple','kraft','xpine'],
 pastel:['snowy','pink','sprout','petal','butter','lilac','cloudb','mint','cream','plaid','milk','grayb'],
 sweet:['snowy','heartb','rging','petal','confb','stripe','mint','cloudb','butter','hallob','plaid','xpine'],
 night:['starry','navy','hviol','night','xgreen','black','hviol','navy','night','starry','hallob','xpine'],
 cafe:['milk','pink','cream','petal','gging','stripe','sky','mint','plaid','hanji','kraft','snowy'],
 retro:['kraft','plaid','hanji','check','grid','grayb','stripe','sky','butter','maple','kraft','xgreen'],
 mono:['snowy','white','grid','milk','snow','rainy','grayb','white','grid','kraft','grayb','snowy'],
 school:['snowy','grid','sprout','petal','check','rainy','wave','cloudb','butter','plaid','maple','xpine'],
 grad:['grayb','confb','sprout','petal','gging','butter','cloudb','wave','grid','plaid','maple','xpine'],
 trip:['snowy','sky','cream','petal','gging','cloudb','wave','sunny','sea','maple','plaid','xpine'],
 felt:['grayb','pink','sprout','petal','mint','rainy','sky','wave','plaid','maple','kraft','xgreen'],
 xmas:['snowy','hred','grayb','rging','navy','xpine','snow','starry','xgreen','hred','rging','xpine']};
// 컨셉마다 돌려 쓰는 사진 틀
const FRP={bake:['scal','stamp','corner','pola','clip'],bright:['tape','scal','stamp','pola','clip','corner'],pastel:['scal','round','stamp','pola','tape'],sweet:['scal','pola','clip','stamp','tape'],night:['pola','stamp','scal','film','corner'],cafe:['corner','pola','stamp','clip','rect'],retro:['stamp','film','corner','pola','clip'],mono:['film','pola','corner','stamp'],school:['clip','tape','corner','stamp','pola'],grad:['corner','pola','stamp','clip','film'],trip:['stamp','tape','film','pola','clip'],felt:['scal','rect','stamp','round','clip'],xmas:['scal','stamp','pola','corner','clip']};
const MOODOF={bakery:'bake',cotton:'pastel',mong:'pastel',vil:'pastel',snackp:'sweet',nightp:'night',mocha:'cafe',retrop:'retro',monop:'mono',school:'school',grad:'grad',sea:'trip',feltp:'felt',xmas:'xmas'};
const TMOOD={snack:'sweet',party:'sweet',trip:'trip',classr:'school',cafe:'cafe'};
const moodOf=k=>MOODOF[k.l]||TMOOD[(k.t||'').split(',')[0]]||'bright';
// [이름, 그림, 느낌, 배경, 배치, 방향, 사진 틀]
const KITS=[
 ['우리 가족 한 해','year','year','butter','y3','p','rect'],
 ['동물 친구들','zoo','shop','sky','y2','l','tape'],
 ['달콤한 하루','snack','shop','pinkd','y3','l','pola'],
 ['꽃밭 산책','flower','garden','mint','y2','p','rect'],
 ['우리 반 앨범','classr','school','grid','photo','p','tape'],
 ['생일 파티','party','shop','lila','y3','p','pola'],
 ['여행 일기','trip','sea','sea','y3','l','tape'],
 ['포근한 펠트','winter','feltp','grayb','y2','p','rect'],
 ['밤하늘 산책','night','nightp','night','y2','l','pola'],
 ['브런치 카페','cafe','mocha','snow','y2','p','rect'],
 ['과일 가게','fruit','picnic','gging','y3','p','rect'],
 ['레트로 사진관','retro','retrop','kraft','photo','l','pola'],
 ['분식집 단골','bunsik','snackp','rging','y2','l','tape'],
 ['솜사탕 동물원','zoo','cotton','snow','y3','p','round'],
 ['흑백 필름','retro','monop','snow','photo','p','rect'],
 ['몽실이네','mong','mong','milk','y2','l','round'],
 ['지붕 마을','vil','vil','snow','y2','p','rect'],
 ['사계절 소풍','picnic','picnic','gging','y2','l','pola'],
 ['졸업 앨범','grad','grad','navy','y3','l','pola'],
 ['크리스마스 앨범','xmas','xmas','xgreen','y3','p','pola'],
 ['계절 12달','year','year','snow','p1','p','tape'],
 ['동물 12달','zoo','shop','butter','p2','p','rect'],
 ['간식 12달','snack','shop','pinkd','p2','l','pola'],
 ['꽃밭 12달','flower','garden','mint','p1','l','rect'],
 ['우리 반 12달','classr','school','grid','p3','p','tape'],
 ['파티 12달','party','marker','lila','p3','l','pola'],
 ['여행 12달','trip','sea','sea','p1','l','tape'],
 ['펠트 12달','winter','feltp','grayb','p2','p','rect'],
 ['카페 12달','cafe','mocha','snow','p2','l','rect'],
 ['밤하늘 12달','night','nightp','night','p1','p','pola'],
 ['분식 12달','bunsik','snackp','rging','p2','p','tape'],
 ['몽실이 12달','mong','mong','milk','p2','l','round'],
 ['과일 12달','fruit','picnic','gging','p2','p','rect'],
 ['레트로 12달','retro','retrop','kraft','p1','l','pola'],
 ['솜사탕 동물 12달','zoo','cotton','snow','p3','p','round'],
 ['흑백 필름 12달','retro','monop','snow','p2','l','rect'],
 ['지붕 마을 12달','vil','vil','snow','p1','p','rect'],
 ['소풍 12달','picnic','picnic','gging','p2','l','pola'],
 ['졸업 12달','grad','grad','navy','p3','l','pola'],
 ['크리스마스 12달','xmas','xmas','xgreen','p2','p','pola'],
 ['동네 빵집','bread','bakery','cream','y3','p','rect'],
 ['빵 친구들','breadp','bakery','butter','y2','l','pola'],
 ['솜사탕 빵집','bread','cotton','snow','y2','p','round'],
 ['동네 빵집 12달','bread','bakery','cream','p2','l','rect'],
 ['빵 친구들 12달','breadp','bakery','butter','p2','p','pola'],
 ['솜사탕 빵 친구들 12달','breadp','cotton','snow','p1','l','round'],
 ['설날 가족','seol','seol','hanji','y3','p','rect'],
 ['새 학기 첫날','sch','school','sprout','y2','p','tape'],
 ['봄 소풍 가는 날','spring','picnic','cream','y3','p','pola'],
 ['여름 바다','sea','sea','wave','y2','p','rect'],
 ['한가위','chu','seol','plaid','y3','p','rect'],
 ['할로윈 밤','hallo','hallo','hviol','y2','p','pola']
].map(([n,t,l,bg,lay,ori,fr],i)=>({n,t,l,bg,lay,ori,fr,p:TH[t][1],sd:i+3}));
const NPH={y2:2,y3:3,photo:1,p1:1,p2:2,p3:3};
const kitYear=k=>!/^p\d/.test(k.lay);
// 어울리는 느낌과 배경끼리만 섞는다
const MOOD=[['bakery',['cream','butter','kraft','milk']],['shop',['snow','butter','lila','sky','mint','pinkd','cream','sea']],['marker',['snow','grid','milk','butter','sky']],['garden',['mint','lilac','butter','pink']],['cotton',['snow','milk']],['mocha',['snow','milk']],['retrop',['kraft','hanji']],['feltp',['grayb','mint','lilac']],['nightp',['black','night','navy']],['grad',['navy','xgreen']],['snackp',['rging','gging']],['crayp',['snow','cream']],['monop',['snow','grayb']]];
const MIXT=[['bread','cafe'],['breadp','zoo'],['bread','fruit'],['year','zoo'],['snack','party'],['flower','zoo'],['cafe','fruit'],['trip','retro'],['winter','night'],['bunsik','snack'],['classr','retro'],['fruit','flower'],['cafe','retro'],['zoo','snack'],['trip','picnic'],['flower','picnic'],['year','fruit'],['night','zoo'],['classr','bunsik'],['party','zoo'],['year','cafe'],['picnic','bunsik'],['grad','classr']];
const KNAME={snow:'하얀',butter:'버터색',lila:'라일락',sky:'하늘색',mint:'민트',pinkd:'분홍',cream:'크림색',sea:'바다색',grid:'모눈종이',milk:'우유빛',lilac:'연보라',pink:'연분홍',kraft:'크라프트',hanji:'한지',grayb:'블루그레이',black:'까만',night:'밤하늘',navy:'남색',xgreen:'진초록',rging:'빨간 체크',gging:'연두 체크'};
const mixUp=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// 달마다 두 주제(가끔 사계절) 가운데 그 달 그림을 골라 계절이 어긋나지 않게 한다
function seasonMix(t){const u=new Set(),p=[];for(let i=0;i<12;i++){const L=[...mixUp(t),'year','zoo','flower','trip','retro'].map(k=>TH[k][1][i]),q=L.find(k=>!u.has(k));u.add(q);p.push(q)}return p}
function randKit(year,avoid=[]){const R=a=>a[Math.random()*a.length|0];let t,m,bg,c=0;
 do{t=R(MIXT);m=R(MOOD);bg=R(m[1])}while(c++<30&&avoid.some(k=>k.bg===bg||k.t===t.join()));
 const n=t.map(k=>TH[k][0]).join('과 ').replace(/([^가-힣]|[가-힣])과 /g,(q,a)=>a+((a.charCodeAt(0)-44032)%28?'과 ':'와 '));
 return{n:KNAME[bg]+' '+n,t:t.join(),l:m[0],bg,lay:R(year?['y2','y3','y2','y3','photo']:['p1','p2','p3']),ori:R(['p','l']),fr:R(['rect','pola','tape','round']),p:seasonMix(t),sd:1+(Math.random()*9999|0)}}
// 연력 12장: 장마다 그 달의 시즌에 맞는 완성 세트를 뽑는다. 12장과 표지의 주제는 모두 다르고, 그림이 많이 겹치는 세트끼리는 함께 넣지 않는다
const ovl=(a,b)=>TH[a][1].filter(q=>TH[b][1].includes(q)).length,ANI=['zoo','mong','breadp'];
const EZ=['zoo','mong','vil','party','retro','breadp','bread','bunsik','snack'];
const SEA=[['seol'],['grad'],['sch'],['flower','spring'],['flower','spring'],['fruit','trip','picnic',...EZ],['sea'],['fruit','night','sea',...EZ],['chu'],['hallo'],['winter','cafe','night',...EZ],['xmas'],['year','cafe',...EZ]];
const SBG={seol:['hanji','butter','rging'],grad:['navy','confb','butter'],sch:['grid','sprout','sky'],flower:['mint','petal','pink'],spring:['gging','cream','sprout'],sea:['sea','wave','sunny'],chu:['plaid','hanji','maple'],hallo:['hviol','hallob'],xmas:['xgreen','xpine','snowy']};
function pick13(rnd){const Y=KITS.map((q,i)=>i).filter(i=>kitYear(KITS[i])),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};let o=[];
 for(let n=0;n<600;n++){o=[];for(let m=0;m<13;m++){const p=m&&m<12?o[m-1]:null;let hit=null;for(const t of sh(SEA[m])){if(o.some(q=>q.t===t||ovl(q.t,t)>3)||p&&(ovl(p.t,t)>1||ANI.includes(t)&&ANI.includes(p.t)))continue;const i=sh(Y.filter(i=>KITS[i].t===t))[0],bg=sh(SBG[t]||[KITS[i].bg]).find(b=>o.filter(q=>q.bg===b).length<(m<12?1:2)&&!(p&&p.bg===b));if(bg){hit={...KITS[i],bg};break}}if(!hit)break;o.push(hit)}if(o.length===13)return o}
 return SEA.map(L=>KITS[Y.find(i=>KITS[i].t===L[0])])}
const Y12S=['연력 모음 1','연력 모음 2','연력 모음 3','연력 모음 4'];
const sdr=n=>{let t=n*2654435761>>>0;return()=>{t=t+0x6D2B79F5|0;let q=Math.imul(t^t>>>15,1|t);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}};
const mk12=sd=>pick13(sdr(sd)).map((k,i)=>{return{id:'ry'+(i+1)+'s'+(sd+i),n:k.n,t:k.t,l:k.l,bg:k.bg,lay:k.lay==='photo'?'y3':k.lay,ori:'p',fr:k.fr,p:k.p,sd:k.sd}});
const rand12=()=>mk12(1+(Math.random()*9e6|0));
const use12=(s,K,id)=>({...fromKit(s,K[0],id),mode:'month',y12:K,ori:isY12(s)?s.ori:'p',size:isY12(s)||isWL(s)?s.size:'wlo',au:1,stk:s.stk,orn:s.orn});
const RESET={y12:[],tp:{},mlang:'',mpen:0,mstar:0,hand:0,dense:0,tone:'orig',ostar:0,halo:1,lin:0,lpen:0,tf:'',nsize:1,lang:'num',wdY:0,lbm:0,nat:0,osize:1,orn:['strawberry','daisy']};
// 세트 → 달력 상태. 연도·달·기념일·사진·내 오브제·제목은 그대로 둔다
function fromKit(s,k,id){const L=LOOK[k.l],X=MIX[L[2].mix][1],y=kitYear(k),o={...s,...RESET,tp:{},...L[2],look:k.l,set:L[1],bg:k.bg,mode:y?'year':'month',ori:k.ori,fr:k.fr,pr:k.lay==='photo'?(k.ori==='p'?'43':'34'):'auto',bf:k.lay==='photo'?1:0,au:1,pn:0,size:!y&&PPS.includes(s.size)?(SIZE[s.bsz]&&!PPS.includes(s.bsz)?s.bsz:'a4'):['a4','a3','a5','b5','post',...OPS,...PPS,...WLS].includes(s.size)?s.size:'a4',seed:k.sd,pick:k.p.map(q=>M[q]?q:'hheart'),nm:{},ntc:'',nhc:L[2].nhc||'',tex:{},ng:{},lock:{},own:{},col:{},pat:{},kit:id};
 o[y?'yl':'ml']=k.lay;const B=BGS[moodOf(k)],F=FRP[moodOf(k)],rn=(k.id||'')[0]==='r';o.mbg={};o.mfr={};o.frm=[...F];for(let i=1;i<=12;i++){o.mbg[i]=rn&&(i+k.sd)%4===0?k.bg:B[i-1];o.mfr[i]=F[(i+k.sd)%F.length]}for(let i=1;i<=12;i++){o.col[i]='';o.pat[i]=X[(i+k.sd)%X.length]}return o}
