import * as THREE from 'three';
import './style.css';
const $=id=>document.getElementById(id), canvas=$('world');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x1d3129);
scene.fog=new THREE.FogExp2(0x273f33,.0062);
const camera=new THREE.PerspectiveCamera(66,innerWidth/innerHeight,.1,300);
camera.position.set(0,5.6,10.2);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
const LITE=/lite/.test(location.href);
renderer.setPixelRatio(Math.min(devicePixelRatio||1,LITE?1:1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=!LITE; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.22;
scene.add(new THREE.HemisphereLight(0xa8c4b2,0x2a2118,1.35));
const sun=new THREE.DirectionalLight(0xffc07a,2.3);
sun.position.set(-16,19,10); sun.castShadow=true;
sun.shadow.mapSize.set(1536,1536);
sun.shadow.camera.left=-18; sun.shadow.camera.right=18; sun.shadow.camera.top=28; sun.shadow.camera.bottom=-18;
scene.add(sun);
// gradient sky dome: deep teal zenith -> warm dusk horizon (instead of flat colour)
(function(){
  const c=document.createElement('canvas');c.width=64;c.height=512;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,512);
  gr.addColorStop(0,'#0b2230'); gr.addColorStop(.3,'#1c3d36'); gr.addColorStop(.44,'#55663f'); gr.addColorStop(.5,'#c98a3d'); gr.addColorStop(.56,'#7a5230'); gr.addColorStop(1,'#20160f');
  x.fillStyle=gr;x.fillRect(0,0,64,512);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;
  const dome=new THREE.Mesh(new THREE.SphereGeometry(260,24,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false}));
  dome.position.set(0,0,-40); scene.add(dome);
  // warm sun glow low on the left horizon
  const sc=document.createElement('canvas');sc.width=sc.height=256;const sx=sc.getContext('2d');
  const rg=sx.createRadialGradient(128,128,0,128,128,128);
  rg.addColorStop(0,'rgba(255,214,140,.95)'); rg.addColorStop(.25,'rgba(255,170,80,.55)'); rg.addColorStop(1,'rgba(255,140,50,0)');
  sx.fillStyle=rg;sx.fillRect(0,0,256,256);
  const st=new THREE.CanvasTexture(sc); st.colorSpace=THREE.SRGBColorSpace;
  const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,opacity:.9,depthWrite:false,fog:false}));
  spr.scale.set(150,150,1); spr.position.set(-85,20,-190); scene.add(spr);
})();
const mat=(c,r=.9,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function stoneTexture(){const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');x.fillStyle='#77766e';x.fillRect(0,0,512,512);for(let i=0;i<18000;i++){const v=65+Math.random()*115;x.fillStyle='rgba('+v+','+(v-2)+','+(v-8)+','+(.04+Math.random()*.16)+')';const s=.5+Math.random()*3;x.fillRect(Math.random()*512,Math.random()*512,s,s)}for(let i=0;i<110;i++){const px=Math.random()*512,py=Math.random()*512;x.strokeStyle='rgba(25,24,20,.28)';x.lineWidth=1+Math.random()*1.5;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*40,py+(Math.random()-.5)*25);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.5,1.5);t.colorSpace=THREE.SRGBColorSpace;return t}
function barkTexture(){const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d');x.fillStyle='#39291d';x.fillRect(0,0,256,512);for(let i=0;i<220;i++){x.strokeStyle=i%3?'#59412b':'#211912';x.lineWidth=Math.random()*4+1;x.beginPath();x.moveTo(Math.random()*256,0);x.bezierCurveTo(Math.random()*256,150,Math.random()*256,340,Math.random()*256,512);x.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function foliageTexture(){const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');x.fillStyle='#243d28';x.fillRect(0,0,256,256);for(let i=0;i<3000;i++){const v=45+Math.random()*80;x.fillStyle='rgba('+Math.floor(v*.65)+','+Math.floor(v)+','+Math.floor(v*.55)+',.32)';x.beginPath();x.ellipse(Math.random()*256,Math.random()*256,1+Math.random()*4,1+Math.random()*7,Math.random()*3,0,Math.PI*2);x.fill()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function lavaTextures(){
  const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');
  x.fillStyle='#17120e';x.fillRect(0,0,512,512);
  for(let i=0;i<30;i++){const gx=Math.random()*512,gy=Math.random()*512,gr=22+Math.random()*60;const grd=x.createRadialGradient(gx,gy,0,gx,gy,gr);grd.addColorStop(0,'rgba(52,40,28,.5)');grd.addColorStop(1,'rgba(52,40,28,0)');x.fillStyle=grd;x.beginPath();x.arc(gx,gy,gr,0,7);x.fill()}
  for(let i=0;i<4600;i++){const px=Math.random()*512,py=Math.random()*512,v=24+Math.random()*52;x.strokeStyle='rgba('+v+','+(v-6)+','+(v-15)+',.6)';x.lineWidth=1.4;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*7,py+7+Math.random()*22);x.stroke()}
  for(let i=0;i<700;i++){const px=Math.random()*512,py=Math.random()*512,v=95+Math.random()*45;x.strokeStyle='rgba('+v+','+(v-14)+','+(v-30)+',.4)';x.lineWidth=1.1;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*5,py+5+Math.random()*12);x.stroke()}
  const e=document.createElement('canvas');e.width=512;e.height=512;const ex=e.getContext('2d');ex.fillStyle='#000';ex.fillRect(0,0,512,512);
  const cracks=[];
  for(let i=0;i<11;i++){let px=Math.random()*512,py=Math.random()*512,a=Math.random()*6.28;const pts=[[px,py]];for(let k=0;k<8;k++){a+=(Math.random()-.5)*1.15;px+=Math.cos(a)*34;py+=Math.sin(a)*34;pts.push([px,py]);if(Math.random()<.4)cracks.push([[px,py],[px+Math.cos(a+.9)*24,py+Math.sin(a+.9)*24]])}cracks.push(pts)}
  const drawCracks=(ctx,style,width,blur)=>{ctx.strokeStyle=style;ctx.lineWidth=width;ctx.lineJoin='round';ctx.shadowColor='#ff6a00';ctx.shadowBlur=blur;for(const pts of cracks){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let k=1;k<pts.length;k++)ctx.lineTo(pts[k][0],pts[k][1]);ctx.stroke()}};
  drawCracks(ex,'#e84e00',4.5,8); drawCracks(ex,'#ff8a1e',2,3.5); drawCracks(ex,'#ffc04d',.9,0);
  drawCracks(x,'rgba(232,78,0,.8)',3,5);
  const mk=cv=>{const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.5,1.5);t.colorSpace=THREE.SRGBColorSpace;return t};
  return {map:mk(c),emissive:mk(e)};
}
function waterfallTexture(){const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.clearRect(0,0,128,256);for(let i=0;i<46;i++){const px=Math.random()*128,w=1+Math.random()*3.5,a=.15+Math.random()*.5;x.strokeStyle='rgba(205,238,248,'+a+')';x.lineWidth=w;x.beginPath();x.moveTo(px,0);x.lineTo(px+(Math.random()-.5)*8,256);x.stroke()}for(let i=0;i<300;i++){x.fillStyle='rgba(230,248,252,'+(Math.random()*.5)+')';x.fillRect(Math.random()*128,Math.random()*256,1.6,5+Math.random()*9)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function jacketTexture(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#6e4520';x.fillRect(0,0,256,256);for(let i=0;i<5200;i++){const v=Math.random();x.fillStyle=v<.5?'rgba(48,28,10,'+(Math.random()*.25)+')':'rgba(180,128,72,'+(Math.random()*.22)+')';const s=.6+Math.random()*2.4;x.fillRect(Math.random()*256,Math.random()*256,s,s)}for(let i=0;i<26;i++){x.strokeStyle='rgba(40,22,6,.35)';x.lineWidth=1+Math.random()*1.4;x.beginPath();const px=Math.random()*256,py=Math.random()*256;x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*46,py+(Math.random()-.5)*46);x.stroke()}x.fillStyle='rgba(30,16,4,.5)';x.fillRect(0,120,256,3);x.fillRect(60,0,3,256);x.fillRect(196,0,3,256);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function cargoTexture(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#5b6434';x.fillRect(0,0,256,256);for(let i=0;i<256;i+=3){x.fillStyle=i%6?'rgba(30,36,16,.14)':'rgba(150,160,105,.12)';x.fillRect(i,0,1,256);x.fillRect(0,i,256,1)}for(let i=0;i<2400;i++){x.fillStyle=Math.random()<.5?'rgba(32,38,18,'+(Math.random()*.2)+')':'rgba(165,175,115,'+(Math.random()*.16)+')';x.fillRect(Math.random()*256,Math.random()*256,1.6,1.6)}for(let i=0;i<14;i++){x.strokeStyle='rgba(28,34,14,.4)';x.lineWidth=1.2;x.strokeRect(Math.random()*200,Math.random()*200,34,40)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
const stoneMap=stoneTexture(),barkMap=barkTexture(),leafMap=foliageTexture(),fallTex=waterfallTexture(),jacketMap=jacketTexture(),cargoMap=cargoTexture();
const lavaMaps=lavaTextures();
const mats={
 ground:mat(0x0f1f15), path:mat(0x3a2c1e),
 stone:new THREE.MeshStandardMaterial({color:0xbab3a0,map:stoneMap,bumpMap:stoneMap,bumpScale:.075,roughness:.96}),
 dark:mat(0x373832), bark:new THREE.MeshStandardMaterial({color:0x8b6947,map:barkMap,roughness:1}),
 leaf:new THREE.MeshStandardMaterial({color:0x6c8860,map:leafMap,roughness:1}),
 leaf2:new THREE.MeshStandardMaterial({color:0x405d3d,map:leafMap,roughness:1}),
 leaf3:new THREE.MeshStandardMaterial({color:0x2c4933,map:leafMap,roughness:1}),
 gold:mat(0xd9a441,.32,.75), hero:mat(0x8a6f4d), skin:mat(0xc98d5f), cloth:mat(0xa68a5a),
 jacket:new THREE.MeshStandardMaterial({map:jacketMap,bumpMap:jacketMap,bumpScale:.05,roughness:.62}), jacketDark:mat(0x4c2c15,.8), tee:mat(0xe9e2d2,.95), cargo:new THREE.MeshStandardMaterial({map:cargoMap,bumpMap:cargoMap,bumpScale:.04,roughness:.95}), cargoDark:mat(0x454d29,.95), boot:mat(0x5a3a20,.85), glove:mat(0x1d1b19,.9), hair:mat(0x241608,.95), beltM:mat(0x4a2e18,.8), shorts:mat(0x5a4632), monster:new THREE.MeshStandardMaterial({map:lavaMaps.map,bumpMap:lavaMaps.map,bumpScale:.14,emissiveMap:lavaMaps.emissive,emissive:0xff6a00,emissiveIntensity:1.05,roughness:1}), bridgeWood:mat(0x49301f,.88), bridgeEdge:mat(0x777363,.96),
 iron:mat(0x9aa2a5,.3,.9), rope:mat(0x6a5135), rock:mat(0x5d5f58), moss:mat(0x2f5227),
 eye:new THREE.MeshBasicMaterial({color:0xff2413}),
 lavaGlow:new THREE.MeshBasicMaterial({color:0xff6a00}), lavaCore:new THREE.MeshBasicMaterial({color:0xffd23e}),
 flame:new THREE.MeshBasicMaterial({color:0xff7b24,transparent:true,opacity:.92}),
 flameInner:new THREE.MeshBasicMaterial({color:0xffd23e,transparent:true,opacity:.95}),
 pit:new THREE.MeshBasicMaterial({color:0x050505}),
 coin:new THREE.MeshStandardMaterial({color:0xffc94d,roughness:.25,metalness:.85,emissive:0x664400,emissiveIntensity:.5}),
};
const stoneTileMats=[0xcabfa8,0xb3a68d,0x9a8d75].map(tc=>new THREE.MeshStandardMaterial({color:tc,map:stoneMap,bumpMap:stoneMap,bumpScale:.09,roughness:.96}));
const tileGeo=new THREE.BoxGeometry(1.44,.15,1.16);
const boxGeo=new THREE.BoxGeometry(1,1,1), sphereGeo=new THREE.SphereGeometry(1,16,12), leafGeo=new THREE.SphereGeometry(1,20,14);
function mesh(parent,geo,material,pos,scale,shadow=true){const o=new THREE.Mesh(geo,material);o.position.set(...pos);o.scale.set(...scale);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
function block(parent,material,x,y,z,sx,sy,sz){return mesh(parent,boxGeo,material,[x,y,z],[sx,sy,sz])}
const swayTrees=[], flickers=[];
// canyon + distant peaks
const canyon=mesh(scene,new THREE.PlaneGeometry(420,420),mats.ground,[0,-43,-70],[1,1,1],false); canyon.rotation.x=-Math.PI/2;
function canyonCliff(side){const verts=[],indices=[],cols=42,rows=30;for(let iz=0;iz<=rows;iz++){const z=24-iz*8;for(let ix=0;ix<=cols;ix++){const t=ix/cols,x=side*(8+t*42),noise=Math.sin(iz*.8+ix*.37)*1.2+Math.sin(iz*1.7+ix*.19)*.65,y=-7-t*34+noise;verts.push(x,y,z+Math.sin(ix*.24+iz*.4)*1.1)}}for(let iz=0;iz<rows;iz++)for(let ix=0;ix<cols;ix++){const a=iz*(cols+1)+ix,b=a+1,c=a+cols+1,d=c+1;if(side>0)indices.push(a,c,b,b,c,d);else indices.push(a,b,c,b,d,c)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();const wall=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x2e382e,roughness:1,flatShading:true}));wall.receiveShadow=true;wall.castShadow=true;scene.add(wall)}
canyonCliff(-1); canyonCliff(1);
for(let layer=0;layer<4;layer++)for(let i=0;i<22;i++){const side=i%2?1:-1,h=16+Math.random()*24,w=16+Math.random()*22;const peak=mesh(scene,new THREE.ConeGeometry(w,h,7),new THREE.MeshStandardMaterial({color:layer===0?0x2e4a3a:layer===1?0x3a5847:layer===2?0x476754:0x557763,roughness:1,flatShading:true}),[side*(30+layer*22+Math.random()*14),-30+h*.3,-i*22-18-layer*13],[1,.62,1],false);peak.rotation.z=(Math.random()-.5)*.12;peak.rotation.y=Math.random()*3}
// distant destination temple at the end of the bridge + river far below the valley
const farTemple=new THREE.Group(); farTemple.position.set(0,-3,-165); scene.add(farTemple);
block(farTemple,mats.dark,0,2,0,27,4,11); block(farTemple,mats.stone,0,5.2,0,22,2.6,9);
for(let ft=0;ft<4;ft++){const fr=mesh(farTemple,new THREE.CylinderGeometry(8.6-ft*1.7,9.6-ft*1.7,1.5,4),ft%2?mats.dark:mats.stone,[0,7.6+ft*1.6,-1],[1,1,1],false);fr.rotation.y=Math.PI/4}
block(farTemple,mats.dark,0,3.4,5.2,5,5.4,.8);
const farDoor=mesh(farTemple,new THREE.PlaneGeometry(3.2,4.4),new THREE.MeshBasicMaterial({color:0xffb84d}),[0,3.2,5.65],[1,1,1],false);
for(const tx2 of [-9,9])for(const tz2 of [-3,3]){mesh(farTemple,new THREE.CylinderGeometry(1.5,1.9,10,8),mats.stone,[tx2,6,tz2],[1,1,1],false);mesh(farTemple,new THREE.ConeGeometry(2.1,3,8),mats.dark,[tx2,12.4,tz2],[1,1,1],false)}
mesh(farTemple,new THREE.ConeGeometry(2.4,5.5,8),mats.stone,[0,13.5,-1],[1,1,1],false); // central spire
const river=mesh(scene,new THREE.PlaneGeometry(26,420),new THREE.MeshStandardMaterial({color:0x1d4e5e,roughness:.35,metalness:.15,emissive:0x0b3038,emissiveIntensity:.7}),[9,-42.3,-90],[1,1,1],false); river.rotation.x=-Math.PI/2;
// drifting clouds
const clouds=[];
for(let i=0;i<9;i++){const g=new THREE.Group();const cm=new THREE.MeshStandardMaterial({color:0xb9cbc0,roughness:1,transparent:true,opacity:.36});for(let k=0;k<4;k++)mesh(g,sphereGeo,cm,[(k-1.5)*2.6,Math.random()*.5,(Math.random()-.5)*1.5],[3.2+Math.random()*2.4,.65+Math.random()*.3,1.9],false);g.position.set((Math.random()-.5)*100,36+Math.random()*18,-70-Math.random()*130);scene.add(g);clouds.push(g)}
// road segments
const road=new THREE.Group(); scene.add(road); const lanes=[-2.25,0,2.25], segments=[];
function makeFlagstone(v){const inset=.07+(v*.012),w=.72-(v*.015),d=.57-(v*.01);const p=[[-w+inset,-d],[w-inset,-d],[w,-d+inset],[w,d-inset],[w-inset,d],[-w+inset,d],[-w,d-inset],[-w,-d+inset]];const sh=new THREE.Shape();sh.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)sh.lineTo(p[i][0],p[i][1]);sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:.115,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.012,bevelThickness:.012});g.rotateX(-Math.PI/2);g.computeVertexNormals();return g}
const flagstoneGeos=[makeFlagstone(0),makeFlagstone(1),makeFlagstone(2)];
function tree(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,-7.5-Math.abs(x)*.48,z);g.scale.setScalar(s);parent.add(g);swayTrees.push({g,ph:Math.random()*6});mesh(g,new THREE.CylinderGeometry(.22,.52,7.5,9),mats.bark,[0,3.75,0],[1,1,1],false);for(let b=0;b<4;b++){const a=b*Math.PI/2+.4,branch=mesh(g,new THREE.CylinderGeometry(.08,.17,3.5,7),mats.bark,[Math.cos(a)*.75,5.1,Math.sin(a)*.75],[1,1,1],false);branch.rotation.z=Math.cos(a)*-.55;branch.rotation.x=Math.sin(a)*.55}for(let k=0;k<22;k++){const a=k*2.399,ring=.8+(k%4)*.48,y=5.7+(k%6)*.62,r=.65+(k%4)*.16,crown=mesh(g,leafGeo,k%3===0?mats.leaf:k%3===1?mats.leaf2:mats.leaf3,[Math.cos(a)*ring,y,Math.sin(a)*ring],[r*1.05,r*.78,r*.92],false);crown.rotation.y=a}}
function boulder(parent,x,y,z,s){const b=mesh(parent,new THREE.DodecahedronGeometry(1,1),mats.rock,[x,y,z],[s*1.2,s*.8,s],false);b.rotation.set(Math.random(),Math.random(),Math.random())}
function temple(parent){const g=new THREE.Group();g.position.set(0,.02,-12);parent.add(g);block(g,mats.dark,0,.22,0,6.8,.35,4.5);block(g,mats.stone,0,1.05,0,6.2,1.45,3.9);block(g,mats.dark,0,1,-2.02,2.25,1.75,.16);for(const x of [-2.45,2.45]){const col=mesh(g,new THREE.CylinderGeometry(.24,.34,2.9,12),mats.stone,[x,1.55,-1.55],[1,1,1]);col.rotation.z=.015}for(let tier=0;tier<5;tier++){const roof=mesh(g,new THREE.CylinderGeometry(3.15-tier*.43,3.55-tier*.43,.34,4),tier%2?mats.dark:mats.stone,[0,2+tier*.34,-.85],[1,1,1]);roof.rotation.y=Math.PI/4}}
function decorateSegment(g,i){
  // carved railing panels with gold sun emblems between the torch posts (bridge sketch)
  for(const side of [-1,1])for(let n=0;n<6;n++){const zz=-2.93-n*3.65;
    block(g,mats.dark,side*3.58,.8,zz,.16,.66,2.9);
    const disc=mesh(g,new THREE.CylinderGeometry(.21,.21,.08,14),mats.gold,[side*3.46,.8,zz],[1,1,1],false);disc.rotation.z=Math.PI/2;
  }
  // LOW ARCH passage gate over the track (hero runs under it)
  const az=i%2?-8:-16;
  for(const side of [-1,1]){
    block(g,mats.stone,side*4.05,2.5,az,.75,5,.95);
    block(g,mats.dark,side*4.05,5.12,az,.95,.3,1.15);
    const fl=mesh(g,new THREE.ConeGeometry(.14,.44,8),mats.flame,[side*3.6,4.05,az],[1,1,1],false);flickers.push({m:fl,ph:Math.random()*6,s:1});
    for(let st=0;st<5;st++)block(g,mats.stone,side*(4.65+st*.55),-.3-st*.55,az+1.2,.62,.34,1.5); // side stairs down the cliff
  }
  block(g,mats.stone,0,5.25,az,8.9,.6,.9);
  block(g,mats.gold,0,4.93,az,8.9,.09,.95);
  block(g,mats.dark,0,5.66,az,7.4,.3,.8);
  const sunDisc=mesh(g,new THREE.CylinderGeometry(.42,.42,.16,18),mats.gold,[0,5.25,az-.5],[1,1,1],false);sunDisc.rotation.x=Math.PI/2;
  for(let v=0;v<6;v++){const vx=-3.3+v*1.32,vl=.7+((v*37)%10)/14;mesh(g,new THREE.CylinderGeometry(.028,.014,vl,5),mats.leaf,[vx,4.92-vl/2,az+.4],[1,1,1],false);mesh(g,sphereGeo,mats.leaf,[vx,4.94-vl,az+.4],[.09,.12,.09],false)} // thin hanging vines with leaf tips
  // 90-degree TURN spur bridge branching sideways to the cliff (visual module)
  if(i%2===0){const side=i%4===0?1:-1,tz=-20;
    block(g,mats.stone,side*10.4,-.18,tz,13,1.1,4.6);
    for(let p=0;p<4;p++){const px=side*(5.5+p*3.2);block(g,mats.stone,px,.55,tz-2.05,.5,.9,.5);block(g,mats.dark,px,1.05,tz-2.05,.66,.16,.66)}
    block(g,mats.stone,side*10.4,.5,tz-2.05,13,.22,.4);
    const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(side*4.6,-.7,tz),new THREE.Vector3(side*9,-2.6,tz),new THREE.Vector3(side*13.5,-3.1,tz),new THREE.Vector3(side*16.8,-.7,tz)]);
    mesh(g,new THREE.TubeGeometry(curve,20,.3,8,false),mats.bridgeEdge,[0,0,0],[1,1,1],false);
    block(g,mats.dark,side*16.9,-2.4,tz,.8,4.6,1);
  }
  // waterfalls tumbling into the valley + drifting mist layers
  for(const side of [-1,1]){
    const wz=side<0?-6-i*2:-14+i*2;
    const wf=mesh(g,new THREE.PlaneGeometry(2.6,38),new THREE.MeshBasicMaterial({map:fallTex,color:0x9fd4e6,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}),[side*15.5,-16,wz],[1,1,1],false);
    wf.rotation.y=side<0?Math.PI/2:-Math.PI/2;
    mesh(g,sphereGeo,new THREE.MeshBasicMaterial({color:0xdff4f8,transparent:true,opacity:.55,depthWrite:false}),[side*15.5,-34,wz],[2.4,.7,2],false);
    const mist=mesh(g,new THREE.PlaneGeometry(24,26),new THREE.MeshBasicMaterial({color:0xcfe4da,transparent:true,opacity:.09,depthWrite:false}),[side*15,-12,-12],[1,1,1],false);
    mist.rotation.x=-Math.PI/2;
  }
}
function segment(z,i){const g=new THREE.Group();g.position.z=z;road.add(g);block(g,mats.dark,0,-.32,-12,7.85,.62,27);block(g,mats.stone,0,-.015,-12,7.55,.16,26.8);for(let n=0;n<21;n++)for(let l=0;l<5;l++){const x=-3.05+l*1.52,tile=mesh(g,tileGeo,stoneTileMats[(n*3+l)%3],[x,.005,-n*1.25-.65],[1,.8+Math.random()*.35,1]);tile.rotation.y=((n+l)%2)*.03+(Math.random()-.5)*.05;tile.castShadow=false;if((n*7+l)%11===0)block(g,mats.moss,x+(Math.random()-.5)*.8,.1,-n*1.25-.65,.5,.04,.4)}for(const side of [-1,1]){block(g,mats.bridgeEdge,side*3.82,.62,-12,.42,1.15,27);block(g,mats.stone,side*3.82,1.28,-12,.64,.25,27);for(let n=0;n<7;n++){const zz=-n*3.65-1.1;const post=mesh(g,new THREE.BoxGeometry(.66,1.55,.72),mats.stone,[side*3.82,.88,zz],[1,1,1]);post.rotation.y=.08;block(g,mats.dark,side*3.82,1.72,zz,.82,.2,.9);block(g,mats.bridgeEdge,side*3.82,1.84,zz,.62,.1,.7);mesh(g,new THREE.BoxGeometry(.26,.38,.26),mats.gold,[side*3.82,2.04,zz],[1,1,1],false);const fl=mesh(g,new THREE.ConeGeometry(.18,.58,8),mats.flame,[side*3.82,2.42,zz],[1,1,1],false);flickers.push({m:fl,ph:Math.random()*6,s:1});const fl2=mesh(g,new THREE.ConeGeometry(.09,.34,8),mats.flameInner,[side*3.82,2.34,zz],[1,1,1],false);flickers.push({m:fl2,ph:Math.random()*6,s:.65})}for(const zz of [-5,-17]){block(g,mats.dark,side*3.35,-2.1,zz,.62,4.2,.8);block(g,mats.stone,side*3.35,-4.15,zz,.95,.42,1.2)}const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(side*3.7,-.55,-2),new THREE.Vector3(side*3.7,-2.5,-6),new THREE.Vector3(side*3.7,-3.2,-12),new THREE.Vector3(side*3.7,-2.5,-18),new THREE.Vector3(side*3.7,-.55,-22)]);mesh(g,new THREE.TubeGeometry(curve,24,.28,8,false),mats.bridgeEdge,[0,0,0],[1,1,1],false);for(let n=0;n<4;n++){const tx=side*(10+n*3.4+Math.random()*1.2),tz=-n*7-2;tree(g,tx,tz,.9+Math.random()*.4);if(n%2===0)boulder(g,tx+side*1.5,-2.6,tz-2,1.3)}}
  for(const zz of [-4,-12,-20]){const arch=new THREE.CatmullRomCurve3([new THREE.Vector3(-3.8,-.55,zz),new THREE.Vector3(-2.8,-2.55,zz),new THREE.Vector3(-1.35,-3.75,zz),new THREE.Vector3(0,-4.05,zz),new THREE.Vector3(1.35,-3.75,zz),new THREE.Vector3(2.8,-2.55,zz),new THREE.Vector3(3.8,-.55,zz)]);mesh(g,new THREE.TubeGeometry(arch,32,.32,9,false),mats.bridgeEdge,[0,0,0],[1,1,1],false);block(g,mats.dark,0,-5.9,zz,.78,4,.9);block(g,mats.stone,0,-8,zz,1.35,.55,1.45)}
  for(let n=0;n<6;n++){const x=(Math.random()-.5)*5.8;boulder(g,x,-1.4,-n*4.2-2,.55+Math.random()*.65)}if(i%3===0)temple(g);decorateSegment(g,i);return g}
for(let i=0;i<7;i++)segments.push(segment(-i*25,i));
const GROUND_Y=.22, HERO_Z=2.5;
// ---------- HERO (articulated explorer, procedural run/jump/slide animation) ----------
function roughen(geo,amt=.07,f=5.5){const p=geo.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*f)*Math.sin(v.y*f*1.31+1.7)*Math.sin(v.z*f*.73+4.1);const s=1+n*amt;v.multiplyScalar(s);p.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals();return geo}
const mSphGeo=roughen(new THREE.SphereGeometry(1,26,20),.075,5.5);
const mCapGeo=roughen(new THREE.CapsuleGeometry(1,1.6,6,14),.05,7);
function capsule(parent,material,x,y,z,r,len){if(material===mats.monster)return mesh(parent,mCapGeo,material,[x,y,z],[r,(len+2*r)/3.6,r]);return mesh(parent,new THREE.CapsuleGeometry(r,len,4,10),material,[x,y,z],[1,1,1])}
function limb(parent,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g}
function buildHero(){
  const root=new THREE.Group(), inner=new THREE.Group(); root.add(inner);
  const P={inner};
  // legs: olive cargo pants + brown adventure boots (hero sketch)
  for(const s of [-1,1]){
    const hip=limb(inner,s*.17,.98,0);
    capsule(hip,mats.cargo,0,-.2,0,.112,.26);            // cargo thigh
    block(hip,mats.cargoDark,s*.14,-.22,0,.1,.24,.22);   // side cargo pocket
    block(hip,mats.dark,s*.14,-.08,.09,.11,.04,.24);     // pocket flap
    const knee=limb(hip,0,-.48,0);
    capsule(knee,mats.cargo,0,-.18,0,.085,.2);           // cargo shin (tucked in boot)
    block(knee,mats.boot,0,-.42,-.06,.17,.2,.3);         // boot shaft
    block(knee,mats.boot,0,-.5,-.2,.16,.1,.2);           // boot toe (forward -z)
    block(knee,mats.dark,0,-.56,-.1,.18,.04,.36);        // sole
    P[s<0?'legL':'legR']=hip; P[s<0?'kneeL':'kneeR']=knee;
  }
  // torso: brown adventure jacket over white tee (sketch), belt, backpack (seen from behind)
  const heroPts=[[.16,.92],[.24,1.02],[.28,1.2],[.315,1.42],[.31,1.6],[.25,1.74],[.13,1.84]].map(p=>new THREE.Vector2(p[0],p[1]));
  mesh(inner,new THREE.LatheGeometry(heroPts,20),mats.jacket,[0,0,0],[1,1,.78]); // tapered jacket torso
  for(const s of [-1,1])mesh(inner,sphereGeo,mats.jacket,[s*.3,1.62,0],[.14,.16,.14]); // deltoids
  block(inner,mats.tee,0,1.34,-.2,.32,.52,.09);              // white tee front panel
  block(inner,mats.jacketDark,0,1.74,0,.42,.12,.3);          // jacket collar
  block(inner,mats.beltM,0,1.08,0,.56,.15,.37);              // belt
  block(inner,mats.gold,0,1.08,.2,.17,.11,.04);              // buckle (back, camera side)
  block(inner,mats.gold,0,1.08,-.2,.17,.11,.04);             // buckle (front)
  // backpack: main body, flap, front pocket, side pockets, bedroll on top
  block(inner,mats.bridgeWood,0,1.42,.29,.5,.6,.25);
  block(inner,mats.jacketDark,0,1.7,.29,.53,.15,.27);
  block(inner,mats.jacketDark,0,1.3,.44,.3,.28,.07);
  block(inner,mats.jacketDark,0,1.3,.49,.2,.08,.03);
  for(const s of [-1,1]){block(inner,mats.bridgeWood,s*.29,1.28,.29,.09,.3,.2);const strap=block(inner,mats.jacketDark,s*.2,1.6,.16,.1,.44,.05);strap.rotation.x=.45}
  const bedroll=mesh(inner,new THREE.CylinderGeometry(.07,.07,.46,10),mats.cargoDark,[0,1.82,.3],[1,1,1]);bedroll.rotation.z=Math.PI/2;
  // arms: jacket sleeves, skin forearms, black fingerless gloves, watch on left wrist
  for(const s of [-1,1]){
    const sh=limb(inner,s*.42,1.64,0);
    capsule(sh,mats.jacket,0,-.16,0,.105,.18);
    const el=limb(sh,0,-.36,0);
    capsule(el,mats.skin,0,-.16,0,.075,.2);
    mesh(el,sphereGeo,mats.glove,[0,-.37,0],[.095,.11,.095]);                    // glove palm/fist
    for(let fi=0;fi<3;fi++)mesh(el,sphereGeo,mats.skin,[(fi-1)*.055,-.47,-.02],[.028,.035,.028],false); // fingerless fingertips
    if(s<0){mesh(el,new THREE.CylinderGeometry(.09,.09,.055,12),mats.gold,[0,-.24,0],[1,1,1],false);mesh(el,new THREE.CylinderGeometry(.062,.062,.06,12),mats.tee,[0,-.24,0],[1,1,1],false)} // watch
    P[s<0?'armL':'armR']=sh; P[s<0?'elbL':'elbR']=el;
  }
  // head: messy dark hair (no hat, per sketch) + stubble beard
  const head=limb(inner,0,1.8,0); P.head=head;
  mesh(head,sphereGeo,mats.skin,[0,.08,-.01],[.21,.25,.2]);
  mesh(head,mSphGeo,mats.hair,[0,.2,.03],[.24,.21,.22]);              // hair cap (roughened mass)
  mesh(head,mSphGeo,mats.hair,[0,.1,.14],[.21,.19,.15]);              // hair back
  for(const [hx2,hy2,hz2,hrz2,hrx2] of [[-.13,.34,.02,.5,.2],[.12,.36,-.02,-.45,.15],[0,.4,.08,0,-.3],[-.05,.38,-.12,.2,.55],[.16,.3,.1,-.6,-.2],[-.17,.28,-.06,.65,.25],[.05,.34,.15,-.15,-.55]]){
    const spike=mesh(head,new THREE.ConeGeometry(.09,.16,6),mats.hair,[hx2,hy2,hz2],[1,1,1],false);spike.rotation.z=hrz2;spike.rotation.x=hrx2; // messy tufts
  }
  mesh(head,sphereGeo,mats.hair,[0,-.1,-.13],[.17,.14,.11],false);     // beard/stubble (front)
  for(const s of [-1,1])mesh(head,sphereGeo,mats.skin,[s*.21,.06,0],[.045,.07,.05],false); // ears
  root.traverse(o=>{if(o.isMesh){o.castShadow=true}});
  return {root,P};
}
const heroBuilt=buildHero();
let hero=heroBuilt.root, HP=heroBuilt.P;
hero.position.set(0,GROUND_Y,HERO_Z); scene.add(hero);
// shield bubble around hero
const shieldBubble=mesh(hero,new THREE.SphereGeometry(1.25,20,14),new THREE.MeshBasicMaterial({color:0x53d8ff,transparent:true,opacity:.22,depthWrite:false}),[0,1.1,0],[1,1.15,1],false);
shieldBubble.visible=false;
// warm torch glow that follows the runner (dark-theme readability)
const heroLight=new THREE.PointLight(0xffa64d,5,12,1.8);
heroLight.position.set(0,3.8,1.6); hero.add(heroLight);
// ---------- GUARDIAN MONSTER ----------
function buildGuardian(){
  const root=new THREE.Group(), inner=new THREE.Group(); root.add(inner);
  const P={inner};
  // gorilla body masses: wide hips low, huge chest + shoulder bar high, trapezius hump (sketch anatomy)
  mesh(inner,mSphGeo,mats.monster,[0,1.02,.16],[.58,.5,.44]);        // hips/rump
  const torsoPts=[[.3,.62],[.52,.8],[.64,1.05],[.71,1.38],[.7,1.68],[.6,1.95],[.42,2.14],[.22,2.24]].map(p=>new THREE.Vector2(p[0],p[1]));
  const torso=mesh(inner,new THREE.LatheGeometry(torsoPts,22),mats.monster,[0,0,.02],[1,1,.82]); // barrel-chest profile, waist to neck
  mesh(inner,mSphGeo,mats.monster,[0,1.62,-.1],[.62,.5,.42]);        // chest front mass
  mesh(inner,mSphGeo,mats.monster,[0,1.98,.02],[.8,.42,.44]);        // shoulder bar
  mesh(inner,mSphGeo,mats.monster,[0,2.2,.16],[.56,.32,.42]); // trapezius hump toward camera (smooth fur mound, no spike)
  for(const s of [-1,1]){mesh(inner,mSphGeo,mats.monster,[s*.52,1.92,0],[.34,.36,.34]);mesh(inner,mSphGeo,mats.monster,[s*.44,1.28,.1],[.3,.42,.32])} // delts + flanks
  // shaggy fur tufts over the back (camera side, +z)
  for(const [fx,fy,fz,frx] of [[-.3,2.05,.3,1.25],[.08,2.18,.26,1.35],[.4,1.95,.32,1.1],[-.42,1.68,.34,.95],[.22,1.72,.42,1.15],[-.12,1.45,.46,1.05],[.34,1.38,.4,1.2]]){
    const tuft=mesh(inner,new THREE.ConeGeometry(.1,.28,6),mats.monster,[fx,fy,fz],[1,1,1],false);tuft.rotation.x=frx; // short fur tufts lying back (same lava fur)
  }
  // denser shaggy fringe down the spine and over the shoulder humps
  for(let ti=0;ti<16;ti++){const ty=2.25-ti*.09, tz=.34+Math.sin(ti*1.7)*.12, tx2=Math.sin(ti*2.3)*.3;
    const tuft=mesh(inner,new THREE.ConeGeometry(.075,.26,5),mats.monster,[tx2,ty,tz],[1,1,1],false);tuft.rotation.x=1.25+Math.sin(ti)*.25;tuft.rotation.z=Math.cos(ti*1.3)*.35}
  for(const s of [-1,1])for(let ti=0;ti<4;ti++){const tuft=mesh(inner,new THREE.ConeGeometry(.09,.24,5),mats.monster,[s*(.55+ti*.05),2.02-ti*.16,.3],[1,1,1],false);tuft.rotation.x=1.1;tuft.rotation.z=s*.3}
  // lava cracks live in the fur texture/emissive map (thin glowing veins, no fat tubes)
  const head=limb(inner,0,2.02,-.38); P.head=head;   // head carried low and forward (knuckle-run posture)
  mesh(head,mSphGeo,mats.monster,[0,.14,0],[.4,.38,.38]);                    // skull
  mesh(head,mSphGeo,mats.monster,[0,.3,.1],[.34,.24,.3]);                    // crown/back of head toward camera
  mesh(head,boxGeo,mats.dark,[0,.1,-.32],[.54,.15,.2]);                        // heavy brow ridge
  mesh(head,boxGeo,mats.dark,[0,-.12,-.36],[.34,.22,.22]);                     // muzzle/nose bridge
  for(const s of [-1,1])mesh(head,sphereGeo,mats.dark,[s*.09,-.18,-.47],[.045,.035,.03],false); // nostrils
  const crest=mesh(head,new THREE.ConeGeometry(.16,.4,7),mats.monster,[0,.42,.14],[1,1,1],false);crest.rotation.x=1.9;crest.scale.set(1.5,1,.6); // fur crest sweeping back
  mesh(head,boxGeo,mats.monster,[0,-.27,-.3],[.36,.15,.24]);                   // jaw
  mesh(head,boxGeo,new THREE.MeshBasicMaterial({color:0x5e0f0a}),[0,-.17,-.45],[.24,.06,.1],false); // open mouth glow-dark
  for(const fx of [-.13,.13]){const fang=mesh(head,new THREE.ConeGeometry(.05,.22,6),mats.bridgeEdge,[fx,-.24,-.44],[1,1,1],false);fang.rotation.x=Math.PI}
  for(const s of [-1,1]){
    mesh(head,sphereGeo,mats.eye,[s*.16,.04,-.38],[.06,.045,.03],false);       // red eyes under brow
    mesh(head,mSphGeo,mats.monster,[s*.4,.14,.04],[.09,.12,.06],false);      // small round ears (no horns!)
    const cheekTuft=mesh(head,new THREE.ConeGeometry(.11,.34,6),mats.dark,[s*.34,-.08,.12],[1,1,1],false);cheekTuft.rotation.z=s*.8; // shaggy cheeks
  }
  for(const s of [-1,1]){ // very long gorilla arms ending in knuckle fists near the ground
    const sh=limb(inner,s*.68,1.95,-.06);
    capsule(sh,mats.monster,0,-.42,0,.23,.5);
    const el=limb(sh,0,-.88,0);
    capsule(el,mats.monster,0,-.4,0,.185,.5);
    mesh(el,sphereGeo,mats.dark,[0,-.84,-.06],[.21,.15,.26]);                  // knuckle fist
    for(let c=-1;c<=1;c++){block(el,mats.dark,c*.12,-.88,-.28,.09,.08,.24);const claw=mesh(el,new THREE.ConeGeometry(.032,.17,5),mats.bridgeEdge,[c*.12,-.9,-.46],[1,1,1],false);claw.rotation.x=-1.85}
    P[s<0?'armL':'armR']=sh; P[s<0?'elbL':'elbR']=el;
  }
  for(const s of [-1,1]){
    const hip=limb(inner,s*.32,.98,.08);
    capsule(hip,mats.monster,0,-.28,0,.21,.3);
    const knee=limb(hip,0,-.55,0);
    capsule(knee,mats.monster,0,-.2,0,.155,.26);
    mesh(knee,boxGeo,mats.dark,[0,-.42,-.06],[.24,.12,.4]);
    P[s<0?'legL':'legR']=hip; P[s<0?'kneeL':'kneeR']=knee;
  }
  root.traverse(o=>{if(o.isMesh)o.castShadow=true});
  return {root,P};
}
const guardianBuilt=buildGuardian();
let guardian=guardianBuilt.root, GP=guardianBuilt.P;
guardian.scale.setScalar(1.08); // hunched gorilla ~2.6-2.8 m vs 1.8 m hero, but low enough not to swallow the screen
guardian.position.set(0,GROUND_Y,4.6); scene.add(guardian);
GP.mats=[]; guardian.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;if(!GP.mats.includes(o.material))GP.mats.push(o.material)}});
// ---------- DUST PARTICLES ----------
const DUST_N=110;
const dustPos=new Float32Array(DUST_N*3), dustDat=[];
for(let i=0;i<DUST_N;i++){dustPos[i*3+1]=-999; dustDat.push({age:9,life:1,vx:0,vy:0,vz:0})}
const dustGeo=new THREE.BufferGeometry(); dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));
const dustMat=new THREE.PointsMaterial({color:0xcbb289,size:.24,transparent:true,opacity:.55,depthWrite:false});
const dust=new THREE.Points(dustGeo,dustMat); dust.frustumCulled=false; scene.add(dust);
let dustIdx=0, dustAcc=0;
function spawnDust(x,y,z,n=1,spread=.3){for(let k=0;k<n;k++){const i=dustIdx=(dustIdx+1)%DUST_N,d=dustDat[i];d.age=0;d.life=.45+Math.random()*.5;d.vx=(Math.random()-.5)*1.4;d.vy=1+Math.random()*1.8;d.vz=2+Math.random()*3;dustPos[i*3]=x+(Math.random()-.5)*spread;dustPos[i*3+1]=y;dustPos[i*3+2]=z+(Math.random()-.5)*spread}}
function updateDust(dt,speed){dustAcc+=dt*(state==='play'?42:0);while(dustAcc>1){dustAcc-=1;if(hero.position.y<=GROUND_Y+.05)spawnDust(hero.position.x,GROUND_Y+.08,HERO_Z+.5,1)}for(let i=0;i<DUST_N;i++){const d=dustDat[i];if(d.age>d.life){dustPos[i*3+1]=-999;continue}d.age+=dt;dustPos[i*3]+=d.vx*dt;dustPos[i*3+1]+=d.vy*dt;dustPos[i*3+2]+=(d.vz+speed*.8)*dt;d.vy-=dt*.6} dustGeo.attributes.position.needsUpdate=true}
// ---------- SAVE DATA / UPGRADES / MISSIONS ----------
const SAVE_KEY='jungleEscapeTR2Save';
let save={bestScore:0,bestDist:0,coins:0,gems:25,upg:{magnet:0,boost:0,second:0,score:0},sound:true,life:{coins:0,dist:0,jumps:0,slides:0,power:0,stumbles:0},missions:[],runs:0};
try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)); if(s) save=Object.assign(save,s,{upg:Object.assign(save.upg,s.upg||{}),life:Object.assign(save.life,s.life||{})})}catch(e){}
const UPG_DEF={
 magnet:{name:'🧲 Coin Magnet',desc:'Coins pull toward you longer',max:5,costs:[200,400,800,1500,3000]},
 boost:{name:'⚡ Boost',desc:'Longer invincible speed burst',max:5,costs:[250,500,1000,2000,4000]},
 second:{name:'❤️ Second Life',desc:'Revive once per run, free',max:2,costs:[1500,4000]},
 score:{name:'✨ Score Booster',desc:'Start run at ×2, ×3… multiplier',max:5,costs:[400,800,1600,3000,6000]},
};
const MISSION_DEFS=[
 {type:'coins',label:'Collect coins',unit:'🪙',step:150,reward:5},
 {type:'dist',label:'Run distance',unit:'🏃',step:800,reward:5},
 {type:'jumps',label:'Jump obstacles',unit:'🦘',step:15,reward:4},
 {type:'slides',label:'Slide under branches',unit:'🛷',step:10,reward:4},
 {type:'power',label:'Grab powerups',unit:'⚡',step:3,reward:6},
];
if(!save.missions||!save.missions.length){save.missions=[0,1,2].map(i=>({def:i,from:0,target:MISSION_DEFS[i].step*(1),reward:MISSION_DEFS[i].reward}))}
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){} localStorage.setItem('jungleBest',String(save.bestDist))}
function missionProgress(m){return Math.max(0,(save.life[m.def!==undefined?MISSION_DEFS[m.def].type:m.type]||0)-(m.from||0))}
function checkMissions(){let changed=false;for(const m of save.missions){const def=MISSION_DEFS[m.def];while(missionProgress(m)>=m.target){save.gems+=m.reward;save.life.gems=(save.life.gems||0)+m.reward;m.from=(m.from||0)+m.target;m.target=Math.round(m.target*1.8);changed=true;showBanner('🎯 MISSION +💎'+m.reward)}}if(changed){persist();refreshMenu()}}
function refreshMenu(){
  $('bestScore').textContent=save.bestScore; $('best').textContent=save.bestDist;
  $('bankCoins').textContent=save.coins; $('bankGems').textContent=save.gems;
  $('objectives').innerHTML='<h3>🎯 OBJECTIVES</h3>'+save.missions.map(m=>{const d=MISSION_DEFS[m.def],p=Math.min(m.target,missionProgress(m));return `<div class="objRow"><span>${d.unit} ${d.label}: <b>${Math.floor(p)} / ${m.target}</b></span><span>💎+${m.reward}</span></div><div class="bar" style="background:#ffffff26;height:5px;border-radius:3px;overflow:hidden;margin-bottom:5px"><i style="display:block;height:100%;width:${Math.round(p/m.target*100)}%;background:linear-gradient(90deg,#c68b3c,#f4d58d)"></i></div>`}).join('');
  $('shop').innerHTML='<h3>🛒 UPGRADES (SPEND COINS)</h3>'+Object.entries(UPG_DEF).map(([k,d])=>{const lvl=save.upg[k],maxed=lvl>=d.max,cost=maxed?null:d.costs[lvl];return `<div class="shopRow"><div><span class="nm">${d.name} <small>Lv ${lvl}/${d.max}</small></span><span class="ds">${d.desc}</span></div><button data-upg="${k}" ${maxed||save.coins<cost?'disabled':''}>${maxed?'MAX':'🪙 '+cost}</button></div>`}).join('');
  document.querySelectorAll('[data-upg]').forEach(b=>b.onclick=()=>{const k=b.dataset.upg,d=UPG_DEF[k],lvl=save.upg[k];if(lvl>=d.max||save.coins<d.costs[lvl])return;save.coins-=d.costs[lvl];save.upg[k]++;persist();refreshMenu();sfx('powerup')});
  const snd=save.sound?'🔊':'🔇'; $('soundBtn').textContent=snd; const ms=$('menuSound'); if(ms)ms.textContent=snd;
}
// ---------- AUDIO (procedural WebAudio: music + sfx, no assets needed) ----------
let AC=null,master=null,musicTimer=null,musicStep=0,nextNoteTime=0,coinStreak=0,coinStreakT=0;
function initAudio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=save.sound?.9:0;master.connect(AC.destination)}catch(e){AC=null}}
function tone(f,dur,type='sine',vol=.2,slide=null,when=0){if(!AC)return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.02)}
function noiseBurst(dur,vol,freq,type='lowpass',when=0){if(!AC)return;const t=AC.currentTime+when,len=Math.max(1,(dur*AC.sampleRate)|0),buf=AC.createBuffer(1,len,AC.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<len;i++)ch[i]=Math.random()*2-1;const src=AC.createBufferSource();src.buffer=buf;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);src.connect(f);f.connect(g);g.connect(master);src.start(t)}
function sfx(kind){
  if(!AC||!save.sound)return;
  if(kind==='coin'){coinStreak=Math.min(12,coinStreak+1);const base=880*Math.pow(1.059,coinStreak);tone(base,.09,'sine',.16);tone(base*1.335,.14,'sine',.13,null,.045)}
  else if(kind==='jump'){noiseBurst(.22,.12,900,'bandpass');tone(300,.22,'sine',.07,520)}
  else if(kind==='slide'){noiseBurst(.3,.16,500,'lowpass')}
  else if(kind==='land'){tone(140,.13,'sine',.22,55);noiseBurst(.08,.1,300)}
  else if(kind==='crash'){noiseBurst(.35,.4,700);tone(120,.35,'sawtooth',.25,40)}
  else if(kind==='roar'){tone(85,.7,'sawtooth',.3,42);tone(63,.7,'square',.18,35,.05);noiseBurst(.5,.15,400)}
  else if(kind==='powerup'){[523,659,784,1047].forEach((f,i)=>tone(f,.16,'square',.12,null,i*.07))}
  else if(kind==='shield'){tone(740,.25,'triangle',.2,1180);tone(1180,.3,'sine',.12,null,.08)}
  else if(kind==='milestone'){tone(784,.12,'triangle',.18);tone(1175,.22,'triangle',.18,null,.1)}
  else if(kind==='click'){tone(600,.07,'triangle',.14,800)}
  else if(kind==='die'){tone(220,.6,'sawtooth',.22,40)}
}
function musicTick(){
  if(!AC||state!=='play'||pausedState||!save.sound)return;
  while(nextNoteTime<AC.currentTime+.18){
    const step=musicStep, when=Math.max(0,nextNoteTime-AC.currentTime);
    const beat=step%8;
    if(beat===0||beat===4)tone(120,.18,'sine',.32,45,when);                    // drum
    if(beat%2===1)noiseBurst(.05,.05,6000,'highpass',when);                    // shaker
    const bassNotes=[55,55,65.4,49]; if(beat===2||beat===6)tone(bassNotes[(step>>3)%4],.3,'triangle',.16,null,when);
    if((step>>3)%4===3&&(beat===0||beat===3||beat===6))tone([220,262,330,392,440][(step*7)%5],.22,'triangle',.06,null,when); // pluck
    nextNoteTime+=60/112/2; musicStep++;
  }
}
function startMusic(){initAudio();if(!AC)return;if(AC.state==='suspended')AC.resume();musicStep=0;nextNoteTime=AC.currentTime+.05;if(musicTimer)clearInterval(musicTimer);musicTimer=setInterval(musicTick,90)}
function stopMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}}
function vibrate(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
// ---------- OBSTACLES / COINS / PICKUPS ----------
const obstacleGroup=new THREE.Group(); scene.add(obstacleGroup);
const obstacles=[], coinsArr=[], pickups=[];
const rockGeo=new THREE.DodecahedronGeometry(.8,1), coneGeo=new THREE.ConeGeometry(.16,.7,7);
const coinGeo=new THREE.CylinderGeometry(.33,.33,.09,20); coinGeo.rotateX(Math.PI/2);
// coin pool (visible spinning gold coins!)
const coinPool=[];
for(let i=0;i<160;i++){const m=new THREE.Mesh(coinGeo,mats.coin);m.castShadow=false;m.visible=false;scene.add(m);coinPool.push(m)}
let coinPoolIdx=0;
function spawnCoin(x,y,z){let m=coinPool.find(c=>!c.visible);if(!m)m=coinPool[(coinPoolIdx++)%coinPool.length];m.visible=true;m.position.set(x,y,z);m.rotation.set(0,Math.random()*6,0);coinsArr.push({m,x,y,z,taken:false,pull:false})}
function coinLine(lane,z0,n=6,gap=1.7,y=.95){for(let i=0;i<n;i++)spawnCoin(lanes[lane],y,z0-i*gap)}
function coinArc(lane,zc,peak=2.0,n=7,half=3.4){for(let i=0;i<n;i++){const t=n===1?.5:i/(n-1),z=zc-half+t*half*2,y=.95+(peak-.95)*Math.sin(t*Math.PI);spawnCoin(lanes[lane],y,z)}}
function randLane(except){let l;do{l=(Math.random()*3)|0}while(l===except&&Math.random()<.8);return l}
function addObstacle(kind,lane,z){
  const g=new THREE.Group(); const x=lane===null?0:lanes[lane];
  g.position.set(x,0,z); obstacleGroup.add(g);
  const U={kind,lane:lane===null?-1:lane,laneX:x,full:lane===null,resolved:false,flames:[],depth:1};
  if(kind==='rock'){U.depth=1.1;mesh(g,rockGeo,mats.rock,[0,.62,0],[1.25,.95,1.15]);mesh(g,rockGeo,mats.dark,[.7,.3,.4],[.6,.5,.6])}
  else if(kind==='log'){U.depth=1;const c=mesh(g,new THREE.CylinderGeometry(.32,.32,2.2,12),mats.bark,[0,.48,0],[1,1,1]);c.rotation.z=Math.PI/2;for(const s of [-1,1])mesh(g,new THREE.CylinderGeometry(.14,.18,.7,8),mats.bark,[s*.95,.3,0],[1,1,1])}
  else if(kind==='wall'){U.depth=.8;block(g,mats.stone,0,1.15,0,2.15,2.3,.55);block(g,mats.dark,0,1.15,-.3,1.5,1.6,.08);block(g,mats.moss,0,2.36,0,2.2,.14,.6);mesh(g,new THREE.ConeGeometry(.3,.5,7),mats.leaf,[.7,2.6,0],[1,1,1],false)}
  else if(kind==='branch'){U.depth=.9;const w=U.full?7.6:2.3;const c=mesh(g,new THREE.CylinderGeometry(.2,.26,w,10),mats.bark,[0,1.62,0],[1,1,1]);c.rotation.z=Math.PI/2;for(let i=0;i<(U.full?6:3);i++)mesh(g,leafGeo,mats.leaf2,[(Math.random()-.5)*(w-.6),1.35,(Math.random()-.5)*.5],[.5,.35,.45],false);for(const s of [-1,1]){const ex=U.full?s*3.5:x+s*1.05;block(g,mats.bark,ex,.8,0,.3,1.7,.3)}}
  else if(kind==='fire'){U.depth=1.3;mesh(g,new THREE.CylinderGeometry(.55,.38,.6,12),mats.iron,[0,.42,0],[1,1,1]);for(let i=0;i<4;i++)mesh(g,new THREE.ConeGeometry(.14,.5,6),mats.dark,[Math.cos(i*1.7)*.35,.72,Math.sin(i*1.7)*.35],[1,1,1],false);for(const fx of [-.28,0,.28]){const f1=mesh(g,new THREE.ConeGeometry(.3,.95,8),mats.flame,[fx,1.15,(Math.random()-.5)*.3],[1,1,1],false);const f2=mesh(g,new THREE.ConeGeometry(.16,.6,8),mats.flameInner,[fx,1.1,(Math.random()-.5)*.3],[1,1,1],false);U.flames.push({m:f1,ph:Math.random()*6,s:1},{m:f2,ph:Math.random()*6,s:1})}}
  else if(kind==='spikes'){U.depth=1.7;block(g,mats.dark,0,.1,0,2,.16,1.6);for(let r2=0;r2<2;r2++)for(let i=0;i<5;i++)mesh(g,coneGeo,mats.iron,[-.8+i*.4,.5,-.4+r2*.8],[1,1,1],false)}
  else if(kind==='spikelog'){U.depth=1.2;const c=mesh(g,new THREE.CylinderGeometry(.36,.36,2.3,12),mats.bark,[0,.5,0],[1,1,1]);c.rotation.z=Math.PI/2;for(const bx of [-.75,0,.75]){const band=mesh(g,new THREE.TorusGeometry(.38,.05,8,18),mats.iron,[bx,.5,0],[1,1,1],false);band.rotation.y=Math.PI/2}for(let si=0;si<8;si++)mesh(g,new THREE.ConeGeometry(.07,.34,6),mats.iron,[-.95+si*.27,.88,0],[1,1,1],false);for(const s of [-1,1]){const ep=mesh(g,new THREE.ConeGeometry(.1,.3,6),mats.iron,[s*1.22,.5,0],[1,1,1],false);ep.rotation.z=s*-Math.PI/2}}
  else if(kind==='crate'){U.depth=1.3;block(g,mats.bridgeWood,0,.55,0,1.15,1.1,1.15);for(const fz of [-.59,.59]){block(g,mats.bark,0,.55,fz,1.2,.16,.04);block(g,mats.bark,0,.55,fz,1.2,.16,.04);const brace=block(g,mats.bark,0,.55,fz,1.45,.14,.04);brace.rotation.z=.72}const top=block(g,mats.bridgeWood,.08,1.42,.05,.85,.65,.85);top.rotation.y=.4;block(g,mats.bark,.08,1.42,.5,.9,.13,.04)}
  else if(kind==='gap'){U.depth=4.8;mesh(g,boxGeo,mats.pit,[0,.03,0],[7.7,.04,4.8],false);for(const ex of[-1,1]){block(g,mats.dark,0,.1,ex*2.45,7.7,.22,.3);for(let i=0;i<5;i++){const r=mesh(g,rockGeo,mats.rock,[-3.4+i*1.7,.18,ex*2.5],[.5,.32,.45]);r.rotation.y=Math.random()}}for(let i=0;i<4;i++){const p=block(g,mats.bridgeWood,-2.7+i*1.8,.16,-2.1,.9,.08,1.1);p.rotation.x=.5}for(let i=0;i<3;i++){const hp=block(g,mats.bridgeWood,-1.8+i*1.8,-.55,2.15,1.1,.07,1.7);hp.rotation.x=-1.05}for(const rx of [-2.6,2.6])mesh(g,new THREE.CylinderGeometry(.035,.035,2.2,6),mats.rope,[rx,-1,2.15],[1,1,1],false)}
  g.userData=U; obstacles.push(g); return g;
}
const PICKUP_STYLE={magnet:{color:0x53a8ff,icon:'🧲'},boost:{color:0x7dff5e,icon:'⚡'},shield:{color:0x53d8ff,icon:'🛡️'}};
function addPickup(type,lane,z){
  const st=PICKUP_STYLE[type], g=new THREE.Group(); g.position.set(lanes[lane],1.25,z);
  const ring=mesh(g,new THREE.TorusGeometry(.5,.09,10,24),new THREE.MeshBasicMaterial({color:st.color}),[0,0,0],[1,1,1],false);
  mesh(g,sphereGeo,new THREE.MeshBasicMaterial({color:st.color}),[0,0,0],[.22,.22,.22],false);
  obstacleGroup.add(g); pickups.push({g,type,lane,taken:false,ring});
}
// ---------- PATTERNS (Temple-Run style sequences) ----------
let patternCount=0,nextSpawnZ=-30,lastPattern='',pickupIn=650;
function spawnPattern(z0){
  patternCount++;
  let kind='',len=18;
  const R=Math.random, lane=(R()*3)|0;
  if(patternCount===1){coinLine(1,z0,7);len=17}
  else if(patternCount===2){addObstacle('rock',1,z0-4);coinArc(1,z0-4,1.95,7,3.2);len=17}
  else if(patternCount===3){addObstacle('branch',null,z0-4);coinLine(1,z0-4,6,1.4,.8);len=17}
  else if(patternCount===4){addObstacle('wall',1,z0-4);coinLine(0,z0-2,6);coinLine(2,z0-2,6);len=17}
  else if(pickupIn<=0){
    pickupIn=550+Math.random()*450;
    const types=['magnet','boost','shield','magnet','boost'],t=types[(Math.random()*types.length)|0];
    addPickup(t,lane,z0-3);coinLine(lane,z0-1,6);len=17;kind='pickup';
  }else{
    const pool=['coins','zigzag','rock','double','log','branchFull','branchLane','wall','walls2','fire','spikes','spikelog','crate','gap','mixed'];
    kind=pool[(Math.random()*pool.length)|0]; if(kind===lastPattern)kind=pool[(Math.random()*pool.length)|0];
    if(kind==='coins'){coinLine(lane,z0,7);len=16}
    else if(kind==='zigzag'){let l=lane;for(let i=0;i<8;i++){spawnCoin(lanes[l],.95,z0-i*1.8);if(i%2===1)l=randLane(l)}len=19}
    else if(kind==='rock'){addObstacle('rock',lane,z0-4);coinArc(lane,z0-4,1.95,7,3.2);len=17}
    else if(kind==='double'){addObstacle('rock',lane,z0-3.5);addObstacle('log',lane,z0-9);coinArc(lane,z0-6.2,2.2,7,4.6);len=19}
    else if(kind==='log'){addObstacle('log',lane,z0-4);coinLine(randLane(lane),z0-2,6);len=16}
    else if(kind==='branchFull'){addObstacle('branch',null,z0-4);coinLine(1,z0-4,6,1.4,.8);len=16}
    else if(kind==='branchLane'){addObstacle('branch',lane,z0-4);addObstacle('wall',randLane(lane),z0-4);len=16}
    else if(kind==='wall'){addObstacle('wall',lane,z0-4);coinLine(randLane(lane),z0-2,6);len=16}
    else if(kind==='walls2'){const safe=(Math.random()*3)|0;for(let l=0;l<3;l++)if(l!==safe)addObstacle('wall',l,z0-4);coinLine(safe,z0-3,6);len=16}
    else if(kind==='fire'){addObstacle('fire',lane,z0-4);coinArc(lane,z0-4,2.1,7,3.4);len=17}
    else if(kind==='spikes'){addObstacle('spikes',lane,z0-4.5);coinArc(lane,z0-4.5,2.0,7,4);len=17}
    else if(kind==='spikelog'){addObstacle('spikelog',lane,z0-4);coinArc(lane,z0-4,2.0,7,3.4);len=17}
    else if(kind==='crate'){addObstacle('crate',lane,z0-4);coinArc(lane,z0-4,2.25,7,3.6);len=17}
    else if(kind==='gap'){addObstacle('gap',null,z0-6);coinArc(1,z0-6,2.3,7,4.2);len=19}
    else if(kind==='mixed'){const a=lane,b=randLane(a);addObstacle('wall',a,z0-3);addObstacle('rock',b,z0-8.5);coinLine(randLane(b),z0-5,5);len=20}
  }
  lastPattern=kind||lastPattern;
  return len;
}
// ---------- GAME STATE ----------
const DEMO=/[?&#]demo/.test(location.href);
let state='menu', pausedState=false, lane=1, elapsed=0, distance=0, score=0, runCoins=0;
let vy=0, grounded=true, slideT=0, slideBlend=0, jumpBlend=0, invulnT=0, speedFactor=1, runPhase=0, shake=0;
let proximity=.62, startRamp=0, mult=1, nextMilestone=500, dieReason='', dying=0, fallV=0;
let magnetT=0, boostT=0, shieldOn=false, secondLeft=0, banked=false, hintShown={}, hintT=0, time=0;
let buffered=null, stumbleT=0, bannerTO=null;
const multBase=()=>1+save.upg.score;
function showBanner(txt,ms=950){const b=$('banner');b.textContent=txt;b.classList.remove('hidden');b.style.animation='none';void b.offsetWidth;b.style.animation='';clearTimeout(bannerTO);bannerTO=setTimeout(()=>b.classList.add('hidden'),ms)}
function showHint(txt,ms=1800){const h=$('hint');h.textContent=txt;h.classList.remove('hidden');hintT=ms/1000}
function maybeHint(key,txt){if(hintShown[key])return;hintShown[key]=1;showHint(txt)}
function heroYOff(){return hero.position.y-GROUND_Y}
function resetWorld(){
  for(const o of obstacles)obstacleGroup.remove(o); obstacles.length=0; pickups.length=0;
  for(const c of coinsArr){c.m.visible=false} coinsArr.length=0;
  lane=1; vy=0; grounded=true; slideT=0; slideBlend=0; jumpBlend=0; invulnT=0; speedFactor=1; elapsed=0; distance=0; score=0; runCoins=0; mult=multBase(); nextMilestone=500;
  magnetT=0; boostT=0; shieldOn=false; secondLeft=save.upg.second; banked=false; proximity=.62; startRamp=0; shake=0; dying=0; stumbleT=0; fallV=0;
  pickupIn=500+Math.random()*300; patternCount=0; lastPattern=''; nextSpawnZ=-28;
  hero.position.set(0,GROUND_Y,HERO_Z); hero.rotation.set(0,0,0);
  guardian.position.set(0,GROUND_Y,4.6); guardian.rotation.set(0,0,0);
  segments.forEach((s,i)=>s.position.z=-i*25);
  while(nextSpawnZ>-72){nextSpawnZ-=spawnPattern(nextSpawnZ)}
  dustMat.color.set(0xcbb289);
}
function startRun(){
  initAudio(); if(AC&&AC.state==='suspended')AC.resume();
  resetWorld();
  state='play'; pausedState=false;
  save.runs++; persist();
  $('menu').classList.add('hidden'); $('overMenu').classList.add('hidden');
  for(const p of ['objectivesPanel','shopPanel','helpPanel'])$(p).classList.add('hidden'); $('menu').classList.remove('sheetOpen');
  $('hud').classList.remove('hidden'); $('controls')?.classList.add('hidden');
  showBanner('💨 RUN!',800); sfx('roar'); vibrate(60);
  startMusic();
}
function bankRun(){
  if(banked)return; banked=true;
  save.coins+=runCoins; save.life.coins+=runCoins; save.life.dist+=Math.floor(distance);
  save.bestScore=Math.max(save.bestScore,Math.floor(score)); save.bestDist=Math.max(save.bestDist,Math.floor(distance));
  persist(); checkMissions();
}
function die(reason,title,msg,icon){
  if(state!=='play')return;
  dieReason=reason; state='dying'; dying=0; fallV=0;
  bankRun();
  if(reason==='fall')fallV=2;
  if(reason==='guardian'){sfx('roar');sfx('die')}
  shake=Math.max(shake,reason==='guardian'?1.2:.6); vibrate(reason==='fall'?80:200);
  const free=secondLeft>0;
  $('overIcon').textContent=icon||'👹'; $('overTitle').textContent=title; $('overMsg').textContent=msg;
  $('finalScore').textContent=Math.floor(score); $('finalDist').textContent=Math.floor(distance); $('finalCoins').textContent=runCoins; $('finalBest').textContent=save.bestScore;
  const rb=$('reviveBtn');
  if(free){rb.textContent=`❤️ FREE REVIVE (${secondLeft} LEFT)`;rb.disabled=false}
  else if(save.gems>=10){rb.textContent='💎 REVIVE — 10 GEMS';rb.disabled=false}
  else{rb.textContent='💎 REVIVE — NEED 10 GEMS';rb.disabled=true}
  setTimeout(()=>{if(state==='dying'){state='over';stopMusic();$('overMenu').classList.remove('hidden');$('hud').classList.add('hidden');$('powerBar').classList.add('hidden');refreshMenu()}},reason==='fall'?650:900);
}
function revive(){
  if(state!=='over')return;
  if(secondLeft>0)secondLeft--;
  else{if(save.gems<10)return;save.gems-=10}
  persist();
  // clear nearby obstacles ahead, reset hero, short invincibility
  for(let i=obstacles.length-1;i>=0;i--){if(obstacles[i].position.z>-28&&obstacles[i].position.z<HERO_Z+4){obstacleGroup.remove(obstacles[i]);obstacles.splice(i,1)}}
  for(const p of pickups){if(p.g.position.z>-20&&p.g.position.z<HERO_Z+4){obstacleGroup.remove(p.g);p.taken=true}}
  lane=1; hero.position.set(0,GROUND_Y,HERO_Z); hero.rotation.set(0,0,0); vy=0; grounded=true; slideT=0;
  proximity=.12; invulnT=3; speedFactor=1; mult=multBase(); dying=0; banked=false;
  guardian.position.set(0,GROUND_Y,8); guardian.visible=false;
  $('overMenu').classList.add('hidden'); $('hud').classList.remove('hidden');
  state='play'; showBanner('❤️ REVIVED!',900); sfx('powerup'); startMusic();
}
function toMenu(){
  state='menu'; stopMusic(); proximity=.62;
  $('play').textContent='▶ PLAY';
  $('message').textContent='Escape the guardian! Dodge traps, leap the gaps, grab the gold.';
  for(const p of ['objectivesPanel','shopPanel','helpPanel'])$(p).classList.add('hidden'); $('menu').classList.remove('sheetOpen');
  $('overMenu').classList.add('hidden'); $('menu').classList.remove('hidden'); $('hud').classList.add('hidden'); $('powerBar').classList.add('hidden');
  resetWorld(); refreshMenu();
}
function stumble(o){
  o.userData.resolved=true;
  if(proximity>=.8){die('guardian','CAUGHT!','The guardian grabbed you! Run clean to shake him off.','👹');return}
  proximity=Math.min(1,proximity+.42); speedFactor=.42; invulnT=1.4; stumbleT=.55; shake=.8;
  mult=multBase(); coinStreak=0; save.life.stumbles++;
  showBanner('💥 STUMBLE!'); sfx('crash'); if(proximity>.7)sfx('roar'); vibrate(140);
  maybeHint('stumble','⚠️ Again and he\'ll catch you — run clean!');
  spawnDust(hero.position.x,GROUND_Y+.4,HERO_Z+.6,10,.8);
}
function act(a){
  if(state==='menu'||state==='over')return;
  initAudio();
  if(a==='left')lane=Math.max(0,lane-1);
  else if(a==='right')lane=Math.min(2,lane+1);
  else if(a==='jump'){
    if(state!=='play'||pausedState)return;
    if(grounded&&slideT<=0){vy=8.8;grounded=false;save.life.jumps++;sfx('jump');spawnDust(hero.position.x,GROUND_Y+.05,HERO_Z+.4,5)}
    else buffered={a,t:.16};
  }
  else if(a==='slide'){
    if(state!=='play'||pausedState)return;
    if(!grounded){vy=Math.min(vy,-19);buffered={a,t:.16}}
    else if(slideT<=0){slideT=.68;save.life.slides++;sfx('slide')}
    else slideT=.68;
  }
}
// input: swipe anywhere (touchmove multiple swipes), mouse drag, keys WASD+arrows
let pDown=false,pX=0,pY=0;
canvas.addEventListener('pointerdown',e=>{pDown=true;pX=e.clientX;pY=e.clientY;initAudio()});
canvas.addEventListener('pointermove',e=>{
  if(!pDown)return; const dx=e.clientX-pX,dy=e.clientY-pY;
  if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
  act(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy<0?'jump':'slide'));
  pX=e.clientX;pY=e.clientY;
});
addEventListener('pointerup',()=>pDown=false); addEventListener('pointercancel',()=>pDown=false);
addEventListener('keydown',e=>{
  const k=e.key;
  if(k==='ArrowLeft'||k==='a'||k==='A')act('left');
  else if(k==='ArrowRight'||k==='d'||k==='D')act('right');
  else if(k==='ArrowUp'||k==='w'||k==='W'||k===' ')act('jump');
  else if(k==='ArrowDown'||k==='s'||k==='S')act('slide');
  else if(k==='p'||k==='P'||k==='Escape')togglePause();
  else if(k==='Enter'||k===' '){if(state==='menu')startRun();else if(state==='over')revive()}
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(k))e.preventDefault();
});
$('play').onclick=()=>{
  initAudio(); sfx('click');
  if(state==='paused'){state='play';pausedState=false;$('menu').classList.add('hidden');$('hud').classList.remove('hidden');showBanner('▶ GO!',600);startMusic();return}
  startRun();
};
function togglePause(){
  if(state==='play'){state='paused';pausedState=true;stopMusic();refreshMenu();$('message').textContent='Run paused — caught your breath? He\'s still coming…';$('play').textContent='▶ RESUME';$('menu').classList.remove('hidden');$('hud').classList.add('hidden')}
  else if(state==='paused'){state='play';pausedState=false;$('menu').classList.add('hidden');$('hud').classList.remove('hidden');showBanner('▶ GO!',600);startMusic()}
}
$('pause').onclick=()=>{sfx('click');togglePause()};
function toggleSound(){save.sound=!save.sound;persist();initAudio();if(master)master.gain.value=save.sound?.9:0;refreshMenu();if(save.sound)sfx('click')}
$('soundBtn').onclick=toggleSound; $('menuSound').onclick=toggleSound;
function toggleSheet(id){for(const p of ['objectivesPanel','shopPanel','helpPanel'])if(p!==id)$(p).classList.add('hidden');$(id).classList.toggle('hidden');const open=['objectivesPanel','shopPanel','helpPanel'].some(p=>!$(p).classList.contains('hidden'));$('menu').classList.toggle('sheetOpen',open);sfx('click')}
$('objBtn').onclick=()=>toggleSheet('objectivesPanel');
$('shopBtn').onclick=()=>toggleSheet('shopPanel');
$('helpBtn').onclick=()=>toggleSheet('helpPanel');
$('againBtn').onclick=()=>{sfx('click');startRun()};
$('menuBtn').onclick=()=>{sfx('click');toMenu()};
$('reviveBtn').onclick=()=>{sfx('click');revive()};
// ---------- MAIN LOOP ----------
const elScore=$('score'),elDist=$('distance'),elCoins=$('coins'),elMult=$('mult'),elDanger=$('danger'),elPower=$('powerBar');
const clock=new THREE.Clock();
function animateHero(dt,speed,running){
  const air=!grounded?1:0;
  jumpBlend+=(air-jumpBlend)*Math.min(1,dt*10);
  const slideTarget=(slideT>0&&grounded)?1:0;
  slideBlend+=(slideTarget-slideBlend)*Math.min(1,dt*11);
  if(running&&grounded&&slideT<=0)runPhase+=dt*speed*.82;
  const sw=Math.sin(runPhase), sw2=Math.sin(runPhase+Math.PI);
  const lerp=(a,b,t)=>a+(b-a)*t;
  // legs
  HP.legL.rotation.x=lerp(sw*.95,.8,jumpBlend); HP.legR.rotation.x=lerp(sw2*.95,-.35,jumpBlend);
  HP.kneeL.rotation.x=lerp(-Math.max(0,-sw)*1.15-.12,-1.35,jumpBlend);
  HP.kneeR.rotation.x=lerp(-Math.max(0,-sw2)*1.15-.12,-.55,jumpBlend);
  // arms swing opposite legs, elbows bent
  HP.armL.rotation.x=lerp(sw2*.85,1.9,jumpBlend); HP.armR.rotation.x=lerp(sw*.85,1.9,jumpBlend);
  HP.armL.rotation.z=lerp(.12,-.75,jumpBlend); HP.armR.rotation.z=lerp(-.12,.75,jumpBlend);
  HP.elbL.rotation.x=lerp(-1.05,-.55,jumpBlend); HP.elbR.rotation.x=lerp(-1.05,-.55,jumpBlend); // elbows tucked, fists up at chest height
  // slide pose overrides
  if(slideBlend>.01){
    const t=slideBlend;
    HP.legL.rotation.x=lerp(HP.legL.rotation.x,1.35,t); HP.legR.rotation.x=lerp(HP.legR.rotation.x,1.25,t);
    HP.kneeL.rotation.x=lerp(HP.kneeL.rotation.x,-.08,t); HP.kneeR.rotation.x=lerp(HP.kneeR.rotation.x,-.2,t);
    HP.armL.rotation.x=lerp(HP.armL.rotation.x,-.7,t); HP.armR.rotation.x=lerp(HP.armR.rotation.x,-.9,t);
  }
  const speedNorm=THREE.MathUtils.clamp(speed/34,0,1);
  HP.inner.rotation.x=-((.14+speedNorm*.14)*(1-slideBlend))+slideBlend*1.12-jumpBlend*.12;
  HP.inner.position.y=Math.abs(Math.cos(runPhase))*.07*(1-slideBlend)*(1-jumpBlend)-slideBlend*.55;
  HP.inner.rotation.z=stumbleT>0?Math.sin(time*38)*.13*(stumbleT/.55):0;
  HP.head.rotation.x=lerp(.05,-.25,jumpBlend)+slideBlend*.3;
  hero.rotation.z=THREE.MathUtils.clamp((hero.position.x-lanes[lane])*.16,-.38,.38);
}
function animateGuardian(dt,speed){
  runPhase+=dt*0; // guardian has own phase via time
  const t=time*7.5, sw=Math.sin(t), sw2=Math.sin(t+Math.PI);
  GP.legL.rotation.x=sw*.6; GP.legR.rotation.x=sw2*.6;
  GP.kneeL.rotation.x=-Math.max(0,-sw)*.8-.15; GP.kneeR.rotation.x=-Math.max(0,-sw2)*.8-.15;
  const reach=state==='dying'&&dieReason==='guardian'?1.6:1.0; // arms reach FORWARD toward the hero (+x rotation swings the hanging arm forward)
  GP.armL.rotation.x=reach+sw*.26; GP.armR.rotation.x=reach+sw2*.26;
  GP.armL.rotation.z=.18; GP.armR.rotation.z=-.18;
  GP.elbL.rotation.x=-.3; GP.elbR.rotation.x=-.3;
  GP.inner.rotation.x=(state==='dying'&&dieReason==='guardian')?-.72:-.42; // hunched knuckle-run; ATTACK lunge when he catches you
  GP.inner.position.y=Math.abs(Math.cos(t))*.09;
  GP.head.rotation.z=Math.sin(time*2.2)*.07;
  GP.head.rotation.x=.25; // muzzle down, crown to camera
  const gOp=proximity>.5?1:proximity>.4?(proximity-.4)*10:0; // solid when near — no ghost transparency
  guardian.visible=gOp>0;
  if(guardian.visible)for(const m of GP.mats){m.opacity=gOp;m.depthWrite=true}
}
let demoT=0, prevMult=1, fovCur=62;
function frame(){
  requestAnimationFrame(frame);
  const dt=Math.min(clock.getDelta(),.04);
  const paused=state==='paused';
  if(!paused)time+=dt;
  // ambient animation always (flames, trees, clouds)
  if(!paused){
    for(const f of flickers)f.m.scale.setScalar(1+Math.sin(time*9+f.ph)*.16);
    for(const tr of swayTrees){tr.g.rotation.z=Math.sin(time*.9+tr.ph)*.025;tr.g.rotation.x=Math.cos(time*.7+tr.ph)*.015}
    for(const c of clouds){c.position.x+=dt*1.1;if(c.position.x>75)c.position.x=-75}
  }
  let speed=0;
  if(state==='play'){
    elapsed+=dt; startRamp+=dt;
    const base=Math.min(30,13+distance*.005);
    speedFactor+=(1-speedFactor)*Math.min(1,dt*1.9);
    speed=base*(0.62+0.38*Math.min(1,startRamp/1.6))*speedFactor*(boostT>0?1.55:1);
    const move=speed*dt;
    distance+=move;
    score+=move*1.5*mult*(boostT>0?2:1);
    if(distance>=nextMilestone){showBanner('🏁 '+nextMilestone+' m!');sfx('milestone');nextMilestone+=500}
    // timers
    if(magnetT>0)magnetT-=dt; if(boostT>0)boostT-=dt; if(invulnT>0)invulnT-=dt;
    if(slideT>0)slideT-=dt; if(stumbleT>0)stumbleT-=dt;
    if(buffered){buffered.t-=dt;if(buffered.t<=0)buffered=null}
    proximity=Math.max(.12,proximity-dt*.085); // shakes him off in ~6 s of clean running
    // physics
    if(!grounded){
      vy-=28*dt; hero.position.y+=vy*dt;
      if(hero.position.y<=GROUND_Y){
        const hard=vy<-13; hero.position.y=GROUND_Y; vy=0; grounded=true;
        if(hard){sfx('land');shake=Math.max(shake,.18);spawnDust(hero.position.x,GROUND_Y+.06,HERO_Z+.4,7,.6)}
        if(buffered){const b=buffered.a;buffered=null;act(b)}
      }
    }
    hero.position.x+=(lanes[lane]-hero.position.x)*Math.min(1,dt*16);
    // world movement + spawning
    for(const s of segments){s.position.z+=move;if(s.position.z>25)s.position.z-=175}
    nextSpawnZ+=move; pickupIn-=move;
    while(nextSpawnZ>-72){nextSpawnZ-=spawnPattern(nextSpawnZ)}
    // demo bot (hidden ?demo=1 attract mode for testing)
    if(DEMO){
      let threat=null;
      for(const o of obstacles){if(o.position.z>-16&&o.position.z<HERO_Z&&!o.userData.resolved){threat=o;break}}
      if(threat){const U=threat.userData;
        if(U.kind==='wall'&&U.lane===lane){const nl=lane===0?1:lane-1;lane=nl}
        else if(['rock','log','fire','spikes','spikelog','crate'].includes(U.kind)&&U.lane===lane&&threat.position.z>-7&&grounded)act('jump');
        else if(U.kind==='gap'&&threat.position.z>-8&&grounded)act('jump');
        else if(U.kind==='branch'&&threat.position.z>-7&&(U.full||U.lane===lane))act('slide');
      }
    }
    // obstacles: move, collide
    for(let i=obstacles.length-1;i>=0;i--){
      const o=obstacles[i],U=o.userData,prevZ=o.position.z;
      o.position.z+=move;
      if(U.flames.length)for(const f of U.flames){const s=f.s*(1+Math.sin(time*24+f.ph)*.22);f.m.scale.set(s,s,s)}
      const laneMatch=U.full||Math.abs(hero.position.x-U.laneX)<1.0;
      if(U.kind==='wall'&&laneMatch&&!U.resolved&&o.position.z>-14&&o.position.z<HERO_Z)maybeHint('wall','◀ ▶ SWIPE TO DODGE THE WALL!');
      if(U.kind==='gap'){
        if(o.position.z-U.depth/2<HERO_Z&&o.position.z+U.depth/2>HERO_Z&&heroYOff()<.45){die('fall','YOU FELL!','You missed the gap jump!','🕳️');break}
      }else if(!U.resolved){
        const prevNear=prevZ+U.depth/2,newNear=o.position.z+U.depth/2;
        if(prevNear<HERO_Z&&newNear>=HERO_Z){
          if(!laneMatch){
            U.resolved=true;
            if(U.kind==='wall'&&Math.abs(hero.position.x-U.laneX)<1.7){score+=15*mult;sfx('milestone')}
          }else{
            const yOff=heroYOff(); let pass=false;
            if(U.kind==='rock'||U.kind==='log'||U.kind==='spikes'||U.kind==='spikelog'||U.kind==='crate')pass=yOff>.5;
            else if(U.kind==='fire')pass=yOff>.72;
            else if(U.kind==='branch')pass=slideT>0;
            else if(U.kind==='wall')pass=false;
            if(pass){
              U.resolved=true;
              if(U.kind==='rock'||U.kind==='log'||U.kind==='spikes'||U.kind==='spikelog'||U.kind==='crate'||U.kind==='fire')maybeHint('jump','▲ SWIPE UP TO JUMP!');
              if(U.kind==='branch')maybeHint('slide','▼ SWIPE DOWN TO SLIDE!');
              save.life.jumps+=0;
            }else if(boostT>0){
              U.resolved=true;o.rotation.x=-1.15;o.position.y=.2;score+=25*mult;shake=Math.max(shake,.3);sfx('crash');vibrate(50);showBanner('💥 SMASH!',600);
            }else if(shieldOn){
              U.resolved=true;shieldOn=false;invulnT=1.3;showBanner('🛡️ SHIELD SAVED YOU!');sfx('shield');vibrate(80);
            }else if(invulnT>0){U.resolved=true}
            else{stumble(o);if(state!=='play')break;continue}
          }
        }
      }
      if(o.position.z>16){obstacleGroup.remove(o);obstacles.splice(i,1)}
    }
    // coins
    const heroC={x:hero.position.x,y:hero.position.y+1,z:HERO_Z};
    for(let i=coinsArr.length-1;i>=0;i--){
      const c=coinsArr[i]; c.z+=move;
      if(!c.taken&&magnetT>0||!c.taken&&boostT>0){
        const dx=heroC.x-c.x,dy=heroC.y-c.y,dz=heroC.z-c.z,d2=dx*dx+dy*dy+dz*dz;
        const rad=magnetT>0?3.6+save.upg.magnet*.35:3;
        if(d2<rad*rad){const d=Math.sqrt(d2)||.01,pull=Math.min(1,dt*7);c.x+=dx/d*pull*Math.min(d,3)*3;c.y+=dy/d*pull*Math.min(d,3)*3;c.z+=dz*pull*.85}
      }
      c.m.visible=!c.taken; c.m.position.set(c.x,c.y,c.z); c.m.rotation.y+=dt*4.5;
      if(!c.taken&&Math.abs(c.z-HERO_Z)<.95&&Math.abs(c.x-heroC.x)<.95&&Math.abs(c.y-heroC.y)<1.15){
        c.taken=true;c.m.visible=false;runCoins++;sfx('coin');
        const nm=Math.min(10,multBase()+((runCoins/25)|0));
        if(nm>mult){mult=nm;elMult.classList.remove('pop');void elMult.offsetWidth;elMult.classList.add('pop');showBanner('✨ ×'+mult+' MULTIPLIER!',700);sfx('milestone')}
      }
      if(c.z>16){c.m.visible=false;coinsArr.splice(i,1)}
    }
    // pickups
    for(let i=pickups.length-1;i>=0;i--){
      const p=pickups[i]; if(p.taken){pickups.splice(i,1);continue}
      p.g.position.z+=move; p.g.position.y=1.25+Math.sin(time*3.2+i)*.14; p.ring.rotation.y+=dt*3;p.ring.rotation.x+=dt*1.4;
      if(Math.abs(p.g.position.z-HERO_Z)<1.05&&Math.abs(p.g.position.x-hero.position.x)<1.15){
        p.taken=true;obstacleGroup.remove(p.g);pickups.splice(i,1);save.life.power++;
        if(p.type==='magnet'){magnetT=6+save.upg.magnet*2;showBanner('🧲 COIN MAGNET!')}
        else if(p.type==='boost'){boostT=3+save.upg.boost;showBanner('⚡ BOOST! INVINCIBLE!');sfx('roar')}
        else{shieldOn=true;showBanner('🛡️ SHIELD ON!')}
        sfx('powerup');vibrate([40,30,40]);spawnDust(hero.position.x,hero.position.y+1,HERO_Z,12,1);
        continue;
      }
      if(p.g.position.z>16){obstacleGroup.remove(p.g);pickups.splice(i,1)}
    }
    animateHero(dt,speed,true);
    // guardian follows behind, closer = more dangerous
    const gz=HERO_Z+1.7+(1-proximity)*2.4; // stays ~3-4 m behind the hero, low in frame, never fills the screen
    guardian.position.x+=(hero.position.x*.9-.85-guardian.position.x)*Math.min(1,dt*3.2); // offset left so his head clears the hero
    guardian.position.z+=(gz-guardian.position.z)*Math.min(1,dt*2.6);
    guardian.position.y=GROUND_Y;
    animateGuardian(dt,speed);
    updateDust(dt,speed);
    // HUD
    elScore.textContent=Math.floor(score); elDist.textContent=Math.floor(distance); elCoins.textContent=runCoins;
    if(elMult.textContent!=='×'+mult)elMult.textContent='×'+mult;
    elDanger.style.opacity=proximity>.55?(((proximity-.55)/.45)*.95).toFixed(2):0;
    dustMat.color.set(boostT>0?0x9fe870:0xcbb289);
    const pw=[];
    if(boostT>0)pw.push(`⚡ BOOST ${Math.ceil(boostT)}s`); if(magnetT>0)pw.push(`🧲 MAGNET ${Math.ceil(magnetT)}s`);
    if(shieldOn)pw.push('🛡️ SHIELD'); if(invulnT>0)pw.push('✨ INVINCIBLE');
    if(pw.length){elPower.innerHTML=pw.map(x=>`<span>${x}</span>`).join('');elPower.classList.remove('hidden')}else elPower.classList.add('hidden');
  }
  else if(state==='dying'){
    dying+=dt;
    if(dieReason==='fall'){fallV+=dt*22;hero.position.y-=fallV*dt;hero.rotation.x+=dt*1.8}
    else if(dieReason==='guardian'){
      guardian.position.z+=(HERO_Z+.9-guardian.position.z)*Math.min(1,dt*7);
      guardian.position.x+=(hero.position.x-guardian.position.x)*Math.min(1,dt*7);
      hero.rotation.x+=(-1.35-hero.rotation.x)*Math.min(1,dt*4);
    }
    animateGuardian(dt,0); updateDust(dt,0);
  }
  else if(state==='menu'||state==='over'){
    // idle backdrop animation
    runPhase+=dt*7;
    if(state==='menu'){guardian.position.x+=(-1.55+hero.position.x*.15-guardian.position.x)*Math.min(1,dt*3);guardian.position.z+=(4.9-guardian.position.z)*Math.min(1,dt*2);guardian.position.y=GROUND_Y;animateHero(dt,10,true);animateGuardian(dt,0)}
    updateDust(dt,0);
    elDanger.style.opacity=0;
  }
  if(hintT>0){hintT-=dt;if(hintT<=0)$('hint').classList.add('hidden')}
  // shield bubble visual
  shieldBubble.visible=shieldOn||invulnT>0||boostT>0;
  if(shieldBubble.visible){shieldBubble.material.color.set(boostT>0?0x7dff5e:0x53d8ff);shieldBubble.material.opacity=shieldOn?.22:(.14+Math.sin(time*10)*.07);shieldBubble.rotation.y+=dt*1.5}
  // camera
  if(state==='play'||state==='dying'){
    const tFov=62+THREE.MathUtils.clamp(speed/34,0,1)*7+(boostT>0?10:0);
    fovCur+=(tFov-fovCur)*Math.min(1,dt*3.5);
    if(Math.abs(camera.fov-fovCur)>.05){camera.fov=fovCur;camera.updateProjectionMatrix()}
    shake*=Math.exp(-dt*5.5);
    const shx=(Math.random()-.5)*shake*.5, shy=(Math.random()-.5)*shake*.4;
    const tx=hero.position.x*.38+shx, ty=6.3+heroYOff()*.28+shy, tz=10.2-(boostT>0?1.3:0);
    const k=Math.min(1,dt*6);
    camera.position.x+=(tx-camera.position.x)*k; camera.position.y+=(ty-camera.position.y)*k; camera.position.z+=(tz-camera.position.z)*k;
    camera.lookAt(hero.position.x*.45+shx*.5,1.35+heroYOff()*.3,-13); // high camera: monster falls to bottom edge of frame, hero stays clear
  }else{
    const tx=Math.sin(time*.35)*.7, ty=5.6+Math.sin(time*.5)*.25;
    const k=Math.min(1,dt*2);
    camera.position.x+=(tx-camera.position.x)*k; camera.position.y+=(ty-camera.position.y)*k; camera.position.z+=(10.2-camera.position.z)*k;
    if(Math.abs(camera.fov-66)>.05){camera.fov=66;camera.updateProjectionMatrix()}
    camera.lookAt(0,1.5,-12);
  }
  if(DEMO&&state==='over'){demoT+=dt;if(demoT>1.4){demoT=0;revive();if(state!=='play')startRun()}}
  renderer.render(scene,camera);
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,LITE?1:1.5))});
refreshMenu();
resetWorld();
window.__jungle={start:()=>startRun(),act:a=>act(a),state:()=>({state,distance:Math.floor(distance),score:Math.floor(score),coins:runCoins,proximity:+proximity.toFixed(2),obstacles:obstacles.length,lane})};
window.__three={scene,camera,hero,guardian,shieldBubble,renderer};
if(DEMO)setTimeout(()=>startRun(),300);
frame();




