'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const urlFor = (i, type='work') => i === 90 ? 'assets/launch.mp4' : ['envelopes',5,6,82,84,86,88].includes(i) ? 'assets/work/' + i + '.svg' : 'assets/' + type + '/' + i + '.jpg' + ([14,15,16,17,18,30,100,101,233,234].includes(i)?'?v=5':'');
const countFiles = set => set.reduce((n,p) => n + p.files, 0);
const fileLabel = n => n + (n === 1 ? ' preview' : ' previews');
const pad = n => String(n).padStart(2,'0');
const wrap = (i,n) => (i + n) % n;
const pick = id => projects.find(p=>p.id === id);
const allFiles = countFiles(projects);
const allArt = projects.reduce((a,p)=>a+p.art.length,0);
const byCategory = c => c === 'All' ? projects : projects.filter(p=>p.category===c);
const gallery = $('#gallery'), viewer = $('#viewer'), media = $('#media');
let filter = 'All', layout='grid', matches=projects, pageSize=9, visible=pageSize;
let selected, frame=0, timed=false, presenting=false, timer=null, zoom=false, comparing=false;
let move=null, drag=false, messageTimer;
const sequence = ['safety-spotter','iftar-2026','booth','new-year','iftar-2027'].map(pick);
let f=0;
$('#pCount').textContent=projects.length;
$('#fCount').textContent=allFiles;
$('#cCount').textContent=categories.length;
$('#featureTotal').textContent=pad(sequence.length);
sequence.forEach((project,index)=>{
  let dot=document.createElement('button');
  dot.setAttribute('aria-label','Show '+project.title);
  dot.setAttribute('aria-current',index===0);
  dot.onclick=()=>feature(index);
  $('#dots').append(dot);
});
function feature(i){
  f=wrap(i,sequence.length);
  let p=sequence[f], pic=$('#featureImage'), src=urlFor(p.art[0]);
  pic.classList.add('switching');
  const temp=new Image();
  temp.onload=()=>{
    if(sequence[f]!==p)return;
    pic.src=src;
    pic.alt=p.title;
    pic.classList.remove('switching');
    $('#featureNum').textContent=pad(f+1);
    $('#featureName').textContent=p.title;
    $('#heroOpen').setAttribute('aria-label','Open '+p.title);
    $$('#dots button').forEach((el,j)=>el.setAttribute('aria-current',j===f));
  };
  temp.onerror=()=>pic.classList.remove('switching');
  temp.src=src;
}
$('#prevFeature').onclick=()=>feature(f-1);
$('#nextFeature').onclick=()=>feature(f+1);
$('#featureName').onclick=$('#heroOpen').onclick=()=>show(sequence[f]);
function swipe(el,go){
  let start=null;
  el.addEventListener('touchstart',e=>{
    start=e.touches.length===1 ? [e.touches[0].clientX,e.touches[0].clientY] : null;
  },{passive:true});
  el.addEventListener('touchend',e=>{
    if(!start)return;
    const x=e.changedTouches[0].clientX-start[0], y=e.changedTouches[0].clientY-start[1]; start=null;
    if(Math.abs(x)>42 && Math.abs(x)>Math.abs(y)*1.45)go(x<0 ? 1 : -1);
  },{passive:true});
}
swipe($('#heroOpen'),d=>feature(f+d));

function scene(p,first){
  const paint=i=>'<img alt="" '+(first?'':'loading="lazy" ')+'decoding="async" src="'+urlFor(i,'tiles')+'">';
  const visuals=p.cover==='film' ? '<img alt="" src="assets/valmore.svg"><span class="video-title">Step Into<br>What’s Next.</span><span class="play-icon">'+icon('play')+'</span>' : p.pieces.map(paint).join('');
  return '<span class="scene '+(p.cover==='film'?'film':'gallery-art')+'">'+visuals+'</span>';
}
function card(p,idx){
  const btn=document.createElement('button');
  btn.className='card';btn.dataset.project=p.id;
  btn.setAttribute('aria-label','View '+p.title+', '+p.category+', '+fileLabel(p.files));
  const video=p.cover==='film';
  btn.innerHTML='<span class="tile">'+scene(p,idx<3)+'</span>'+
    '<span class="card-info"><span class="card-name">'+p.title+'</span><span class="category">'+p.category+'</span></span>'+
    '<span class="list-data">'+fileLabel(p.files)+'</span><span class="row-arrow">'+icon('next')+'</span>';
  btn.onclick=()=>show(p);
  return btn;
}
function render(append=false){
  const search=$('#search').value.trim().toLowerCase();
  matches=byCategory(filter).filter(p=>[p.title,p.category,p.summary,...p.labels].join(' ').toLowerCase().includes(search));
  $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
  const cards=$('#cards');
  if(!append)cards.replaceChildren();
  const count=Math.min(visible,matches.length);
  let i=cards.children.length;
  for(;i<count;i++)cards.append(card(matches[i],i));
  $('#empty').hidden=!!count;
  $('#results').textContent=matches.length+' matching projects';
  $('.gallery-foot').hidden=!count;
  $('.gallery-foot>div').hidden=count>=matches.length;
  $('#showAll').hidden=matches.length-count<=pageSize;
  $('#range').textContent='Showing '+count+' of '+matches.length+(matches.length===1?' project':' projects')+'  ·  '+fileLabel(countFiles(matches));
}
function choose(c,scroll=false){
  filter=c; visible=pageSize; $('#search').value=''; render();
  const active=$('.filters [aria-pressed=true]');
  const rail=$('.filters');
  if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft+=active.getBoundingClientRect().left-rail.getBoundingClientRect().left-25;
  if(scroll)gallery.scrollIntoView();
}
['All',...categories].forEach(c=>{
  const btn=document.createElement('button');
  btn.textContent=c==='All'?'All work':c;
  const n=document.createElement('span'); n.textContent=byCategory(c).length; btn.append(n);
  btn.dataset.filter=c;
  btn.onclick=()=>choose(c);
  $('.filters').append(btn);
});
$('#search').oninput=()=>{visible=pageSize;render()};
$$('[data-layout]').forEach(b=>b.onclick=()=>{
  layout=b.dataset.layout;
  $('#cards').classList.toggle('list',layout==='list');
  $$('[data-layout]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
});
function loadMore(all){
  const old=visible;
  visible=all?projects.length:old+pageSize;
  render(true);
  $('#cards').children[old]?.focus({preventScroll:true});
}
$('#more').onclick=()=>loadMore(false);
$('#showAll').onclick=()=>loadMore(true);
render();

const breakdown=categories.map(c=>({name:c,projects:byCategory(c).length,files:countFiles(byCategory(c))}));
function graph(measure){
  $$('[data-measure]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.measure===measure));
  const sorted=[...breakdown].sort((a,b)=>b[measure]-a[measure]);
  $('#chart').replaceChildren();
  sorted.forEach(row=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label','See '+row.name+' projects, '+row[measure]+' '+(measure==='files'?'previews':measure));
    b.innerHTML='<span>'+row.name+'</span><span class="track"><i style="width:0"></i></span><b>'+row[measure]+'</b>';
    b.onclick=()=>choose(row.name,true);
    $('#chart').append(b);
    requestAnimationFrame(()=>requestAnimationFrame(()=>b.querySelector('i').style.width=(row[measure]/sorted[0][measure]*100)+'%'));
  });
}
$('#story').textContent=projects.length+' selected projects across '+categories.length+' categories. The gallery includes '+allArt+' previews, from individual pages to installation photographs and a launch film.';
$('#clarify').textContent='The exhibition booth counts as one project. Its renders and on-site photography appear together as '+pick('booth').art.length+' previews.';
$$('[data-open]').forEach(b=>b.onclick=()=>show(pick(b.dataset.open)));
$('#countInfo').onclick=()=>{
  $('#method').hidden=!$('#method').hidden;
  $('#countInfo').setAttribute('aria-expanded',!$('#method').hidden);
};
$$('[data-measure]').forEach(btn=>btn.onclick=()=>graph(btn.dataset.measure));
$$('[data-action]').forEach(btn=>btn.onclick=()=>{
  if(btn.dataset.action==='all')return choose('All',true);
  graph(btn.dataset.action==='files'?'files':'projects');
  $('#numbers').scrollIntoView();
});
graph('projects');

// A shared viewer supports browsing a filtered set or presenting the full year.
function projectSet(){
  return !presenting && matches.includes(selected) ? matches : projects;
}
function setZoom(on){
  zoom=on;move=null;
  const fitWidth=media.querySelector(':scope > img')?.getBoundingClientRect().width;
  media.classList.toggle('zoomed',zoom);
  const img=media.querySelector(':scope > img');
  if(img){
    if(on){
      const width=fitWidth;
      const target=Math.max(width*1.8,Math.min(1000,media.clientWidth));
      img.style.width=Math.min(target,img.src.endsWith('.svg')?Infinity:(img.naturalWidth||target))+'px';
    }else img.style.width='';
  }
  media.scrollTo(0,0);
  $('#zoomBtn').innerHTML=icon(on?'unzoom':'zoom');
  $('#zoomBtn').setAttribute('aria-label',on?'Zoom out':'Zoom in');
  $('#zoomBtn').title=on?'Zoom out':'Zoom in';
}
function toggleZoom(){
  if(comparing||selected.cover==='film')return;
  pause();setZoom(!zoom);
}
media.onpointerdown=e=>{
  drag=false;
  if(!zoom||e.pointerType!=='mouse'||e.target.tagName!=='IMG')return;
  move={x:e.clientX,y:e.clientY,left:media.scrollLeft,top:media.scrollTop};
  e.target.setPointerCapture(e.pointerId);
};
media.onpointermove=e=>{
  if(!move||!zoom)return;
  const vx=e.clientX-move.x,vy=e.clientY-move.y;
  if(Math.abs(vx)+Math.abs(vy)>4)drag=true;
  media.scrollTo(move.left-vx,move.top-vy);
};
media.onpointerup=media.onpointercancel=()=>{move=null};
media.onclick=e=>{if(!drag&&e.target.tagName==='IMG')toggleZoom()};
swipe(media,d=>{if(!zoom&&!comparing&&selected.cover!=='film'){step(d);drag=true}});
$('#zoomBtn').onclick=toggleZoom;
function compareView(){
  media.innerHTML='<div class="compare"><img src="'+urlFor(222)+'" alt="Empty production line"><img src="'+urlFor(218)+'" alt="Two operators inspecting glass"><span>Production line</span><span>With operators</span><i></i><input type="range" min="0" max="100" value="50" aria-label="Slide to compare the glass factory edits"></div>';
  const slider=media.querySelector('input');
  slider.oninput=()=>slider.parentNode.style.setProperty('--split',slider.value+'%');
}
function thumbs(){
  const strip=$('.strip');
  strip.hidden=selected.art.length===1||presenting||selected.id==='guide';
  $('#thumbnails').replaceChildren();
  if(strip.hidden)return;
  selected.art.forEach((id,i)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label','Preview '+(i+1)+' '+(selected.labels[i]||selected.title));
    b.innerHTML='<img loading="lazy" alt="" src="'+urlFor(id,'mini')+'">';
    b.onclick=()=>{frame=i;comparing=false;drawFrame()};
    $('#thumbnails').append(b);
  });
}
function drawFrame(){
  setZoom(false);
  media.querySelector('video')?.pause();
  media.replaceChildren();
  const video=selected.cover==='film', one=selected.art.length===1, id=selected.art[frame];
  const position=projects.indexOf(selected)+1;
  $('#zoomBtn').hidden=video||comparing;
  $('#compareBtn').hidden=presenting||selected.id!=='glass-factory';
  $('#compareBtn').setAttribute('aria-pressed',comparing);
  viewer.classList.toggle('comparing',comparing);
  $('#compareBtn').innerHTML=icon('compare')+(comparing?' Exit':' Compare');
  $('#indexLabel').textContent=presenting?'Project '+pad(position)+' / '+pad(projects.length):selected.category+'  ·  '+fileLabel(selected.files);
  $('#descriptor').textContent=presenting ? selected.category+'  /  '+fileLabel(selected.files) : comparing ? 'Drag to compare both edits' :
    (one?'':pad(frame+1)+' / '+pad(selected.art.length))+(selected.labels[frame]?(one?'':'  ·  ')+selected.labels[frame]:'')||selected.category;
  $('#projectTitle').textContent=selected.title;
  $('#summary').textContent=selected.summary;
  if(video){
    const v=document.createElement('video');
    v.controls=true;v.playsInline=true;v.preload='metadata';v.src=urlFor(id)+'#t=0.1';
    v.setAttribute('aria-label','Valmore new office launch film, 24 seconds');
    v.onplay=()=>pause();
    media.append(v);
  }else if(comparing)compareView();
  else{
    const img=new Image();
    img.alt=selected.title+' — '+(selected.labels[frame]||'View '+(frame+1));
    img.src=urlFor(id); img.draggable=false;
    media.append(img);
  }
  media.classList.toggle('paper',!video&&!comparing);
  const jump=$('#jump');
  jump.replaceChildren();
  jump.hidden=presenting||!['guide','booth'].includes(selected.id);
  if(!jump.hidden){
    const items=selected.id==='booth'?[['Designs',0],['On site',5]]:selected.art.map((_,i)=>[i+1,i]);
    for(const [title,index] of items){
      const b=document.createElement('button');
      b.textContent=title;
      b.setAttribute('aria-label',selected.id==='guide'?'Page '+title:title);
      b.setAttribute('aria-pressed',selected.id==='guide'?index===frame:index===(frame<5?0:5));
      b.onclick=()=>{frame=index;drawFrame();jump.children[items.findIndex(x=>x[1]===index)].focus({preventScroll:true})};
      jump.append(b);
    }
  }
  const noOthers=projectSet().length===1;
  $('#projectSwitch').hidden=presenting||noOthers;
  $('#left').hidden=$('#right').hidden=noOthers&&one;
  $('#left').setAttribute('aria-label',one||presenting?'Previous project':'Previous preview');
  $('#right').setAttribute('aria-label',one||presenting?'Next project':'Next preview');
  $$('#thumbnails button').forEach((btn,i)=>{
    btn.setAttribute('aria-current',!comparing&&i===frame);
    if(i===frame){
      const strip=$('.strip');
      strip.scrollLeft=btn.offsetLeft-$('#thumbnails').offsetLeft-(strip.clientWidth-btn.offsetWidth)/2;
    }
  });
  $('#showProgress').style.setProperty('--percent',position/projects.length*100+'%');
  $('#showProgress').hidden=!presenting;
  $('#auto').hidden=!presenting;
  $('#detailBtn').hidden=!presenting;
  $('#copyLink').hidden=presenting||location.protocol==='file:';
  if(!presenting && location.protocol!=='file:')history.replaceState(null,'','#project/'+selected.id+(comparing?'/compare':frame?'/'+(frame+1):''));
}
function show(p,start=0,compare=false){
  if(!viewer.open){
    viewer.dataset.back=location.hash.startsWith('#project/')?'#gallery':location.hash;
    viewer.showModal();
  }
  selected=p;
  frame=Number.isInteger(start)&&start>=0&&start<p.art.length?start:0;
  comparing=compare&&p.id==='glass-factory';
  thumbs();drawFrame();
}
function nextProject(d,automatic=false){
  if(!automatic)pause();
  const set=projectSet(), i=set.indexOf(selected);
  if(automatic&&i===set.length-1){pause();return}
  show(set[wrap(i+d,set.length)]);
  if(automatic)schedule();
}
function step(d){
  if(presenting||selected.art.length===1)return nextProject(d);
  comparing=false; frame=wrap(frame+d,selected.art.length);drawFrame();
}
$('#left').onclick=()=>step(-1);
$('#right').onclick=()=>step(1);
$('#backProject').onclick=()=>nextProject(-1);
$('#forwardProject').onclick=()=>nextProject(1);
$('#compareBtn').onclick=()=>{pause();comparing=!comparing;drawFrame()};
function playControl(){
  const b=$('#auto');
  b.innerHTML=icon(timed?'pause':'play');
  b.title=timed?'Pause presentation':'Resume presentation';
  b.setAttribute('aria-label',b.title);
}
function pause(){
  clearTimeout(timer);
  timed=false;playControl();
}
function schedule(){
  clearTimeout(timer);
  if(timed)timer=setTimeout(()=>nextProject(1,true),7000);
}
function togglePlay(){
  if(timed)return pause();
  if(projects.indexOf(selected)===projects.length-1)show(projects[0]);
  timed=true;playControl();schedule();
}
$('#present').onclick=()=>{
  presenting=true;show(projects[0]);togglePlay();
};
$('#auto').onclick=togglePlay;
function details(){
  if(!presenting)return;
  pause();presenting=false;show(selected);
}
$('#detailBtn').onclick=details;
$('#fullBtn').hidden=!document.fullscreenEnabled;
$('#fullBtn').onclick=async ()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await viewer.requestFullscreen();
  }catch{notify('Full screen is unavailable')}
};
function notify(text){
  clearTimeout(messageTimer);
  $('#statusMessage').textContent=text;
  messageTimer=setTimeout(()=>$('#statusMessage').textContent='',2300);
}
$('#copyLink').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);notify('Project link copied')}
  catch{notify('Copy the link from the address bar')}
};
$('#close').onclick=()=>viewer.close();
viewer.onclose=()=>{
  if(document.fullscreenElement===viewer)document.exitFullscreen().catch(()=>{});
  pause();presenting=false;
  media.querySelector('video')?.pause();media.replaceChildren();
  $('#statusMessage').textContent='';
  if(location.hash.startsWith('#project/'))history.replaceState(null,'',location.pathname+location.search+viewer.dataset.back);
};
document.addEventListener('keydown',e=>{
  if(!viewer.open||e.target.matches('input,video')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(zoom&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    media.scrollBy(({ArrowLeft:-100,ArrowRight:100})[e.key]||0,({ArrowDown:100,ArrowUp:-100})[e.key]||0);
    return;
  }
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();nextProject(e.key==='ArrowDown'?1:-1)}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&viewer.open)pause()});
function deepLink(){
  const [type,id,i]=location.hash.slice(1).split('/');
  if(type==='project'&&pick(id)){
    if(!viewer.open)gallery.scrollIntoView({behavior:'instant'});
    show(pick(id),Number(i)-1,i==='compare');
  }else if(viewer.open)viewer.close();
}
window.addEventListener('hashchange',deepLink);
deepLink();
