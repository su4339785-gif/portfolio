(()=> {
'use strict';
const E=window.galleryEvidence, posts=E.posts,pairs=E.pairs;
const el=(tag,attrib={},html='')=>{let e=document.createElement(tag);Object.entries(attrib).forEach(([k,v])=>e.setAttribute(k,v));e.innerHTML=html;return e};
const oldFly=fly,oldHome=home;
const $g=(id)=>document.getElementById(id);
const hall=el('div',{id:'innerHall','aria-label':'轨道艺术馆 · 深层展厅','aria-hidden':'true'});
const cam=el('div',{id:'hallCamera'},'<img src="./assets/inner-gallery.webp" alt="延伸至宇宙深处的三座展台与金色光轨">');
hall.append(cam);document.body.append(hall);
const aside=el('aside',{id:'hallAside','aria-live':'polite'});document.body.append(aside);
const hud=el('section',{id:'hallHUD'},'<div class="selectline" id="hallChoices"></div><div class="hudrow"><div><div class="position" id="hallPos"></div><h2 id="hallTitle"></h2><p id="hallDescription"></p></div><nav class="hall-controls" aria-label="行走方向"><button data-turn="left">← 左看</button><button data-turn="front">↑ 前进</button><button data-turn="right">右看 →</button><button data-turn="back">↶ 后退</button></nav></div>');document.body.append(hud);
const enter=el('button',{id:'hallEnter','aria-label':'沿光轨向前进入深处展馆'},'<span class="walkchev">⌃<br style="display:none"></span><span>沿光轨继续前进</span>');$g('scene').append(enter);
const screens={
 left:{id:'graphics',w:510,h:430,quad:[[151,287],[455,329],[455,539],[151,553]],label:'图文墙',desc:'真实运营图文 · 点击封面阅读'},
 front:{id:'form',w:310,h:550,quad:[[794,353],[876,353],[876,498],[794,498]],label:'创意实验台',desc:'五类真实迭代 · 查看前后画面'},
 right:{id:'cinema',w:690,h:420,quad:[[1126,335],[1602,263],[1602,555],[1126,536]],label:'影像大屏',desc:'FORM 01 与四条 Seedance 样片'}
};
// Project each native HTML exhibit into the four corners of the architectural glass screen.
function homography(w,h,pts){const uv=[[0,0],[w,0],[w,h],[0,h]],a=[];for(let i=0;i<4;i++){let [x,y]=uv[i],[X,Y]=pts[i];a.push([x,y,1,0,0,0,-x*X,-y*X,X],[0,0,0,x,y,1,-x*Y,-y*Y,Y]);}for(let i=0;i<8;i++){let j=i;for(let k=i+1;k<8;k++)if(Math.abs(a[k][i])>Math.abs(a[j][i]))j=k;[a[i],a[j]]=[a[j],a[i]];let f=a[i][i];a[i]=a[i].map(v=>v/f);for(let k=0;k<8;k++)if(k!==i){let f=a[k][i];a[k]=a[k].map((v,n)=>v-f*a[i][n]);}}let [A,B,C,F,G,H,I,J]=a.map(x=>x[8]);return 'matrix3d('+[A,F,0,I,B,G,0,J,0,0,1,0,C,H,0,1].join(',')+')'}
for(const [key,s] of Object.entries(screens)){s.node=el('section',{class:'hall-display','data-station':key,'aria-label':s.label});s.node.style.width=s.w+'px';s.node.style.height=s.h+'px';s.node.style.transform=homography(s.w,s.h,s.quad);cam.append(s.node)}
let loc='lobby', focus='overview', filmIndex=0,pairIndex=0,postIndex=-1,pageIndex=0,walkToken=0,moveTimer=0;
const films=[{title:'FORM 01 · 耳机产品动效',poster:'./assets/form01-poster.jpg',thumb:'./assets/form01-thumb.jpg',preview:'./assets/form01-final.mp4',width:1080,height:1920,duration:9.638,review:'原创产品概念；AI 协作 Blender 3D 制作与五类视觉质检迭代。'},...samples.map(x=>({...x,thumb:x.poster}))];
function addHit(key){let s=screens[key],b=el('button',{class:'hit','aria-label':'靠近'+s.label},'<span>靠近展台 ↗</span>');b.onclick=()=>approach(key,true);s.node.append(b)}
function paintLeft(){let s=screens.left;
 if(focus==='left'&&postIndex>=0){let p=posts[postIndex];s.node.innerHTML='<div class="graphic-reading"><img class="page-view" src="'+p.pages[pageIndex]+'" alt="'+htmlEsc(p.title)+' 第 '+(pageIndex+1)+' 页"><div class="read-info"><h3>'+htmlEsc(p.title)+'</h3><p>'+htmlEsc(p.summary)+'</p><p>'+htmlEsc(p.strategy)+'</p><div class="page-nav"><button id="gPrev" '+(pageIndex===0?'disabled':'')+'>← 上页</button><span>'+ (pageIndex+1)+'/'+p.pages.length+'</span><button id="gNext" '+(pageIndex===p.pages.length-1?'disabled':'')+'>下页 →</button></div><button id="gBack">↶ 返回图文墙</button></div></div>';$g('gPrev').onclick=()=>turnPage(-1);$g('gNext').onclick=()=>turnPage(1);$g('gBack').onclick=()=>{postIndex=-1;paintLeft();hudUpdate()};return;}
 s.node.innerHTML='<span class="wall-title">05 / EDITORIAL WALL</span><div class="poster-wall">'+posts.map((p,i)=>'<button data-post="'+i+'" aria-label="'+htmlEsc(p.title)+'"><img src="'+p.pages[0]+'" alt="'+htmlEsc(p.title)+'"><small>0'+(i+1)+'</small></button>').join('')+'</div><span class="wall-caption">内容运营 / 图文素材选摘</span>';
 s.node.querySelectorAll('[data-post]').forEach(b=>b.onclick=()=>{postIndex=+b.dataset.post;pageIndex=0;paintLeft();hudUpdate()});if(focus!=='left')addHit('left');
}
function turnPage(n){if(postIndex<0)return;pageIndex=Math.max(0,Math.min(posts[postIndex].pages.length-1,pageIndex+n));paintLeft();hudUpdate()}
function paintForm(){let p=pairs[pairIndex],s=screens.front;s.node.innerHTML='<div class="screen-form"><p class="comparetitle">FORM 01 / '+htmlEsc(p.label)+'</p><img src="'+p.a+'" alt="'+htmlEsc(p.before)+'"><div class="smallcaption">'+htmlEsc(p.before)+'</div><img src="'+p.b+'" alt="'+htmlEsc(p.after)+'"><div class="smallcaption">'+htmlEsc(p.after)+'</div></div>';if(focus!=='front')addHit('front')}
function paintRight(auto=false,seek=null){let s=screens.right,p=films[filmIndex];s.node.innerHTML='<div class="screen-cinema"><div class="lead"><em>'+(filmIndex===0?'FORM 01 / ORIGINAL':'SEEDANCE / REAL GENERATION')+'</em><h2>'+htmlEsc(p.title)+'</h2><p>'+htmlEsc(p.review)+'</p><p>'+p.duration.toFixed(2)+' 秒 · '+p.width+' × '+p.height+'</p>'+(filmIndex===0?'<button id="goReview">走进创意实验台 ↗</button>':'<button id="goReview">完整素材质检 ↗</button>')+'</div>'+(focus==='right'?'<video id="hallVideo" controls playsinline muted preload="metadata" poster="'+p.poster+'" src="'+p.preview+'"></video>':'<img class="still" src="'+p.poster+'" alt="'+htmlEsc(p.title)+'">')+'<div class="film-list">'+films.map((f,i)=>'<button data-film-index="'+i+'" class="'+(i===filmIndex?'on':'')+'"><img src="'+f.thumb+'" alt=""><span>'+htmlEsc(f.title)+'</span></button>').join('')+'</div></div>';
 s.node.querySelectorAll('[data-film-index]').forEach(b=>b.onclick=()=>{filmIndex=+b.dataset.filmIndex;paintRight();hudUpdate()});$g('goReview').onclick=()=>{if(filmIndex===0)approach('front');else openStudio()};if(focus!=='right')addHit('right');else{let v=$g('hallVideo');if(seek!==null)v.addEventListener('loadedmetadata',()=>{v.currentTime=Math.min(seek,v.duration-.03);if(auto)v.play().catch(()=>{})},{once:true});else if(auto)v.play().catch(()=>{});}
}
function paint(){paintLeft();paintForm();paintRight()}
function cameraTransform(view,entry=false){let vw=innerWidth,vh=innerHeight,phone=vw<761;let base=Math.max(vw/1672,vh/941);
 let z=base,cx=836,cy=470.5,ty=vh*.5;
 if(view!=='overview'){let s=screens[view],xs=s.quad.map(p=>p[0]),ys=s.quad.map(p=>p[1]),sw=Math.max(...xs)-Math.min(...xs),sh=Math.max(...ys)-Math.min(...ys);cx=(Math.max(...xs)+Math.min(...xs))/2;cy=(Math.max(...ys)+Math.min(...ys))/2;
 z=Math.min(vw*(view==='front'?.46:.89)/sw,vh*(phone?(view==='front'?.42:.54):.66)/sh);ty=vh*(phone?.38:.47);if(view==='front'&&!phone)cx+=sw*.45;}
 if(entry)z*=.9;
 return 'translate3d('+(vw/2-cx*z)+'px,'+(ty-cy*z)+'px,0) scale('+z+')';
}
function move(view){cam.style.transform=cameraTransform(view);hall.dataset.view=view}
function hashFor(view){const h=view==='overview'?'hall':screens[view].id;history.replaceState(null,'','#'+h)}
function hudUpdate(){
 let info={overview:['Ⅱ / INNER GALLERY','第二展厅 · 光轨之间','左侧是图文墙，前方是创意实验台，右侧是影像大屏。点击装置、方向键或拖动视角。'],left:['05 / EDITORIAL WALL','图文内容展台','点击真实图文封面，翻阅内页和制作思路。'],front:['04 / CREATIVE ITERATION','FORM 01 · 创意实验台','靠近深处的展台，观察同一场景修改前后的真实画面。'],right:['03 / FILM GALLERY','影像大屏','耳机成片位于首位。直接在大屏点击播放或切换影片。']}[focus];
 $g('hallPos').textContent=info[0];$g('hallTitle').textContent=info[1];$g('hallDescription').textContent=info[2];hud.querySelectorAll('[data-turn]').forEach(b=>b.classList.toggle('active',b.dataset.turn===focus));
 const choices=$g('hallChoices');choices.replaceChildren();aside.classList.remove('visible');
 if(focus==='front'){pairs.forEach((p,i)=>{let b=el('button',{class:i===pairIndex?'active':''},'0'+(i+1)+' '+htmlEsc(p.label));b.onclick=()=>{pairIndex=i;paintForm();hudUpdate()};choices.append(b)});let p=pairs[pairIndex];aside.innerHTML='<small>ITERATION / 0'+(pairIndex+1)+'</small><h3>'+htmlEsc(p.title)+'</h3><p><b>发现问题</b> '+htmlEsc(p.finding)+'</p><p><b>调整</b> '+htmlEsc(p.change)+'</p><p><b>复核</b> '+htmlEsc(p.check)+'</p><button id="showFinalMoment">在影像大屏回看此镜头 ↗</button>';aside.classList.add('visible');$g('showFinalMoment').onclick=()=>{filmIndex=0;approach('right',false,p.ts)};}
 if(focus==='left'&&postIndex>=0){let b=el('button',{},'↶ 返回图文墙');b.onclick=()=>{postIndex=-1;paintLeft();hudUpdate()};choices.append(b);if(posts[postIndex].pages.length>1){let p=el('button',{},'← 上页');p.onclick=()=>turnPage(-1);let n=el('button',{},'下页 →');n.onclick=()=>turnPage(1);choices.append(p,n);}}
 if(focus==='right'){let b=el('button',{},filmIndex===0?'查看 FORM 01 的迭代过程 ↗':'打开 Seedance 完整质检报告 ↗');b.onclick=()=>filmIndex===0?approach('front'):openStudio();choices.append(b);}
}
function begin(view='overview',instant=false){
 const token=++walkToken;clearTimeout(moveTimer);oldHome();room='hall';loc='inner';focus='overview';document.body.classList.add('inner-mode');hall.setAttribute('aria-hidden','false');hall.classList.remove('arrived');$g('scene').style.transformOrigin='51% 63%';$g('scene').style.transform='translate(-50%,-50%) scale(1.36)';cam.style.transition='none';cam.style.transform=cameraTransform('overview',!instant);paint();hudUpdate();hashFor('overview');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(token!==walkToken)return;hall.classList.add('arrived');cam.style.transition='';move('overview');if(view!=='overview'){moveTimer=setTimeout(()=>{if(token===walkToken)approach(view)},instant?80:720);}}));
}
function approach(view,auto=false,seek=null){if(loc!=='inner'){begin(view);return}clearTimeout(moveTimer);focus=view;move(view);hashFor(view);paintLeft();paintForm();paintRight(auto&&view==='right',seek);hudUpdate()}
function goBack(){if(focus!=='overview'){approach('overview');return}leave()}
function leave(){walkToken++;clearTimeout(moveTimer);loc='lobby';focus='overview';hall.classList.remove('arrived');hall.setAttribute('aria-hidden','true');aside.classList.remove('visible');document.body.classList.remove('inner-mode');const v=$g('hallVideo');if(v)v.pause();oldHome();history.replaceState(null,'','#home')}
fly=function(which){if(['cinema','form','graphics'].includes(which)){const map={cinema:'right',form:'front',graphics:'left'};if(which==='cinema')filmIndex=0;if(loc==='inner')approach(map[which]);else begin(map[which]);return}if(loc==='inner')leave();oldFly(which)};
home=function(){if(loc==='inner')leave();else oldHome()};$g('returnGallery').onclick=home;$g('closeRoom').onclick=home;
enter.onclick=()=>begin();$g('filmSpot').onclick=()=>begin('right');$g('showcase').innerHTML=[{poster:'./assets/form01-thumb.jpg',title:'FORM 01 耳机'},samples[0],samples[3]].map(a=>'<img src="'+a.poster+'" alt="'+htmlEsc(a.title)+'">').join('');
hud.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{let d=b.dataset.turn;if(d==='back')goBack();else approach(d)});
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA','VIDEO'].includes(e.target.tagName)||!$g('fullStudio').hidden)return;if(loc==='inner'){if(e.key==='ArrowLeft'){e.preventDefault();approach('left')}else if(e.key==='ArrowRight'){e.preventDefault();approach('right')}else if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();approach('front')}else if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();goBack()}}else if(!room&&(e.key==='ArrowUp'||e.key==='w')){e.preventDefault();begin()}});
let swipe=null;hall.addEventListener('pointerdown',e=>{if(e.target.closest('button,video'))return;swipe=[e.clientX,e.clientY]});hall.addEventListener('pointerup',e=>{if(!swipe)return;let [x,y]=swipe;swipe=null;let dx=e.clientX-x,dy=e.clientY-y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy))approach(dx>0?'left':'right');else if(dy<-65)approach('front');else if(dy>65)goBack()});
let wheelTime=0;window.addEventListener('wheel',e=>{if(e.target.closest('video,button,#hallAside,#stage,#fullStudio')||Math.abs(e.deltaY)<20||Date.now()-wheelTime<1400)return;if(loc==='lobby'&&!room&&e.deltaY>0){wheelTime=Date.now();begin()}else if(loc==='inner'){wheelTime=Date.now();if(e.deltaY>0)approach('front');else goBack()}},{passive:true});
window.addEventListener('resize',()=>{if(loc==='inner'){cam.style.transition='none';move(focus);requestAnimationFrame(()=>cam.style.transition='')}});
 // Keep the mentor's direct access and ensure the quick-view first card is the actual featured film.
const oldFast=renderFast;renderFast=function(){oldFast();lab.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>{filmIndex=+b.dataset.film+1;begin('right')});};
const initial=location.hash.slice(1);if(['hall','cinema','form','graphics'].includes(initial))begin({hall:'overview',cinema:'right',form:'front',graphics:'left'}[initial],true);
})();
