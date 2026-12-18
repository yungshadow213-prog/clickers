// The Living Library: a walkable nave of impossible shelves. Pure Three.js, no assets.
export function buildLibrary(THREE, { mobile = false, random = (a, b) => a + Math.random() * (b - a) } = {}) {
  const root = new THREE.Group();
  const L = mobile ? 70 : 120;      // nave length (runs from z = +10 to z = -L)
  const TIERS = mobile ? 6 : 9;
  const TH = 1.45, AISLE = 6, TOP = TIERS * TH;
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const wood = new THREE.MeshStandardMaterial({ color: 0x241913, roughness: .82 });
  const stone = new THREE.MeshStandardMaterial({ color: 0x1b1d1e, roughness: .94 });
  const brass = new THREE.MeshStandardMaterial({ color: 0x8a6a3f, roughness: .45, metalness: .75 });
  const glow = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });

  // Floor: dark flagstones with a worn carpet runner.
  const tile = document.createElement("canvas"); tile.width = tile.height = 256;
  const tc = tile.getContext("2d");
  tc.fillStyle = "#17130f"; tc.fillRect(0, 0, 256, 256);
  tc.strokeStyle = "rgba(210,180,130,.10)"; tc.lineWidth = 2; tc.strokeRect(1, 1, 254, 254);
  for (let i = 0; i < 260; i++) { tc.fillStyle = `rgba(${i % 2 ? "255,240,210" : "0,0,0"},.035)`; tc.fillRect(Math.random() * 256, Math.random() * 256, Math.random() * 14, 1); }
  const floorTex = new THREE.CanvasTexture(tile);
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.colorSpace = THREE.SRGBColorSpace; floorTex.repeat.set(5, (L + 20) / 2.4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(AISLE * 2 + 4, L + 20), new THREE.MeshStandardMaterial({ map: floorTex, roughness: .38, metalness: .12 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -(L - 10) / 2); root.add(floor);
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(3.2, L + 18), new THREE.MeshStandardMaterial({ color: 0x3a1b17, roughness: .96 }));
  runner.rotation.x = -Math.PI / 2; runner.position.set(0, .012, -(L - 10) / 2); root.add(runner);

  // Shelf walls: thousands of instanced books in one draw call.
  const wallLen = L + 20, zMid = -(L - 10) / 2;
  const spines = [.06, .08, .58, .36, .0, .11, .72];
  const bookCap = Math.ceil(wallLen / .2) * TIERS * 2;
  const bookMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .86 }), bookCap);
  let n = 0;
  for (const side of [-1, 1]) {
    const back = new THREE.Mesh(new THREE.BoxGeometry(.5, TOP + 1.2, wallLen), stone);
    back.position.set(side * (AISLE + 2.1), TOP / 2, zMid); root.add(back);
    for (let tier = 0; tier <= TIERS; tier++) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.5, .09, wallLen), wood);
      board.position.set(side * (AISLE + 1.1), tier * TH, zMid); root.add(board);
    }
    for (let z = 10; z > -L - 10; z -= 6) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(1.5, TOP, .14), wood);
      post.position.set(side * (AISLE + 1.1), TOP / 2, z); root.add(post);
    }
    for (let tier = 0; tier < TIERS; tier++) {
      for (let z = 10; z > -L - 10 && n < bookCap;) {
        const w = random(.09, .3), h = random(.85, 1.25), d = random(.7, .98);
        if (Math.random() < .04) { z -= random(.3, .9); continue; }
        dummy.position.set(side * (AISLE + 1.84 - d / 2), tier * TH + .05 + h / 2, z - w / 2);
        dummy.rotation.set(0, 0, Math.random() < .015 ? random(-.25, .25) : 0);
        dummy.scale.set(d, h, w); dummy.updateMatrix();
        bookMesh.setMatrixAt(n, dummy.matrix);
        bookMesh.setColorAt(n, color.setHSL(spines[(Math.random() * spines.length) | 0] + random(-.02, .02), random(.22, .5), random(.1, .3)));
        n++; z -= w + .005;
      }
    }
  }
  bookMesh.count = n; bookMesh.instanceMatrix.needsUpdate = true; bookMesh.instanceColor.needsUpdate = true;
  root.add(bookMesh);

  // Gothic ribs over the nave.
  for (let z = 8; z > -L - 12; z -= 12) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(AISLE + 2, .24, 8, 36, Math.PI), stone);
    rib.position.set(0, TOP, z); root.add(rib);
    const cap = new THREE.Mesh(new THREE.TorusGeometry(AISLE + 2, .09, 6, 36, Math.PI), brass);
    cap.position.set(0, TOP, z + .2); root.add(cap);
  }

  // Light shafts falling from clerestory windows.
  for (let i = 0; i < 7; i++) {
    const side = i % 2 ? 1 : -1;
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 44), glow(0xd9c08e, .055));
    shaft.position.set(side * 2.8, 24, -8 - i * (L / 8)); shaft.rotation.z = side * .3; root.add(shaft);
  }

  // The rose window at the far end.
  const rose = new THREE.Group();
  const roseGlow = new THREE.Mesh(new THREE.CircleGeometry(8.6, 64), glow(0xe9d6a8, .42));
  roseGlow.position.z = -.4; rose.add(roseGlow);
  rose.add(new THREE.Mesh(new THREE.TorusGeometry(8.6, .4, 10, 80), brass));
  rose.add(new THREE.Mesh(new THREE.TorusGeometry(4.6, .3, 10, 64), brass));
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(.3, 8.6, .3), brass);
    spoke.geometry.translate(0, 4.3, 0); spoke.rotation.z = i / 8 * Math.PI * 2; rose.add(spoke);
  }
  rose.position.set(0, TOP * .62, -L - 9); root.add(rose);

  // Floating shelves, drifting above the aisle.
  const floaters = [];
  for (let i = 0; i < (mobile ? 3 : 6); i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.BoxGeometry(5, .25, 2), wood));
    const row = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .85 }), 14);
    for (let k = 0; k < 14; k++) {
      const h = random(.7, 1.2); dummy.position.set(-2.2 + k * .33, .12 + h / 2, 0); dummy.rotation.set(0, 0, 0); dummy.scale.set(.26, h, random(.6, 1)); dummy.updateMatrix();
      row.setMatrixAt(k, dummy.matrix); row.setColorAt(k, color.setHSL(spines[k % spines.length], .35, .2));
    }
    g.add(row);
    g.position.set((i % 2 ? 1 : -1) * random(1.2, 3.4), random(8, 15), -16 - i * (L / 7));
    g.userData = { y: g.position.y, phase: random(0, 6.28), yaw: random(-.4, .4) };
    root.add(g); floaters.push(g);
  }

  // A turning spiral stair at the heart of the nave.
  const stairZ = -L * .5, stair = new THREE.Group();
  const column = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 17, 12), brass); column.position.y = 8.5; stair.add(column);
  for (let i = 0; i < 44; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.9, .14, .7), wood);
    const a = i * .42; step.position.set(Math.cos(a) * 1.5, .3 + i * .38, Math.sin(a) * 1.5); step.rotation.y = -a; stair.add(step);
  }
  stair.position.set(0, 0, stairZ); root.add(stair);

  // Lecterns that hold the books on display.
  const slots = [], pedestalMeshes = [];
  const spacing = (L - 24) / 5;
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1, x = side * 2.7, z = -12 - i * spacing;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.5, .66, 1.1, 14), stone); base.position.set(x, .55, z);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.1, .1, .85), brass); slab.position.set(x, 1.16, z); slab.rotation.x = -.3;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.22, 1.1, 4.8, 24, 1, true), glow(0xe0c38a, .06)); beam.position.set(x, 3.6, z);
    root.add(base, slab, beam); pedestalMeshes.push({ base, slab, beam });
    slots.push({ x, y: 1.72, z, side });
  }

  const blockers = [{ x: 0, z: stairZ, r: 3.1 }, ...slots.map((s) => ({ x: s.x, z: s.z, r: .95 }))];
  function constrain(pos) {
    pos.x = Math.max(-AISLE + .7, Math.min(AISLE - .7, pos.x));
    pos.z = Math.max(-L + 3, Math.min(9, pos.z));
    for (const b of blockers) {
      const dx = pos.x - b.x, dz = pos.z - b.z, d = Math.hypot(dx, dz);
      if (d < b.r) { const k = b.r / (d || .001); pos.x = b.x + dx * k; pos.z = b.z + dz * k; }
    }
  }

  function update(t) {
    stair.rotation.y = t * .12;
    floaters.forEach((f) => {
      f.position.y = f.userData.y + Math.sin(t * .4 + f.userData.phase) * .35;
      f.rotation.y = f.userData.yaw + Math.sin(t * .15 + f.userData.phase) * .08;
    });
    rose.rotation.z = t * .01;
  }
  function dispose() {
    root.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); }); });
  }
  return { root, length: L, slots, constrain, update, dispose, start: { x: 0, z: 6 } };
}
