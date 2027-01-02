(()=> {
'use strict';
const E=window.galleryEvidence, posts=E.posts,pairs=E.pairs;
// Clearly distinguish the first exploratory clip from the prompt-iteration result.
for(const sample of samples){if(sample.id==='01'){sample.title='运动鞋 · 初版（迭代记录）';sample.review='初版探索样片：鞋体材质与多角度展示已呈现，观察到鞋带运动偏离预期。下一轮细化鞋底贴合与鞋带约束；此片用于展示发现问题的过程。';}else if(sample.id==='02'){sample.title='运动鞋 · 优化版';sample.review='细化鞋带约束、转台与镜头指令后，鞋带状态较稳定，并呈现多个角度；完整360°仍需复核。';}}
const el=(tag,attrib={},html='')=>{let e=document.createElement(tag);Object.entries(attrib).forEach(([k,v])=>e.setAttribute(k,v));e.innerHTML=html;return e};
const oldFly=fly,oldHome=home;
const $g=(id)=>document.getElementById(id);

const ghLink=el('a',{href:'https://github.com/su4339785-gif',class:'navbtn github-profile',target:'_blank',rel:'noopener noreferrer','aria-label':'打开我的 GitHub 主页'},'GitHub 主页');document.querySelector('.headnav').insertBefore(ghLink,$g('fast'));
const hall=el('div',{id:'innerHall','aria-label':'轨道艺术馆','aria-hidden':'true'});
const cam=el('div',{id:'hallCamera'},'<img src="./assets/inner-gallery.webp" alt="连续开放的轨道艺术馆、浮空书卷、工作台、图文墙、创意实验台与影像大屏">');
hall.append(cam);document.body.append(hall);
const aside=el('aside',{id:'hallAside','aria-live':'polite'});document.body.append(aside);
const hud=el('section',{id:'hallHUD'},'<div class="selectline" id="hallChoices"></div><div class="hudrow"><div><div class="position" id="hallPos"></div><h2 id="hallTitle"></h2><p id="hallDescription"></p></div><nav class="hall-controls" aria-label="行走方向"><button data-turn="left">← 左看</button><button data-turn="front">↑ 前进</button><button data-turn="right">右看 →</button><button data-turn="back">↶ 后退</button></nav></div>');document.body.append(hud);

const screens={
 left:{id:'graphics',w:510,h:430,quad:[[151,287],[455,329],[455,539],[151,553]],label:'图文墙',desc:'真实运营图文 · 点击封面阅读'},
 front:{id:'form',w:310,h:550,quad:[[794,353],[876,353],[876,498],[794,498]],label:'创意实验台',desc:'五类真实迭代 · 查看前后画面'},
 right:{id:'cinema',w:690,h:420,quad:[[1126,335],[1602,263],[1602,555],[1126,536]],label:'影像大屏',desc:'FORM 01 与四条 Seedance 样片'}
};
// Project each native HTML exhibit into the four corners of the architectural glass screen.
function homography(w,h,pts){const uv=[[0,0],[w,0],[w,h],[0,h]],a=[];for(let i=0;i<4;i++){let [x,y]=uv[i],[X,Y]=pts[i];a.push([x,y,1,0,0,0,-x*X,-y*X,X],[0,0,0,x,y,1,-x*Y,-y*Y,Y]);}for(let i=0;i<8;i++){let j=i;for(let k=i+1;k<8;k++)if(Math.abs(a[k][i])>Math.abs(a[j][i]))j=k;[a[i],a[j]]=[a[j],a[i]];let f=a[i][i];a[i]=a[i].map(v=>v/f);for(let k=0;k<8;k++)if(k!==i){let f=a[k][i];a[k]=a[k].map((v,n)=>v-f*a[i][n]);}}let [A,B,C,F,G,H,I,J]=a.map(x=>x[8]);return 'matrix3d('+[A,F,0,I,B,G,0,J,0,0,1,0,C,H,0,1].join(',')+')'}
for(const [key,s] of Object.entries(screens)){s.node=el('section',{class:'hall-display','data-station':key,'aria-label':s.label});s.node.style.width=s.w+'px';s.node.style.height=s.h+'px';s.node.style.transform=homography(s.w,s.h,s.quad);cam.append(s.node)}
const landmarks={
 archive:{x:450,y:165,w:250,h:150,label:'个人经历与运营案例'},
 workflow:{x:648,y:420,w:250,h:150,label:'AI 工作流体验'}
};
const bookLand=el('button',{class:'landmark bookland','aria-label':'靠近经历与运营案例'},'<span>01 · 经历与洞察</span>');
const workLand=el('button',{class:'landmark workland','aria-label':'靠近 AI 工作台'},'<div class="work-holo"><div class="work-holo-top"><small>INTERACTIVE LAB</small><strong>AI 工作台</strong></div><div class="work-holo-apps"><div class="work-holo-app holo-aigc"><b>AIGC 审核</b><div class="mini-rows"><i></i><i></i><i></i></div><small>抽帧 · 质检</small></div><div class="work-holo-app"><b>AI 求职助手</b><div class="mini-rows"><i></i><i></i><i></i></div><small>匹配 · 生成</small></div><div class="work-holo-app"><b>MintDesk</b><div class="mini-cards"><i></i><i></i><i></i></div><small>选题 · 复盘</small></div></div><div class="work-holo-path"><i></i><em>目标 · 输入 · 审核 · 反馈</em><i></i></div></div><span>02 · AI 工作台</span>');
const floor=el('button',{class:'landmark floorwalk','aria-label':'沿光轨向前靠近实验台'},'<i></i><span>沿光轨前进</span>');floor.onclick=()=>approach('front');cam.append(bookLand,workLand,floor);
bookLand.onclick=()=>visitLandmark('archive');workLand.onclick=()=>visitLandmark('workflow');
let loc='inner', focus='overview', filmIndex=0,pairIndex=0,postIndex=-1,pageIndex=0,walkToken=0,moveTimer=0;
const films=[{title:'FORM 01 · 耳机产品动效',poster:'./assets/form01-poster.jpg',thumb:'./assets/form01-thumb.jpg',preview:'./assets/form01-final.mp4',width:1080,height:1920,duration:9.638,review:'原创产品概念；AI 协作 Blender 3D 制作与五类视觉质检迭代。'},...['02','03','04'].map(id=>samples.find(x=>x.id===id)).filter(Boolean).map(x=>({...x,thumb:x.poster}))];
function addHit(key){let s=screens[key],b=el('button',{class:'hit','aria-label':'靠近'+s.label},'<span>靠近展台 ↗</span>');b.onclick=()=>approach(key,true);s.node.append(b)}
function paintLeft(){let s=screens.left;
 if(focus==='left'&&postIndex>=0){let p=posts[postIndex];s.node.innerHTML='<div class="graphic-reading"><img class="page-view" src="'+p.pages[pageIndex]+'" alt="'+htmlEsc(p.title)+' 第 '+(pageIndex+1)+' 页"><div class="read-info"><h3>'+htmlEsc(p.title)+'</h3><p>'+htmlEsc(p.summary)+'</p><p>'+htmlEsc(p.strategy)+'</p><div class="page-nav"><button id="gPrev" '+(pageIndex===0?'disabled':'')+'>← 上页</button><span>'+ (pageIndex+1)+'/'+p.pages.length+'</span><button id="gNext" '+(pageIndex===p.pages.length-1?'disabled':'')+'>下页 →</button></div><button id="gBack">↶ 返回图文墙</button></div></div>';$g('gPrev').onclick=()=>turnPage(-1);$g('gNext').onclick=()=>turnPage(1);$g('gBack').onclick=()=>{postIndex=-1;paintLeft();hudUpdate()};return;}
 s.node.innerHTML='<span class="wall-title">05 / EDITORIAL WALL</span><div class="poster-wall">'+posts.map((p,i)=>'<button data-post="'+i+'" aria-label="'+htmlEsc(p.title)+'"><img src="'+p.pages[0]+'" alt="'+htmlEsc(p.title)+'"><small>0'+(i+1)+'</small></button>').join('')+'</div><span class="wall-caption">内容运营 / 图文素材选摘</span>';
 s.node.querySelectorAll('[data-post]').forEach(b=>b.onclick=()=>{postIndex=+b.dataset.post;pageIndex=0;paintLeft();hudUpdate()});if(focus!=='left')addHit('left');
}
function turnPage(n){if(postIndex<0)return;pageIndex=Math.max(0,Math.min(posts[postIndex].pages.length-1,pageIndex+n));paintLeft();hudUpdate()}
function paintForm(){let p=pairs[pairIndex],s=screens.front;s.node.innerHTML='<div class="screen-form"><p class="comparetitle">FORM 01 / '+htmlEsc(p.label)+'</p><img src="'+p.a+'" alt="'+htmlEsc(p.before)+'"><div class="smallcaption">'+htmlEsc(p.before)+'</div><img src="'+p.b+'" alt="'+htmlEsc(p.after)+'"><div class="smallcaption">'+htmlEsc(p.after)+'</div></div>';if(focus!=='front')addHit('front')}
function openShoeIteration(){openStudio('01')}
function paintRight(auto=false,seek=null){let s=screens.right,p=films[filmIndex];s.node.innerHTML='<div class="screen-cinema"><div class="lead"><em>'+(filmIndex===0?'FORM 01 / ORIGINAL':p.id==='01'?'SEEDANCE / 初版 · 迭代记录':p.id==='02'?'SEEDANCE / 优化版':'SEEDANCE / REAL GENERATION')+'</em><h2>'+htmlEsc(p.title)+'</h2><p>'+htmlEsc(p.review)+'</p><p>'+p.duration.toFixed(2)+' 秒 · '+p.width+' × '+p.height+'</p>'+(filmIndex===0?'<button id="goReview">走进创意实验台 ↗</button>':'<button id="goReview">完整素材质检 ↗</button>')+(p.id==='02'?'<button id="showShoeIteration" style="font-size:11px;opacity:.8">初版 · 提示词迭代记录 ↗</button>':'')+'</div>'+(focus==='right'?'<video id="hallVideo" controls playsinline muted preload="metadata" poster="'+p.poster+'" src="'+p.preview+'"></video>':'<img class="still" src="'+p.poster+'" alt="'+htmlEsc(p.title)+'">')+'<div class="film-list">'+films.map((f,i)=>'<button data-film-index="'+i+'" class="'+(i===filmIndex?'on':'')+'"><img src="'+f.thumb+'" alt=""><span>'+htmlEsc(f.title)+'</span></button>').join('')+'</div></div>';
 s.node.querySelectorAll('[data-film-index]').forEach(b=>b.onclick=()=>{filmIndex=+b.dataset.filmIndex;paintRight();hudUpdate()});$g('goReview').onclick=()=>{if(filmIndex===0)approach('front');else openStudio()};if($g('showShoeIteration'))$g('showShoeIteration').onclick=openShoeIteration;if(focus!=='right')addHit('right');else{let v=$g('hallVideo');if(seek!==null)v.addEventListener('loadedmetadata',()=>{v.currentTime=Math.min(seek,v.duration-.03);if(auto)v.play().catch(()=>{})},{once:true});else if(auto)v.play().catch(()=>{});}
}
function paint(){paintLeft();paintForm();paintRight()}
function cameraTransform(view,entry=false){let vw=innerWidth,vh=innerHeight,phone=vw<761;let base=Math.max(vw/1672,vh/941);
 let z=base,cx=836,cy=470.5,ty=vh*.5;
 if(view in landmarks){const p=landmarks[view];cx=p.x;cy=p.y;z=Math.max(base*1.55,Math.min(vw*.50/p.w,vh*.52/p.h));ty=vh*.43;}
 else if(view!=='overview'){let s=screens[view],xs=s.quad.map(p=>p[0]),ys=s.quad.map(p=>p[1]),sw=Math.max(...xs)-Math.min(...xs),sh=Math.max(...ys)-Math.min(...ys);cx=(Math.max(...xs)+Math.min(...xs))/2;cy=(Math.max(...ys)+Math.min(...ys))/2;
 z=Math.min(vw*(view==='front'?.46:.89)/sw,vh*(phone?(view==='front'?.42:.54):.66)/sh);ty=vh*(phone?.38:.47);if(view==='front'&&!phone)cx+=sw*.45;}
 // Keep the entire viewport inside the same artwork, including during a camera pan.
 // A one-pixel overscan also prevents seams from fractional-pixel rounding.
 z=Math.max(z,(vw+2)/1672,(vh+2)/941);
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 const tx=clamp(vw/2-cx*z,vw+1-1672*z,-1);
 const dy=clamp(ty-cy*z,vh+1-941*z,-1);
 return 'translate3d('+tx+'px,'+dy+'px,0) scale('+z+')';
}
function move(view){cam.style.transform=cameraTransform(view);hall.dataset.view=view}
function hashFor(view){const h=view==='overview'||view in landmarks?'home':screens[view].id;history.replaceState(null,'','#'+h)}
function hudUpdate(){
 let info={overview:['ORBITAL GALLERY / 连续展馆','沿光轨自由探索','左侧书卷与图文墙，前方 AI 工作台与创意实验台，右侧影像大屏。点击展品靠近，也可用方向键。'],archive:['01 / FIELD NOTES','浮空书卷','翻阅经历与运营案例。'],workflow:['02 / INTERACTIVE LAB','AI 工作台','进入真实可操作的公开示例。'],left:['05 / EDITORIAL WALL','图文内容展台','点击真实图文封面，翻阅内页和制作思路。'],front:['04 / CREATIVE ITERATION','FORM 01 · 创意实验台','靠近深处的展台，观察同一场景修改前后的真实画面。'],right:['03 / FILM GALLERY','影像大屏','耳机成片位于首位。直接在大屏点击播放或切换影片。']}[focus];
 $g('hallPos').textContent=info[0];$g('hallTitle').textContent=info[1];$g('hallDescription').textContent=info[2];hud.querySelectorAll('[data-turn]').forEach(b=>b.classList.toggle('active',b.dataset.turn===focus));
 const choices=$g('hallChoices');choices.replaceChildren();aside.classList.remove('visible');
 if(focus==='overview'){for(const [key,label] of [['archive','书卷 · 经历'],['workflow','工作台 · AI']]){let b=el('button',{},label);b.onclick=()=>visitLandmark(key);choices.append(b);}}
 if(focus==='front'){pairs.forEach((p,i)=>{let b=el('button',{class:i===pairIndex?'active':''},'0'+(i+1)+' '+htmlEsc(p.label));b.onclick=()=>{pairIndex=i;paintForm();hudUpdate()};choices.append(b)});let p=pairs[pairIndex];aside.innerHTML='<small>ITERATION / 0'+(pairIndex+1)+'</small><h3>'+htmlEsc(p.title)+'</h3><p><b>发现问题</b> '+htmlEsc(p.finding)+'</p><p><b>调整</b> '+htmlEsc(p.change)+'</p><p><b>复核</b> '+htmlEsc(p.check)+'</p><button id="showFinalMoment">在影像大屏回看此镜头 ↗</button>';aside.classList.add('visible');$g('showFinalMoment').onclick=()=>{filmIndex=0;approach('right',false,p.ts)};}
 if(focus==='left'&&postIndex>=0){let b=el('button',{},'↶ 返回图文墙');b.onclick=()=>{postIndex=-1;paintLeft();hudUpdate()};choices.append(b);if(posts[postIndex].pages.length>1){let p=el('button',{},'← 上页');p.onclick=()=>turnPage(-1);let n=el('button',{},'下页 →');n.onclick=()=>turnPage(1);choices.append(p,n);}}
 if(focus==='right'){let b=el('button',{},filmIndex===0?'查看 FORM 01 的迭代过程 ↗':'打开 Seedance 完整质检报告 ↗');b.onclick=()=>filmIndex===0?approach('front'):openStudio();choices.append(b);}
}
let detailOpen=false, detailTimer=0;
function dismissDetail(){clearTimeout(detailTimer);detailOpen=false;document.body.classList.remove('detail-mode');$g('stage').hidden=true;lab.replaceChildren();room='hall';$g('fullStudio').hidden=true;$g('studioFrame').removeAttribute('srcdoc');}
function begin(view='overview',instant=false){
 clearTimeout(moveTimer);dismissDetail();loc='inner';focus='overview';document.body.classList.add('inner-mode','single-mode');hall.setAttribute('aria-hidden','false');hall.classList.add('arrived');cam.style.transition='none';move('overview');paint();hudUpdate();hashFor('overview');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{cam.style.transition='';if(view!=='overview')approach(view);}));
}
function approach(view,auto=false,seek=null){dismissDetail();clearTimeout(moveTimer);focus=view;move(view);hashFor(view);paintLeft();paintForm();paintRight(auto&&view==='right',seek);hudUpdate()}
function visitLandmark(which){
 dismissDetail();focus=which;move(which);hashFor(which);paint();hudUpdate();
 // Keep camera and exhibits in the same physical scene, then read the chosen exhibit close up.
 detailTimer=setTimeout(()=>displayDetail(which),matchMedia('(prefers-reduced-motion: reduce)').matches?0:1050);
}
function displayDetail(which){detailOpen=true;document.body.classList.add('detail-mode');oldFly(which);room='hall';$g('nextWork').textContent='继续参观';$g('footerLink').textContent='继续参观';}
function goBack(){if(detailOpen){dismissDetail();hudUpdate();return}approach('overview')}
function leave(){approach('overview')}
fly=function(which){if(['cinema','form','graphics'].includes(which)){const map={cinema:'right',form:'front',graphics:'left'};if(which==='cinema')filmIndex=0;approach(map[which]);return}if(which in landmarks){visitLandmark(which);return}if(which==='fast'){dismissDetail();displayDetail('fast');history.replaceState(null,'','#fast');return}};
home=function(){if(detailOpen){dismissDetail();hudUpdate();hashFor(focus)}else approach('overview')};
$g('returnGallery').onclick=()=>approach('overview');$g('returnGallery').textContent='回到主光轨';$g('closeRoom').onclick=home;$g('nextWork').onclick=$g('footerLink').onclick=()=>{dismissDetail();approach('overview')};
hud.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{let d=b.dataset.turn;if(d==='back')goBack();else approach(d)});
document.addEventListener('keydown',e=>{if(detailOpen||['INPUT','SELECT','TEXTAREA','VIDEO'].includes(e.target.tagName)||!$g('fullStudio').hidden)return;if(loc==='inner'){if(e.key==='ArrowLeft'){e.preventDefault();approach('left')}else if(e.key==='ArrowRight'){e.preventDefault();approach('right')}else if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();approach('front')}else if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();goBack()}}else if(!room&&(e.key==='ArrowUp'||e.key==='w')){e.preventDefault();begin()}});
let swipe=null;hall.addEventListener('pointerdown',e=>{if(e.target.closest('button,video'))return;swipe=[e.clientX,e.clientY]});hall.addEventListener('pointerup',e=>{if(!swipe)return;let [x,y]=swipe;swipe=null;let dx=e.clientX-x,dy=e.clientY-y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy))approach(dx>0?'left':'right');else if(dy<-65)approach('front');else if(dy>65)goBack()});
let wheelTime=0;window.addEventListener('wheel',e=>{if(detailOpen||e.target.closest('video,button,#hallAside,#stage,#fullStudio')||Math.abs(e.deltaY)<20||Date.now()-wheelTime<1400)return;if(loc==='lobby'&&!room&&e.deltaY>0){wheelTime=Date.now();begin()}else if(loc==='inner'){wheelTime=Date.now();if(e.deltaY>0)approach('front');else goBack()}},{passive:true});
window.addEventListener('resize',()=>{if(loc==='inner'){cam.style.transition='none';move(focus);requestAnimationFrame(()=>cam.style.transition='')}});
 // Keep the mentor's direct access and ensure the quick-view first card is the actual featured film.
renderFast=function(){
const qualitySample=samples.find(x=>x.id==='03')||samples[0];
lab.innerHTML=`<section class="fast-evidence" aria-label="30秒精选案例">
  <header class="fast-lead"><div><div class="sectionlabel">AI PRODUCT & USER OPERATIONS</div><h2>纪淑媛 · 从用户需求到真实交付</h2><p>湖南大学公共管理硕士（2028 届）<span> · 即刻到岗 · 每周全勤 · 6 个月</span></p></div>
  <div class="fast-main-metrics" aria-label="关键证据"><div><b>189</b><small>资料累计成交份数</small></div><div><b>400+</b><small>达人合作项目（含复投）</small></div><div><b>4 / 36</b><small>真实样片 / 证据帧</small></div></div></header>
  <div class="fast-case-grid">
    <a class="fast-case study" href="./user-operations.html#ops/study"><div class="fast-case-main"><div class="case-eyebrow">USER OPERATIONS</div><h3>真实用户与私域转化</h3><p>发现备考需求，自主制作资料，用内容获客；整理售前 FAQ，持续按反馈补充内容。</p><span class="fast-result">累计成交 189 份，仍在运营</span><span class="fast-case-cta">查看真实运营案例</span></div><div class="case-workflow" aria-hidden="true"><i>小红书获客</i><i>微信咨询</i><i>成交与交付</i><i>反馈更新</i></div></a>
    <a class="fast-case job" href="./user-operations.html#case-job"><div class="fast-case-main"><div class="case-eyebrow">AI PRODUCT</div><h3>AI 求职助手</h3><p>定位双栏 JD 导入失败，复现异常，补充导入路径与字段复制，验证迭代。</p><span class="fast-result">个人工具 · 从问题到产品</span><span class="fast-case-cta">阅读项目及体验 Demo</span></div><div class="case-visual"><img src="./assets/job-overview.webp" alt="AI 求职助手公开演示界面"><small>公开演示 · 示例数据</small></div></a>
    <a class="fast-case creators" href="./user-operations.html#ops/creators"><div class="fast-case-main"><div class="case-eyebrow">CREATOR OPERATIONS</div><h3>品牌创作者合作</h3><p>按品牌客群筛选与邀约达人，跟进 Brief、交付、内容复盘，调整拍摄要求。</p><span class="fast-result">400+ 项目（含复投）</span><span class="fast-case-cta">查看合作链路</span></div><div class="creator-proof" aria-label="50+条跟进内容浏览量过万"><strong>50+</strong><span>条跟进内容<br>浏览量过万</span></div></a>
    <a class="fast-case material" href="./aigc-strategy.html"><div class="fast-case-main"><div class="case-eyebrow">AIGC QUALITY</div><h3>素材生产与质检实验室</h3><p>4 条真实生成样片，36 张抽样画面，分层技术预检与人工视觉复核。</p><span class="fast-result">24.17 秒 · 本批技术扫描实测</span><span class="fast-case-cta">体验交互质检实验室</span></div><div class="case-visual material-visual"><img src="${htmlEsc(qualitySample.poster)}" alt="真实生成样片画面"><small>个人实验 · 未正式投放</small></div></a>
  </div>
  <footer class="fast-extra"><span>更多可探索作品</span><button data-fast="archive">经历与用户洞察</button><button data-fast="workflow">AI 工作台</button><button data-fast="form">FORM 01 创意迭代</button><button data-fast="graphics">小红书图文</button><button data-fast="cinema">影像展厅</button><a href="../">个人主页与简历</a></footer>
</section>`;
lab.querySelectorAll('[data-fast]').forEach(b=>b.onclick=()=>fly(b.dataset.fast));
};
// All three actual public workflow demos share the single AI exhibit.
let workChoice=0;
renderWorkflow=function(){
 lab.innerHTML='<div class="workroom"><div class="switcher workflow-three" role="tablist" aria-label="AI 工作台项目"><button data-wf="0" role="tab">AIGC 素材审核 Workflow</button><button data-wf="1" role="tab">AI 求职助手</button><button data-wf="2" role="tab">MintDesk 内容工作台</button><a class="work-strategy" href="./aigc-strategy.html" target="_blank" rel="noopener noreferrer">素材生产策略原型 ↗</a></div><iframe sandbox="allow-scripts allow-downloads" id="workflowDemoFrame" title="公开交互工作台"></iframe><div class="demo-note" id="wfNote"></div></div>';
 const tabs=lab.querySelectorAll('[data-wf]'),frame=$g('workflowDemoFrame');
 function select(n){workChoice=n;tabs.forEach(b=>{const on=+b.dataset.wf===n;b.classList.toggle('sel',on);b.setAttribute('aria-selected',String(on))});frame.title=['AIGC 真实素材质检工作台','AI 求职助手公开交互演示','MintDesk 内容工作台公开交互演示'][n];if(n===0){frame.srcdoc=studioWait;loadStudio().then(html=>{if(workChoice===0&&frame.isConnected&&$g('workflowDemoFrame')===frame)frame.srcdoc=html}).catch(()=>{if(workChoice===0&&frame.isConnected)frame.srcdoc=studioFail})}else frame.srcdoc=D.demos[n-1];$g('wfNote').textContent=['真实 Seedance 样片 · 自动技术预检与人工质检观察；反馈演练使用示例数据。','公开模拟示例数据；不读取个人投递记录，不自动投递。','公开模拟示例数据；不自动发布。'][n]}
 tabs.forEach(b=>b.onclick=()=>select(+b.dataset.wf));select(workChoice)
};
const initial=location.hash.slice(1);begin(({hall:'overview',cinema:'right',form:'front',graphics:'left'})[initial]||'overview',true);if(initial==='fast')fly('fast');
})();
