import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';
const $=id=>document.getElementById(id),canvas=$('world');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x91a7ad);scene.fog=new THREE.Fog(0x91a7ad,48,155);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,130);camera.position.set(0,6.1,10.8);
// Graphics are permanently locked to the Super Smooth profile. No quality selector or user override is exposed.
const GRAPHICS={pixelRatio:1.5,shadows:true,shadowMap:THREE.PCFSoftShadowMap,toneMapping:THREE.ACESFilmicToneMapping,exposure:1.05};
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,GRAPHICS.pixelRatio));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=GRAPHICS.shadows;renderer.shadowMap.type=GRAPHICS.shadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=GRAPHICS.toneMapping;renderer.toneMappingExposure=GRAPHICS.exposure;renderer.setClearColor(0x91a7ad);
scene.add(new THREE.HemisphereLight(0xc5d4d6,0x202a24,1.15));const sun=new THREE.DirectionalLight(0xffe0b2,2.0);sun.position.set(-14,28,12);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-18;sun.shadow.camera.right=18;sun.shadow.camera.top=28;sun.shadow.camera.bottom=-18;scene.add(sun);
const mat=(c,r=.9,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function stoneTexture(){
  const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');
  x.fillStyle='#77766d';x.fillRect(0,0,256,256);
  for(let i=0;i<5200;i++){const v=75+Math.random()*95;x.fillStyle='rgba('+v+','+v+','+(v-5)+','+(Math.random()*.22)+')';const s=Math.random()*3+1;x.fillRect(Math.random()*256,Math.random()*256,s,s)}
  for(let y=0;y<256;y+=64){x.strokeStyle='rgba(25,25,22,.28)';x.lineWidth=2;x.beginPath();x.moveTo(0,y);x.lineTo(256,y);x.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function barkTexture(){const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle='#39271b';x.fillRect(0,0,128,256);for(let i=0;i<90;i++){x.strokeStyle=i%2?'#59402b':'#241a14';x.lineWidth=Math.random()*3+1;x.beginPath();x.moveTo(Math.random()*128,0);x.lineTo(Math.random()*128,256);x.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const stoneMap=stoneTexture(),barkMap=barkTexture();
const mats={ground:mat(0x17231c),path:mat(0x493b2c),stone:new THREE.MeshStandardMaterial({color:0xb1aa96,map:stoneMap,roughness:.96}),dark:mat(0x34342f),bark:new THREE.MeshStandardMaterial({color:0x8b6947,map:barkMap,roughness:1}),leaf:mat(0x183626,1),leaf2:mat(0x304a30,1),leaf3:mat(0x405b35,1),gold:mat(0xb78a43,.42,.35),hero:mat(0x303d35),skin:mat(0x79553d),cloth:mat(0x202522),monster:mat(0x18271e),bridgeWood:mat(0x49301f,.88),bridgeEdge:mat(0x776b57,.9),iron:mat(0x292e2d,.38,.78),rope:mat(0x6a5135),rock:mat(0x55564f),moss:mat(0x354b32),eye:new THREE.MeshBasicMaterial({color:0xffb34d})};
const boxGeo=new THREE.BoxGeometry(1,1,1),sphereGeo=new THREE.SphereGeometry(1,16,12);
function mesh(parent,geo,material,pos,scale,shadow=true){const o=new THREE.Mesh(geo,material);o.position.set(...pos);o.scale.set(...scale);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
function block(parent,material,x,y,z,sx,sy,sz){return mesh(parent,boxGeo,material,[x,y,z],[sx,sy,sz])}
// Misty Himalayan valley: layered ridgelines sit far below the bridge, never beside the running lane.
scene.background=new THREE.Color(0x91a9aa);scene.fog=new THREE.FogExp2(0x91a9aa,.009);
const canyon=mesh(scene,new THREE.PlaneGeometry(320,320),mats.ground,[0,-39,-58],[1,1,1],false);canyon.rotation.x=-Math.PI/2;
for(let layer=0;layer<3;layer++)for(let i=0;i<18;i++){const side=i%2?1:-1,h=25+Math.random()*34,w=10+Math.random()*12;const peak=mesh(scene,new THREE.ConeGeometry(w,h,7),mat(layer===0?0x4c5d56:layer===1?0x60736b:0x788a80,1),[side*(23+layer*18+Math.random()*12),-25+h*.38,-i*19-18-layer*9],[1,1,1],false);peak.rotation.z=(Math.random()-.5)*.12}
const road=new THREE.Group();scene.add(road);
const lanes=[-2.25,0,2.25],segments=[];
function tree(parent,x,z,s=1){
  const g=new THREE.Group();g.position.set(x,-2.1,z);g.scale.setScalar(s);parent.add(g);
  mesh(g,new THREE.CylinderGeometry(.18,.42,5.4,8),mats.bark,[0,2.7,0],[1,1,1]);
  for(let k=0;k<4;k++){const y=3.2+k*.78,r=1.75-k*.28;const crown=mesh(g,new THREE.ConeGeometry(r,2.5,7),k%2?mats.leaf:mats.leaf2,[0,y,0],[1,1,1],false);crown.rotation.y=k*.55}
  for(let k=0;k<3;k++)mesh(g,new THREE.ConeGeometry(.42,.8,6),mats.moss,[(k-1)*.25,.25,.15],[1,1,1],false);
}
function boulder(parent,x,y,z,s){const b=mesh(parent,new THREE.DodecahedronGeometry(1,1),mats.rock,[x,y,z],[s*1.2,s*.8,s],false);b.rotation.set(Math.random(),Math.random(),Math.random());}
function temple(parent){
  const g=new THREE.Group();g.position.set(0,.02,-12);parent.add(g);
  block(g,mats.dark,0,.22,0,6.8,.35,4.5);block(g,mats.stone,0,1.05,0,6.2,1.45,3.9);
  block(g,mats.dark,0,1.0,-2.02,2.25,1.75,.16);
  for(const x of [-2.45,2.45]){const col=mesh(g,new THREE.CylinderGeometry(.24,.34,2.9,12),mats.stone,[x,1.55,-1.55],[1,1,1]);col.rotation.z=.015}
  for(let tier=0;tier<5;tier++){const roof=mesh(g,new THREE.CylinderGeometry(3.15-tier*.43,3.55-tier*.43,.34,4),tier%2?mats.dark:mats.stone,[0,2.0+tier*.34,-.85],[1,1,1]);roof.rotation.y=Math.PI/4}
  for(let x of [-2.7,2.7]){mesh(g,new THREE.CylinderGeometry(.07,.12,1.2,8),mats.gold,[x,3.2,-.8],[1,1,1],false)}
}
function segment(z,i){
  const g=new THREE.Group();g.position.z=z;road.add(g);
  // Wide ancient stone causeway with separate worn flagstones and a heavy underside.
  block(g,mats.dark,0,-.32,-12,7.85,.62,27);
  block(g,mats.stone,0,-.015,-12,7.55,.16,26.8);
  for(let n=0;n<21;n++)for(let l=0;l<5;l++){const x=-3.05+l*1.52;const tile=block(g,(n+l)%7===0?mats.bridgeEdge:mats.stone,x,.095,-n*1.25-.65,1.46,.12,1.19);tile.rotation.y=((n+l)%2)*.012}
  // Carved parapets, regularly spaced stone pillars, and warm old-gold lanterns.
  for(const side of [-1,1]){
    block(g,mats.bridgeEdge,side*3.82,.68,-12,.42,1.35,27);
    block(g,mats.stone,side*3.82,1.39,-12,.48,.22,27);
    for(let n=0;n<6;n++){
      const zz=-n*4.35-1.3;
      block(g,mats.dark,side*3.82,.86,zz,.52,1.7,.72);
      block(g,mats.stone,side*3.82,1.78,zz,.72,.22,.9);
      block(g,mats.dark,side*3.82,1.94,zz,.32,.14,.42);
      const lamp=mesh(g,new THREE.BoxGeometry(.28,.4,.28),mats.gold,[side*3.82,2.15,zz],[1,1,1],false);
      mesh(g,new THREE.SphereGeometry(.12,8,8),new THREE.MeshBasicMaterial({color:0xffc66b}),[side*3.82,2.2,zz],[1,1,1],false);
    }
    // Heavy stone ribs and piers visibly support the bridge above the canyon.
    for(const zz of [-5,-17]){block(g,mats.dark,side*3.35,-2.1,zz,.62,4.2,.8);block(g,mats.stone,side*3.35,-4.15,zz,.95,.42,1.2)}
    const archCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(side*3.7,-.55,-2),new THREE.Vector3(side*3.7,-2.5,-6),new THREE.Vector3(side*3.7,-3.2,-12),new THREE.Vector3(side*3.7,-2.5,-18),new THREE.Vector3(side*3.7,-.55,-22)]);
    mesh(g,new THREE.TubeGeometry(archCurve,24,.22,7,false),mats.bridgeEdge,[0,0,0],[1,1,1],false);
    // Forest grows down the canyon slopes, not as floating trees at bridge height.
    for(let n=0;n<3;n++){const tx=side*(9+n*2.8+Math.random()*1.4),tz=-n*8-3;tree(g,tx,tz,.8+Math.random()*.35);if(n%2===0)boulder(g,tx+side*1.5,-1.5,tz-2,1.1)}
  }
  for(let n=0;n<5;n++){const x=(Math.random()-.5)*5.8;boulder(g,x,-1.4,-n*5-2,.55+Math.random()*.55)}
  if(i%3===0)temple(g);
  return g;
}
for(let i=0;i<7;i++)segments.push(segment(-i*25,i));
function heroModel(){const g=new THREE.Group();mesh(g,sphereGeo,mats.hero,[0,1.12,0],[.34,.48,.23]);mesh(g,sphereGeo,mats.skin,[0,1.78,-.01],[.21,.26,.19]);mesh(g,sphereGeo,mats.dark,[0,1.96,.02],[.22,.1,.2]);for(const x of [-.16,.16]){mesh(g,new THREE.CapsuleGeometry(.11,.38,4,8),mats.cloth,[x,.42,0],[1,1,1]);mesh(g,new THREE.CapsuleGeometry(.09,.35,4,8),mats.hero,[x*2,1.15,0],[1,1,1])}return g}
let hero=heroModel();hero.position.set(0,.22,2.5);scene.add(hero);
let heroMixer=null,heroRunAction=null,heroModelLoaded=false;
const heroLoader=new GLTFLoader();
heroLoader.load('/models/character_black_suit_rigged.glb',gltf=>{
  const model=gltf.scene;
  model.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(model);
  const size=bounds.getSize(new THREE.Vector3());
  const center=bounds.getCenter(new THREE.Vector3());
  const height=Math.max(size.y,.001);
  model.scale.setScalar(1.85/height);
  model.position.set(-center.x*model.scale.x,-bounds.min.y*model.scale.y,-center.z*model.scale.z);
  model.rotation.y=Math.PI;
  model.traverse(node=>{if(node.isMesh){node.castShadow=true;node.receiveShadow=true}});
  const replacement=new THREE.Group();
  replacement.add(model);
  replacement.position.set(0,.22,2.5);
  scene.add(replacement);
  scene.remove(hero);
  hero=replacement;
  heroModelLoaded=true;
  if(gltf.animations&&gltf.animations.length){
    heroMixer=new THREE.AnimationMixer(model);
    const runClip=gltf.animations.find(clip=>/run|walk|jog/i.test(clip.name))||gltf.animations[0];
    heroRunAction=heroMixer.clipAction(runClip);
    heroRunAction.play();
  }
},undefined,error=>console.warn('Black suit hero model could not be loaded; using fallback character.',error));
const guardian=new THREE.Group();mesh(guardian,sphereGeo,mats.monster,[0,1.4,0],[.58,.75,.42]);mesh(guardian,sphereGeo,mats.monster,[0,2,-.12],[.42,.43,.35]);for(const x of [-.15,.15])mesh(guardian,sphereGeo,mats.eye,[x,2.02,-.43],[.06,.045,.025],false);guardian.position.set(0,0,7.8);scene.add(guardian);
const obstacleGroup=new THREE.Group();scene.add(obstacleGroup);const obstacles=[],coins=[];let lane=1,jump=0,slide=0,active=false,paused=false,elapsed=0,distance=0,coinCount=0,spawn=0,best=Number(localStorage.getItem('jungleBest')||0);$('best').textContent=best;
function obstacle(l,z){const g=new THREE.Group();g.position.set(lanes[l],0,z);obstacleGroup.add(g);const type=Math.random();if(type<.45)mesh(g,new THREE.DodecahedronGeometry(.75,1),mats.dark,[0,.65,0],[1,.8,1]);else if(type<.8)block(g,mats.stone,0,.7,0,1.8,1.4,.55);else block(g,mats.bark,0,1.85,0,2.2,.3,.3);g.userData={kind:type<.45?'rock':type<.8?'wall':'branch',hit:false};obstacles.push(g)}
function coin(l,z){coins.push({x:lanes[l],z,taken:false})}
function pattern(){const safe=Math.floor(Math.random()*3),z=-55;for(let l=0;l<3;l++)if(l!==safe&&Math.random()>.25)obstacle(l,z);for(let n=0;n<6;n++)coin(safe,z-n*1.7)}
function act(a){if(!active||paused)return;if(a==='left')lane=Math.max(0,lane-1);if(a==='right')lane=Math.min(2,lane+1);if(a==='jump'&&jump===0&&slide<=0)jump=1;if(a==='slide'&&jump===0)slide=.7}
document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();act(b.dataset.action)}));let sx=0,sy=0;canvas.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY},{passive:true});canvas.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<22)return;act(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy<0?'jump':'slide')},{passive:true});addEventListener('keydown',e=>{if(e.key==='ArrowLeft')act('left');if(e.key==='ArrowRight')act('right');if(e.key==='ArrowUp'||e.key===' ')act('jump');if(e.key==='ArrowDown')act('slide')});
function reset(){for(const o of obstacles)obstacleGroup.remove(o);obstacles.length=0;coins.length=0;lane=1;jump=0;slide=0;elapsed=0;distance=0;coinCount=0;spawn=0;hero.position.set(0,.22,2.5);guardian.position.set(0,.22,7.8);segments.forEach((s,i)=>s.position.z=-i*25)}
function finish(){active=false;best=Math.max(best,Math.floor(distance));localStorage.setItem('jungleBest',best);$('best').textContent=best;$('message').textContent='The guardian caught you! Distance: '+Math.floor(distance)+' m · Coins: '+coinCount;$('play').textContent='RUN AGAIN';$('menu').classList.remove('hidden');$('hud').classList.add('hidden');$('controls').classList.add('hidden')}
$('play').onclick=()=>{reset();active=true;paused=false;$('menu').classList.add('hidden');$('hud').classList.remove('hidden');$('controls').classList.remove('hidden')};$('pause').onclick=()=>{if(!active)return;paused=!paused;$('message').textContent=paused?'Run paused.':'Run through ancient ruins, dodge deadly traps and escape the temple guardian.';$('play').textContent=paused?'RESUME':'START RUN';$('menu').classList.toggle('hidden',!paused)};
const clock=new THREE.Clock();function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.04);if(active&&!paused){if(heroMixer)heroMixer.update(dt);elapsed+=dt;const speed=Math.min(23,14+elapsed*.16);distance+=speed*dt*.5;spawn+=dt;if(spawn>1.25){pattern();spawn=0}hero.position.x+=(lanes[lane]-hero.position.x)*Math.min(1,dt*12);if(jump){hero.position.y+=jump*dt*8;jump-=dt*2.6;if(jump<=0){jump=0;hero.position.y=.22}}if(slide>0)slide-=dt;hero.scale.y=slide>0?.62:1;guardian.position.z=7.8-Math.min(2,elapsed*.015);for(const s of segments){s.position.z+=speed*dt;if(s.position.z>25)s.position.z-=175}for(const o of obstacles){o.position.z+=speed*dt;if(!o.userData.hit&&Math.abs(o.position.z-hero.position.z)<.8&&Math.abs(o.position.x-hero.position.x)<.85){o.userData.hit=true;const safe=o.userData.kind==='branch'?slide>0:jump>0;if(!safe){finish();break}}}for(let i=obstacles.length-1;i>=0;i--)if(obstacles[i].position.z>15){obstacleGroup.remove(obstacles[i]);obstacles.splice(i,1)}for(const c of coins){c.z+=speed*dt;if(!c.taken&&Math.abs(c.z-hero.position.z)<.8&&Math.abs(c.x-hero.position.x)<.8){c.taken=true;coinCount++}}for(let i=coins.length-1;i>=0;i--)if(coins[i].z>15)coins.splice(i,1);$('distance').textContent=Math.floor(distance);$('coins').textContent=coinCount}camera.position.x+=(hero.position.x*.2-camera.position.x)*.04;camera.lookAt(hero.position.x*.15,1.45,-10);renderer.render(scene,camera)}frame();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,GRAPHICS.pixelRatio))});