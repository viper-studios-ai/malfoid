'use strict';
const root=document.getElementById('book-atlas');
const el=id=>root.querySelector('#da-'+id);
const world=el('world'),overlay=el('overlay'),panel=el('detail');
const ctx=overlay.getContext('2d');
const radians=Math.PI/180,TAU=2*Math.PI;
const {sin,cos,abs,min,max,round,floor,sqrt,hypot,pow,exp}=Math;
const clamp=(n,a,b)=>max(a,min(n,b));
const mix=(a,b,f)=>a+(b-a)*f;
const ease=t=>t*t*(3-2*t);
const step=(a,b,t)=>ease(clamp((t-a)/(b-a),0,1));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const dark=matchMedia('(prefers-color-scheme: dark)');


// Each landscape uses the same orthographic camera and directional light.
let viewW=0,viewH=0,sky,night=false,scene,region,geometry,shadow,markers;
let cam={x:0,y:0,z:0,angle:0,pitch:.55,span:100};
let rotation,tx,ty,tz,unit;
function setTransform(){
  const a=cam.angle,p=cam.pitch;
  rotation=[cos(a),0,sin(a),-sin(a)*sin(p),-cos(p),cos(a)*sin(p),-sin(a)*cos(p),sin(p),cos(a)*cos(p)];
  tx=cam.x;ty=cam.y;tz=cam.z;unit=viewW/cam.span;
}
function project(x,y,z){
  const m=rotation;
  x-=tx;y-=ty;z-=tz;
  return [viewW/2+unit*(x*m[0]+z*m[2]),viewH/2+unit*(x*m[3]+y*m[4]+z*m[5])];
}
// Orthographic depth rasterization doubles as an offline canvas fallback.
const shadowN=1024,lightScale=shadowN/150;
function raster(mesh,w,h,depth,pixels){
  const lit=!!pixels, m=rotation, factor=w/viewW*unit;
  const hx=w/2,hz=h/2;
  const p=new Float64Array(18);
  for(let i=0;i<mesh.length;i+=18){
    for(let j=0;j<18;j+=6){
      let x=mesh[i+j],y=mesh[i+j+1],z=mesh[i+j+2];
      const u=(x+y*.86)*lightScale+shadowN/2;
      const v=(z-y*.56)*lightScale+shadowN/2;
      p[j+3]=u;p[j+4]=v;p[j+5]=y;
      if(lit){
        x-=tx;y-=ty;z-=tz;
        p[j]=hx+(x*m[0]+z*m[2])*factor;
        p[j+1]=hz+(x*m[3]+y*m[4]+z*m[5])*factor;
        p[j+2]=x*m[6]+y*m[7]+z*m[8];
      }else{p[j]=u;p[j+1]=v;p[j+2]=y}
    }
    const a=p[0],b=p[1],c=p[6],d=p[7],e=p[12],f=p[13];
    const xa=max(0,Math.ceil(min(a,c,e))),xb=min(w-1,floor(max(a,c,e)));
    const ya=max(0,Math.ceil(min(b,d,f))),yb=min(h-1,floor(max(b,d,f)));
    if(xb<xa||yb<ya)continue;
    const det=(c-a)*(f-b)-(d-b)*(e-a);
    if(abs(det)<.00001)continue;
    const ux=(f-b)/det,uy=(a-e)/det,vx=(b-d)/det,vy=(c-a)/det;
    const red=mesh[i+3],green=mesh[i+4],blue=mesh[i+5];
    for(let yy=ya;yy<=yb;yy++){
      let u=ux*(xa-a)+uy*(yy-b),v=vx*(xa-a)+vy*(yy-b);
      let idx=w*yy+xa;
      for(let xx=xa;xx<=xb;xx++,idx++,u+=ux,v+=vx){
        if(u<-.00001||v<-.00001||u+v>1.00001)continue;
        const t=1-u-v;
        const dist=t*p[2]+u*p[8]+v*p[14];
        if(dist<=depth[idx])continue;
        depth[idx]=dist;
        if(!lit)continue;
        const su=round(t*p[3]+u*p[9]+v*p[15]),sv=round(t*p[4]+u*p[10]+v*p[16]);
        const height=t*p[5]+u*p[11]+v*p[17];
        const shade=su>=0&&sv>=0&&su<shadowN&&sv<shadowN&&shadow[sv*shadowN+su]>height+.21&&red<1.09;
        const haze=step(6,102,-dist)*.88;
        const offset=idx*4;
        pixels[offset]=mix(red*(shade?.61:1)*255,sky[0],haze);
        pixels[offset+1]=mix(green*(shade?.69:1)*255,sky[1],haze);
        pixels[offset+2]=mix(blue*(shade?.8:1)*255,sky[2],haze);
        pixels[offset+3]=255;
      }
    }
  }
}
let gl=world.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:true});
let program,buffer,texture,uniforms;
function initGPU(){
  function shader(type,src){
    const handle=gl.createShader(type);
    gl.shaderSource(handle,src); gl.compileShader(handle);
    if(!gl.getShaderParameter(handle,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(handle));
    return handle;
  }
  const vertex=shader(gl.VERTEX_SHADER,`
    attribute vec3 pos,tint;
    uniform mat3 camera;
    uniform vec3 centre;
    uniform vec2 scale;
    varying vec3 color,light;
    varying float dist;
    void main(){
      vec3 v=(pos-centre)*camera;
      dist=v.z;
      gl_Position=vec4(v.xy*scale,-v.z/320.0,1.);
      color=tint;
      light=vec3((pos.xz+pos.y*vec2(.86,-.56))/150.+.5+.5/1024.,pos.y);
    }`);
  const frag=shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec3 color,light;
    varying float dist;
    uniform sampler2D depths;
    uniform vec3 mist;
    float blocked(vec2 uv){
      vec2 h=texture2D(depths,uv).rg;
      float y=dot(h,vec2(256.,1.))*255./512.-8.;
      return smoothstep(.10,.25,y-light.z);
    }
    void main(){
      vec3 c=color;
      if(max(abs(light.x-.5),abs(light.y-.5))<.499 && c.r<1.09){
        vec2 d=vec2(.36/1024.,0.);
        float amount=(blocked(light.xy+d.xy)+blocked(light.xy-d.xy)+blocked(light.xy+d.yx)+blocked(light.xy-d.yx))*.25;
        c*=mix(vec3(1.),vec3(.6,.69,.80),amount);
      }
      c=mix(c,mist,smoothstep(6.,102.,-dist)*.88);
      gl_FragColor=vec4(c,1.);
    }`);
  program=gl.createProgram();
  gl.attachShader(program,vertex);gl.attachShader(program,frag);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  buffer=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  for(const [name,offset] of [['pos',0],['tint',12]]){
    const id=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,3,gl.FLOAT,false,24,offset);
  }
  texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
  for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
  uniforms={};
  for(const k of ['camera','centre','scale','mist'])uniforms[k]=gl.getUniformLocation(program,k);
}
function upload(){
  if(!gl)return;
  gl.bufferData(gl.ARRAY_BUFFER,geometry,gl.STATIC_DRAW);
  const packed=new Uint8Array(shadow.length*4);
  for(let i=0;i<shadow.length;i++){
    const value=clamp(round((shadow[i]+8)*512),0,65535);
    packed[i*4]=value>>8;packed[i*4+1]=value&255;
  }
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,shadowN,shadowN,0,gl.RGBA,gl.UNSIGNED_BYTE,packed);
}
let surface=world;
function useCanvas(){
  gl=null;
  if(!world.getContext('2d')){
    surface=document.createElement('canvas');
    surface.setAttribute('aria-hidden','true');world.replaceWith(surface);
  }
}
if(gl){
  try{initGPU()}catch(error){useCanvas()}
}
world.addEventListener('webglcontextlost',e=>{e.preventDefault();useCanvas();draw()});
function draw(fast=false){
  if(!geometry||viewW<=0)return;
  setTransform();
  const density=fast?(gl?1:.72):min(2.4,max(gl?1.7:1.35,window.devicePixelRatio||1));
  const w=round(viewW*density),h=round(viewH*density);
  if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h}
  if(gl){
    gl.viewport(0,0,w,h);gl.clearColor(sky[0]/255,sky[1]/255,sky[2]/255,1);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(uniforms.camera,false,rotation);
    gl.uniform3f(uniforms.centre,tx,ty,tz);gl.uniform2f(uniforms.scale,2/cam.span,-2*unit/viewH);
    gl.uniform3f(uniforms.mist,sky[0]/255,sky[1]/255,sky[2]/255);
    gl.drawArrays(gl.TRIANGLES,0,geometry.length/6);
  }else{
    const context=surface.getContext('2d');
    const img=context.createImageData(w,h),zbuf=new Float32Array(w*h).fill(-1000);
    new Uint32Array(img.data.buffer).fill((255<<24)|(sky[2]<<16)|(sky[1]<<8)|sky[0]);
    raster(geometry,w,h,zbuf,img.data);context.putImageData(img,0,0);
  }
  labels();
}


let current='hall',character='harry',glide=0,destination=null,theme,hitBoxes=[],dragged=false;
const bookLocationOrder = {
  3: ['privet','bus','leaky','alley','kings','train','hall','north','hut','potions','office','entrance','tower','pitch','honeydukes','village','broomsticks','willow','shack','lake','infirmary','forest','west'],
  4: ['riddle','stadium','camp','wood','burrow','entrance','hall','tower','arena','potions','hut','lake','village','forest','pitch','grave','office','infirmary']
};
const chapterOrder = bookLocationOrder[bookNumber];
const shortName=thirdYear?{}:{mirror:'Mirror of Erised',pitch:'The maze',grave:'Graveyard'};
const placeTitle=id=>shortName[id]||places[id].name;
function themeValues(){
  const probe=document.createElement('span');
  root.append(probe);
  function read(name){
    probe.style.color='var(--'+name+')';
    return getComputedStyle(probe).color;
  }
  theme={book:read('viz-series-1'),notes:read('viz-series-2'),place:read('muted-pin'),ink:read('foreground'),paper:read('popover')};
  probe.remove();
}
function pinShape(x,y,key,size){
  ctx.fillStyle=key==='novel'?theme.book:key==='notes'?theme.notes:theme.place;
  ctx.beginPath();
  if(key==='novel')ctx.arc(x,y,size,0,TAU);
  else if(key==='notes'){ctx.moveTo(x,y-size);ctx.lineTo(x+size,y);ctx.lineTo(x,y+size);ctx.lineTo(x-size,y);ctx.closePath()}
  else ctx.rect(x-size*.86,y-size*.86,size*1.72,size*1.72);
  ctx.fill();
}
function labels(){
  const width=viewW,height=viewH,small=width<520;
  const px=overlay.width/width;
  ctx.setTransform(px,0,0,px,0,0);
  ctx.clearRect(0,0,width,height);
  const base=parseFloat(getComputedStyle(root).fontSize)||16;
  const fontSize=clamp(base-2,12,15);
  ctx.font='500 '+fontSize+'px '+getComputedStyle(root).fontFamily;
  ctx.textBaseline='middle';ctx.textAlign='left';
  hitBoxes=[];
  const coins=[],positions=[];
  const entries=markers.map(item=>{
    const [x,y]=project(item.x,item.y,item.z);
    const selected=item.id===current;
    const target=hasNote('place:'+item.id);
    return {...item,x,y,selected,target,priority:selected?-2:target?-1:item.rank};
  }).sort((a,b)=>a.priority-b.priority);
  const coarse=matchMedia('(pointer:coarse)').matches;
  for(const item of entries){
    const {x,y,id,label,selected,target}=item;
    if(x<7||x>width-7||y<7||y>height-7)continue;
    const category=bookSegments[id]?.length?'novel':'place';
    const keys=target?[category,'notes']:[category];
    const display=target?'notes':category;
    const color=target?theme.notes:category==='novel'?theme.book:theme.place;
    const w=Math.ceil(ctx.measureText(label).width)+23+keys.length*13,h=fontSize+12;
    const visible=selected||target||item.rank<=(small?2:4)||cam.span<68;
    const compact=small?.7:1;
    const dx=item.offX*compact,dy=item.offY*compact;
    const offsets=[[dx,dy],[dx,-dy],[0,-30],[0,30],[w/2+15,0],[-w/2-15,0],[dx,-48],[dx,48],[w/2+10,28],[-w/2-10,28]];
    let tag=null;
    if(visible)for(const [ox,oy] of offsets){
      const left=clamp(x+ox-w/2,5,width-w-5),top=clamp(y+oy-h/2,6,height-h-6);
      if(x>left-6&&x<left+w+6&&y>top-6&&y<top+h+6)continue;
      if(hitBoxes.some(b=>b.left<left+w+5&&b.right>left-5&&b.top<top+h+4&&b.bottom>top-4))continue;
      if(coins.some(c=>c.x>left-8&&c.x<left+w+8&&c.y>top-8&&c.y<top+h+8))continue;
      tag={left,top,right:left+w,bottom:top+h,id};hitBoxes.push(tag);break;
    }
    if(!tag&&hitBoxes.some(b=>x>b.left-8&&x<b.right+8&&y>b.top-8&&y<b.bottom+8))continue;
    if(!tag&&coins.some(b=>hypot(b.x-x,b.y-y)<(coarse?34:17)))continue;
    coins.push({x,y,id,selected,color,display,target});
    if(tag)positions.push({tag,x,y,selected,keys,label,color});
  }
  for(const {tag,x,y,selected,color} of positions){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(clamp(x,tag.left+9,tag.right-9),clamp(y,tag.top+4,tag.bottom-4));
    ctx.strokeStyle=selected?color:theme.paper;ctx.lineWidth=selected?2.2:1.5;ctx.shadowColor='rgba(15,24,28,.75)';ctx.shadowBlur=3;ctx.stroke();ctx.shadowBlur=0;
  }
  for(const {x,y,id,selected,color,display,target} of coins){
    if(selected||target){
      ctx.beginPath();ctx.arc(x,y,12,0,TAU);ctx.lineWidth=1.8;ctx.strokeStyle=color;ctx.stroke();
    }
    ctx.beginPath();ctx.arc(x,y,selected?8.3:6.8,0,TAU);
    ctx.fillStyle=theme.paper;ctx.shadowColor='rgba(12,19,22,.6)';ctx.shadowBlur=6;ctx.fill();ctx.shadowBlur=0;
    pinShape(x,y,display,selected?5.6:4.4);
  }
  for(const {tag,selected,keys,label,color} of positions){
    const {left,top,right,bottom}=tag,mid=(top+bottom)/2;
    ctx.beginPath();ctx.roundRect(left,top,right-left,bottom-top,5);
    ctx.fillStyle=theme.paper;ctx.globalAlpha=selected?1:.94;ctx.shadowColor='rgba(10,25,35,.32)';ctx.shadowBlur=8;ctx.shadowOffsetY=3;ctx.fill();ctx.globalAlpha=1;
    ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    if(selected){ctx.strokeStyle=color;ctx.lineWidth=2.4;ctx.stroke()}
    keys.forEach((key,i)=>pinShape(left+13+i*13,mid,key,4.5));
    ctx.fillStyle=theme.ink;ctx.fillText(label,left+10+keys.length*13,mid+.5);
  }
  for(const c of coins)hitBoxes.push({...c,point:true});
}
function hit(x,y){
  const tag=hitBoxes.find(b=>!b.point&&x>=b.left-2&&x<=b.right+2&&y>b.top-3&&y<b.bottom+3);
  if(tag)return tag.id;
  let id='',distance=matchMedia('(pointer:coarse)').matches?23:18;
  for(const m of hitBoxes){
    if(!m.point)continue;
    const d=hypot(m.x-x,m.y-y);
    if(d<distance){distance=d;id=m.id}
  }
  return id;
}
function overview(){
  const [x,y,z,angle,pitch,span]=scene.pose;
  return {x,y,z,angle,pitch,span:span*max(.76,min(1.22,viewW/viewH*.616))};
}
function focusOn(id){
  const item=markers.find(m=>m.id===id);
  if(!item)return overview();
  const spans={mirror:51,tower:49,hall:48,office:48,entrance:49,cloisters:46,infirmary:52,potions:44,stadium:63,forest:56,burrow:45,manor:48,grave:48,camp:49};
  if(thirdYear)Object.assign(spans,{shack:35,willow:33,village:55,honeydukes:30,broomsticks:32,train:40,kings:45,alley:51,leaky:31,bus:29,privet:32});
  const span=(spans[id]||45)*max(.84,min(1.25,viewW/viewH*.62));
  const dy={tower:-4.7,mirror:1.2,office:-2.7,manor:.34,lake:1.8,stadium:-3};
  const angle={hall:-.43,mirror:.54,office:.49,pitch:-.3,forest:2.55,hut:-.44,arena:-.5,village:-.78,cloisters:-.42,potions:-.29};
  if(thirdYear)Object.assign(angle,{north:.41,west:-.63,bus:.46,willow:-.57,shack:-.47,village:-.33});
  const pitch={pitch:.86,village:.58,forest:.7,manor:.44,lake:.57,burrow:.42,arena:.64,grave:.62,gardens:.6,gates:.4};
  return {x:item.x,y:item.y+(dy[id]||0),z:item.z,span,angle:angle[id]??scene.pose[3],pitch:pitch[id]??.46};
}
function stop(){if(glide)cancelAnimationFrame(glide);glide=0;destination=null}
function moveTo(target,instant=false){
  stop();
  if(instant||reduced.matches||!gl){cam=target;draw();return}
  const start=performance.now(),from={...cam};
  const da=target.angle-from.angle;
  target.angle=from.angle+Math.atan2(sin(da),cos(da));
  destination=target;
  function frame(now){
    const ratio=min(1,(now-start)/480),t=ease(ratio);
    for(const k in from)cam[k]=mix(from[k],target[k],t);
    if(ratio===1){cam=target;destination=null}
    draw(ratio<1);
    glide=ratio<1?requestAnimationFrame(frame):0;
  }
  glide=requestAnimationFrame(frame);
}
function resize(){
  const rect=overlay.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const atOverview=!viewW||abs(cam.span-overview().span)<.02&&abs(cam.x-scene.pose[0])<.02;
  viewW=rect.width;viewH=rect.height;
  const ratio=min(3,max(2,devicePixelRatio||1));
  overlay.width=round(viewW*ratio);overlay.height=round(viewH*ratio);
  if(atOverview&&scene)cam=overview();
  draw();
}


el('wide').onclick=()=>{moveTo(overview());saveView()};
function cameraChange(changes){moveTo({...cam,...changes});saveView()}
el('left').onclick=()=>cameraChange({angle:cam.angle-.45});
el('right').onclick=()=>cameraChange({angle:cam.angle+.45});
el('plus').onclick=()=>cameraChange({span:max(18,cam.span*.75)});
el('minus').onclick=()=>cameraChange({span:min(overview().span*1.25,cam.span/.75)});
const pointers=new Map();
let startPos,pinch=0,redraw=0,settle=0;
function relative(e){const rect=overlay.getBoundingClientRect();return [e.clientX-rect.left,e.clientY-rect.top]}
function renderSoon(){
  if(!redraw)redraw=requestAnimationFrame(()=>{redraw=0;draw(true)});
  clearTimeout(settle);
  settle=setTimeout(()=>{draw();saveView()},155);
}
function pan(dx,dy){
  const f=cam.span/viewW,co=cos(cam.angle),si=sin(cam.angle);
  const depth=dy/sin(cam.pitch),limit=region==='school'?48:35;
  cam.x=clamp(cam.x-(dx*co-depth*si)*f,-limit,limit);
  cam.z=clamp(cam.z-(dx*si+depth*co)*f,-limit,limit);
}
overlay.addEventListener('pointerdown',e=>{
  stop();const p=relative(e);pointers.set(e.pointerId,p);
  if(pointers.size===1){startPos=p;dragged=false}
  else{dragged=true;const [a,b]=[...pointers.values()];pinch=hypot(a[0]-b[0],a[1]-b[1])}
  overlay.setPointerCapture(e.pointerId);
});
overlay.addEventListener('pointermove',e=>{
  const p=relative(e),prev=pointers.get(e.pointerId);
  if(!prev){overlay.style.cursor=hit(...p)?'':'grab';return}
  if(!dragged&&hypot(p[0]-startPos[0],p[1]-startPos[1])<4)return;
  dragged=true;overlay.style.cursor='grabbing';
  pointers.set(e.pointerId,p);
  const dx=p[0]-prev[0],dy=p[1]-prev[1];
  if(pointers.size>1){
    const [a,b]=[...pointers.values()],d=max(1,hypot(a[0]-b[0],a[1]-b[1]));
    cam.span=clamp(cam.span*pinch/d,18,overview().span*1.25);pinch=d;pan(dx*.5,dy*.5);
  }else if(e.shiftKey||e.buttons===2)pan(dx,dy);
  else{cam.angle+=dx*.007;cam.pitch=clamp(cam.pitch+dy*.005,.24,1.34)}
  renderSoon();
});
overlay.addEventListener('pointerup',e=>{
  pointers.delete(e.pointerId);overlay.style.cursor='';
  if(!dragged){
    const id=hit(...relative(e));
    if(id)openPlace(id);
  }
});
overlay.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);dragged=true});
overlay.addEventListener('contextmenu',e=>e.preventDefault());
overlay.addEventListener('wheel',e=>{
  e.preventDefault();stop();
  const span=cam.span;
  cam.span=clamp(cam.span*Math.exp(clamp(e.deltaY,-136,136)*.0019),18,overview().span*1.25);
  const [x,y]=relative(e);
  pan((x-viewW/2)*(1-span/cam.span),(y-viewH/2)*(1-span/cam.span));
  renderSoon();
},{passive:false});
