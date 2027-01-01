// ===== 완성 세트: 디자인·색·배치까지 정해 둔 것. 사진만 넣으면 된다 =====
const TH={
 year:['사계절',SETS.year[1]],
 zoo:['동물 친구들',['hrabbit','hpig2','hchick2','hcat','hfrog2','helep','hwhale2','hsheep','hdino','howl','hhedg','hpeng2']],
 snack:['달콤 간식',['hcupc','hheart','hdonut','hlolly','hstraw','hcone','hboba','hpudding','hcandy','hcake','hbread','xginger']],
 flower:['꽃밭',['hvase','hclover','qbloss','htul','qdand','hlady','hsunf','hsunny','hbutt','qspr','qbee','jbouq']],
 classr:['우리 반',['hbook2','jcap','hschoo','hpenc','junif','hball','hcomp','hpack','hglob','hlunch','jmedal','hbell']],
 party:['생일 파티',['hcake','jballo','hgift2','hcupc','jpop','hlolly','hcandy','hcone','hpudding','hheart','hdonut','jbouq']],
 trip:['여행',['hbagg','hcam','qballn','hglob','qmat','hhat','usurf','ubeach','hhouse','hmail','uboat','hsoda']],
 winter:['포근한 겨울',['hsnow','hmitt','hmug','xflake','hbear','hsock2','xglobe','hpeng2','hpine','xdeer','xginger','htree']],
 night:['밤하늘',['hmoon','howl','ustar','hcat','xflake','hhouse','hlamp','kmoon','hhedg','jmedal','hheart','xglobe']],
 cafe:['브런치 카페',['hmug','hbread','hegg','hcake','qsand','htpot','qjuice','hpudding','hboba','hcupc','hlem','hvase']],
 fruit:['과일 가게',['hlem','hstraw','hcher','htomato','qjuice','hmelon','hsoda','hgrap','kpear','kgam','hcone','hclover']],
 retro:['레트로 소품',['hcam','hlamp','hvase','hguit','hclock','hhat','hbagg','htv','hrec','htpot','hsock2','hgift2']],
 bunsik:['분식집',['hramen','qgim','hdog','hegg','hburger','hpizza','hsoda','hcorn2','hrice','hpop','hbung','smandu']],
 mong:['몽실이',SETS.mong[1]],vil:['지붕 마을',SETS.vil[1]],
 picnic:['봄 소풍',SETS.picnic[1]],grad:['졸업·입학',SETS.grad[1]],sea:['여름 바다',SETS.sea[1]],xmas:['크리스마스',SETS.xmas[1]],hallo:['할로윈',SETS.hallo[1]],chu:['추석',SETS.chu[1]],seol:['설날',SETS.seol[1]]
};
// [이름, 그림, 느낌, 배경, 배치, 방향, 사진 틀]
const KITS=[
 ['우리 가족 한 해','year','year','butter','y3','p','rect'],
 ['동물 친구들','zoo','shop','sky','y2','l','tape'],
 ['달콤한 하루','snack','shop','pinkd','y3','l','pola'],
 ['꽃밭 산책','flower','garden','mint','y2','p','rect'],
 ['우리 반 앨범','classr','school','grid','photo','p','tape'],
 ['생일 파티','party','shop','lila','y3','p','pola'],
 ['여행 일기','trip','sea','sea','y3','l','tape'],
 ['포근한 겨울','winter','feltp','grayb','y2','p','rect'],
 ['밤하늘 산책','night','nightp','night','y2','l','pola'],
 ['브런치 카페','cafe','mocha','snow','y2','p','rect'],
 ['과일 가게','fruit','picnic','gging','y3','p','rect'],
 ['레트로 사진관','retro','retrop','kraft','photo','l','pola'],
 ['분식집 단골','bunsik','snackp','rging','y2','l','tape'],
 ['솜사탕 동물원','zoo','cotton','snow','y3','p','round'],
 ['흑백 필름','retro','monop','snow','photo','p','rect'],
 ['몽실이네','mong','mong','milk','y2','l','round'],
 ['지붕 마을','vil','vil','snow','y2','p','rect'],
 ['봄 소풍','picnic','picnic','gging','y2','l','pola'],
 ['졸업 앨범','grad','grad','navy','y3','l','pola'],
 ['크리스마스 앨범','xmas','xmas','xgreen','y3','p','pola'],
 ['계절 한 장','year','year','snow','p1','p','tape'],
 ['동물 한 장','zoo','shop','butter','p2','p','rect'],
 ['간식 한 장','snack','shop','pinkd','p2','l','pola'],
 ['꽃밭 한 장','flower','garden','mint','p1','l','rect'],
 ['우리 반 한 장','classr','school','grid','p3','p','tape'],
 ['파티 한 장','party','marker','lila','p3','l','pola'],
 ['여행 한 장','trip','sea','sea','p1','l','tape'],
 ['겨울 한 장','winter','feltp','grayb','p2','p','rect'],
 ['카페 한 장','cafe','mocha','snow','p2','l','rect'],
 ['밤하늘 한 장','night','nightp','night','p1','p','pola'],
 ['분식 한 장','bunsik','snackp','rging','p2','p','tape'],
 ['몽실이 한 장','mong','mong','milk','p2','l','round'],
 ['과일 한 장','fruit','picnic','gging','p2','p','rect'],
 ['레트로 한 장','retro','retrop','kraft','p1','l','pola'],
 ['솜사탕 동물 한 장','zoo','cotton','snow','p3','p','round'],
 ['흑백 필름 한 장','retro','monop','snow','p2','l','rect'],
 ['지붕 마을 한 장','vil','vil','snow','p1','p','rect'],
 ['봄 소풍 한 장','picnic','picnic','gging','p2','l','pola'],
 ['졸업 한 장','grad','grad','navy','p3','l','pola'],
 ['크리스마스 한 장','xmas','xmas','xgreen','p2','p','pola']
].map(([n,t,l,bg,lay,ori,fr],i)=>({n,l,bg,lay,ori,fr,p:TH[t][1],sd:i+3}));
const NPH={y2:2,y3:3,photo:1,p1:1,p2:2,p3:3};
const kitYear=k=>!/^p\d/.test(k.lay);
// 어울리는 느낌과 배경끼리만 섞는다
const MOOD=[['shop',['snow','butter','lila','sky','mint','pinkd','cream','sea']],['marker',['snow','grid','milk','butter','sky']],['garden',['mint','lilac','butter','pink']],['cotton',['snow','milk']],['mocha',['snow','milk']],['retrop',['kraft','hanji']],['feltp',['grayb','mint','lilac']],['nightp',['black','night','navy']],['grad',['navy','xgreen']],['snackp',['rging','gging']],['crayp',['snow','cream']],['monop',['snow','grayb']]];
const MIXT=[['year','zoo'],['snack','party'],['flower','zoo'],['cafe','fruit'],['trip','retro'],['winter','night'],['bunsik','snack'],['classr','retro'],['fruit','flower'],['cafe','retro'],['year'],['zoo'],['snack'],['flower'],['classr'],['party'],['trip'],['winter'],['night'],['cafe'],['fruit'],['retro'],['bunsik']];
const KNAME={snow:'하얀',butter:'버터색',lila:'라일락',sky:'하늘색',mint:'민트',pinkd:'분홍',cream:'크림색',sea:'바다색',grid:'모눈종이',milk:'우유빛',lilac:'연보라',pink:'연분홍',kraft:'크라프트',hanji:'한지',grayb:'블루그레이',black:'까만',night:'밤하늘',navy:'남색',xgreen:'진초록',rging:'빨간 체크',gging:'연두 체크'};
const mixUp=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function randKit(year,avoid=[]){const R=a=>a[Math.random()*a.length|0];let t,m,bg,c=0;
 do{t=R(MIXT);m=R(MOOD);bg=R(m[1])}while(c++<30&&avoid.some(k=>k.bg===bg||k.t===t.join()));
 const n=t.map(k=>TH[k][0]).join('과 ').replace(/([^가-힣]|[가-힣])과 /g,(q,a)=>a+((a.charCodeAt(0)-44032)%28?'과 ':'와 '));
 return{n:KNAME[bg]+' '+n,t:t.join(),l:m[0],bg,lay:R(year?['y2','y3','y2','y3','photo']:['p1','p2','p3']),ori:R(['p','l']),fr:R(['rect','pola','tape','round']),p:mixUp([...new Set(t.flatMap(k=>TH[k][1]))]).slice(0,12),sd:1+(Math.random()*9999|0)}}
const RESET={hand:0,dense:0,tone:'orig',ostar:0,halo:1,lin:0,lpen:0,tf:'',nsize:1,lang:'num',wdY:0,lbm:0,nat:0,osize:1,orn:['strawberry','daisy']};
// 세트 → 달력 상태. 연도·달·기념일·사진·내 오브제·제목은 그대로 둔다
function fromKit(s,k,id){const L=LOOK[k.l],X=MIX[L[2].mix][1],y=kitYear(k),o={...s,...RESET,...L[2],look:k.l,set:L[1],bg:k.bg,mode:y?'year':'month',ori:k.ori,fr:k.fr,pr:k.lay==='photo'?(k.ori==='p'?'43':'34'):'auto',bf:k.lay==='photo'?1:0,au:1,pn:0,size:['a4','a3','a5','b5','post'].includes(s.size)?s.size:'a4',seed:k.sd,pick:k.p.map(q=>M[q]?q:'hheart'),nm:{},ntc:'',nhc:L[2].nhc||'',tex:{},ng:{},lock:{},own:{},col:{},pat:{},kit:id};
 o[y?'yl':'ml']=k.lay;for(let i=1;i<=12;i++){o.col[i]='';o.pat[i]=X[(i+k.sd)%X.length]}return o}
