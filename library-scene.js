import * as THREE from "three";

const canvas=document.getElementById("cl-shelf-scene");
if(canvas){
  const prefersReduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer,scene,camera,raf=0,ready=false,genre="classics";
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(9,9),interactive=[],clock=new THREE.Clock();
  const targetCamera=new THREE.Vector3(0,1.45,8.2),cameraLook=new THREE.Vector3(0,.05,0);
  const groups=[];
  const palettes={
    classics:{ambient:0xc5a67a,key:0xffd28a,fill:0x896449,fog:0x1a1e2b},
    fantasy:{ambient:0x7fbb91,key:0x9fe5a7,fill:0x397d60,fog:0x182820},
    mystery:{ambient:0x8ba8c5,key:0xa8d4eb,fill:0x536f93,fog:0x182532},
    romance:{ambient:0xc59aa1,key:0xf4c9ae,fill:0x986c7c,fog:0x2a1d29},
    scifi:{ambient:0x9d9bd6,key:0x9cbcff,fill:0x766bb0,fog:0x1b1b37},
    nonfiction:{ambient:0xc6b68b,key:0xffd69c,fill:0x92744e,fog:0x252019}
  };
  const books=[
    {id:"classic-pride",title:"Pride and Prejudice",author:"Jane Austen",color:"#71523b"},
    {id:"classic-frankenstein",title:"Frankenstein",author:"Mary Shelley",color:"#385b58"},
    {id:"classic-alice",title:"Alice's Adventures in Wonderland",author:"Lewis Carroll",color:"#506b83"},
    {id:"classic-dorian",title:"The Picture of Dorian Gray",author:"Oscar Wilde",color:"#584052"},
    {id:"classic-dracula",title:"Dracula",author:"Bram Stoker",color:"#633c42"},
    {id:"classic-sherlock",title:"The Adventures of Sherlock Holmes",author:"Arthur Conan Doyle",color:"#766348"},
    {id:"classic-wilde",title:"The Canterville Ghost",author:"Oscar Wilde",color:"#5d6c55"}
  ];
  const makeTexture=(draw,w=512,h=512)=>{
    const c=document.createElement("canvas");c.width=w;c.height=h;const ctx=c.getContext("2d");draw(ctx,w,h);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
  };
  const woodTexture=makeTexture((ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#765034");g.addColorStop(.45,"#503625");g.addColorStop(1,"#2b211d");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    for(let i=0;i<110;i++){const y=Math.random()*h;ctx.strokeStyle=i%3?"rgba(222,170,103,.09)":"rgba(18,13,12,.20)";ctx.lineWidth=Math.random()*2+.3;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(w*.24,y-10,w*.58,y+12,w,y+(Math.random()-.5)*8);ctx.stroke()}
    for(let i=0;i<18;i++){const x=Math.random()*w,y=Math.random()*h;ctx.strokeStyle="rgba(225,177,112,.08)";ctx.beginPath();ctx.ellipse(x,y,18+Math.random()*30,3+Math.random()*5,Math.random(),0,Math.PI*2);ctx.stroke()}
  },512,256);
  const makeCoverTexture=(book,index)=>{
    return makeTexture((ctx,w,h)=>{
      const base=new THREE.Color(book.color);const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,base.clone().offsetHSL(.025,.02,.13).getStyle());g.addColorStop(.55,base.getStyle());g.addColorStop(1,base.clone().offsetHSL(-.015,-.02,-.16).getStyle());ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      ctx.strokeStyle="rgba(230,194,130,.68)";ctx.lineWidth=3;ctx.strokeRect(22,22,w-44,h-44);ctx.strokeStyle="rgba(230,194,130,.25)";ctx.lineWidth=1;ctx.strokeRect(30,30,w-60,h-60);
      ctx.beginPath();ctx.arc(w/2,h*.27,50,0,Math.PI*2);ctx.strokeStyle="rgba(230,194,130,.28)";ctx.lineWidth=2;ctx.stroke();
      ctx.beginPath();ctx.moveTo(w*.24,h*.27);ctx.lineTo(w*.76,h*.27);ctx.stroke();
      ctx.fillStyle="#e8cf9e";ctx.textAlign="center";ctx.font="500 17px Georgia";ctx.fillText("CLICKERS CLASSICS",w/2,h*.13);
      const words=book.title.split(" ");let lines=[],line="";
      ctx.font="500 39px Georgia";
      words.forEach(word=>{const test=line?line+" "+word:word;if(ctx.measureText(test).width>w*.7&&line){lines.push(line);line=word}else line=test});if(line)lines.push(line);
      const start=h*.49-(lines.length-1)*23;
      ctx.font="500 39px Georgia";lines.forEach((str,i)=>ctx.fillText(str,w/2,start+i*47));
      ctx.fillStyle="#d9bd8d";ctx.font="italic 24px Georgia";ctx.fillText(book.author,w/2,h*.84);
      ctx.fillStyle="rgba(236,205,150,.52)";ctx.fillRect(w*.37,h*.91,w*.26,2);
      ctx.fillStyle="rgba(255,239,203,.08)";ctx.fillRect(0,0,18,h);
    },384,512);
  };
  const makeSpineTexture=book=>makeTexture((ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,w,0);g.addColorStop(0,"#201a19");g.addColorStop(.28,"#ad8046");g.addColorStop(.48,"#593b2b");g.addColorStop(1,"#241d1d");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="rgba(232,196,131,.55)";ctx.lineWidth=3;ctx.strokeRect(7,8,w-14,h-16);
    ctx.save();ctx.translate(w/2,h/2);ctx.rotate(-Math.PI/2);ctx.fillStyle="#ecd29a";ctx.textAlign="center";ctx.font="500 25px Georgia";ctx.fillText(book.title.slice(0,30),0,6);ctx.restore();
  },128,512);
  const material=(color,roughness=.7,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  try{
    renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.24;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    scene=new THREE.Scene();scene.fog=new THREE.Fog(0x1a1e2b,8,17);
    camera=new THREE.PerspectiveCamera(34,1,.1,80);camera.position.copy(targetCamera);camera.lookAt(cameraLook);
    const ambient=new THREE.AmbientLight(0x8f9bb0,1.42);scene.add(ambient);
    const spot=new THREE.SpotLight(0xffd28a,85,20,Math.PI/3,.66,1.1);spot.position.set(-.2,5.8,4.1);spot.target.position.set(0,-.6,0);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);scene.add(spot,spot.target);
    const fill=new THREE.PointLight(0x896449,16,11);fill.position.set(3,1.8,4);scene.add(fill);
    const cool=new THREE.PointLight(0x687ba8,7,12);cool.position.set(-4,1.4,-1);scene.add(cool);
    const wall=new THREE.Mesh(new THREE.PlaneGeometry(10,5),new THREE.MeshStandardMaterial({color:0x182033,roughness:.96,metalness:.02}));wall.position.set(0,.6,-1.2);scene.add(wall);
    const shelfMat=new THREE.MeshStandardMaterial({map:woodTexture,roughness:.75,metalness:.04});
    const shelf=new THREE.Mesh(new THREE.BoxGeometry(8.3,.22,1.32),shelfMat);shelf.position.set(0,-1.36,0);shelf.castShadow=false;shelf.receiveShadow=true;scene.add(shelf);
    const frontEdge=new THREE.Mesh(new THREE.BoxGeometry(8.35,.095,.085),new THREE.MeshStandardMaterial({color:0x966b42,roughness:.52,metalness:.16}));frontEdge.position.set(0,-1.30,.69);scene.add(frontEdge);
    const inlay=new THREE.Mesh(new THREE.BoxGeometry(8.15,.012,.012),new THREE.MeshStandardMaterial({color:0xd3a55e,metalness:.6,roughness:.3,emissive:0x3d2310}));inlay.position.set(0,-1.245,.74);scene.add(inlay);
    const topShelf=new THREE.Mesh(new THREE.BoxGeometry(8.3,.13,1.2),shelfMat);topShelf.position.set(0,1.92,-.12);scene.add(topShelf);
    const sideLeft=new THREE.Mesh(new THREE.BoxGeometry(.18,3.35,1.25),shelfMat);sideLeft.position.set(-4.02,.25,-.08);scene.add(sideLeft);
    const sideRight=sideLeft.clone();sideRight.position.x=4.02;scene.add(sideRight);
    const bookPositions=[-3.35,-2.42,-1.52,-.55,.43,1.42,2.42,3.31];
    books.forEach((book,index)=>{
      const w=.56+((index%3)*.035),h=1.06+((index*37)%5)*.105,d=.24;
      const front=makeCoverTexture(book,index),spine=makeSpineTexture(book);
      const page=material(0xe6d7bb,.9,0),side=material(book.color,.78,.03),back=material(0x2c2524,.82,.02);
      const mats=[page,new THREE.MeshStandardMaterial({map:spine,roughness:.62,metalness:.12}),page,page,new THREE.MeshStandardMaterial({map:front,roughness:.76,metalness:.05}),back];
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mats);mesh.castShadow=true;mesh.receiveShadow=true;
      const group=new THREE.Group();group.add(mesh);
      const gilding=new THREE.Mesh(new THREE.BoxGeometry(.006,h*.82,.008),new THREE.MeshStandardMaterial({color:0xd3aa67,metalness:.62,roughness:.26,emissive:0x301a08}));gilding.position.set(-w*.43,0,d/2+.01);group.add(gilding);
      group.position.set(bookPositions[index],-1.245+h/2+.04,.08);
      group.rotation.y=(index%2?-.055:.045);group.rotation.z=(index%3===0?-.025:index%3===1?.014:0);
      group.userData={bookId:book.id,baseY:group.position.y,phase:index*.77,hover:false,baseRotation:group.rotation.y};
      mesh.userData.bookId=book.id;interactive.push(mesh);groups.push(group);scene.add(group);
    });
    const dustCount=180,positions=new Float32Array(dustCount*3),speeds=new Float32Array(dustCount);
    for(let i=0;i<dustCount;i++){positions[i*3]=(Math.random()-.5)*8.2;positions[i*3+1]=Math.random()*4.3-1.4;positions[i*3+2]=(Math.random()-.5)*2.1;speeds[i]=.12+Math.random()*.4}
    const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const dustMat=new THREE.PointsMaterial({color:0xe7ba72,size:.026,transparent:true,opacity:.68,depthWrite:false,sizeAttenuation:true});
    const dust=new THREE.Points(dustGeo,dustMat);scene.add(dust);
    const ambientMaterial=ambient.material,clockStart=clock.getElapsedTime();
    function resize(){const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix()}
    const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
    const pick=(x,y)=>{
      const rect=canvas.getBoundingClientRect();pointer.x=((x-rect.left)/rect.width)*2-1;pointer.y=-((y-rect.top)/rect.height)*2+1;
      raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(interactive,false);return hits.length?hits[0].object.userData.bookId:null;
    };
    let hovered=null;
    canvas.addEventListener("pointermove",e=>{
      const hit=pick(e.clientX,e.clientY);hovered=hit;
      canvas.style.cursor=hit?"pointer":"grab";
      groups.forEach(g=>g.userData.hover=g.userData.bookId===hit);
      const dx=(e.clientX-window.innerWidth/2)/window.innerWidth,dy=(e.clientY-window.innerHeight/2)/window.innerHeight;
      targetCamera.x=dx*.7;targetCamera.y=1.45-dy*.24;targetCamera.z=8.2;
    });
    canvas.addEventListener("pointerleave",()=>{hovered=null;groups.forEach(g=>g.userData.hover=false);canvas.style.cursor="grab";targetCamera.set(0,1.45,8.2)});
    canvas.addEventListener("click",e=>{const hit=pick(e.clientX,e.clientY);if(hit)window.dispatchEvent(new CustomEvent("cl:inspect-book",{detail:{id:hit}}))});
    function setGenre(type){
      genre=palettes[type]?type:"classics";const p=palettes[genre];
      ambient.color.setHex(p.ambient);spot.color.setHex(p.key);fill.color.setHex(p.fill);scene.fog.color.setHex(p.fog);
      dustMat.color.setHex(genre==="fantasy"?0x9fe2a2:genre==="mystery"?0xbad8ee:genre==="scifi"?0xc4b8ff:0xe7ba72);
    }
    function animate(){
      raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();
      if(!prefersReduced){
        groups.forEach(g=>{const hover=g.userData.hover;const targetScale=hover?1.045:1;g.scale.lerp(new THREE.Vector3(targetScale,targetScale,targetScale),.08);g.position.y=g.userData.baseY+Math.sin(t*.8+g.userData.phase)*.012+(hover ? .035 : 0);g.rotation.y+=((g.userData.baseRotation+(hover?-.055:0))-g.rotation.y)*.08});
        const attr=dust.geometry.attributes.position;for(let i=0;i<dustCount;i++){let y=attr.array[i*3+1]+speeds[i]*.003;if(y>2.8)y=-1.5;attr.array[i*3+1]=y;}attr.needsUpdate=true;
        camera.position.lerp(new THREE.Vector3(targetCamera.x,targetCamera.y,targetCamera.z),.035);camera.lookAt(cameraLook);
        spot.intensity=genre==="classics"?85:genre==="fantasy"?72:genre==="mystery"?64:78;
      }
      renderer.render(scene,camera);
    }
    setGenre("classics");animate();ready=true;
    window.ClickersLibraryScene={setGenre,dispose:()=>{cancelAnimationFrame(raf);observer.disconnect();renderer.dispose()}};
  }catch(error){
    console.warn("Three.js shelf could not initialize; using the CSS shelf fallback.",error);
    const ctx=canvas.getContext("2d");
    if(ctx){const draw=()=>{const w=canvas.width=canvas.clientWidth*devicePixelRatio,h=canvas.height=canvas.clientHeight*devicePixelRatio;ctx.scale(devicePixelRatio,devicePixelRatio);const cw=canvas.clientWidth,ch=canvas.clientHeight;ctx.clearRect(0,0,cw,ch);const shelfY=ch*.79;ctx.fillStyle="#4e3324";ctx.fillRect(cw*.06,shelfY,cw*.88,18);ctx.fillStyle="#b68b52";ctx.fillRect(cw*.06,shelfY,cw*.88,2);const colors=["#73503b","#385b58","#506b83","#584052","#633c42","#766348"];books.forEach((b,i)=>{const bw=cw*.08,bh=ch*(.43+(i%3)*.08),x=cw*(.1+i*.115),y=shelfY-bh;ctx.fillStyle=colors[i%colors.length];ctx.fillRect(x,y,bw,bh);ctx.strokeStyle="rgba(240,206,145,.55)";ctx.strokeRect(x+4,y+5,bw-8,bh-10);ctx.fillStyle="#eddbb8";ctx.font="12px Georgia";ctx.textAlign="center";ctx.fillText(b.title.slice(0,14),x+bw/2,y+bh*.56)});};draw();window.addEventListener("resize",draw);}
    window.ClickersLibraryScene={setGenre:()=>{}};
  }
}