'use strict';

const tabNames=['locations','characters','notes'];
function renderPlace(){
  const info=places[current],segments=bookSegments[current]||[],key='place:'+current;
  placeSelect.value=current;
  for(const b of regionalButtons.children)b.setAttribute('aria-pressed',String(b.dataset.area===region));
  const guide=el('guide');guide.replaceChildren();guide.hidden=!backTo;
  if(backTo)guide.append(button('Return to '+people[backTo].name,()=>openPerson(backTo)));
  const title=make('div','title-row');title.append(make('h2','',info.name));
  if(segments.length)title.append(noteShortcut(key));
  panel.replaceChildren(make('div','overline',areas[region].label+'  /  Location'),title);
  if(info.cast.length){
    const row=make('div','row');row.id='da-cast';row.setAttribute('role','group');row.setAttribute('aria-label','Related characters');
    info.cast.forEach(id=>row.append(castButton(id,false)));
    panel.append(row);
  }
  if(segments.length){
    const section=make('section','book');
    section.append(tag('novel',bookLabel,segments.length+(segments.length===1?' segment':' segments')),timeline(segments));
    panel.append(section);
  }else {
    panel.append(make('p','muted','No '+bookLabel+' scene is set here.'));
  }
  panel.append(notesField(key,!segments.length));
  if(segments.length){
    const pos=chapterOrder.indexOf(current);
    const more=make('div','more'),row=make('div','row');
    more.append(make('div','muted','More '+bookLabel+' locations'),row);
    for(const offset of [-1,1]){
      const to=chapterOrder[(pos+offset+chapterOrder.length)%chapterOrder.length];
      row.append(button(placeTitle(to),()=>openPlace(to)));
    }
    panel.append(more);
  }
  el('live').textContent=info.name+(segments.length?', '+segments.length+' '+bookLabel+' segments':'');
  scheduleMarkers();
}

function renderProfile(){
  castSelect.value=character;
  root.querySelectorAll('.roster button').forEach(b=>b.setAttribute('aria-current',String(b.dataset.character===character)));
  const person=people[character],key='person:'+character;
  const subject=make('div','identity'),title=make('div','title-row');
  title.append(make('h2','',person.name));
  if(person.beats)title.append(noteShortcut(key));
  subject.append(avatar(character,true),title);
  if(person.line)subject.append(make('p','line',person.line));
  profile.replaceChildren(subject);
  if(person.beats){
    const track=make('section','arc');
    track.append(arcHeading(tag('novel',bookLabel+' arc'),person.beats),timeline(person.beats,character));
    profile.append(track);
  }
  profile.append(notesField(key,!person.beats));
  el('live').textContent=person.name+' profile';
  scheduleMarkers();
}

function showTab(which){
  detachEditor();
  activeTab=which;
  tabs.forEach((tab,i)=>{
    const selected=which===tabNames[i];
    el(tabNames[i]).hidden=!selected;
    tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;
  });
}
function remember(push){
  updateBookLinks(activeTab,current,character);
  const hash=activeTab==='notes'?'#notes':activeTab==='locations'?'#locations/'+current+(backTo?'?from='+backTo:''):'#characters/'+character;
  try{history[push&&hash!==location.hash?'pushState':'replaceState']({current,character,backTo},'',hash)}catch{}
}
function saveView(){
  if(!scene||!viewW)return;
  try{sessionStorage.setItem(cameraKey,JSON.stringify({current,cam:destination||cam}))}catch{}
}
function savedView(){
  try{
    const stored=JSON.parse(sessionStorage.getItem(cameraKey));
    const c=stored.cam;
    if(stored.current===current&&c.span>=18&&c.span<=200&&c.pitch>=.2&&c.pitch<=1.4&&Object.keys(overview()).every(k=>Number.isFinite(c[k])))return c;
  }catch{}
  return null;
}
// Keep the workspace in view without scrolling the introduction back in on every selection.
function workspaceTop(){
  const guideBottom=root.querySelector('.notebook-intro').getBoundingClientRect().bottom;
  return window.scrollY+Math.min(0,guideBottom);
}
function openPlace(key,wide=false,guide='',push=true,preserve=false){
  if(!known(places,key))return;
  const changeRegion=toArea[key]!==region,wasHidden=activeTab!=='locations',same=current===key;
  const oldView=destination||cam;
  stop();showTab('locations');current=key;
  backTo=known(people,guide)?guide:'';
  if(changeRegion)build(toArea[key]);
  if(!viewW||wasHidden)resize();
  const target=firstView&&location.hash?savedView():null;
  const pose=target||(preserve&&same&&!changeRegion?oldView:wide?overview():focusOn(key));
  renderPlace();moveTo(pose,firstView||changeRegion||wasHidden||preserve);
  saveView();remember(push);
  if(!firstView){
    const showText=smallScreen.matches&&!wide&&!preserve;
    const top=showText?Math.max(0,window.scrollY+panel.getBoundingClientRect().top-Math.min(355,innerHeight*.43)):workspaceTop();
    window.scrollTo({top,behavior:'instant'});
  }
}
function leaveMap(){
  if(activeTab==='locations')saveView();
  if(destination)cam=destination;
  stop();
}
function openPerson(key,push=true){
  if(!known(people,key))return;
  leaveMap();character=key;showTab('characters');renderProfile();remember(push);
  if(!firstView)window.scrollTo({top:workspaceTop(),behavior:'instant'});
}
function openNotes(push=true){
  leaveMap();showTab('notes');renderNotes();remember(push);refreshNotes();
  el('live').textContent='My notes';window.scrollTo({top:workspaceTop(),behavior:'instant'});
}
function navigate(){
  const [path,query]=location.hash.slice(1).split('?');
  const [type,key]=path.split('/');
  const from=new URLSearchParams(query).get('from');
  if(known(people,history.state?.character))character=history.state.character;
  if(type==='characters'||type==='notes'){
    if(known(places,history.state?.current))current=history.state.current;
    if(type==='notes')openNotes(false);
    else openPerson(known(people,key)?key:'harry',false);
  }else{
    openPlace(known(places,key)?key:'hall',!key,from,false);
  }
  firstView=false;
}
function init(){
  for(const [key,area] of Object.entries(areas)){
    const regionButton=button(area.label,()=>openPlace(area.home,true));
    regionButton.dataset.area=key;regionalButtons.append(regionButton);
    const group=make('optgroup');group.label=area.label;
    for(const id of area.keys){
      const n=bookSegments[id]?.length;
      group.append(new Option(placeTitle(id)+(n?' · '+n+(n===1?' segment':' segments'):''),id));
    }
    placeSelect.append(group);
  }
  for(const key of [...leadKeys,...others]){
    castSelect.append(new Option(people[key].name,key));
    (leadKeys.includes(key)?el('leads'):roster).append(castButton(key,true));
  }
  el('total').textContent=Object.keys(people).length+' profiles';
  placeSelect.onchange=e=>openPlace(e.target.value);
  castSelect.onchange=e=>openPerson(e.target.value);
  tabs[0].onclick=()=>openPlace(current,!geometry,backTo,true,true);
  tabs[1].onclick=()=>openPerson(character);
  tabs[2].onclick=()=>openNotes();
  tabs.forEach((tab,index)=>tab.onkeydown=e=>{
    const next={ArrowLeft:(index+2)%3,ArrowRight:(index+1)%3,Home:0,End:2}[e.key];
    if(!Number.isInteger(next))return;
    e.preventDefault();tabs[next].focus();tabs[next].click();
  });
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  window.addEventListener('popstate',navigate);
  themeValues();navigate();refreshNotes();
  new ResizeObserver(()=>{if(!el('locations').hidden)resize()}).observe(overlay);
  dark.addEventListener('change',()=>{themeValues();if(region){build(region);draw()}});
  if(document.fonts)document.fonts.ready.then(()=>{if(geometry&&viewW)labels()});
}
init();
