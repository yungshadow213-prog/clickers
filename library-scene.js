import * as THREE from "three";

const canvas=document.getElementById("private-shelf-scene");
if(canvas){
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 let renderer,scene,camera,raf=0,observer,hoveredId=null,bookGroups=[],bookMeshes=[];
 const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(9,9),clock=new THREE.Clock();
 const cameraTarget=new THREE.Vector3(0,1.3,7.8),lookTarget=new THREE.Vector3(0,.05,0);
 let shelfBooks=[];
 const coverColors=[["#8D9B81","#405747"],["#BA907E","#765047"],["#667A7E","#384A50"],["#A88867","#5D4938"],["#9A7778","#533D42"],["#93886D","#50523F"]];
 const colorFor=(book,index)=>book.color||(book.colors&&book.colors[0])||coverColors[index%coverColors.length][0];
 const color2For=(book,index)=>book.color2||(book.colors&&book.colors[1])||coverColors[index%coverColors.length][1];
 const texture=(draw,w=512,h=512)=>{
  const c=document.createElement("canvas");c.width=w;c.height=h;const ctx=c.getContext("2d");draw(ctx,w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
 };
 const woodTexture=texture((ctx,w,h)=>{
  const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#E8D3B2");g.addColorStop(.2,"#D8BB92");g.addColorStop(.55,"#C7A47A");g.addColorStop(1,"#B88F64");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  for(let i=0;i<90;i++){const y=Math.random()*h;ctx.strokeStyle=i%4?"rgba(105,75,45,.08)":"rgba(255,249,231,.24)";ctx.lineWidth=.4+Math.random()*1.2;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(w*.3,y-5,w*.63,y+7,w,y+(Math.random()-.5)*5);ctx.stroke()}
  for(let i=0;i<13;i++){const x=Math.random()*w,y=Math.random()*h;ctx.strokeStyle="rgba(132,95,58,.08)";ctx.beginPath();ctx.ellipse(x,y,16+Math.random()*26,2+Math.random()*4,Math.random(),0,Math.PI*2);ctx.stroke()}
 },512,256);
 const woodMat=new THREE.MeshStandardMaterial({map:woodTexture,roughness:.72,metalness:0});
 const brassMat=new THREE.MeshStandardMaterial({color:0xB99A67,metalness:.64,roughness:.34});
 const pageMat=new THREE.MeshStandardMaterial({color:0xE9DEC9,roughness:.94});
 const makeCover=(book,index)=>{
  const a=colorFor(book,index),b=color2For(book,index);
  return texture((ctx,w,h)=>{
   const grad=ctx.createLinearGradient(0,0,w,h);grad.addColorStop(0,a);grad.addColorStop(1,b);ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
   ctx.fillStyle="rgba(255,244,224,.06)";ctx.fillRect(0,0,w,h);
   ctx.strokeStyle="rgba(235,216,181,.8)";ctx.lineWidth=3;ctx.strokeRect(18,18,w-36,h-36);ctx.lineWidth=1;ctx.strokeStyle="rgba(238,218,182,.3)";ctx.strokeRect(27,27,w-54,h-54);
   ctx.beginPath();ctx.arc(w/2,h*.28,55,0,Math.PI*2);ctx.strokeStyle="rgba(240,220,185,.48)";ctx.lineWidth=2;ctx.stroke();
   ctx.beginPath();ctx.moveTo(w*.31,h*.28);ctx.lineTo(w*.69,h*.28);ctx.stroke();
   ctx.fillStyle="#F5E9D1";ctx.textAlign="center";ctx.font="500 16px Georgia";ctx.fillText((book.author||"CLICKERS").toUpperCase().slice(0,24),w/2,h*.13);
   const words=String(book.title||"A story").split(/\s+/),lines=[];let line="";
   ctx.font="500 33px Georgia";words.forEach(word=>{const next=line?line+" "+word:word;if(ctx.measureText(next).width>w*.72&&line){lines.push(line);line=word}else line=next});if(line)lines.push(line);
   const size=lines.length>3?26:33;ctx.font="500 "+size+"px Georgia";const start=h*.54-(lines.length-1)*22;
   lines.slice(0,4).forEach((text,i)=>ctx.fillText(text,w/2,start+i*43));
   ctx.fillStyle="#EBD8B6";ctx.font="italic 19px Georgia";ctx.fillText(book.author||"Clickers",w/2,h*.85);
   ctx.fillStyle="rgba(243,223,190,.5)";ctx.fillRect(w*.39,h*.91,w*.22,2);
   for(let i=0;i<65;i++){const x=Math.random()*w,y=Math.random()*h;ctx.fillStyle="rgba(255,248,229,"+(Math.random()*.055)+")";ctx.fillRect(x,y,1,1)}
  },384,512);
 };
 const makeSpine=(book,index)=>{
  const base=colorFor(book,index);
  return texture((ctx,w,h)=>{
   const g=ctx.createLinearGradient(0,0,w,0);g.addColorStop(0,"#81674C");g.addColorStop(.18,"#E3D0AF");g.addColorStop(.31,base);g.addColorStop(1,color2For(book,index));ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   ctx.strokeStyle="rgba(235,215,178,.75)";ctx.lineWidth=2;ctx.strokeRect(7,8,w-14,h-16);
   ctx.save();ctx.translate(w/2,h/2);ctx.rotate(-Math.PI/2);ctx.fillStyle="#F5E9D2";ctx.textAlign="center";ctx.font="500 19px Georgia";ctx.fillText(String(book.title||"").slice(0,30),0,6);ctx.restore();
   ctx.fillStyle="rgba(246,230,199,.75)";ctx.fillRect(w*.33,h*.13,w*.34,2);ctx.fillRect(w*.33,h*.87,w*.34,2);
  },128,512);
 };
 const addBrassBookend=x=>{
  const plate=new THREE.Mesh(new THREE.BoxGeometry(.08,.43,.31),brassMat);plate.position.set(x,-.99,.03);plate.castShadow=true;scene.add(plate);
  const foot=new THREE.Mesh(new THREE.BoxGeometry(.42,.065,.38),brassMat);foot.position.set(x+Math.sign(x)*.17,-1.17,.15);foot.castShadow=true;scene.add(foot);
  const brace=new THREE.Mesh(new THREE.BoxGeometry(.07,.27,.07),brassMat);brace.position.set(x+Math.sign(x)*.14,-1.1,.17);brace.rotation.z=Math.sign(x)*-.45;scene.add(brace);
 };
 const clearBooks=()=>{
  bookGroups.forEach(group=>{scene.remove(group);group.traverse(obj=>{if(obj.geometry)obj.geometry.dispose();if(obj.material){const mats=Array.isArray(obj.material)?obj.material:[obj.material];mats.forEach(m=>{if(m!==pageMat&&m!==brassMat){if(m.map)m.map.dispose();m.dispose()}})}})});
  bookGroups=[];bookMeshes=[];
 };
 const buildBook=(book,index,count)=>{
  const width=.43+((index%3)*.035),height=1.26+((index*31)%4)*.07,depth=.23;
  const coverTexture=makeCover(book,index),spineTexture=makeSpine(book,index);
  const frontMat=new THREE.MeshStandardMaterial({map:coverTexture,roughness:.88,metalness:0});
  const rawCover=String(book.cover||book.cover_path||"").trim();
  const coverUrl=rawCover&&!/^(?:data:|javascript:|\/\/)/i.test(rawCover)?rawCover:"";
  if(coverUrl){try{const loader=new THREE.TextureLoader();loader.setCrossOrigin("anonymous");loader.load(new URL(coverUrl,window.location.href).href,loaded=>{loaded.colorSpace=THREE.SRGBColorSpace;loaded.anisotropy=8;frontMat.map=loaded;frontMat.needsUpdate=true},undefined,()=>{})}catch{}}
  const spineMat=new THREE.MeshStandardMaterial({map:spineTexture,roughness:.78,metalness:.12});
  const mats=[pageMat,spineMat,pageMat,pageMat,frontMat,new THREE.MeshStandardMaterial({color:0xD5C4A8,roughness:.94})];
  const bookMesh=new THREE.Mesh(new THREE.BoxGeometry(width,height,depth),mats);bookMesh.castShadow=true;bookMesh.receiveShadow=true;bookMesh.userData.bookId=book.id;
  const group=new THREE.Group();group.add(bookMesh);
  const goldRule=new THREE.Mesh(new THREE.BoxGeometry(.006,height*.8,.006),brassMat);goldRule.position.set(-width*.44,0,depth/2+.012);group.add(goldRule);
  const gap=.12,span=Math.min(5.4,count*(width+gap)),start=-span/2+width/2;
  const x=start+index*(width+gap);
  group.position.set(x,-1.17+height/2+.025,.08);
  group.rotation.y=index%2?-.035:.045;group.rotation.z=index%3===0?-.018:0;
  group.userData={bookId:book.id,baseY:group.position.y,baseRotation:group.rotation.y,phase:index*.81,hover:false};
  bookMesh.userData.bookId=book.id;bookGroups.push(group);bookMeshes.push(bookMesh);scene.add(group);
 };
 const setBooks=books=>{
  const list=(Array.isArray(books)?books:[]).slice(0,7);
  shelfBooks=list;
  clearBooks();
  const span=Math.min(5.4,list.length*.58);
  leftBookend.position.x=list.length?-span/2-.28:-2.9;rightBookend.position.x=list.length?span/2+.28:2.9;
  list.forEach((book,index)=>buildBook(book,index,list.length));
  if(list.length){
   const totalWidth=Math.min(5.4,list.length*.6);
   leftBookend.position.x=-totalWidth/2-.29;rightBookend.position.x=totalWidth/2+.29;
  }
 };
 try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.42;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(31,1,.1,60);camera.position.set(0,1.24,7.8);camera.lookAt(0,-.03,0);
  scene.add(new THREE.HemisphereLight(0xFFF7E8,0xA99172,2.1));
  const ambient=new THREE.AmbientLight(0xFFF3DE,.9);scene.add(ambient);
  const sunlight=new THREE.DirectionalLight(0xFFF1D7,3.6);sunlight.position.set(-3.8,5,4.7);sunlight.castShadow=true;sunlight.shadow.mapSize.set(1024,1024);sunlight.shadow.camera.left=-5;sunlight.shadow.camera.right=5;sunlight.shadow.camera.top=4;sunlight.shadow.camera.bottom=-3;sunlight.shadow.bias=-.0003;scene.add(sunlight);
  const bounce=new THREE.PointLight(0xF2D7AE,1.5,12);bounce.position.set(3,2.1,3);scene.add(bounce);
  const shelfTop=new THREE.Mesh(new THREE.BoxGeometry(6.5,.15,.85),woodMat);shelfTop.position.set(0,-1.23,0);shelfTop.receiveShadow=true;shelfTop.castShadow=true;scene.add(shelfTop);
  const frontLip=new THREE.Mesh(new THREE.BoxGeometry(6.53,.07,.07),new THREE.MeshStandardMaterial({color:0xB58F67,roughness:.62}));frontLip.position.set(0,-1.16,.44);frontLip.castShadow=true;scene.add(frontLip);
  const brassInlay=new THREE.Mesh(new THREE.BoxGeometry(6.25,.012,.012),brassMat);brassInlay.position.set(0,-1.12,.48);scene.add(brassInlay);
  const leftBookend=new THREE.Group(),rightBookend=new THREE.Group();scene.add(leftBookend,rightBookend);
  const bookendShape=()=>{
   const vertical=new THREE.Mesh(new THREE.BoxGeometry(.055,.42,.24),brassMat);vertical.position.set(0,-.95,0);vertical.castShadow=true;
   const base=new THREE.Mesh(new THREE.BoxGeometry(.36,.055,.32),brassMat);base.position.set(.15,-1.16,.11);base.castShadow=true;
   const fillet=new THREE.Mesh(new THREE.TorusGeometry(.08,.018,7,18,Math.PI/2),brassMat);fillet.rotation.y=Math.PI/2;fillet.position.set(.03,-1.12,.06);
   const g=new THREE.Group();g.add(vertical,base,fillet);return g;
  };
  const leftGeo=bookendShape();leftBookend.add(leftGeo);leftBookend.position.x=-2.9;
  const rightGeo=bookendShape();rightBookend.add(rightGeo);rightBookend.scale.x=-1;rightBookend.position.x=2.9;
  const dustN=90,pos=new Float32Array(dustN*3),speed=new Float32Array(dustN);
  for(let i=0;i<dustN;i++){pos[i*3]=(Math.random()-.5)*6.8;pos[i*3+1]=Math.random()*3-.8;pos[i*3+2]=(Math.random()-.5)*1.2;speed[i]=.1+Math.random()*.25}
  const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute("position",new THREE.BufferAttribute(pos,3));
  const dustMat=new THREE.PointsMaterial({color:0xD9B98D,size:.012,transparent:true,opacity:.42,depthWrite:false});const dust=new THREE.Points(dustGeo,dustMat);scene.add(dust);
  const resize=()=>{const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix()};
  observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  const pick=(x,y)=>{const rect=canvas.getBoundingClientRect();pointer.x=(x-rect.left)/rect.width*2-1;pointer.y=-((y-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(bookMeshes,false);return hits[0]?.object?.userData?.bookId||null};
  canvas.addEventListener("pointermove",e=>{
   const id=pick(e.clientX,e.clientY);if(id!==hoveredId){hoveredId=id;bookGroups.forEach(g=>g.userData.hover=String(g.userData.bookId)===String(id));window.dispatchEvent(new CustomEvent("clickers:private-shelf-hover",{detail:{id}}))}
   canvas.style.cursor=id?"pointer":"grab";
   if(!reduced){cameraTarget.x=((e.clientX-window.innerWidth/2)/window.innerWidth)*.36;cameraTarget.y=1.24-((e.clientY-window.innerHeight/2)/window.innerHeight)*.12}
  });
  canvas.addEventListener("pointerleave",()=>{hoveredId=null;bookGroups.forEach(g=>g.userData.hover=false);cameraTarget.set(0,1.24,7.8);window.dispatchEvent(new CustomEvent("clickers:private-shelf-hover",{detail:{id:null}}));canvas.style.cursor="grab"});
  canvas.addEventListener("click",e=>{const id=pick(e.clientX,e.clientY);if(id)window.dispatchEvent(new CustomEvent("clickers:private-shelf-open",{detail:{id}}))});
  function setGenre(name){
   const colors={"Classics":0xFFF0D8,"Modern Fiction":0xF7E8D9,"Philosophy":0xE8EEDC,"Mystery":0xE1E8E7,"Poetry":0xF2E0DC,"Sci-Fi":0xE6E8EF,"All Wings":0xFFF2DE};
   sunlight.color.setHex(colors[name]||colors["Classics"]);
   bounce.color.setHex(name==="Philosophy"?0xDDE5C8:name==="Mystery"?0xD9E2E1:name==="Poetry"?0xEAD2C9:name==="Sci-Fi"?0xD8DDEA:0xF2D7AE);
  }
  function animate(){
   raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();
   if(!reduced){
    bookGroups.forEach(g=>{const on=g.userData.hover,target=on?1.045:1;g.scale.lerp(new THREE.Vector3(target,target,target),.09);g.position.y=g.userData.baseY+Math.sin(t*.65+g.userData.phase)*.006+(on?.09:0);g.rotation.y+=(g.userData.baseRotation+(on?-.14:0)-g.rotation.y)*.09;g.rotation.x+=(on?.045:0-g.rotation.x)*.08});
    const arr=dust.geometry.attributes.position;for(let i=0;i<dustN;i++){let y=arr.array[i*3+1]+speed[i]*.0015;if(y>2.1)y=-1;arr.array[i*3+1]=y}arr.needsUpdate=true;
    camera.position.lerp(cameraTarget,.03);camera.lookAt(lookTarget);
   }
   renderer.render(scene,camera)
  }
  const fallbackBooks=window.ClickersSanctuary?.getPinnedBooks?.()||[];
  window.ClickersLibraryScene={setBooks,setGenre,dispose:()=>{cancelAnimationFrame(raf);observer?.disconnect();renderer.dispose()}};
  setBooks(fallbackBooks.map(b=>({id:b.id,title:b.title,author:b.author,color:colorFor(b,0),color2:color2For(b,0),cover:b.cover||b.cover_path||""})));
  animate();
 }catch(error){
  console.warn("The Three-dimensional private shelf could not initialize; drawing the oak shelf fallback.",error);
  const ctx=canvas.getContext("2d");
  const draw=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5),w=canvas.clientWidth,h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const shelfY=h*.82;const grad=ctx.createLinearGradient(0,shelfY,0,shelfY+22);grad.addColorStop(0,"#E2CBAA");grad.addColorStop(.2,"#C6A47D");grad.addColorStop(1,"#A9825E");ctx.fillStyle=grad;ctx.fillRect(w*.06,shelfY,w*.88,17);ctx.fillStyle="#B8955F";ctx.fillRect(w*.06,shelfY,w*.88,1);const books=window.ClickersSanctuary?.getPinnedBooks?.()||[];const gap=w*.105,bw=w*.074;books.slice(0,7).forEach((b,i)=>{const bh=h*(.45+(i%3)*.05),x=w*.1+i*gap,y=shelfY-bh;ctx.fillStyle=colorFor(b,i);ctx.fillRect(x,y,bw,bh);ctx.strokeStyle="rgba(248,235,209,.8)";ctx.strokeRect(x+4,y+5,bw-8,bh-10);ctx.fillStyle="#F7EAD3";ctx.font="12px Georgia";ctx.textAlign="center";ctx.fillText(b.title.slice(0,16),x+bw/2,y+bh*.5)})};draw();window.addEventListener("resize",draw);window.ClickersLibraryScene={setBooks:draw,setGenre:()=>{}};
 }
}
