'use strict';

// The tree stands on the low rise beyond the pumpkin patch. Its tunnel opens
// between the roots, just below the knot that stops the branches moving.
function thirdYearGrounds(){
  const x=34,y=3.75,z=8,bark=0x664c34;
  patch(x,y+.16,z,6.3,4.65,0x877645);
  ring(x,y+.12,z,1.83,2.3,1.12,bark,9);
  ring(x,y+2.39,z,1.12,2.56,1.55,0x6b513a,9);
  box(x,y+.17,z+1.52,1.1,1.25,.42,0x201d15);
  beam([x,y+2.21,z+1],[x,y+2.21,z+1.51],.35,0xb4955a,8);
  for(let i=0;i<10;i++){
    const a=TAU*i/10+.32;
    const pt=(r,h,turn=0)=>[x+cos(a+turn)*r,y+h,z+sin(a+turn)*r];
    if(i!==2)beam(pt(1,1.32),pt(3.7,.13,.18),.33,bark);
    const joint=pt(2.7,4.9+rnd()*1.3,.19),elbow=pt(4+rnd()*1.7,5.7+rnd()*1.74,-.12);
    beam(pt(.78,3.7),joint,.6,bark);
    beam(joint,elbow,.4,bark);
    for(const s of [-1,1]){
      const end=pt(5+rnd()*1.7,6.4+rnd()*2.8,s*.2);
      beam(elbow,end,.22,bark);
      beam(end,[end[0]+s*.41,end[1]+.84,end[2]-.21],.12,wood);
      for(let k=0;k<3;k++){
        const dx=(k-1)*.45,drop=1.15+rnd()*2.64;
        beam([end[0],end[1],end[2]],[end[0]+dx,end[1]-drop,end[2]+s*.38],.097,choose([0x65763b,0x8a883c,0x576633]));
      }
    }
  }
  mark('willow',x,y+6,z,'Whomping Willow',1,2,33);
  mark('lake',-4,0,25,'Black Lake',2,0,23);
  // A low fence around Hagrid’s lesson paddock.
  for(let i=0;i<14;i++){
    const post=n=>[24+5*cos(n*.37),0,-12+3.6*sin(n*.37)];
    const a=post(i),b=post(i+1);
    a[1]=ground(a[0],a[2]);b[1]=ground(b[0],b[2]);
    ring(a[0],a[1]-.3,a[2],.095,1.76,.09,wood,6);
    for(const h of [.52,1.18])beam([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.07,wood);
  }
}

function streetLamp(x,z){
  ring(x,.8,z,.13,3.1,.077,slateDark,6);
  ring(x,3.88,z,.24,.59,.36,0xffd587,5,-1);
  ring(x,4.46,z,.42,.39,.04,slateDark,5);
}

// Shopfronts face the lane from both sides. Facades have recessed doors,
// projecting display windows, striped canvas awnings and hanging signs.
function shop(x,z,w,h,front,wallTone,paint,snow=false){
  const d=4.5,f=z+front*d*.5;
  box(x,.76,z,w,h,d,wallTone);
  roof(x,.76+h,z,w+.34,d+.49,2.3,snow?0xe2edec:slate,wallTone);
  box(x+w*.27,h+1.4,z-.45,.78,2.36,.8,0x894b36);
  box(x+w*.27,h+3.65,z-.45,1,.29,1,snow?0xe8efed:trim);
  for(const side of [-1,1]){
    const plane=z+side*2.29;
    for(let u=0;u<3;u++){
      const px=x+(u-1)*w*.29;
      for(let row=4.7;row<h-.4;row+=2.45){
        box(px,row,plane,w*.16,1.23,.09,slateDark);
        box(px,row+.14,plane+side*.06,w*.12,.96,.09,0xfccc86,-1);
        box(px,row+.14,plane+side*.12,.063,.96,.08,wood);
        box(px,row+.63,plane+side*.12,w*.13,.07,.08,wood);
      }
    }
  }
  box(x,.84,f,w+.12,3.13,.33,paint);
  box(x,.85,f+front*.2,1.21,2.7,.13,wood);
  for(const s of [-1,1]){
    const cx=x+s*w*.28;
    box(cx,1.31,f+front*.2,w*.32,1.8,.47,0xf5bd72,-1);
    box(cx,1.12,f+front*.23,w*.35,.24,.58,paint);
    for(let j=-1;j<=1;j++)box(cx+j*w*.13,1.32,f+front*.46,.075,1.82,.08,paint);
  }
  for(let i=0;i<11;i++){
    const l=x+w*(i/11-.5),r=l+w/11;
    quad([l,3.68,f],[r,3.68,f],[r,3.06,f+front*1.06],[l,3.06,f+front*1.06],i%2===0?paint:trim);
  }
  const sx=x-.38*w;
  beam([sx,4.39,f],[sx,4.39,f+front*1.76],.074,slateDark);
  box(sx,3.48,f+front*1.2,.18,.83,.88,gold);
}

function winterVillage(){
  const snow=0xe5eff0;
  trail([[-39,1],[-15,2],[-3,.5],[7,1.3],[17,-1],[35,0]],1.86,0xb4a18a);
  trail([[2,1],[6,-6],[10,-9],[16,-10],[20,-13]],.65,0xb1a59a);
  for(const x of [-18.5,9.4,15.7]){
    shop(x,8.6,5.6,5.12+rnd()*1.9,-1,choose([0xac9076,0xb99c79,0x91715a]),choose([0xaf5947,0x2c585d,0x463949]),true);
  }
  trail([[-6,1],[-5,9],[1,18]],1.14,0xc7bca4);
  for(const x of [-11.6,-9.2,2.3,4.6])pine(x,ground(x,8.6),8.6,3.25+rnd()*1.96);
  for(const [x,w,h,t] of [[-17.1,5,6.7,0x4c5958],[-10.8,6.3,7.6,0x41896c],[-3.4,7.4,9.75,0x813a2c]]){
    shop(x,-4.6,w,h,1,0xb49677,t,true);
  }
  // Honeydukes has a pair of striped sugar sticks by its door.
  for(const dx of [-1,1])for(let k=0;k<8;k++)ring(-10.8+dx,1+k*.28,-1.72,.13,.28,.13,k%2?0xc03147:snow,7);
  for(const xx of [-4.42,-3.4,-2.38]){
    beam([xx,5.33,-2.1],[xx+.3,7.1,-2.1],.09,gold);
    ring(xx,5.16,-2.1,.35,.63,.09,wood,6);
  }
  for(let i=0;i<13;i++){
    const x=-20+i%7*5.7,z=i<7?14:-13;
    if((z<0&&x>4)||(z>0&&x>-7&&x<5))continue;
    cottage(x,ground(x,z)+.16,z,1.05+rnd()*.5,snow);
  }
  for(const x of [-14.3,-7.2,1.3,9.8,16.5])streetLamp(x,3.67);
  // A lopsided, boarded-up house beyond the last row of shops.
  const x=20,z=-13,y=ground(x,z);
  for(let floor=0;floor<2;floor++){
    const xx=x+floor*.47,yy=y+floor*3.54;
    box(xx,yy-.16,z,7.1,3.75,5.9,0x604835);
    for(let i=0;i<9;i++)box(xx,yy+i*.4,z,7.19,.35,5.99,i%3?0x806853:0x897056);
    for(const side of [-1,1])for(const dx of [-1.95,1.95]){
      const f=z+side*3.06;
      box(xx+dx,yy+.69,f,1.35,1.96,.1,0x2b2a26);
      for(const s of [-1,1])beam([xx+dx-.91,yy+1.42+s*.82,f+side*.12],[xx+dx+.91,yy+1.42-s*.82,f+side*.12],.156,wood,4);
    }
  }
  roof(x+.47,y+7.14,z,7.92,6.81,3.42,0x3f4450,wood);
  box(x+2.33,y+7.41,z+.78,.96,3.51,.85,0x6a4b3e);
  box(x,y,z+3.12,1.28,2.57,.17,0x38291e);
  for(let j=-5;j<=5;j++){
    const a=x+j*1.1,b=z+5.2;
    ring(a,ground(a,b)-.41,b,.1,2.18,.05,wood,5);
    if(j<5)beam([a,ground(a,b)+1,b],[a+1.1,ground(a+1.1,b)+1,b],.09,wood);
  }
  mark('shack',20,16,-13,'Shrieking Shack',1,0,-27);
  mark('honeydukes',-10.8,7.35,-2.3,'Honeydukes',2,-65,3);
  mark('broomsticks',-3.4,11.7,-4.6,'Three Broomsticks',2,8,-32);
  mark('village',-3,1.12,3,'Hogsmeade',1,5,32);
}

// Window bays and front gardens on a suburban street at night.
function privetDrive(){
  box(0,.8,3,86,.08,8,0x464e5a);
  for(const z of [-1.68,7.68])box(0,.87,z,84,.13,1.34,0xbfb9ad);
  for(let i=-40;i<=40;i+=4)box(i,.9,3,2.1,.025,.11,trim);
  for(let i=-4;i<=4;i++){
    const x=i*9.3-4;
    for(const z of [-9,15,-24,30]){
      const front=z===15||z===30?-1:1,f=z+2.48*front;
      const brick=choose([0xa6684a,0xad7561,0xbb8667]);
      box(x,.76,z,6.08,5.34,5,brick);
      roof(x,6.1,z,6.62,5.52,2.37,choose([0x6d4644,0x704838,slate]),brick,.71);
      box(x+2.12,6.4,z,.73,2.77,.7,brick);
      for(const xx of [-1.55,1.42])for(const y of [1.74,4.27])for(const s of [-1,1]){
        const zz=z+2.52*s;
        box(x+xx,y,zz,1.67,1.28,.11,trim);
        box(x+xx,y+.08,zz+.06*s,1.5,1.1,.11,0xffc067,rnd()<.54?-1:.26);
        box(x+xx,y,zz+.13*s,.088,1.24,.08,trim);
      }
      box(x,.8,f+front*.12,1,2.19,.19,i%2?0x244441:0x5d2526);
      box(x,3.04,f+front*.31,1.56,.21,.98,trim);
      box(x,.86,z+front*4.6,1.11,.1,4.2,0xbab3a6);
      box(x+3.91,.81,z,1.83,2.55,4.5,0xb89578);
      box(x+3.91,.81,z+front*2.29,1.65,2.18,.1,0xc6c5c0);
      for(const dx of [-1.92,1.92])box(x+dx,.83,z+front*5.69,2.6,.92,.61,0x285338);
      deciduous(x-3.61,.85,z+front*4.25,3.6+rnd()*1.8);
    }
    if(i%2===0)streetLamp(x+3.32,-1.82);
  }
  const x=7,z=1.14,purple=0x7641a8;
  box(x,1.29,z,7.98,6.53,2.69,purple);
  for(const y of [1.53,3.63,5.73]){
    for(const side of [-1,1]){
      for(let j=-3;j<=3;j++)box(x+j*1.057,y+.59,z+1.364*side,.88,1.11,.09,0xffc572,-1);
      box(x,y+.15,z+1.384*side,8.01,.13,.085,gold);
      box(x+4*side,y+.59,z,.12,1.13,2.19,0x49596a);
    }
  }
  box(x,7.82,z,8.11,.29,2.78,0x422d5b);
  for(const side of [-1,1]){
    for(const dx of [-2.68,2.68]){
      const at=[x+dx,1.62,z+side*1.22];
      beam(at,[at[0],at[1],at[2]+side*.37],.74,0x242630,14);
      beam(at,[at[0],at[1],at[2]+side*.44],.36,0xaa997e,10);
    }
    box(x+4.04,1.62,z+.79*side,.15,.46,.46,0xffdb86,-1);
  }
  mark('privet',-4,6.67,-9,'Privet Drive',1,-18,-26);
  mark('bus',7,7.69,1.14,'Knight Bus',1,42,-24);
}

function londonStreets(){
  // A compressed street plan keeps the station and shopping district in one view.
  const road=0x6b7075,kerb=0xb7ab98;
  box(0,.83,3.5,98,.08,9,road);
  box(0,.85,-10.5,90,.14,5,kerb);
  for(const z of [-1,8])box(0,.93,z,90,.15,1.32,kerb);
  for(let j=-44;j<44;j+=5)box(j,.934,3.5,2.62,.04,.11,trim);
  for(let i=-6;i<=6;i++){
    const x=i*6.28-2;
    for(const z of [-16.2,-4.27]){
      if(z===-4.27&&i===0)continue;
      const colour=choose([0x9e5a44,0x96785d,0xa79676,0xb77b57,0x786558]);
      const sign=choose([0x36504b,0x287268,0x5c3647,0x354355,0x793d34]);
      shop(x,z,6.15,5.89+floor(rnd()*3)*2.48,z===-4.27?-1:1,colour,sign);
    }
    if(i%2)streetLamp(x,-.7);
  }
  shop(-8.28,-4.26,6.11,8.36,1,0x55493f,0x20282b);
  // A break in the brickwork behind the pub.
  archway(-2,.85,-4.3,6.19,5.47,1.5,1,false,0xa05b45);
  for(let i=-5;i<=5;i++){
    box(-2+i*7, .8,-26,6.89,7+6*rnd(),9,choose([0x965942,0x867261,0x937661]));
  }
  // Two arched station sheds and a square brick clock tower.
  for(const x of [5,18]){
    const brick=0xa86748;
    box(x,.8,13.15,12.96,7.64,8.04,brick);
    for(const dz of [-1,1]){
      const z=13.15+4.06*dz;
      for(let j=-9;j<=9;j++){
        const h=2.35+4.3*sqrt(1-(j/9.56)**2);
        box(x+j*.57,.95,z,.53,h,.14,0x304555);
        box(x+j*.57,.95+h,z,.64,.45,.21,stone);
      }
      for(const y of [2.1,3.3])box(x,y,z+dz*.1,11.02,.12,.14,slate);
    }
    roof(x,8.44,13.15,13.02,8.58,1.38,slate);
  }
  box(11.47,.82,12.94,3.1,12.72,5.05,0xaa6649);
  for(const y of [7.81,10.24,13.49])box(11.47,y,12.94,3.44,.33,5.26,trim);
  roof(11.47,13.78,12.94,3.79,5.49,2.1,slate,stone,1.84);
  for(const side of [-1,1]){
    const z=12.94+side*2.63;
    beam([11.47,11.87,z],[11.47,11.87,z+side*.13],1.11,trim,18);
    for(const dx of [0,.67])beam([11.47,11.87,z+side*.15],[11.47+dx,dx?11.55:12.75,z+side*.15],.075,slateDark);
  }
  box(0,.85,19.02,94,.86,3.19,kerb);
  for(let j=-45;j<45;j+=.83)box(j,.9,22.6,.29,.18,2.4,wood);
  for(const dz of [-.79,.79])box(0,1.08,22.6+dz,96,.14,.17,slateDark);
  const red=0xa22b2a,iron=0x252833;
  for(const x of [-7.9,1.28,10.46,19.64,28.82]){
    box(x,1.76,22.6,8.92,2.6,2.56,red);
    box(x,4.36,22.6,9.04,.29,2.77,iron);
    for(const side of [-1,1])for(let i=-3;i<=3;i++){
      box(x+i*1.19,2.68,22.6+side*1.31,.88,1.07,.085,0xf8ce83,-1);
    }
    for(const dx of [-3.24,3.24])beam([x+dx,1.69,21.55],[x+dx,1.69,23.65],.55,iron,12);
  }
  beam([-21.91,3.32,22.6],[-14.12,3.32,22.6],1.16,red,14);
  beam([-22.55,3.32,22.6],[-20.59,3.32,22.6],1.22,iron,16);
  box(-17.72,2.04,22.6,10.4,.35,2.86,red);
  box(-13.89,2.13,22.6,2.66,2.51,2.6,red);
  box(-13.89,4.64,22.6,2.84,.29,2.87,iron);
  ring(-21.61,4.36,22.6,.41,1.33,.61,iron,10);
  for(let i=0;i<4;i++){
    const x=-21.62+i*2.19;
    beam([x,2.03,21.28],[x,2.03,23.94],.89,iron,16);
    beam([x,2.03,21.25],[x,2.03,23.97],.62,red,16);
  }
  for(const z of [21.19,24.01])beam([-21.62,1.89,z],[-15.05,1.89,z],.105,trim);
  mark('leaky',-8.27,8.52,-2,'Leaky Cauldron',1,-50,23);
  mark('alley',-3,3.14,-10.84,'Diagon Alley',1,-40,-52);
  mark('kings',11.47,12.82,13,'King’s Cross',1,63,-21);
  mark('train',-18,4.52,22.6,'Hogwarts Express',1,-4,-31);
}
