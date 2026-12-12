const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const records=[
 {"i": 0, "name": "演员", "en": "Actor", "genre": "初学者", "length": 30, "clip": 16, "url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/1d/bc/5c1dbc23-bde6-7276-a97b-78f5c325fa59/mzaf_1879729394428684960.plus.aac.p.m4a", "full": "https://music.apple.com/cn/song/1787930244", "store": "https://music.apple.com/hk/album/%E6%BC%94%E5%93%A1/1787929894?i=1787930244&uo=4&app=itunes"},
 {"i": 1, "name": "认真的雪", "en": "Snowfall", "genre": "同名专辑", "length": 30, "clip": 16, "url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c8/85/68/c88568a0-bbd3-40f3-c1ee-84ca0bc9e451/mzaf_3983147718028282654.plus.aac.p.m4a", "full": "https://music.apple.com/cn/song/1789061392", "store": "https://music.apple.com/hk/album/%E8%AA%8D%E7%9C%9F%E7%9A%84%E9%9B%AA/1789061389?i=1789061392&uo=4&app=itunes"},
 {"i": 2, "name": "丑八怪", "en": "The Ugly One", "genre": "意外", "length": 30, "clip": null, "url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/8e/8d/218e8d1b-3931-7d0a-3700-ecf642bd33be/mzaf_17027698660220435203.plus.aac.p.m4a", "full": "https://music.apple.com/cn/song/1788255149", "store": "https://music.apple.com/hk/album/%E9%86%9C%E5%85%AB%E6%80%AA/1788255148?i=1788255149&uo=4&app=itunes"},
 {"i": 3, "name": "天外来物", "en": "Extraterrestrial", "genre": "天外来物", "length": 30, "clip": 16, "url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9e/bd/08/9ebd0814-3daf-04f1-2da3-ba0ff3417063/mzaf_9527436016886142791.plus.aac.p.m4a", "full": "https://music.apple.com/cn/song/1787447448", "store": "https://music.apple.com/hk/album/%E5%A4%A9%E5%A4%96%E4%BE%86%E7%89%A9/1787447447?i=1787447448&uo=4&app=itunes"},
 {"i": 4, "name": "刚刚好", "en": "Just Right", "genre": "初学者", "length": 30, "clip": null, "url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/97/d5/0297d554-bde6-0dc3-6472-6f454e0988ca/mzaf_11697705464436414200.plus.aac.p.m4a", "full": "https://music.apple.com/cn/song/1787929902", "store": "https://music.apple.com/hk/album/%E5%89%9B%E5%89%9B%E5%A5%BD/1787929894?i=1787929902&uo=4&app=itunes"},
 {"i": 5, "name": "绅士", "en": "Gentleman", "genre": "初学者", "length": 30, "clip": null, "url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3e/96/d6/3e96d673-9231-00b0-d3b0-d38d7bfb3d97/mzaf_6193193641209973281.plus.aac.p.m4a", "full": "https://music.apple.com/cn/song/1787930251", "store": "https://music.apple.com/hk/album/%E7%B4%B3%E5%A3%AB/1787929894?i=1787930251&uo=4&app=itunes"}
];
const featured=records.filter(t=>t.clip);
const audio=$('#audio'), screen=$('#screen'), seek=$('#seek'), volume=$('#volume');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const format=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const num=i=>String(i+1).padStart(2,'0');
const art=i=>`<span class="art a${i}"></span>`;
const playing=i=>i===current&&!audio.paused;
const pressed=(el,state)=>el.setAttribute('aria-pressed',String(state));
let current=0, slide=0, artIndex=0, list=false, savedOnly=false, shuffled=false, loop=false;
let likes=new Set();
try{ likes=new Set(JSON.parse(localStorage.getItem('isle-singles-v2')||'[]')) }catch{}
let toastTimer;
function tell(message){
 clearTimeout(toastTimer);
 $('#toast').textContent=message;$('#toast').classList.add('on');
 toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),2300);
}
function likeButton(t){
 return `<button class="like" data-like="${t.i}" aria-label="收藏${t.name}" aria-pressed="${likes.has(t.i)}">${icon('heart')}</button>`;
}
function row(t){
 return `<div class="row" data-id="${t.i}"><span class="number">${num(t.i)}</span>
 <button class="switch" data-play="${t.i}">${art(t.i)}<span><span class="name">${t.name}</span><span class="detail">${t.genre}</span></span>${icon('play')}</button>
 <time>${format(t.length)}</time>${likeButton(t)}</div>`;
}
function card(t){
 return `<article class="track" data-id="${t.i}">
 <button class="cover" data-play="${t.i}" aria-label="试听${t.name}">${art(t.i)}<span class="start">${icon('play')}</span></button>
 <button class="expand" data-art="${t.i}" aria-label="放大${t.name}封面">${icon('expand')}</button>
 <div class="info"><div><button class="track-name" data-play="${t.i}">${t.name}</button><span class="detail">${t.genre}</span></div>${likeButton(t)}</div></article>`;
}
function renderTracks(){
 $('#tracks').innerHTML=records.map(list?row:card).join('');
 $('#tracks').classList.toggle('rows',list);
 pressed($('#listMode'),list);pressed($('#gridMode'),!list);
}
function library(){
 $('#libTitle').textContent=savedOnly?'我的收藏':'播放列表';
 $('#library-list').innerHTML=records.filter(t=>!savedOnly||likes.has(t.i)).map(row).join('')||'<p class="empty">点击单曲旁的爱心，就可以把它收藏在这里。</p>';
}
function setFavorite(i){
 if(likes.has(i))likes.delete(i);else likes.add(i);
 try{localStorage.setItem('isle-singles-v2',JSON.stringify([...likes]))}catch{tell('当前浏览器只能临时收藏')}
 if($('#library').open&&savedOnly)library();
 sync();
}
function sync(){
 const t=records[current];
 document.body.classList.toggle('playing',!audio.paused);
 $('#now').textContent=t.name;$('#full').href=$('.service').href=t.full;
 $('#full').ariaLabel='在 Apple Music 收听《'+t.name+'》完整版';
 $('.store').href=t.store;
 $('.store').ariaLabel='前往 iTunes 查看《'+t.name+'》';
 $('#thumb').className='art a'+current;
 $('#toggle').innerHTML=icon(audio.paused?'play':'pause');
 $('#toggle').ariaLabel=audio.paused?'试听':'暂停';
 $('#listen').innerHTML=playing(featured[slide].i)?icon('pause')+'暂停试听':icon('play')+'立即试听';
 $('#artPlay').innerHTML=playing(artIndex)?icon('pause')+'暂停试听':icon('play')+'试听单曲';
 pressed($('#favoriteNow'),likes.has(current));
 all('[data-like]').forEach(b=>pressed(b,likes.has(+b.dataset.like)));
 all('[data-id]').forEach(el=>{
   const i=+el.dataset.id,on=playing(i);
   el.classList.toggle('active',on);
   el.querySelector('.switch .icon,.start .icon').outerHTML=icon(on?'pause':'play');
   const c=el.querySelector('.cover');
   if(c)c.ariaLabel=(on?'暂停':'试听')+records[i].name;
 });
}
function showLibrary(saved){
 savedOnly=saved;library();sync();$('#library').showModal();
 $('#library-list').scrollTop=0;
}
$('#favorites').onclick=()=>showLibrary(true);
$('#queue').onclick=()=>showLibrary(false);
$('#favoriteNow').onclick=()=>setFavorite(current);
$('#gridMode').onclick=()=>{list=false;renderTracks();sync()};
$('#listMode').onclick=()=>{list=true;renderTracks();sync()};
document.addEventListener('click',e=>{
 const el=e.target.closest('button');
 if(!el)return;
 if(el.hasAttribute('data-like'))setFavorite(+el.dataset.like);
 if(el.hasAttribute('data-play')){
   if($('#library').open)$('#library').close();
   play(+el.dataset.play);
 }
 if(el.hasAttribute('data-art'))gallery(+el.dataset.art);
 if(el.hasAttribute('data-film'))watch(+el.dataset.film);
});

// Route online playback through an analyser. Local files retain native playback.
let ctx,analyser,spectrum;
function connect(){
 if(location.protocol==='file:'||!window.AudioContext)return;
 try{
  if(!ctx){
    ctx=new AudioContext();
    analyser=ctx.createAnalyser();analyser.fftSize=512;analyser.smoothingTimeConstant=.74;
    spectrum=new Uint8Array(analyser.frequencyBinCount);
    const source=ctx.createMediaElementSource(audio);
    source.connect(analyser);analyser.connect(ctx.destination);
  }
  if(ctx.state==='suspended')ctx.resume();
 }catch{analyser=null}
}
function play(i,force=false){
 if(!force&&playing(i)){audio.pause();return}
 connect();
 screen.pause();
 if(i!==current||audio.error){
   current=i;audio.src=records[i].url;
   seek.value=0;progress();
 }else if(force)audio.currentTime=0;
 audio.play().catch(err=>{if(err.name!=='AbortError')tell('试听加载失败，请联网重试或点击「听完整版」');sync()});
 sync();
}
function step(dir){
 const delta=shuffled?1+Math.floor(Math.random()*(records.length-1)):dir;
 play((current+delta+records.length)%records.length,true);
}
$('#toggle').onclick=()=>play(current);
$('#next').onclick=()=>step(1);
$('#previous').onclick=()=>step(-1);
$('#playAll').onclick=()=>{setMode(false,false);play(0,true)};
function setMode(random,repeat){
 shuffled=random;loop=repeat;
 pressed($('#shuffle'),random);pressed($('#loop'),repeat);
}
$('#shuffle').onclick=()=>{setMode(!shuffled,false);tell(shuffled?'随机播放':'顺序播放')};
$('#loop').onclick=()=>{setMode(false,!loop);tell(loop?'单曲循环':'顺序播放')};
audio.onended=()=>loop?play(current,true):step(1);
audio.onplay=audio.onpause=sync;
function progress(){
 const len=Number.isFinite(audio.duration)?audio.duration:records[current].length;
 seek.max=len;seek.value=audio.currentTime;
 seek.style.setProperty('--pct',100*audio.currentTime/len+'%');
 $('#time').textContent=format(audio.currentTime);
 $('#end').textContent=format(Math.round(len));
 seek.setAttribute('aria-valuetext',format(audio.currentTime)+' / '+format(Math.round(len)));
}
audio.onloadedmetadata=audio.ontimeupdate=progress;
seek.oninput=()=>{audio.currentTime=Number(seek.value);progress()};
function changeVolume(){
 audio.volume=+volume.value;
 const off=audio.muted||audio.volume===0;
 $('#mute').innerHTML=icon(off?'mute':'sound');
 $('#mute').ariaLabel=off?'取消静音':'静音';
 volume.style.setProperty('--pct',off?'0%':(volume.value*100)+'%');
}
volume.oninput=()=>{audio.muted=false;changeVolume()};
$('#mute').onclick=()=>{if(+volume.value===0){volume.value=.6;audio.muted=false}else audio.muted=!audio.muted;changeVolume()};

// Featured carousel and accompanying short films.
$('#dots').innerHTML=featured.map((t,i)=>`<button data-slide="${i}" aria-label="切换到${t.name}"></button>`).join('');
function showSlide(i){
 slide=(i+featured.length)%featured.length;
 const t=featured[slide];
 $('#vol').textContent='VOL. '+num(slide);
 $('#pageNo').textContent=num(slide);
 $('h1').textContent=t.name;
 $('#subtitle').textContent=t.en.toUpperCase();
 all('.back').forEach((el,j)=>el.classList.toggle('active',j===slide));
 all('[data-slide]').forEach((el,j)=>pressed(el,slide===j));
 if(!reduced.matches)$('#headline').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'});
 sync();
}
all('[data-slide]').forEach(el=>el.onclick=()=>showSlide(+el.dataset.slide));
$('#nextSlide').onclick=()=>showSlide(slide+1);
$('#prevSlide').onclick=()=>showSlide(slide-1);
$('#listen').onclick=()=>play(featured[slide].i);
$('#watch').onclick=()=>watch(featured[slide].i);
$('.films').innerHTML=featured.map((t,j)=>`
 <article class="film"><button class="poster" aria-label="观看${t.name}" data-film="${t.i}">
 <img loading="lazy" src="sound/scene${t.i+1}.webp" alt="">
 <span class="start">${icon('play')}</span><time>${format(t.clip)}</time></button>
 <h3>${t.name}</h3><p class="detail">${['空场','雪夜','星落'][j]} · 原创氛围短片</p></article>`).join('');
let resumeMusic=false;
function watch(i){
 resumeMusic=!audio.paused;audio.pause();
 $('#filmTitle').textContent=records[i].name+' · 原创氛围短片（非官方 MV）';
 screen.poster='sound/scene'+(i+1)+'.webp';
 screen.src='sound/scene'+(i+1)+'.mp4';
 screen.volume=audio.volume;screen.muted=audio.muted;
 $('#cinema').showModal();
 screen.play().catch(()=>{});
}
$('#cinema').onclose=()=>{
 screen.pause();screen.removeAttribute('src');screen.load();
 if(resumeMusic)play(current);
 resumeMusic=false;
};
function gallery(i){
 artIndex=(i+records.length)%records.length;
 $('#picture').innerHTML=art(artIndex);
 $('#artTitle').textContent=records[artIndex].name;
 $('#artNum').textContent=num(artIndex)+' / 06';
 if(!$('#gallery').open)$('#gallery').showModal();
 sync();
}
all('.gallery').forEach(b=>b.onclick=()=>gallery(current));
$('#prevArt').onclick=()=>gallery(artIndex-1);
$('#nextArt').onclick=()=>gallery(artIndex+1);
$('#artPlay').onclick=()=>play(artIndex);
function swipe(node,move){
 let x,y;
 node.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 node.ontouchend=e=>{
  const d=x-e.changedTouches[0].clientX;
  if(Math.abs(d)>55&&Math.abs(y-e.changedTouches[0].clientY)<50)move(Math.sign(d));
 };
}
swipe($('#picture'),d=>gallery(artIndex+d));
swipe($('.hero'),d=>showSlide(slide+d));
document.addEventListener('keydown',e=>{
 if($('#gallery').open&&['ArrowRight','ArrowLeft'].includes(e.key))gallery(artIndex+(e.key==='ArrowRight'?1:-1));
 if(e.code==='Space'&&!$('dialog[open]')&&!e.target.closest('input,button,a')&&!e.repeat){e.preventDefault();play(current)}
});
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
 };
});
audio.src=records[0].url;
renderTracks();showSlide(0);changeVolume();progress();

// The coursework is isolated from the music library.
const query=$('#search'), results=$('#results');
let category='全部';
$('#categories').innerHTML=['全部',...new Set(works.map(w=>w.category))].map(c=>`<button>${c}</button>`).join('');
function catalog(){
 const terms=query.value.trim().toLowerCase().split(/\s+/);
 const items=works.filter(w=>(category==='全部'||category===w.category)&&terms.every(t=>[w.name,w.category,w.path,w.detail,w.number].join(' ').toLowerCase().includes(t)));
 all('#categories button').forEach(el=>pressed(el,el.textContent===category));
 $('#total').textContent=items.length?`共 ${items.length} 份作业 · 点击在新标签页打开`:'没有找到匹配的作业，请更换关键词或分类。';
 results.innerHTML=items.map(w=>`<a href="${base+w.path}" target="_blank" rel="noopener"><b>${w.number}</b><div><strong>${w.name}</strong><small>${w.path}</small></div>${icon('open')}</a>`).join('');
 results.scrollTop=0;
}
$('#categories').onclick=e=>{if(e.target.matches('button')){category=e.target.textContent;catalog()}};
query.oninput=catalog;
$('#homework').onclick=()=>{query.value='';category='全部';catalog();$('#catalog').showModal();if(matchMedia('(pointer:fine)').matches)query.focus()};
const nav=all('nav a');
function navState(){
 const top=$('header').offsetHeight+100;
 let target=nav.findLast(a=>$(a.hash).getBoundingClientRect().top<top)||nav[0];
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2&&scrollY>0){
  const requested=nav.find(a=>a.hash===location.hash);
  target=requested&&$(requested.hash).getBoundingClientRect().top>top-104?requested:nav.at(-1);
 }
 nav.forEach(a=>a===target?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
for(const event of ['load','scroll','resize','hashchange'])addEventListener(event,navState,{passive:true});

// A small spectrum meter next to the current record and stage dust illuminated by the bass.
const dust=$('#dust'), ink=dust.getContext('2d'), meter=$('#meter').getContext('2d');
let visible=true,lastFrame=0;
const flecks=Array.from({length:98},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
function sizeCanvas(){dust.width=dust.clientWidth;dust.height=dust.clientHeight}
sizeCanvas();addEventListener('resize',sizeCanvas);
new IntersectionObserver(events=>visible=events[0].isIntersecting).observe(dust);
function animate(t){
 requestAnimationFrame(animate);
 if(t-lastFrame<33||reduced.matches)return;
 lastFrame=t;
 const live=!audio.paused;
 if(live&&analyser)analyser.getByteFrequencyData(spectrum);
 const energy=!live?0:analyser?spectrum[2]/255:.42+.22*Math.sin(t*.011);
 meter.clearRect(0,0,152,64);
 if(live){
  meter.fillStyle='#c7fc50';
  for(let i=0;i<22;i++){
   const value=analyser?spectrum[Math.floor(1+i*i*.28)]/255:Math.abs(Math.cos(t*.004+i*.4))*.6;
   const height=4+value*52;
   meter.fillRect(i*7,32-height/2,3,height);
  }
 }
 if(!visible)return;
 const w=dust.width,h=dust.height;
 ink.clearRect(0,0,w,h);
 if(live){
  const count=w>700?76:32;
  const cx=w*.5;
  const base=h-(h*(w<570?.04:.06)+(w<570?17:20));
  ink.fillStyle='#c7fc50';
  for(let i=0;i<count;i++){
   const f=Math.abs(i-count/2);
   const amplitude=analyser?spectrum[Math.floor(f*2.6)+1]/255:.42+.3*Math.sin(t*.005+f*.6);
   const size=2+amplitude*amplitude*(w>700?36:20);
   ink.globalAlpha=.7*(1-f/(count*.5))+.08;
   ink.fillRect(cx+(i-count*.5)*(w>700?5:3)-1,base-size*.5,2,size);
  }
 }
 ink.fillStyle=slide===1?'#bbf3ff':'#ffdbc4';
 for(const [u,v,s,phase] of flecks){
  const x=w*(.28+.72*u)+Math.sin(phase+t*.0004)*18;
  const y=h*((v+1-(t*(.00001+.00004*s))%1)%1);
  ink.globalAlpha=(.23+.17*Math.sin(phase+t*.001))*(.7+energy);
  ink.beginPath();ink.arc(x,y,.35+s*1.15+energy*.45,0,Math.PI*2);ink.fill();
 }
}
requestAnimationFrame(animate);

$('#tracks').addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse')return;
 const card=e.target.closest('.track');
 if(!card)return;
 const box=card.getBoundingClientRect();
 const x=(e.clientX-box.x)/box.width,y=(e.clientY-box.y)/box.height;
 card.style.setProperty('--x',x*100+'%');
 card.style.setProperty('--y',y*100+'%');
 card.style.setProperty('--rx',(y-.5)*-12+'deg');
 card.style.setProperty('--ry',(x-.5)*12+'deg');
});
