const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
function remember(key,value){
  try{localStorage.setItem('course-'+key,JSON.stringify(value));return true}catch{return false}
}
function recall(key){
  try{return JSON.parse(localStorage.getItem('course-'+key))}catch{return null}
}

const nav = all('nav a');
function markSection(){
  const line = $('header').offsetHeight + Math.min(innerHeight * .28,180);
  let current = nav.findLast(a => $(a.hash).getBoundingClientRect().top < line);
  if(scrollY + innerHeight >= document.documentElement.scrollHeight - 3) {
    const requested=nav.find(a=>a.hash===location.hash);
    current=requested && $(requested.hash).getBoundingClientRect().top >= $('header').offsetHeight - 3
      ? requested : nav.at(-1);
  }
  for (const a of nav) {
    if(a === current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',markSection,{passive:true});
addEventListener('resize',markSection);
addEventListener('load',markSection);
addEventListener('hashchange',markSection);

const theme = $('#theme');
function setNight(enabled){
  document.documentElement.classList.toggle('night',enabled);
  theme.innerHTML=icon(enabled?'sun':'moon');
  theme.ariaLabel=theme.title=enabled?'切换浅色模式':'切换深色模式';
}
setNight(recall('night') === true);
theme.onclick=()=>{
  const night=!document.documentElement.classList.contains('night');
  setNight(night);
  remember('night',night);
};

const linkAttrs=w=>`href="${base+w.path}" target="_blank" rel="noopener" title="在新标签页打开 · ${w.name}"`;
$('#features').innerHTML=works.slice(0,4).map(w=>`
  <a class="feature box" ${linkAttrs(w)}>
    <span class="cover"></span>
    <div class="card-info"><div><h3>${w.name}</h3><p>${w.detail}</p></div>${icon('open')}</div>
  </a>`).join('');
const catalog=$('#catalog'), results=$('#results'), search=$('#search');
const categories=['全部',...new Set(works.map(w=>w.category))];
let category='全部';
$('#count').textContent=works.length;
$('#categories').innerHTML=categories.map(c=>`<button class="btn">${c}</button>`).join('');
function renderCatalog(){
  const terms=search.value.trim().toLowerCase().split(/\s+/);
  const items=works.filter(w=>{
    const data=[w.name,w.category,w.path,w.detail,w.number].join(' ').toLowerCase();
    return (category==='全部'||category===w.category) && terms.every(t=>data.includes(t));
  });
  all('#categories button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===category)));
  $('#total').textContent=items.length?`共 ${items.length} 份作业 · 点击在新标签页打开`:'没有找到作业，试试其他关键词或分类。';
  results.innerHTML=items.map(w=>`
    <a ${linkAttrs(w)}><b>${w.number}</b><div><strong>${w.name}</strong><small>${w.path}</small></div>${icon('open')}</a>
  `).join('');
  results.scrollTop=0;
}
$('#categories').onclick=e=>{
  if(e.target.matches('button')){category=e.target.textContent;renderCatalog()}
};
search.oninput=renderCatalog;
all('.show-all').forEach(b=>b.onclick=()=>{
  search.value='';
  category='全部';
  renderCatalog();
  catalog.showModal();
  if (b.matches('.quick')) search.focus();
  else if (matchMedia('(pointer:coarse)').matches) search.blur();
});
all('dialog').forEach(d=>{
  d.querySelector('.close-dialog').onclick=()=>d.close();
  d.onclick=e=>{
    if(e.target!==d)return;
    const box=d.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close();
  };
});

const lightbox=$('#lightbox');
let slide=0;
function showPhoto(idx){
  slide=(idx+photos.length)%photos.length;
  const [caption,path]=photos[slide];
  $('#picture').src=base+path;
  $('#picture').alt=caption;
  $('#caption').textContent=caption;
  $('#position').textContent=`${slide+1} / ${photos.length}`;
  if(!lightbox.open)lightbox.showModal();
}
$('#pictures').innerHTML=photos.slice(0,4).map(([name,path])=>`
  <button class="box"><img loading="lazy" alt="" src="${base+path}">${name}</button>`).join('');
all('#pictures button').forEach((b,i)=>b.onclick=()=>showPhoto(i));
$('#viewPhotos').onclick=()=>showPhoto(0);
$('#prev').onclick=()=>showPhoto(slide-1);
$('#next').onclick=()=>showPhoto(slide+1);
lightbox.onkeydown=e=>{
  if(e.key==='ArrowLeft')showPhoto(slide-1);
  if(e.key==='ArrowRight')showPhoto(slide+1);
};
let startX;
$('#picture').ontouchstart=e=>startX=e.touches[0].clientX;
$('#picture').ontouchend=e=>{
  const delta=e.changedTouches[0].clientX-startX;
  if(Math.abs(delta)>50)showPhoto(slide-Math.sign(delta));
};
