'use strict';

const leadKeys=['harry','draconia'];
const others=Object.keys(people).filter(k=>!leadKeys.includes(k)).sort((a,b)=>people[a].name.localeCompare(people[b].name));
const tabs=[el('map-tab'),el('cast-tab'),el('notes-tab')];
const roster=el('roster'), profile=el('profile');
const regionalButtons=el('regions'),placeSelect=el('places'),castSelect=el('people');
let backTo='',activeTab='locations',firstView=true;
const smallScreen=matchMedia('(max-width:830px)');
const known=(data,key)=>typeof key==='string'&&Object.hasOwn(data,key);
const make=(tag,cls,copy)=>{
  const n=document.createElement(tag);
  if(cls)n.className=cls;
  if(copy)n.textContent=copy;
  return n;
};
function button(label,handler,cls){
  const b=make('button',cls,label);
  b.type='button';b.addEventListener('click',handler);return b;
}
function avatar(key,withInitials=false){
  if(portraits[key]){
    const img=make('img','avatar');img.alt='';img.src=portraits[key];return img;
  }
  if(!withInitials)return null;
  const initials={barty:'BJ',senior:'BS',moody:'AM',voldemort:'LV'};
  const stamp=make('span','initial',initials[key]||people[key].name.split(' ').slice(0,2).map(t=>t[0]).join(''));
  stamp.setAttribute('aria-hidden','true');return stamp;
}
function tag(kind,label,extra){
  const wrap=make('h3','tag '+kind);
  wrap.append(make('i',kind),document.createTextNode(label));
  if(extra)wrap.append(make('small','',extra));
  return wrap;
}
function ref(place,label,guide=''){
  const a=make('a','',label||placeTitle(place));
  a.href='#locations/'+place+(guide?'?from='+guide:'');
  a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();openPlace(place,false,guide);
  });
  return a;
}
function castButton(key,listing){
  const name=people[key].name;
  const nick={barty:'Crouch Jr.',senior:'Crouch Sr.',moody:'Real Moody',hagrid:'Hagrid',snape:'Snape',dumbledore:'Dumbledore',voldemort:'Voldemort',wormtail:'Wormtail',lupin:'Lupin',twins:'Fred & George',mcgonagall:'McGonagall',trelawney:'Trelawney',marge:'Aunt Marge',fudge:'Fudge'};
  const short=nick[key]||name.split(' ')[0];
  const b=button('',()=>openPerson(key));
  b.dataset.character=key;b.setAttribute('aria-label',name);
  const portrait=avatar(key,listing);
  if(portrait)b.append(portrait);
  const caption=make('span','',listing?name:short);caption.dataset.first=short;b.append(caption);
  return b;
}
function arcHeading(heading,entries){
  const row=make('div','arc-heading');
  const label=make('label','select');
  const jump=make('select');
  jump.setAttribute('aria-label','Jump to section');
  jump.add(new Option('Jump to section',''));
  entries.forEach(([,title],i)=>jump.add(new Option(title,String(i))));
  jump.addEventListener('change',()=>{
    if(jump.value==='')return;
    const target=row.closest('.arc').querySelectorAll('.timeline li')[Number(jump.value)];
    jump.value='';
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  });
  label.append(jump);
  row.append(heading,label);
  return row;
}
function timeline(entries,characterKey=''){
  const list=make('ol','timeline');
  for(const item of entries){
    const [chapter,title,body,place]=Array.isArray(item)?item:[item.ch,item.title,item.text];
    const kind='novel';
    const label=chapter.startsWith('Ch. ')?chapter:'Ch. '+chapter;
    const line=make('li',kind);
    const meta=make('div','stamp',label);
    if(place)meta.append(ref(place,placeTitle(place),characterKey));
    line.append(meta,make('h4','',title));
    const paragraphs=Array.isArray(body)?body:[body];
    for(const paragraph of paragraphs)line.append(make('p','',paragraph));
    list.append(line);
  }
  return list;
}
