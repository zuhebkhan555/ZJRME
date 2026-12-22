import * as THREE from 'three'
THREE.ColorManagement.enabled=false
export function startScene(cv,{sceneT,designP,stepEls,hd,getLenis,reduce}){
const T=THREE;
const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
R.outputColorSpace=T.LinearSRGBColorSpace;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setClearColor(0x000000,0);
const S=new T.Scene();S.fog=null;
const C=new T.PerspectiveCamera(50,1,.1,200);
const mob=innerWidth<700;
const N=mob?5000:11000;

/* round sprite */
const sp=document.createElement('canvas');sp.width=sp.height=64;{const g=sp.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)}
const tex=new T.CanvasTexture(sp);

/* three target shapes for the same particles: peacock eye, globe, stardust */
const A=new Float32Array(N*3),B=new Float32Array(N*3),D=new Float32Array(N*3),P=new Float32Array(N*3),col=new Float32Array(N*3);
const cA=[new T.Color('#1d3fb8'),new T.Color('#0fa3a3'),new T.Color('#2fd0a0'),new T.Color('#c99a3e'),new T.Color('#9a6a1e')];
const tmp=new T.Color();
for(let i=0;i<N;i++){
  const u=Math.random();
  // peacock-feather eye: nested ellipses + barbs
  let x,y,z,c;
  if(u<.55){const ring=Math.floor(Math.random()*4);const rr=[.7,1.25,1.8,2.4][ring]*(0.85+Math.random()*.2);const a=Math.random()*Math.PI*2;
    x=Math.cos(a)*rr*.82;y=Math.sin(a)*rr*1.12+ring*.12;z=(Math.random()-.5)*.25;c=cA[ring].clone();
    if(Math.random()<.5){const f=Math.random();x*=f;y*=f;}
  }else{const s=(Math.random()-.5)*2;const len=2.6+Math.random()*2.6;const t=Math.random();
    const side=Math.random()<.5?-1:1;const yy=-5+(s+1)*5;x=side*t*len*.9*Math.cos(.5)+Math.sin(yy*.4)*.3;y=yy+t*len*.55-.6;z=(Math.random()-.5)*.6;
    if(Math.abs(x)<.06+Math.random()*.03)x*=.2;c=tmp.set(t<.5?'#1f8f7a':'#c99a3e').clone();
  }
  A.set([x,y*0.95,z],i*3);
  // globe (fibonacci)
  const k=i+.5,ph=Math.acos(1-2*k/N),th=Math.PI*(1+Math.sqrt(5))*k,r=3.1;
  B.set([r*Math.cos(th)*Math.sin(ph),r*Math.cos(ph),r*Math.sin(th)*Math.sin(ph)],i*3);
  // stardust ceiling above the hall
  D.set([(Math.random()-.5)*40,4+Math.random()*10,(Math.random()-.5)*40],i*3);
  col.set([c.r,c.g,c.b],i*3);
}
P.set(A);
const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(P,3));pg.setAttribute('color',new T.BufferAttribute(col,3));
const pm=new T.PointsMaterial({size:mob?.07:.055,map:tex,vertexColors:true,transparent:true,depthWrite:false,blending:T.NormalBlending,opacity:.85});
const pts=new T.Points(pg,pm);S.add(pts);

/* globe arcs from India */
const arcs=new T.Group();S.add(arcs);
const ll=(la,lo,r)=>{const p=(90-la)*Math.PI/180,t=(lo+180)*Math.PI/180;return new T.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t))};
const home=ll(12.97,77.59,3.1);
const dest=[[25.2,55.3],[51.5,-.1],[1.35,103.8],[40.7,-74],[35.7,139.7],[48.9,2.35],[-33.9,151.2],[-1.3,36.8],[55.7,37.6],[-23.5,-46.6],[13.7,100.5],[52.5,13.4]];
const arcM=[];
dest.forEach(([a,b],i)=>{const e=ll(a,b,3.1);const m=home.clone().add(e).multiplyScalar(.5);m.setLength(3.1+home.distanceTo(e)*.45);
  const cu=new T.QuadraticBezierCurve3(home,m,e);const g=new T.BufferGeometry().setFromPoints(cu.getPoints(64));
  const mat=new T.LineBasicMaterial({color:i%2?0xe8c46a:0x2fd0c0,transparent:true,opacity:0});arcM.push(mat);
  const l=new T.Line(g,mat);l.userData.d=i*.07;arcs.add(l);
  const dot=new T.Mesh(new T.SphereGeometry(.05,10,10),new T.MeshBasicMaterial({color:0xf3d48a,transparent:true,opacity:0}));dot.position.copy(e);arcs.add(dot);arcM.push(dot.material)});
const hm=new T.Mesh(new T.SphereGeometry(.09,16,16),new T.MeshBasicMaterial({color:0xf3d48a,transparent:true,opacity:0}));hm.position.copy(home);arcs.add(hm);arcM.push(hm.material);

/* expo hall that builds itself */
const hall=new T.Group();S.add(hall);hall.position.y=-2.2;
S.add(new T.AmbientLight(0x6688aa,.55*Math.PI));
const kl=new T.DirectionalLight(0xffe2a8,1.1*Math.PI);kl.position.set(6,10,6);S.add(kl);
const floor=new T.Mesh(new T.PlaneGeometry(30,22),new T.MeshStandardMaterial({color:0x07202a,roughness:.55,metalness:.3,transparent:true,opacity:0}));floor.rotation.x=-Math.PI/2;hall.add(floor);
const grid=new T.GridHelper(30,30,0xd9b25c,0x1d4a55);grid.material.transparent=true;grid.material.opacity=0;grid.position.y=.01;hall.add(grid);
const hallMats=[floor.material,grid.material];
const booths=[];
const bm=(c)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.4,metalness:.2,transparent:true,opacity:0});hallMats.push(m);return m};
const edgeM=new T.LineBasicMaterial({color:0xf3d48a,transparent:true,opacity:0});hallMats.push(edgeM);
const palette=[0x0f8f8f,0x1f4fa0,0xd9b25c,0x15706a,0x2b6fd6,0xe8e1cf];
let n=0;
for(let r=0;r<3;r++)for(let c=0;c<6;c++){
  if(r===1&&(c===2||c===3))continue;
  const w=2.1,d=1.7,h=.9+((r*7+c*3)%4)*.35;
  const g=new T.Group();g.position.set(-6.5+c*2.6,0,-1+r*3.1);
  const box=new T.Mesh(new T.BoxGeometry(w,h,d),bm(palette[n%palette.length]));box.position.y=h/2;g.add(box);
  const e=new T.LineSegments(new T.EdgesGeometry(box.geometry),edgeM);e.position.y=h/2;g.add(e);
  const sign=new T.Mesh(new T.BoxGeometry(w*.9,.28,.05),bm(0xf3d48a));sign.position.set(0,h+.35,0);g.add(sign);
  g.scale.set(1,.001,1);g.userData.o=n;hall.add(g);booths.push(g);n++;
}
// central pavilion dome
const dome=new T.Group();dome.position.set(0,0,2.1);hall.add(dome);
const dm=new T.Mesh(new T.SphereGeometry(1.25,40,20,0,Math.PI*2,0,Math.PI/2),bm(0xe8c46a));dm.position.y=.9;dome.add(dm);
const db=new T.Mesh(new T.CylinderGeometry(1.35,1.45,.9,40),bm(0xf4efe3));db.position.y=.45;dome.add(db);
const fin=new T.Mesh(new T.ConeGeometry(.12,.6,12),bm(0xf3d48a));fin.position.y=2.4;dome.add(fin);
dome.scale.setScalar(.001);
// stage + LED wall
const stage=new T.Group();stage.position.set(0,0,-6.2);hall.add(stage);
const deck=new T.Mesh(new T.BoxGeometry(11,.6,3),bm(0x0b2a36));deck.position.y=.3;stage.add(deck);
const lip=new T.Mesh(new T.BoxGeometry(11,.08,.08),bm(0xf3d48a));lip.position.set(0,.62,1.5);stage.add(lip);
const ledC=document.createElement('canvas');ledC.width=1024;ledC.height=384;
{const g=ledC.getContext('2d');const gr=g.createLinearGradient(0,0,1024,384);gr.addColorStop(0,'#0c2f8a');gr.addColorStop(.5,'#0d8c8c');gr.addColorStop(1,'#c99a3e');g.fillStyle=gr;g.fillRect(0,0,1024,384);
 g.fillStyle='rgba(255,255,255,.95)';g.font='72px Georgia,serif';g.textAlign='center';g.fillText('MIRAYA EVENTS',512,180);g.font='34px Georgia,serif';g.fillStyle='rgba(255,240,200,.9)';g.fillText('Grand events · Priceless memories',512,250)}
const led=new T.Mesh(new T.PlaneGeometry(9,3.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(ledC),transparent:true,opacity:0}));led.position.set(0,2.6,-1);stage.add(led);hallMats.push(led.material);
const truss=new T.Mesh(new T.BoxGeometry(11.5,.18,.18),bm(0x9aa7ad));truss.position.set(0,4.7,.4);stage.add(truss);
[-5.6,5.6].forEach(x=>{const p=new T.Mesh(new T.BoxGeometry(.18,4.7,.18),bm(0x9aa7ad));p.position.set(x,2.35,.4);stage.add(p)});
// light beams
const beams=[];
[-4,-2,0,2,4].forEach((x,i)=>{const m=new T.MeshBasicMaterial({color:i%2?0x2fd0c0:0xf3d48a,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
  const b=new T.Mesh(new T.ConeGeometry(1.1,4.6,24,1,true),m);b.position.set(x,2.4,1.2);stage.add(b);beams.push(b)});
stage.scale.set(1,.001,1);

/* camera keyframes along scene t */
const K=[
 {p:[0,0,9],l:[0,0,0]},          // 0 feather
 {p:[1.5,.6,8.2],l:[1.6,0,0]},     // 1 globe (shifted right of text)
 {p:[-.5,1.2,8.6],l:[0,0,0]},     // 1.6 globe wide
 {p:[3,6.5,13],l:[2.2,-1.5,0]},   // 2 hall top-down
 {p:[-6,2.2,9.5],l:[-1,0,-2]},    // 3 hall low sweep
 {p:[0,.4,9.5],l:[0,0,0]}];       // 4 feather again
const KT=[0,1,1.6,2,3,4.2];
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2,cl=v=>Math.max(0,Math.min(1,v));
function camAt(t){let i=0;while(i<KT.length-2&&t>KT[i+1])i++;const f=ease(cl((t-KT[i])/(KT[i+1]-KT[i])));const a=K[i],b=K[i+1];
  return{p:a.p.map((v,j)=>lerp(v,b.p[j],f)),l:a.l.map((v,j)=>lerp(v,b.l[j],f))}}

let st=0,tgt=0,mx=0,my=0;
const pm_=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('pointermove',pm_,{passive:true});
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;C.fov=w<700?62:50;C.updateProjectionMatrix()}
size();addEventListener('resize',size);let raf=0,alive=true;
const look=new T.Vector3();
const clock=new T.Clock();
function frame(now){
  const lenis=getLenis();if(lenis)lenis.raf(now);
  const dt=Math.min(.05,clock.getDelta()),time=clock.elapsedTime;
  tgt=sceneT();st+=(tgt-st)*Math.min(1,dt*4);
  hd&&hd.classList.toggle('solid',scrollY>40);
  const dp=designP();stepEls().forEach((el,i)=>el.classList.toggle('on',dp>i*.22));

  // particle morph weights
  const wG=cl(1-Math.abs(st-1.3)/.7),wD=cl((st-1.7)/.4)*cl((3.8-st)/.5),wA=Math.max(0,1-wG-wD);
  const tot=wA+wG+wD||1;
  for(let i=0;i<N*3;i++)P[i]=(A[i]*wA+B[i]*wG+D[i]*wD)/tot;
  pg.attributes.position.needsUpdate=true;
  pts.rotation.y=wG>.3?time*.12:Math.sin(time*.25)*.25*wA+time*.02*wD;
  pts.rotation.z=Math.sin(time*.3)*.04*wA;
  pm.size=(mob?.07:.055)*(1+wD*.6);
  arcs.rotation.y=pts.rotation.y;
  arcM.forEach(m=>m.opacity=wG*.9);
  arcs.children.forEach(l=>{if(l.isLine){const k=cl((wG*1.4-l.userData.d)*1.4);l.geometry.setDrawRange(0,Math.floor(65*k))}});

  // hall build-up
  const hb=cl((st-1.65)/.75),hv=cl((st-1.6)/.3)*cl((3.9-st)/.4);
  hallMats.forEach(m=>m.opacity=m===grid.material?hv*.45:m===edgeM?hv*.8:hv*(m===floor.material?.9:1));
  booths.forEach(g=>{const s=ease(cl(hb*1.6-g.userData.o*.04));g.scale.y=Math.max(.001,s)});
  stage.scale.y=Math.max(.001,ease(cl(hb*1.5-.25)));
  dome.scale.setScalar(Math.max(.001,ease(cl(hb*1.4-.4))));
  const bv=cl((st-2.4)/.5)*hv;beams.forEach((b,i)=>{b.material.opacity=bv*.16;b.rotation.z=Math.sin(time*.7+i)*.28});
  hall.visible=false;
  const calm=cl((st-1.65)/.25);cv.style.opacity=String(1-calm*.88);
  hall.rotation.y=Math.sin(time*.1)*.05;

  const k=camAt(st);
  C.position.set(k.p[0]+mx*.8,k.p[1]-my*.5,k.p[2]);
  look.set(k.l[0],k.l[1],k.l[2]);C.lookAt(look);
  R.render(S,C);
  if(alive)raf=requestAnimationFrame(frame);
}
raf=requestAnimationFrame(frame);
return()=>{alive=false;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',pm_);R.dispose()}
}
