'use strict';

let seed,mesh,count;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function choose(list){return list[floor(rnd()*list.length)]}
function blend(a,b,t){
  const s=1-t;
  return (round((a>>16)*s+(b>>16)*t)<<16)|(round(((a>>8)&255)*s+((b>>8)&255)*t)<<8)|round((a&255)*s+(b&255)*t);
}
function tri(a,b,c,col,factor=1){
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
  const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  const dot=(-.86*nx+ny+.56*nz)*(ny<0?-1:1)/(sqrt(nx*nx+ny*ny+nz*nz)*1.433||1);
  const light=.68+.43*max(0,dot)+.08*min(0,dot);
  const glowing=factor<0,day=night?.72:1;
  const r=glowing?1.16:((col>>16)&255)/255*factor*light*day;
  const g=glowing?((col>>8)&255)/255:((col>>8)&255)/255*factor*(light+.02)*mix(day,1,.24);
  const blue=glowing?(col&255)/255:(col&255)/255*factor*(.29+light*.76)*mix(day,1,.7);
  if(count+18>mesh.length){const full=new Float32Array(mesh.length*2);full.set(mesh);mesh=full}
  for(const point of [a,b,c]){
    mesh[count++]=point[0];mesh[count++]=point[1];mesh[count++]=point[2];
    mesh[count++]=r;mesh[count++]=g;mesh[count++]=blue;
  }
}
function quad(a,b,c,d,color,l=1){tri(a,b,c,color,l);tri(c,d,a,color,l)}
function box(x,y,z,w,h,d,col,light=1){
  const l=x-w/2,r=x+w/2,f=z+d/2,b=z-d/2,t=y+h;
  const a=[l,y,f],e=[r,y,f],i=[r,y,b],m=[l,y,b],A=[l,t,f],E=[r,t,f],I=[r,t,b],M=[l,t,b];
  quad(a,e,E,A,col,light);quad(e,i,I,E,col,light);quad(i,m,M,I,col,light);
  quad(m,a,A,M,col,light);quad(A,E,I,M,col,light);quad(m,i,e,a,col,light*.74);
}
function ring(x,y,z,r,h,q,col,n=10,light=1,rot=0,stretch=1){
  let a=[x+r*cos(rot),y,z+r*sin(rot)*stretch],b=[x+q*cos(rot),y+h,z+q*sin(rot)*stretch];
  for(let i=1;i<=n;i++){
    const t=rot+TAU*i/n,co=cos(t),si=sin(t);
    const c=[x+q*co,y+h,z+q*si*stretch],d=[x+r*co,y,z+r*si*stretch];
    if(q){quad(a,b,c,d,col,light);tri(b,c,[x,y+h,z],col,light)}
    else tri(a,b,d,col,light);
    a=d;b=c;
  }
}
const stone=0xd2be9a,trim=0xe8d8ae,slate=0x445b71,slateDark=0x2b4052,wood=0x74492f,glass=0x273b44,gold=0xe8b054;
function beam(a,b,r,col,n=5){
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],h=hypot(dx,dz),len=hypot(dx,dy,dz)||1;
  const u=h?[dz/h,0,-dx/h]:[1,0,0],v=[dy*u[2]/len,(dz*u[0]-dx*u[2])/len,-dy*u[0]/len];
  const wrap=(p,t)=>[0,1,2].map(i=>p[i]+r*(u[i]*cos(t)+v[i]*sin(t)));
  let p=wrap(a,0),q=wrap(b,0);
  for(let i=1;i<=n;i++){
    const t=TAU*i/n,j=wrap(a,t),k=wrap(b,t);
    quad(p,j,k,q,col);p=j;q=k;
  }
}
function patch(x,y,z,rx,rz,col,light=1,n=15){
  for(let i=0;i<n;i++){
    const a=TAU*i/n,b=TAU*(i+1)/n;
    tri([x,y,z],[x+rx*cos(a),y,z+rz*sin(a)],[x+rx*cos(b),y,z+rz*sin(b)],col,light);
  }
}
function roof(x,y,z,w,d,h,col=slate,stoneCol=stone,hip=0){
  const l=x-w/2,r=x+w/2,f=z+d/2,b=z-d/2;
  const a=[l,y,f],e=[r,y,f],i=[r,y,b],m=[l,y,b],p=[l+hip,y+h,z],q=[r-hip,y+h,z];
  quad(a,e,q,p,col);quad(i,m,p,q,col);
  tri(a,p,m,hip?col:stoneCol);tri(e,i,q,hip?col:stoneCol);
  box(x,y+h-.04,z,w-hip*2+.04,.105,.15,col,.84);
}
function pane(x,y,z,dx,dz,w,h,col,light=1){
  const p=[x-dx*w*.5,y,z-dz*w*.5],q=[x+dx*w*.5,y,z+dz*w*.5];
  const rise=max(h*.60,h-w*.72);
  const a=[p[0],y+rise,p[2]],b=[q[0],y+rise,q[2]];
  quad(p,q,b,a,col,light);tri(a,b,[x,y+h,z],col,light);
}
function pennant(x,y,z,h,col){
  ring(x,y,z,.043,h,.038,wood,5);
  const top=y+h;
  tri([x,top,z],[x,top-.89,z],[x+1.82,top-.32,z+.42],col,1.22);
  ring(x,top,z,.09,.22,0,gold,6);
}
function turret(x,y,z,r,h,cap,n=12,flag=0){
  const top=y+h;
  ring(x,y-.15,z,r,h+.15,r*.98,stone,n);
  ring(x,top-.9*r*.5,z,r*.98,r*.44,r*1.12,trim,n);
  ring(x,top-.04,z,r*1.12,.18,r*1.12,stone,n);
  ring(x,top+.14,z,r*1.21,.17,r*1.18,slateDark,n);
  ring(x,top+.31,z,r*1.18,cap*.83,r*.17,slate,n);
  ring(x,top+.31+cap*.83,z,r*.18,cap*.17,0,slateDark,n);
  if(r>=.72){
    const levels=max(1,floor((h-.3)/2.6));
    for(let j=0;j<levels;j++){
      const yy=top-r*.5-.5-1.37-j*2.65;
      if(yy<y)continue;
      for(let i=0;i<n;i+=r<1.65?2:1){
        const t=(i+.5)*TAU/n,rad=r*cos(Math.PI/n)+.012;
        const lit=rnd()<(night?.72:.29);
        pane(x+rad*cos(t),yy,z+rad*sin(t),-sin(t),cos(t),min(.52,r*.33),min(1.3,r*.97),lit?0xffc46e:glass,lit?-1:1);
      }
      if(j===1||j===3)ring(x,yy-.3,z,r*1.015,.15,r*1.015,trim,n);
    }
  }
  if(flag)pennant(x,top+cap,z,2.35,flag);
  else ring(x,top+cap+.13,z,.052,.56,0,gold,5);
}
function wing(x,y,z,w,h,d,roofH,wall=stone,top=slate,levels=2,cathedral=false){
  const eave=y+h;
  box(x,y,z,w,h,d,wall);
  box(x,eave-.27,z,w+.24,.29,d+.26,trim);
  box(x,y,z,w+.21,.41,d+.23,wall,.86);
  roof(x,eave,z,w+.47,d+.45,roofH,top,wall);
  const cols=max(2,round(w/(cathedral?2.08:1.68)));
  for(const side of [-1,1]){
    const front=z+side*d*.5;
    for(let j=0;j<cols;j++){
      const cx=x-w*.5+w*(j+.5)/cols;
      for(let row=0;row<levels;row++){
        const stepH=(h-.65)/levels,base=y+.59+stepH*row;
        const size=cathedral?1.28:min(.73,w/cols*.56),height=stepH*(cathedral?.87:.76);
        const lit=rnd()<(night?.78:.34);
        pane(cx,base,front+side*.035,1,0,size+.21,height+.12,trim);
        pane(cx,base+.04,front+side*.055,1,0,size,height,lit?0xffc876:glass,lit?-1:1);
        if(cathedral||size>.6)box(cx,base,front+side*.079,.062,height*.93,.07,wall);
        if(cathedral){
          box(cx,base+height*.65,front+side*.082,size,.075,.09,wall);
          box(cx,base+height*.3,front+side*.082,size,.078,.095,wall);
        }
      }
      if(cathedral||j%2===0){
        const xx=x-w*.5+w*j/cols;
        box(xx,y,front+side*.15,.31,h+.43,.53,wall);
        ring(xx,eave+.43,front+side*.15,.27,.94,0,top,4,1,Math.PI/4);
      }
    }
    for(let j=0;j<2;j++){
      const cx=x+side*(w*.5+.034),off=z+(j?-.19:.19)*d;
      pane(cx,y+.6,off,0,1,d*.24,h*.75,glass);
      pane(cx,y+.69,off,0,1,d*.15,h*.66,0xf7b560,-1);
    }
  }
  if(w>6)for(const sign of [-1,1]){
    box(x+sign*w*.33,eave+roofH*.47,z-d*.16,.42,roofH*.59+.62,.53,wall);
    box(x+sign*w*.33,eave+roofH*1.06+.53,z-d*.16,.57,.16,.67,wall);
  }
}
function archway(x,y,z,w,h,d,n,alongZ=false,col=stone){
  const pos=(u,v,s)=>alongZ?[x+s,y+v,z+u]:[x+u,y+v,z+s];
  const piece=(u,v,a,b,c,color)=>box(x+(alongZ?0:u),y+v,z+(alongZ?u:0),alongZ?c:a,b,alongZ?a:c,color);
  const span=w/n,r=span*.39;
  piece(0,h-.43,w,.53,d,col);
  piece(0,h+.1,w+.15,.11,d+.22,trim);
  for(let j=0;j<=n;j++){
    const u=-w/2+span*j;
    piece(u,0,span*.23,h-.32,d,col);
    piece(u,h-r-.59,span*.29,.2,d+.15,trim);
    if(j===n)continue;
    for(let k=0;k<9;k++){
      const a=Math.PI*k/9,b=Math.PI*(k+1)/9;
      const side1=u+span/2-r*cos(a),side2=u+span/2-r*cos(b);
      const high1=h-r-.43+r*sin(a),high2=h-r-.43+r*sin(b);
      for(const s of [-d/2,d/2])quad(pos(side1,high1,s),pos(side2,high2,s),pos(side2,h-.4,s),pos(side1,h-.4,s),col);
      quad(pos(side1,high1,-d/2),pos(side1,high1,d/2),pos(side2,high2,d/2),pos(side2,high2,-d/2),col,.68);
    }
  }
}
function wall(x,y,z,w,d,h,col=stone){
  box(x,y,z,w,h,d,col);box(x,y+h-.17,z,w+.14,.22,d+.14,trim);
  const len=max(w,d),n=round(len/.88);
  for(let i=0;i<n;i++){
    const u=(i+.5)*len/n-len/2;
    box(x+(w>d?u:0),y+h,z+(w>d?0:u),w>d?.5:w,.38,w>d?d:.5,col);
  }
}
function cottage(x,y,z,s,col=0x755046){
  const h=1.7*s;
  box(x,y-.4,z,s*3,h+.4,2.3*s,0xd9bf90);
  roof(x,y+h,z,s*3.45,2.61*s,1.42*s,col);
  box(x+.85*s,y+h,z-.3*s,.34*s,1.74*s,.41*s,0x97785a);
  for(const sign of [-1,1]){
    box(x,y,z+sign*1.16*s,.51*s,1.25*s,.04,wood);
    for(const offset of [-1,1])box(x+offset*.92*s,y+.54*s,z+sign*1.17*s,.45*s,.62*s,.04,0xffbd64,-1);
  }
}
function pine(x,y,z,h){
  const radius=h*(.162+rnd()*.089),tone=choose([0x234e44,0x365d4d,0x284d40,0x356354,0x427452,0x47674a]);
  const bottom=y-h*.085;
  ring(x,bottom,z,radius,h*.73,0,tone,5,1,rnd()*2);
  ring(x,y+h*.29,z,radius*.79,h*.71,0,blend(tone,0x8d9e5c,.12),5,1,rnd()*2);
}
function deciduous(x,y,z,h){
  ring(x,y-.2,z,h*.063,h*.72,h*.04,wood,5);
  const c=choose([0x98a34b,0xc58a3e,0xb86532,0x6f863f,0x909a48,0xd4a545]);
  for(let i=0;i<3;i++){
    const xx=x+sin(i*2)*h*.14,zz=z+cos(i*2)*h*.14,yy=y+h*(.32+i*.084);
    ring(xx,yy,zz,h*.14,h*.19,h*.26,c,6);
    ring(xx,yy+h*.19,zz,h*.26,h*.32,0,c,6);
  }
}
function rocks(x,y,z,r,h){
  const color=choose([0x78817a,0x77776d,0x84877c,0x6a726a,0x898578]);
  ring(x,y-h*.68,z,r,h,r*.71,color,5,.94,x);
  ring(x,y+h*.32,z,r*.71,h*.25,0,color,5,.94,x);
}
function trail(points,r,col=0xcfb685){
  for(let k=0;k<points.length-1;k++){
    const [x,z]=points[k],[bx,bz]=points[k+1];
    const dx=bx-x,dz=bz-z,len=hypot(dx,dz),n=Math.ceil(len/.64);
    const p=(t,s)=>{const a=x+dx*t+s*r*dz/len,b=z+dz*t-s*r*dx/len;return [a,ground(a,b)+.15,b]};
    for(let i=0;i<n;i++)quad(p(i/n,-1),p(i/n,1),p((i+1)/n,1),p((i+1)/n,-1),col);
  }
}
function mark(id,x,y,z,label,rank=1,offX=0,offY=-19){
  markers.push({id,x,y,z,label,rank,offX,offY});
}


const areas=thirdYear?{
  school:{label:"Hogwarts",home:"hall",keys:["hall","entrance","tower","office","potions","north","infirmary","west","pitch","hut","forest","willow","lake"],pose:[0,5,1,-.27,.57,104]},
  hogsmeade:{label:"Hogsmeade",home:"village",keys:["village","honeydukes","broomsticks","shack"],pose:[0,4,0,-.19,.61,76]},
  surrey:{label:"Little Whinging",home:"privet",keys:["privet","bus"],pose:[0,3,0,-.29,.48,56]},
  london:{label:"London",home:"alley",keys:["leaky","alley","kings","train"],pose:[0,5,1,-.27,.57,76]}
}:{
  school:{label:"Hogwarts",home:"hall",keys:["hall","mirror","entrance","cloisters","office","potions","infirmary","tower","forest","hut","arena","lake","pitch","village"],pose:[0,5,1,-.27,.57,104]},
  cup:{label:"World Cup",home:"camp",keys:["stadium","camp","edge","wood"],pose:[0,3,0,.21,.57,92]},
  manor:{label:"Malfoy Manor",home:"manor",keys:["manor","gardens","gates"],pose:[0,4,1,-.36,.46,60]},
  village:{label:"Little Hangleton",home:"grave",keys:["riddle","grave"],pose:[1,4,-2,-.27,.52,72]},
  home:{label:"The Burrow",home:"burrow",keys:["burrow"],pose:[0,5,2,.38,.44,50]}
};
const toArea=Object.fromEntries(Object.entries(areas).flatMap(([k,v])=>v.keys.map(id=>[id,k])));
function noise(x,z){return .54*sin(x*.08+.23)*cos(z*.17)+.21*sin(z*.27-x*.32)+.14*sin(x*.47+z*.63)+.11*cos(z*1.03-x*.76)}
function castleRadius(x,z){return pow(pow(abs((x+1)/15.7),3.4)+pow(abs((z-.5)/12),3.4),1/3.4)}
function ground(x,z){
  const n=noise(x,z),d=hypot(x,z);
  const ridge=region==='school'
    ? step(42,82,d)*(5.8+3.5*sin(x*.091+.6)*cos(z*.104)+4*noise(x*.72,z*.58)+1.5*noise(x*2,z*2))+step(82,164,d)*(10+4*sin(x*.16+z*.083)+3*n)
    : step(42,100,d)*(4.4+2.9*sin(x*.08)*cos(z*.11)+2*noise(x*.51,z*.66));
  if(region==='school'){
    const radius=castleRadius(x,z)+.065*n;
    const cliff=7.25-10*step(.89,1.19,radius)+n*.32;
    const bank=2.2+1.75*n+1.25*sin(x*.14)+.4*cos(z*.18);
    const inlet=step(.8,1.12,hypot(x/24,(z-5)/23));
    const shore=step(-1.9,2.2,16.6-z+3*sin(x*.12)+2*n);
    const land=-2.1+(bank+2.1)*shore*inlet;
    let y=max(land,cliff,ridge-3+bank);
    for(const [cx,cz,rx,rz,h] of [[-33,-6,12,9,3.5],[-20,-34,10,7,5.2],[34,8,9.9,7,3.75],[28,-6,5,4,4.35],[25,2,4,4,5.3],[-23,1,4.5,4.4,4.9]]){
      y=mix(y,h,1-step(.76,1.23,hypot((x-cx)/rx,(z-cz)/rz)));
    }
    return y;
  }
  if(region==='cup')return 1+ridge+step(22,58,d)*(2+5*n)+.22*n;
  if(region==='village')return 1+ridge+step(10,45,d)*2.2*n+7*(1-step(9,24,hypot(x+12,z+10)))+step(24,42,d)*2;
  if(region==='hogsmeade')return .8+ridge+step(22,39,d)*(2+2.6*n)+6.5*(1-step(6,17,hypot(x-20,z+13)));
  if(region==='london'||region==='surrey')return .8+ridge;
  const out=region==='home'?12:22;
  return .76+ridge+step(out,out+25,d)*(3.6*n+1.6)+step(out+8,out+42,d)*3;
}
function terrain(){
  const high=region==='school',darkSite=region==='village';
  const basis=darkSite?0x788254:region==='cup'?0x8d9055:high?0x92a75c:0x9baa62;
  const ramp=high?0x547747:0x698341;
  const positions=[-202,-175,-152,-132,-115,-101,-90,-80,-72,-65,-60,-56,-53,-50];
  for(let i=-48;i<=48;i+=1.25)positions.push(i);
  positions.push(49.5,52,55,59,64,70,77,85,96,110,128,148,175,202);
  let prev=[];
  for(const z of positions){
    const row=positions.map(x=>{
      const s=max(abs(x),abs(z))>57?1.14:.38,xx=x+(rnd()-.5)*s,zz=z+(rnd()-.5)*s;
      return [xx,ground(xx,zz),zz];
    });
    for(let i=1;i<row.length&&prev.length;i++){
      const a=row[i-1],b=row[i],c=prev[i],d=prev[i-1];
      for(const pts of [[a,b,c],[a,c,d]]){
        const [u,v,w]=pts,x=(u[0]+v[0]+w[0])/3,y=(u[1]+v[1]+w[1])/3,zz=(u[2]+v[2]+w[2])/3;
        const steep=max(abs(u[1]-v[1]),abs(v[1]-w[1]),abs(w[1]-u[1]));
        const n=noise(x,zz);
        let tint=blend(basis,ramp,clamp(.46+.61*n+.12*sin(zz*.6+x*.2),0,1)),brightness=.94+rnd()*.09;
        if(y>6&&hypot(x,zz)>43)tint=blend(0x6f8660,0x68767a,step(4,19,y));
        if(steep>1.55||high&&castleRadius(x,zz)>.92&&castleRadius(x,zz)<1.24&&y<6.7)
          tint=blend(0x656861,0x999687,rnd());
        if(y>20)tint=blend(tint,0xb4bcb5,step(19,34,y+n*12));
        if(y>34+6*n)tint=blend(tint,0xe9ede2,.48);
        if(high&&y<.55)tint=0xbab395;
        if(region==='hogsmeade')tint=blend(0xafcbcf,0xe2edea,.55+.36*n);
        if(region==='london')tint=blend(0x8b8175,0x736d6b,.55+.38*n);
        tri(u,v,w,tint,brightness);
      }
      if(high&&min(a[1],b[1],c[1],d[1])<.12){
        const v=p=>[p[0],0,p[2]];
        let col=blend(0x255877,0x458d99,clamp(.52+.29*noise(a[0]*.41,a[2]*.61)+.13*sin(a[2]*.18),0,1));
        const near=max(a[1],b[1],c[1],d[1]);
        if(near>-1.35)col=blend(col,0x77b5af,.42);
        quad(v(a),v(b),v(c),v(d),col,.93+rnd()*.07);
      }
    }
    prev=row;
  }
  if(high){
    for(let i=0;i<1750;i++){
      const x=(rnd()-.5)*117,z=rnd()*77-15;
      if(ground(x,z)>-.18)continue;
      const len=rnd()*1.6+.23;
      tri([x,.035,z],[x+len,.035,z-.025],[x+.28*len,.035,z+.024+rnd()*.066],choose([0x96c7c4,0x508599,0x76a7ae,0xb7d9ce]),.85);
    }
    for(let i=0;i<270;i++){
      const ang=rnd()*TAU,rad=1+rnd()*.19;
      const x=15.6*rad*Math.sign(cos(ang))*pow(abs(cos(ang)),.62)-1,z=12.2*rad*Math.sign(sin(ang))*pow(abs(sin(ang)),.62)+.5;
      rocks(x,ground(x,z)-.18,z,.36+rnd()*1.43,.67+rnd()*2.22);
    }
  }
}
function grove(){
  const school=region==='school';
  for(let i=0;i<(school?3400:1940);i++){
    const x=(rnd()-.5)*136,z=(rnd()-.5)*124;
    const y=ground(x,z),dist=hypot(x,z);
    if(y<.64||y>16)continue;
    if(school){
      if(castleRadius(x,z)<1.18||hypot((x+33)/13,(z+6)/10)<1||hypot((x+20)/11,(z+34)/8)<1||hypot((x-34)/10.3,(z-8)/7.9)<1||hypot(x-28,z+6)<4.8||abs(z-2)<3&&abs(x)<30)continue;
      if(x<15&&z>-24&&rnd()>.15)continue;
      if(x>=15&&z>-10&&x<44&&rnd()>.22)continue;
    }else if(region==='cup'){
      if(z>-32&&abs(x)<40&&x>-25&&z<39)continue;
      if(hypot((x-9)/30,(z+17)/21)<1)continue;
    }else if(region==='village'){
      if(hypot(x+12,z+10)<11||hypot(x-12,z-7)<13||dist<16)continue;
    }else if(region==='hogsmeade'){
      if((abs(x)<23&&z>-14&&z<16)||hypot(x-20,z+13)<8||abs(z-2)<1.6)continue;
    }else if(region==='london'||region==='surrey'){
      if(abs(x)<44&&abs(z)<38)continue;
    }else if(dist<(region==='manor'?26:16)||abs(x)<4&&z>0)continue;
    const h=(school?1.7:2.2)+rnd()*3.4;
    if(!school&&rnd()<.23&&dist<43)deciduous(x,y,z,h);
    else pine(x,y,z,h);
  }
}
function castle(){
  const y=7.25;
  box(-1,5.5,0,26.5,1.84,18.45,0x858376);
  box(-1,7.34,0,26.55,.24,18.48,0xcabb96);
  box(.55,7.57,5.65,10.7,.05,6.2,0x8a9b55);
  box(.55,7.635,5.65,.7,.04,6.26,0xcbb98f);
  box(.55,7.64,5.65,10.76,.04,.66,0xcbb98f);
  patch(.55,7.7,5.65,1.12,1.12,trim);
  ring(.55,7.7,5.65,.77,.32,.81,0xb4a98e);
  patch(.55,8.04,5.65,.69,.69,0x5b929c);
  // Great Hall, towers and the terraced cloister.
  wing(-8.36,7.57,5.47,10.85,7.65,5.9,4.65,stone,slate,1,true);
  for(const x of [-13.7,-3.08])for(const z of [2.51,8.4])turret(x,7.5,z,.64,8.55,2.05,8);
  turret(-5.8,7.44,-.18,3.18,14.13,9.36,20,0x973a29);
  for(const a of [0,2.3,3.75,5.11])turret(-5.8+cos(a)*3,13.1,-.18+sin(a)*3,.67,8.91,3.25,9);
  wing(-4.7,7.43,-6.21,13.8,8.7,4.67,3.84,0xcdb594,slate,3);
  turret(-11.34,7.43,-6.3,1.92,11.6,5.35,14);
  turret(-1.78,7.55,-6.8,1.18,12.91,4.8,10);
  wing(6.83,7.48,-5.4,9.4,6.1,5.59,3.45,stone,slate,2);
  turret(9.4,7.43,-7.3,1.92,11.3,5.6,12,0xa73929);
  turret(11.27,7.43,-4.27,1,8.66,3.22,10);
  wing(2.2,7.55,.38,8.27,4.86,3.39,2.45);
  wing(8.7,7.56,4.17,5.21,3.98,3.21,2.05);
  // Clock tower and projecting dial.
  box(4.84,7.5,-.8,3.57,10.8,3.75,stone);
  box(4.84,17.72,-.8,3.98,.63,4.08,trim);
  ring(4.84,18.35,-.8,2.86,5.82,.07,slate,4,1,Math.PI/4);
  for(const x of [3.05,6.63])for(const z of [-2.67,1.07])turret(x,13.05,z,.4,5.45,2.23,7);
  const face=[4.84,15.99,1.113];
  for(let i=0;i<28;i++){
    const a=i*TAU/28,b=(i+1)*TAU/28;
    const edge=t=>[face[0]+1.07*cos(t),face[1]+1.07*sin(t),face[2]];
    tri(face,edge(a),edge(b),slateDark);
    beam(edge(a),edge(b),.081,gold,4);
  }
  beam([4.84,15.99,1.2],[4.52,16.66,1.2],.058,trim);
  beam([4.84,15.99,1.2],[5.45,16.18,1.2],.06,trim);
  archway(1.46,7.56,8.43,8.74,2.24,1,7);
  archway(5.9,7.56,5.34,6.36,2.24,.96,5,true);
  roof(1.46,9.85,8.43,9.27,1.43,.68,slate);
  wall(8.94,7.55,8.88,6.05,.46,1.25);
  wall(11.82,7.55,6.72,.46,4.4,1.25);
  turret(11.77,7.35,8.84,.82,3.32,2.38,9);
  for(const x of [12.42,-14.42]){
    const span=x>0?13.6:9.4,middle=x+Math.sign(x)*(span/2-.43);
    archway(middle,-.55,1.86,span,7.92,1.8,x>0?5:4);
    for(const z of [.99,2.73])box(middle,7.55,z,span,.56,.19,stone);
    for(const z of [.6,3.13])turret(x,6.2,z,.75,5.24,2.9,9);
    const end=middle+Math.sign(x)*span/2;
    box(end,4.38,1.86,2.54,3.13,3.56,stone);
    archway(end,7.41,1.86,3.32,3.17,1.78,1,true);
    roof(end,10.78,1.86,2.33,3.82,1.65);
    for(let i=0;i<10;i++)box(end+Math.sign(x)*(.6+i*.27),4.2,1.86,.34,max(.1,3.34-i*.32),1.89,trim);
  }
  for(let j=0;j<18;j++){
    const z=9.22+j*.42;box(-10.74,6.92-j*.413,z,1.54,.62,.65,stone);
  }
  box(-10.74,.28,18.18,2,.39,4.37,wood);
  for(let i=0;i<6;i++)ring(-10.74+(i%2-.5)*1.78,0,16.67+floor(i/2)*1.43,.083,1.08,.08,wood,5);
  mark('hall',-9.23,15.36,8.5,'Great Hall',2,-42,14);
  if(thirdYear)mark('north',9.4,20.4,-7.3,'North Tower',3,42,-29);
  else mark('mirror',6.85,13.76,-3.02,'Mirror of Erised',1,57,-28);
  mark('tower',-6,24,-.1,'Gryffindor Tower',5,-38,-21);
  if(thirdYear)mark('office',1.96,13.3,.14,'Defence',6,43,-15);
  else mark('office',9.64,18.32,-6.27,'Moody’s office',6,41,-17);
  mark('entrance',11.5,10.64,2,'Entrance Hall',8,48,15);
  mark('infirmary',-11.55,17,-6,'Hospital wing',9,-41,-23);
  mark('potions',-7,6.73,9.1,'Potions',9,-13,24);
  if(thirdYear)mark('west',-13.7,16.8,2.51,'Flitwick’s office',7,-42,-20);
  else mark('cloisters',1.45,9.6,8.8,'Cloisters',3,27,22);
}
function vessel(x,z){
  const hull=(u,v,s)=>[x+u,v,z+s];
  for(let i=0;i<12;i++){
    const a=TAU*i/12,b=TAU*(i+1)/12;
    const edge=(t,k,y)=>hull(5.8*cos(t)*k,y+pow(abs(cos(t)),5)*.6,1.6*sin(t)*k);
    quad(edge(a,.74,-.25),edge(b,.74,-.25),edge(b,1,1.36),edge(a,1,1.36),wood);
    tri(edge(a,1,1.39),edge(b,1,1.39),hull(0,1.39,0),0xb38351);
    beam(edge(a,1,1.37),edge(b,1,1.37),.075,gold);
  }
  for(const [off,h] of [[-3.31,7.6],[0,10.1],[3.25,8.38]]){
    ring(x+off,.45,z,.118,h,.066,wood,7);
    for(let i=0;i<2;i++){
      const top=h*(.95-.316*i),spread=1.3+.15*i,down=h*.23;
      beam([x+off-spread,top,z-.53],[x+off+spread,top,z+.53],.069,wood);
      for(let j=0;j<4;j++){
        const p=(s,t)=>hull(off+(s-.5)*spread*1.92,top-t*down-.16*sin(s*Math.PI),.99*(s-.5)+t*.15+.4*sin(t*Math.PI));
        quad(p(0,j/4),p(1,j/4),p(1,(j+1)/4),p(0,(j+1)/4),i?0x9f4f35:0xebd8a8);
      }
    }
    pennant(x+off,h+.4,z,.82,0x972023);
    for(const s of [-1,1])beam(hull(off,h*.83,0),hull(off+s*1.87,1.41,1.04*s),.027,wood,3);
  }
}
function tournamentField(x,y,z,rx,rz,cup=false){
  const cols=cup?56:36;
  const pos=(a,r,h)=>[x+cos(a)*rx*r,y+h,z+sin(a)*rz*r];
  patch(x,y+.08,z,rx,rz,0x718b47,1.15,48);
  for(let i=0;i<cols;i++){
    const a=i*TAU/cols,b=(i+1)*TAU/cols;
    const h=cup?7.4:1.6;
    quad(pos(a,1,0),pos(b,1,0),pos(b,1.03,h),pos(a,1.03,h),cup?0x9d7960:wood);
    for(let k=0;k<(cup?9:3);k++){
      const r=.74+k*(cup?.032:.087);
      quad(pos(a,r,k*(cup?.81:.51)),pos(b,r,k*(cup?.81:.51)),pos(b,r+.037*(cup?1:2.45),(k+1)*(cup?.81:.51)),pos(a,r+.037*(cup?1:2.45),(k+1)*(cup?.81:.51)),k%2?0xb19a78:0x574b39);
    }
    beam(pos(a,1.04,h),pos(b,1.04,h),.12,trim);
    if(i%(cup?2:3)===0){
      const [xx,,zz]=pos(a,1.02,0),banner=[0xa33d30,0xdba73a,0x3c7770,0x405e85][floor(i*4/cols)];
      const s=cup?1.8:1.37;
      box(xx,y,zz,s,h+2.27,s,banner);
      for(let q=0;q<3;q++)box(xx,y+q*(h+2.27)*.29+.4,zz,s+.03,cup?.48:.33,s+.03,0xefdbb0);
      ring(xx,y+h+2.27,zz,s*.99,s*1.47,0,slate,4,1,Math.PI/4);
      pennant(xx,y+h+2.27+s*1.47,zz,1.36,banner);
    }
  }
  if(cup||thirdYear){
    for(const side of [-1,1]){
      for(let j=-1;j<=1;j++){
        const at=x+side*rx*.54,zz=z+1.92*j,h=4.44-abs(j)*.87;
        ring(at,y,zz,.07,h,.07,gold,5);
        for(let k=0;k<14;k++){
          const p=t=>[at,y+h+.67+.67*sin(t),zz+.67*cos(t)];
          beam(p(k*TAU/14),p((k+1)*TAU/14),.073,gold,4);
        }
      }
    }
    for(let i=0;i<32;i++)beam(pos(i*TAU/32,.39,.17),pos((i+1)*TAU/32,.39,.17),.066,trim);
    if(cup){
      box(x,y+6,z+rz,7,2.59,3.14,wood);
      roof(x,y+8.57,z+rz,7.5,3.47,1.36,0x844c33);
    }
  }else{
    for(let j=-6;j<=6;j++)
      for(let k=-4;k<=4;k++){
        if(hypot(j/6.6,k/4.4)>1)continue;
        const dx=rnd()>.45;
        box(x+j*1.08,y+.1,z+k*.99,dx?1.32:.33,.92,dx?.33:1.28,choose([0x284f30,0x416439,0x526e36]));
      }
    ring(x,y+.85,z,.29,1.24,.51,gold,8);
  }
}
function schoolGrounds(){
  castle();
  tournamentField(-33,3.51,-6,10.4,6.63);
  mark('pitch',-33,6,-6,thirdYear?'Quidditch pitch':'Maze · Task III',2,0,-26);
  for(let i=0;i<26;i++){
    const a=rnd()*TAU,r=2+rnd()*7.7;
    const x=-20+cos(a)*r,z=-34+sin(a)*r*.68;
    if(abs(z+34)<.82)continue;
    cottage(x,ground(x,z)+.21,z,.42+rnd()*.52,choose([0x6c4850,0x52616b,0x71584e]));
  }
  turret(-19,5.1,-36,1.14,5.25,3.48,9);
  trail([[-27,2],[-26,-5],[-27,-16],[-22,-26],[-20,-34]],.64);
  trail([[25,2],[28,-2],[29,-7],[24,-12],[12,-20],[-2,-24],[-20,-34]],.55);
  trail([[25,2],[30,3],[34,6]],.5);
  if(!thirdYear)mark('village',-20,7.7,-34,'Hogsmeade',2,-33,-16);
  const x=28,z=-6,y=4.38;
  ring(x,y-.1,z,2.32,2.62,2.32,0xaa8d69,8);
  ring(x,y+2.52,z,2.72,2.86,.31,slateDark,8);
  ring(x+1.37,y+2.79,z-.23,.27,2.1,.3,stone,8);
  box(x,y,z+2.28,1.02,1.94,.27,wood);
  cottage(x+1.94,y,z-.66,.72);
  for(let i=0;i<22;i++){
    const x1=x-2-rnd()*3,z1=z+2+rnd()*1.43;
    ring(x1,ground(x1,z1),z1,.23,.34,.19,0xe18835,7);
  }
  mark('hut',28,8,-5,'Hagrid’s hut',3,15,-22);
  mark('forest',30,5.36,-25,'Forbidden Forest',3,-20,-26);
  if(thirdYear){
    thirdYearGrounds();
    return;
  }
  const ax=34,az=8;
  patch(ax,3.85,az,7.8,5.19,0xc8a267,1,32);
  for(let i=0;i<32;i++){
    const p=(a,r,h)=>[ax+7.74*r*cos(a),3.81+h,az+5.08*r*sin(a)];
    const a=TAU*i/32,b=TAU*(i+1)/32;
    for(const h of [.68,1.52])beam(p(a,1,h),p(b,1,h),.096,wood);
    const [xx,yy,zz]=p(a,1,0);ring(xx,yy-.55,zz,.116,2.44,.13,wood,5);
    if(i>16&&i<32){
      for(let j=0;j<4;j++)quad(p(a,1+j*.08,.4+j*.7),p(b,1+j*.08,.4+j*.7),p(b,1.09+j*.08,1.08+j*.7),p(a,1.09+j*.08,1.08+j*.7),j%2?wood:stone);
    }
  }
  for(let i=0;i<12;i++)rocks(ax-3+rnd()*4,4.1,az-1+rnd()*2,.7+rnd()*.64,.87+rnd()*1.05);
  ring(ax+1.2,3.9,az,.48,.96,.12,gold,10,-1);
  mark('arena',34,5,8,'Dragons · Task I',2,10,25);
  vessel(-21.9,24.8);
  // Viewing platforms and lane pennants for the second task.
  for(const [bx,bz] of [[-12.2,27.6],[7.1,23.36]]){
    for(const side of [-1,1])for(const row of [-1,1]){
      const postX=bx+side*2.12,postZ=bz+row*1.41;
      ring(postX,-.2,postZ,.128,4.75,.11,wood,6);
      ring(postX,4.55,postZ,.24,.49,0,gold,6);
    }
    box(bx,1.18,bz,4.83,.28,3.26,wood);
    for(let i=0;i<3;i++)box(bx,1.44,bz+.82-i*.75,4.31,.31+i*.45,.8,i%2?0xb8864d:wood);
    roof(bx,4.09,bz,5.01,3.57,1.68,slate);
    pennant(bx,5.6,bz,1.62,bx<0?0xb04436:0xe0a233);
    for(let j=0;j<4;j++)box(bx-1.41+j*.95, .68,bz+1.66,.68,.84,.12,[0x952d32,0x394f8a,0xc99431,0x366044][j]);
  }
  mark('lake',-3,0,26,'Black Lake · Task II',2,0,17);
}


function worldCup(){
  tournamentField(8,1.38,-18,19,11.36,true);
  mark('stadium',8,10.3,-12,'World Cup stadium',1,0,-30);
  trail([[9,-6],[9,-2],[0,2],[-5,7],[-9,13],[-20,19],[-35,15]],1.34);
  trail([[-23,-14],[-7,-3],[-2,4],[12,10],[22,14],[29,23]],.88);
  for(let row=-2;row<=5;row++)for(let i=-6;i<9;i++){
    const x=i*4.95+(rnd()-.5)*1.9,z=row*5.4+5+rnd()*1.43;
    if(hypot((x-8)/24,(z+18)/15)<1||abs(z-5-.39*x)<2.98||abs(z-4+.78*x)<3.45||x< -24)continue;
    const y=ground(x,z)+.04,s=.75+rnd()*.64;
    const canvas=choose([0xd3a960,0xfcdaad,0xefdaa0,0xb9573d,0x8db1ab,0x7d8f84,0xe4ca94]);
    if(rnd()<.55){
      ring(x,y-.18,z,1.45*s,1.58*s,1.42*s,canvas,10);
      ring(x,y+1.38*s,z,1.62*s,1.74*s,.04,canvas,10);
      tri([x-s*.51,y,z+s*1.45],[x+s*.51,y,z+s*1.45],[x,y+1.47*s,z+s*1.45],0x453233);
      if(rnd()<.28)pennant(x,y+2.92*s,z,.94,0xcc4531);
    }else{
      box(x,y-.14,z,2.5*s,1.11*s,2.54*s,canvas);
      roof(x,y+.95*s,z,2.97*s,2.92*s,1.56*s,canvas,canvas);
      box(x,y,z+1.29*s,.78*s,1.15*s,.09,wood);
    }
    if(hypot(x+7,z-6)<13&&rnd()<.39){
      for(let j=0;j<6;j++)ring(x-1+rnd()*2,y+1.2,z-1+rnd()*2,.3+rnd()*.6,rnd()*2.82+1,0,j%2?0xff9e38:0xff5b23,5,-1);
    }
  }
  for(let i=0;i<70;i++){
    const x=-31+rnd()*11,z=-19+rnd()*24;
    pine(x,ground(x,z),z,3.4+rnd()*3.2);
  }
  mark('camp',-9,2,2,'Campsite',1,0,-27);
  mark('edge',11,2,13,'Edge of the tents',2,0,27);
  mark('wood',-29,4,-7,'World Cup woods',2,0,-25);
}
function estate(){
  const floorY=.89;
  box(0,.63,-2,29,.43,12.14,0xa9a28b);
  wing(0,1.08,-3.2,16.7,8.3,6.3,3.32,0xb7ae95,0x384953,3);
  for(const sign of [1,-1]){
    const x=sign*10;
    wing(x,1.06,-1,6.5,7.6,8.2,3.14,0xc1b698,slateDark,3);
    for(const side of [-1,1])turret(x+side*2.96,1,3.18,.74,7.78,2.64,9);
    for(const j of [-1,0,1])box(x+j*2,8.43,-1,.56,4.33,.75,0x84796b);
    for(let i=0;i<8;i++)pine(sign*15,ground(sign*15,-8+i*3.69),-8+i*3.69,4+1.48*rnd());
  }
  box(0,1,1.72,4.3,7.26,3.8,0xcdbd9e);
  roof(0,8.2,1.72,4.73,4.26,2.94,slateDark,stone,1.7);
  for(const sign of [-1,1])for(let i=1;i<=2;i++)
    ring(sign*(.66+i*.51),1.04,3.81,.19,4.8,.15,trim,10);
  box(0,5.8,3.82,4.7,.39,.8,trim);
  pane(0,1.08,3.65,1,0,2.36,4.09,wood);
  pane(0,6.25,3.65,1,0,1.07,1.82,0xffba5c,-1);
  for(let i=0;i<6;i++)box(0,.74,4.45+i*.34,5.11,.91-.14*i,.36,0xcabf9f);
  box(0,.81,15,3.7,.063,23,0xcabd97);
  for(const sign of [-1,1]){
    for(let i=0;i<3;i++){
      const cx=sign*8.38,cz=7.8+i*5.25;
      box(cx,.79,cz,11,.09,4.49,0x647b44);
      for(const side of [-1,1]){
        box(cx,.87,cz+side*2,10.53,.72,.53,0x234c32);
        box(cx+side*5.07,.87,cz,.47,.72,4,0x244b32);
        ring(cx+side*3.42,.91,cz,.94,2.38,.05,0x3c6c44,9);
      }
      patch(cx,.91,cz,1.67,1.26,0xbeb394);
      ring(cx,.93,cz,.86,.63,.92,0xb0b5a3,14);
      patch(cx,1.58,cz,.75,.75,0x57858b);
    }
    box(sign*12.55,.8,22,18.7,1.7,.69,0x888678);
    for(const x of [3,9,16,22]){
      box(x*sign,.65,22,1.18,3.87,1.27,0xb6ae98);
      ring(x*sign,4.52,22,.95,1.13,0,slate,4,1,Math.PI/4);
    }
    for(let i=0;i<11;i++)ring((.11+i*.26)*sign,.84,22,.056,2.9+.9*cos(i*.27),.048,0x27373b,5);
    for(const h of [1.24,3.1])box(sign*1.54,h,22,3.08,.12,.14,slateDark);
    for(let i=0;i<5;i++)deciduous(sign*(18+rnd()*3),.78,-9+i*6,5.9+rnd()*1.9);
  }
  mark('manor',-6.42,5.68,.09,'Sitting room',1,-56,-24);
  mark('gardens',8.38,1.63,13.05,'Gardens',2,66,-18);
  mark('gates',0,4,22,'Manor gates',2,-59,30);
}
function hangleton(){
  const y=8.09;
  wing(-12,y,-10,13.83,6.6,5.62,3.23,0xb1a288,0x594c45,2);
  for(const s of [-1,1])wing(-12+s*5.86,y,-7.85,3.73,6.85,4.32,2.36,0xa39279,0x534a45,2);
  box(-12,y,-6.85,1.82,3.4,.88,wood);
  trail([[-12,-6],[-13,-1],[-8,5],[-4,6],[3,7],[8,10]],.86);
  for(const s of [-1,1]){
    box(12,1.01,7+s*8,19,.91,.42,0x8a897d);
    box(12+s*9.5,1.01,7,.45,.86,16,0x8a897d);
  }
  wing(16,1.1,-2.74,8.1,4.2,4.44,2.78,0xa89f85,0x495461,1,true);
  box(11.8,1,-2.74,3.42,8,3.41,0xb5ae99);
  ring(11.8,9,-2.74,2.59,6.54,0,slateDark,4,1,Math.PI/4);
  for(let i=0;i<6;i++)for(let j=0;j<7;j++){
    const x=4.59+j*2.49,z=.98+i*2.46;
    if(hypot(x-11,z-7)<3.41)continue;
    const h=.82+rnd()*1.19;
    box(x,.91,z,.72,h,.35,0xa7a899);
    box(x,1.11,z+.68,.89,.29,1.67,0x818375);
    if(rnd()<.5)box(x,.99+h*.71,z,1.23,.2,.38,0xa7a899);
  }
  ring(11,1,7,1.33,.6,1.2,0x646860,8);
  ring(11,1.6,7,.54,3.49,.27,0x9c9c95,4);
  ring(8.5,1,9,.89,1.47,1.17,0x3a3a36,9);
  patch(8.5,2.49,9,.91,.91,0xffbb58,-1);
  mark('riddle',-12,14,-7,'Riddle House',1,0,-30);mark('grave',11,4.3,7,'Graveyard',1,0,30);
}
function weasleyHome(){
  const floorY=.84;
  for(const [x,y,z,w,h,d] of [[0,.86,0,10.4,3.49,5.34],[.49,4,0,5.54,3.43,4.44],[-.05,7.28,.23,4.71,3.51,4.48],[.91,10.53,.11,4.51,3.06,3.86],[-.6,13.39,.05,4.14,2.52,3.43]]){
    wing(x,y,z,w,h,d,h*.74,y<5?0xb46f49:0xdbc193,0x844731,1);
    box(x,y+.18,z,w+.18,.25,d+.16,wood);
    for(const side of [-1,1])box(x+w*.44*side,y,z+d/2,.15,h,.21,wood);
  }
  beam([-4.44,1,2],[-1.84,9.14,2],.13,wood);
  beam([4.63,1,2.23],[2.93,12.33,2.02],.13,wood);
  box(-1.15,15.3,0,.53,4.8,.7,0x994d35);
  box(1.66,11.94,-.55,.53,4.8,.7,0x994d35);
  box(-2,.87,2.78,1.44,2.68,.13,0x24665b);
  cottage(7,.85,-4,1.37,0x765543);
  trail([[-2,3],[-2,6],[1,8],[1,12],[-6,18]],.72);
  for(let j=0;j<4;j++){
    box(-9.88,.79,1+j*1.12,6.42,.16,.91,0x916445);
    for(let i=0;i<7;i++)ring(-12.6+i*.89,1,1+j*1.12,.42,.51,.36,j%2?0x899c42:0xc1752f,6);
  }
  for(let i=0;i<33;i++){
    const x=-16+i*1.03;
    if(abs(x-1)<1.67)continue;
    box(x,.73,11,.17,1.48,.17,wood);
    for(const h of [1.22,1.88])box(x,h,11,1.07,.13,.11,wood);
  }
  for(const x of [-11,-8,9,12])deciduous(x,.8,-8+rnd()*3,6.67);
  for(const x of [5.4,12.6])ring(x,.81,6,.08,3.93,.083,wood);
  beam([5.4,4.49,6],[12.6,4.49,6],.023,wood);
  for(let i=0;i<5;i++)box(6.37+i*1.27,3.07,6,.86,1.42,.07,choose([0xe8d6aa,0x8f4935,0x51627b]));
  mark('burrow',1.24,9,2.47,'The Burrow',1,57,-18);
}
function build(key){
  region=key;scene=areas[key];seed=1548931;count=0;markers=[];
  night=dark.matches||region==='village'||region==='cup'||region==='surrey';
  sky=night?[114,149,170]:[200,218,220];
  mesh=new Float32Array(2300000);
  terrain();grove();
  const builders={school:schoolGrounds,cup:worldCup,manor:estate,village:hangleton,home:weasleyHome,
    hogsmeade:winterVillage,london:londonStreets,surrey:privetDrive};
  builders[region]();
  geometry=mesh.subarray(0,count);
  shadow=new Float32Array(shadowN*shadowN).fill(-8);
  raster(geometry,shadowN,shadowN,shadow,null);upload();
}
