const $ = (id) => document.getElementById(id);
const hero = $("cw-top");
const canvas = $("cw-universe");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const WORLD_STUDIES = {
  cosmic: {
    id: "world-cosmic",
    title: "The Atlas of Unquiet Stars",
    genre: "COSMIC FICTION",
    kind: "A WORLD STUDY",
    description: "A first look at how a story can become a place: a book suspended between distant worlds, old constellations and things not yet named.",
    palette: ["#182935", "#a77c52", "#d9c59d"],
    world: "cosmic"
  },
  fantasy: {
    id: "world-fantasy",
    title: "The Forgotten Kingdom",
    genre: "MYTH / FANTASY",
    kind: "A WORLD STUDY",
    description: "A kingdom left to the weather. Ruined towers, old stone, distant fires and the feeling that something ancient is still awake.",
    palette: ["#273a34", "#a58a61", "#c3ad82"],
    world: "fantasy"
  },
  mystery: {
    id: "world-mystery",
    title: "Rooms That Remember",
    genre: "MYSTERY / THRILLER",
    kind: "A WORLD STUDY",
    description: "A corridor that rearranges itself when nobody is looking. Every doorway seems to know who is coming.",
    palette: ["#1a252b", "#87928b", "#c6a77d"],
    world: "mystery"
  },
  romance: {
    id: "world-romance",
    title: "Letters From the Quiet",
    genre: "ROMANCE",
    kind: "A WORLD STUDY",
    description: "An almost-real place made of winter air, warm windows and letters that keep finding their way back.",
    palette: ["#352c2b", "#b88769", "#e3c9a2"],
    world: "romance"
  }
};

const state = {
  paused: reducedMotion,
  mode: "vortex",
  selected: null,
  books: [],
  pointer: { x: 0, y: 0, nx: 0, ny: 0 },
  speed: reducedMotion ? 0.7 : 1,
  speedBurst: 1,
  raf: 0,
  visible: true,
  gsap: null
};

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function worldTypeForGenre(genre) {
  const value = String(genre || "").toLowerCase();
  if (/fantasy|myth|adventure|folklore/.test(value)) return "fantasy";
  if (/mystery|thriller|crime|horror|suspense/.test(value)) return "mystery";
  if (/romance|love|poetry|drama/.test(value)) return "romance";
  return "cosmic";
}

function setDossier(book, isReal) {
  const panel = $("cw-dossier");
  if (!panel) return;
  $("cw-dossier-index").textContent = isReal ? "CATALOGUE EDITION / IN ORBIT" : "SPECIMEN / ENVIRONMENT STUDY";
  $("cw-dossier-kicker").textContent = isReal ? "CLICKERS CATALOGUE" : book.kind || "A WORLD STUDY";
  $("cw-dossier-title").textContent = book.title || "A story without a map";
  $("cw-dossier-copy").textContent = book.description || "A world waiting to be discovered.";
  $("cw-dossier-genre").textContent = String(book.genre || "FICTION").toUpperCase();
  const readLink = $("cw-read-book");
  if (isReal && book.id != null) {
    readLink.href = "./book.html?book=" + encodeURIComponent(book.id);
    readLink.innerHTML = "READ PREVIEW <span>↗</span>";
  } else {
    readLink.href = "./store.html";
    readLink.innerHTML = "FIND THE BOOK <span>↗</span>";
  }
  $("cw-enter-world").textContent = "ENTER THIS WORLD ↗";
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  hero.classList.add("has-selection");
}

function closeDossier() {
  const panel = $("cw-dossier");
  if (panel) {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
  }
  hero.classList.remove("has-selection");
  if (state.selected) state.selected.userData.focused = false;
  state.selected = null;
}

function renderCatalogue(books, query = "") {
  const grid = $("cw-books");
  const counter = $("cw-book-count");
  if (!grid || !counter) return;
  const q = query.trim().toLowerCase();
  const filtered = books.filter((book) =>
    [book.title, book.author, book.genre, book.description].join(" ").toLowerCase().includes(q)
  );
  counter.textContent = books.length
    ? filtered.length + " / " + books.length + " TITLES IN THE ARCHIVE"
    : "0 PUBLISHED TITLES / READY FOR THE NEXT RELEASE";
  if (!books.length) {
    grid.innerHTML = '<div class="cw-book-empty"><div class="cw-empty-object" aria-hidden="true"></div><div><small>THE ARCHIVE IS OPEN</small><h3>The next story is still being written.</h3><p>New Clickers Originals will appear here when they are published. For now, explore the world studies above or visit the full bookshop.</p><a href="./store.html">OPEN THE BOOKSHOP ↗</a></div></div>';
    return;
  }
  if (!filtered.length) {
    grid.innerHTML = '<div class="cw-book-empty"><div><small>NO MATCH IN THIS ORBIT</small><h3>That title has not surfaced.</h3><p>Try another author, title or genre.</p></div></div>';
    return;
  }
  grid.innerHTML = filtered.slice(0, 9).map((book) => {
    const coverPath = String(book.cover || "").trim();
    const safeCover = /^https?:\/\//i.test(coverPath) || (coverPath && !/^(?:data:|javascript:|\/\/)/i.test(coverPath)) ? coverPath : "";
    const cover = safeCover ? '<img src="' + escapeHTML(safeCover) + '" alt="Cover of ' + escapeHTML(book.title) + '" loading="lazy">' :
      '<div class="cw-cover-fallback"><small>CLICKERS ORIGINAL</small><strong>' + escapeHTML(book.title) + '</strong><small>BY ' + escapeHTML(book.author || "Yung Dharick") + '</small></div>';
    return '<article class="cw-book-card"><div class="cw-book-cover">' + cover + '</div><div class="cw-book-info"><small>' + escapeHTML(book.genre || "FICTION") + ' / ' + escapeHTML(book.author || "YUNG DHARICK") + '</small><h3>' + escapeHTML(book.title) + '</h3><p>' + escapeHTML(book.description || "Open the book and discover what is inside.") + '</p><a href="./book.html?book=' + encodeURIComponent(book.id) + '">INSPECT THIS BOOK <span>↗</span></a></div></article>';
  }).join("");
}

async function loadCatalogue() {
  const local = Array.isArray(window.READING_ROOM_BOOKS) ? window.READING_ROOM_BOOKS : [];
  const api = window.CLICKERS_CONFIG && window.CLICKERS_CONFIG.apiUrl;
  let books = local.slice();
  if (api) {
    try {
      const response = await fetch(api.replace(/\/+$/, "") + "/api/books", { cache: "no-store" });
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows)) {
          const known = new Set(books.map((book) => String(book.id)));
          rows.forEach((row) => {
            if (known.has(String(row.id))) return;
            books.push({
              id: row.id,
              title: row.title,
              genre: row.genre || "Fiction",
              description: row.description || "",
              cover: row.cover_path || "",
              author: row.author || "Yung Dharick"
            });
          });
        }
      }
    } catch (error) {
      console.warn("Clickers catalogue could not be refreshed.", error);
    }
  }
  state.books = books;
  window.__CLICKERS_WORLD__?.setCatalogue?.(books);
  renderCatalogue(books);
  if (window.dispatchEvent) window.dispatchEvent(new CustomEvent("clickers:catalogue-ready", { detail: { count: books.length, books } }));
}

$("cw-search")?.addEventListener("input", (event) => renderCatalogue(state.books, event.target.value));
$("cw-enter-current")?.addEventListener("click", () => {
  state.speedBurst = reducedMotion ? 1 : 2.25;
  window.setTimeout(() => { state.speedBurst = 1; }, 1700);
  $("cw-discover")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
});
$("cw-pause")?.addEventListener("click", () => {
  state.paused = !state.paused;
  const button = $("cw-pause");
  button.setAttribute("aria-pressed", String(state.paused));
  button.innerHTML = state.paused ? 'RESUME MOTION <span>▶</span>' : 'PAUSE MOTION <span>Ⅱ</span>';
  $("cw-scene-state").textContent = state.paused ? "CURRENT PAUSED" : "CURRENT RUNNING";
  hero.classList.toggle("is-paused", state.paused);
});
$("cw-close-book")?.addEventListener("click", () => {
  if (hero.classList.contains("is-chamber")) returnToVortex();
  else closeDossier();
});
$("cw-enter-world")?.addEventListener("click", () => enterChamber(state.selected?.userData.payload?.world || "cosmic"));
$("cw-return-vortex")?.addEventListener("click", returnToVortex);
document.querySelectorAll("[data-world]").forEach((button) => {
  button.addEventListener("click", () => openWorldStudy(button.dataset.world));
});
$("menuToggle")?.addEventListener("click", () => {
  const nav = $("navlinks");
  const open = nav.classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(open));
  $("menuToggle").textContent = open ? "×" : "☰";
});
document.querySelectorAll(".cw-nav a").forEach((link) => link.addEventListener("click", () => {
  $("navlinks")?.classList.remove("open");
  $("menuToggle")?.setAttribute("aria-expanded", "false");
  if ($("menuToggle")) $("menuToggle").textContent = "☰";
}));
if (finePointer) {
  const cursor = $("cw-cursor");
  window.addEventListener("pointermove", (event) => {
    if (!cursor) return;
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
  }, { passive: true });
  canvas?.addEventListener("pointerenter", () => cursor?.classList.add("is-visible"));
  canvas?.addEventListener("pointerleave", () => cursor?.classList.remove("is-visible", "is-book"));
}
if (!reducedMotion && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      reveal.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll(".cw-intro-grid,.cw-world-strip,.cw-world-card,.cw-catalogue-heading,.cw-book-card,.cw-extension-heading,.cw-extension-rail article,.cw-final>*").forEach((element) => {
    element.classList.add("cw-reveal");
    reveal.observe(element);
  });
}
loadCatalogue();

function openWorldStudy(type) {
  const study = WORLD_STUDIES[type] || WORLD_STUDIES.cosmic;
  closeDossier();
  if (window.__CLICKERS_WORLD__) {
    window.__CLICKERS_WORLD__.openStudy(study);
  } else {
    setDossier(study, false);
  }
  hero.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
}

function enterChamber(type) {
  document.body.dataset.genre = type || "classics";
  if (window.__CLICKERS_WORLD__) { window.__CLICKERS_WORLD__.setTheme(type); window.__CLICKERS_WORLD__.enterChamber(type); }
  hero.classList.add("is-chamber");
  $("cw-scene-state").textContent = "WORLD CHAMBER";
  $("cw-enter-world").textContent = "WORLD OPEN";
}

function returnToVortex() {
  delete document.body.dataset.genre;
  if (window.__CLICKERS_WORLD__) { window.__CLICKERS_WORLD__.setTheme("cosmic"); window.__CLICKERS_WORLD__.returnToVortex(); }
  hero.classList.remove("is-chamber");
  $("cw-scene-state").textContent = state.paused ? "CURRENT PAUSED" : "CURRENT RUNNING";
  $("cw-enter-world").textContent = "ENTER THIS WORLD ↗";
  closeDossier();
}

/* The scene is intentionally built from real book geometry, not a video backdrop. */
async function startThreeWorld() {
  const THREE = await import("three");
  const [{ EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }] = await Promise.all([
    import("three/addons/postprocessing/EffectComposer.js"),
    import("three/addons/postprocessing/RenderPass.js"),
    import("three/addons/postprocessing/UnrealBloomPass.js"),
    import("three/addons/postprocessing/OutputPass.js")
  ]);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !/Mobi|Android/i.test(navigator.userAgent),
    alpha: false,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.35 : 1.65));
  renderer.setSize(hero.clientWidth, hero.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#1A1412");
  scene.fog = new THREE.FogExp2("#1A1412", 0.0085);
  const camera = new THREE.PerspectiveCamera(48, hero.clientWidth / hero.clientHeight, 0.1, 150);
  camera.position.set(0, 0, 25);
  const cameraHome = new THREE.Vector3(0, 0, 25);
  const cameraTarget = cameraHome.clone();

  const ambientLight = new THREE.AmbientLight(0xb18a62, 0.82);
  scene.add(ambientLight);
  const keyLight = new THREE.PointLight(0xc89d54, 235, 65, 1.7);
  keyLight.position.set(-5, 5, 12);
  scene.add(keyLight);
  const coolLight = new THREE.PointLight(0x8a7660, 100, 70, 1.8);
  coolLight.position.set(8, -2, -13);
  scene.add(coolLight);
  const rimLight = new THREE.DirectionalLight(0xded4c2, 1.2);
  rimLight.position.set(3, 7, 9);
  scene.add(rimLight);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(hero.clientWidth, hero.clientHeight), 0.72, 0.58, 0.78);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const random = (min, max) => min + Math.random() * (max - min);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const lerp = (a, b, n) => a + (b - a) * n;

  const PALETTES = [
    ["#15242a", "#8d6948", "#dac39a"], ["#302a27", "#a16c51", "#dfc39a"],
    ["#192b2b", "#586c61", "#c9b58a"], ["#252738", "#5f6579", "#cfb68f"],
    ["#293328", "#77704f", "#d6c396"], ["#171c25", "#466070", "#d4c1a0"],
    ["#342c2d", "#9b7665", "#e0c8a6"], ["#1d242a", "#696255", "#cdbb9c"]
  ];
  const seeded = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function newCoverCanvas(index) {
    const palette = PALETTES[index % PALETTES.length];
    const c = document.createElement("canvas");
    c.width = 320; c.height = 480;
    const ctx = c.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 320, 480);
    gradient.addColorStop(0, palette[0]); gradient.addColorStop(.55, palette[1]); gradient.addColorStop(1, "#10171b");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, 320, 480);
    ctx.save();
    ctx.strokeStyle = palette[2]; ctx.globalAlpha = .34; ctx.lineWidth = 1;
    ctx.strokeRect(18, 18, 284, 444);
    ctx.strokeRect(26, 26, 268, 428);
    ctx.restore();
    ctx.fillStyle = palette[2]; ctx.textAlign = "center";
    ctx.font = "500 10px monospace"; ctx.fillText("CLICKERS", 160, 58);
    return { c, ctx, palette };
  }
  function finishCover(c, ctx) {
    for (let i = 0; i < 950; i++) {
      ctx.fillStyle = i % 3 ? "rgba(238,222,190,.05)" : "rgba(4,8,10,.12)";
      ctx.fillRect(Math.random() * 320, Math.random() * 480, Math.random() * 2 + .2, Math.random() * 2 + .2);
    }
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return texture;
  }
  // An unwritten volume: no title, because no published book exists for it.
  function blankCover(index) {
    const { c, ctx, palette } = newCoverCanvas(index);
    ctx.save(); ctx.globalAlpha = .22; ctx.strokeStyle = palette[2];
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.ellipse(160, 230, 40 + i * 18, 58 + i * 18, (i % 2 ? .12 : -.12), 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = .5; ctx.strokeStyle = palette[2]; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(110, 400); ctx.lineTo(210, 400); ctx.stroke();
    return finishCover(c, ctx);
  }
  // Typographic stand-in for a real book while its cover image loads (or if it has none).
  function titleCover(book, index) {
    const { c, ctx, palette } = newCoverCanvas(index);
    ctx.fillStyle = palette[2]; ctx.textAlign = "center";
    ctx.font = "bold 28px Georgia";
    const words = String(book.title || "").split(/\s+/); const lines = []; let line = "";
    words.forEach((word) => {
      const test = line ? line + " " + word : word;
      if (ctx.measureText(test).width > 232 && line) { lines.push(line); line = word; } else line = test;
    });
    if (line) lines.push(line);
    lines.slice(0, 5).forEach((text, i) => ctx.fillText(text, 160, 190 + i * 36, 240));
    ctx.font = "italic 13px Georgia";
    ctx.fillText(String(book.author || "Yung Dharick"), 160, 420, 240);
    return finishCover(c, ctx);
  }

  const clothColours = [0x33271f, 0x253238, 0x424033, 0x342e3c, 0x2b2f26, 0x3b2a2d];
  function pageEdgeTexture(rotate) {
    const c = document.createElement("canvas"); c.width = 128; c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#cfc3a8"; ctx.fillRect(0, 0, 128, 64);
    for (let x = 0; x < 128; x += 2) {
      ctx.fillStyle = x % 6 ? "rgba(90,74,52,.16)" : "rgba(255,248,230,.2)";
      ctx.fillRect(x, 0, 1, 64);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    if (rotate) { t.center.set(.5, .5); t.rotation = Math.PI / 2; }
    return t;
  }
  const pageFace = new THREE.MeshStandardMaterial({ color: 0xcbbfa7, roughness: .92 });
  const pageForeEdge = new THREE.MeshStandardMaterial({ map: pageEdgeTexture(false), roughness: .95 });
  const pageTopEdge = new THREE.MeshStandardMaterial({ map: pageEdgeTexture(true), roughness: .95 });
  const blankTextures = Array.from({ length: 8 }, (_, index) => blankCover(index));
  const books = [];
  const pedestalBooks = [];
  const libTargets = [];
  const hitTargets = [];
  const bookCount = window.innerWidth < 760 ? (reducedMotion ? 28 : 48) : (reducedMotion ? 48 : 104);
  const sceneStudies = Object.values(WORLD_STUDIES);

  function makeBookGroup(index) {
    const data = state.books.length ? state.books[index % state.books.length] : sceneStudies[index % sceneStudies.length];
    const w = .86 + seeded(index + 1) * .28;
    const h = w * (1.28 + seeded(index + 9) * .22);
    const t = .13 + seeded(index + 17) * .26;
    const board = .028;
    const cloth = new THREE.MeshStandardMaterial({ color: clothColours[index % clothColours.length], roughness: .9, metalness: .02 });
    const front = new THREE.MeshStandardMaterial({ map: blankTextures[index % blankTextures.length], roughness: .8, metalness: .04 });
    const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(w, h, board), [cloth, cloth, cloth, cloth, front, cloth]);
    frontBoard.position.z = t / 2 - board / 2;
    const backBoard = new THREE.Mesh(new THREE.BoxGeometry(w, h, board), cloth);
    backBoard.position.z = -(t / 2 - board / 2);
    const spine = new THREE.Mesh(new THREE.BoxGeometry(.06, h, t), cloth);
    spine.position.x = -w / 2 + .03;
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(w - .1, h - .07, t - board * 2),
      [pageForeEdge, cloth, pageTopEdge, pageTopEdge, pageFace, pageFace]
    );
    block.position.x = .03;
    const group = new THREE.Group();
    group.add(frontBoard, backBoard, spine, block);
    const scale = random(.48, 1.12);
    group.scale.setScalar(scale);
    group.userData = {
      index,
      payload: data,
      offset: random(-64, 10),
      phase: random(0, Math.PI * 2),
      radius: random(3.4, 10.8),
      scale,
      spin: random(.18, .75),
      tilt: random(-.5, .5),
      focused: false,
      frontMaterial: front
    };
    return group;
  }
  function createBook(index) {
    const group = makeBookGroup(index);
    group.traverse((child) => {
      if (child.isMesh) { child.userData.bookRoot = group; hitTargets.push(child); }
    });
    scene.add(group);
    books.push(group);
    return group;
  }

  // Real catalogue covers: typographic stand-in first, then the published cover image.
  const coverCache = new Map();
  const coverLoader = new THREE.TextureLoader();
  coverLoader.setCrossOrigin("anonymous");
  function coverFor(book) {
    const key = String(book.id);
    if (coverCache.has(key)) return coverCache.get(key);
    const entry = { texture: titleCover(book, coverCache.size) };
    coverCache.set(key, entry);
    const url = String(book.cover || "").trim();
    if (url && !/^(?:data:|javascript:|\/\/)/i.test(url)) {
      coverLoader.load(url, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        entry.texture = texture;
        [...books, ...pedestalBooks].forEach((group) => {
          if (String(group.userData.payload?.id) === key) {
            group.userData.frontMaterial.map = texture;
            group.userData.frontMaterial.needsUpdate = true;
          }
        });
      }, undefined, () => {});
    }
    return entry;
  }

  for (let i = 0; i < bookCount; i++) createBook(i);

  // Deep-field stars: three layers move at different rates to sell the distance.
  function makeStars(count, radius, colour, opacity, zMin, zMax) {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const base = new THREE.Color(colour);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = random(-radius, radius);
      positions[i * 3 + 1] = random(-radius * .7, radius * .7);
      positions[i * 3 + 2] = random(zMin, zMax);
      const tint = base.clone().multiplyScalar(random(.45, 1.35));
      colors[i * 3] = tint.r; colors[i * 3 + 1] = tint.g; colors[i * 3 + 2] = tint.b;
      sizes[i] = random(.55, 2.2);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 1.2, sizeAttenuation: true, transparent: true, opacity,
      vertexColors: true, blending: THREE.AdditiveBlending, depthWrite: false
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);
    return points;
  }
  const starsFar = makeStars(2100, 42, "#9aaab0", .37, -75, -4);
  const starsNear = makeStars(650, 24, "#d3b787", .48, -20, 20);
  const starsMid = makeStars(900, 34, "#7e9aaa", .3, -55, 2);

  // A loose spiral of light creates the tunnel's depth; it is not a flat radial gradient.
  const vortex = new THREE.Group();
  const ribbonColours = [0xc7a06a, 0x849eaa, 0x77716a, 0xb9a27e, 0x526775];
  for (let strand = 0; strand < 7; strand++) {
    const points = [];
    const phase = strand / 7 * Math.PI * 2;
    for (let step = 0; step <= 150; step++) {
      const z = -55 + step / 150 * 70;
      const a = phase + z * .12;
      const radius = 5.6 + Math.sin(z * .17 + phase) * 1.15;
      points.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius * .68, z));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 260, strand % 2 ? .018 : .032, 5, false),
      new THREE.MeshBasicMaterial({ color: ribbonColours[strand % ribbonColours.length], transparent: true, opacity: strand % 2 ? .17 : .24, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    vortex.add(tube);
  }
  scene.add(vortex);

  // Floating leaf-sized pages give the vortex a second, lighter scale.
  const pageMaterialFloat = new THREE.MeshBasicMaterial({ color: 0xe0d2b9, side: THREE.DoubleSide, transparent: true, opacity: .56, depthWrite: false });
  const loosePages = [];
  const pageGeometry = new THREE.PlaneGeometry(.3, .43);
  for (let i = 0; i < (window.innerWidth < 760 ? 22 : 58); i++) {
    const page = new THREE.Mesh(pageGeometry, pageMaterialFloat.clone());
    page.position.set(random(-11, 11), random(-7, 7), random(-45, 15));
    page.rotation.set(random(0, 3), random(0, 3), random(0, 3));
    page.userData = { speed: random(2.2, 5.8), phase: random(0, 6), sway: random(.5, 2.2), startX: page.position.x, startY: page.position.y };
    scene.add(page);
    loosePages.push(page);
  }

  const intro = { active: false, t: 0, skipping: false, btn: null };
  function endIntro() {
    if (!intro.active) return;
    intro.active = false;
    camera.up.set(0, 1, 0);
    camera.fov = 48;
    camera.updateProjectionMatrix();
    camera.position.copy(cameraHome);
    state.speedBurst = 1;
    hero.classList.remove("is-intro");
    intro.btn?.remove();
    try { sessionStorage.setItem("clickers-intro", "1"); } catch (error) { /* storage unavailable */ }
  }
  function startIntro() {
    let seen = false;
    try { seen = sessionStorage.getItem("clickers-intro") === "1"; } catch (error) { /* ignore */ }
    if (reducedMotion || seen || location.hash) return;
    intro.active = true;
    hero.classList.add("is-intro");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cw-skip-intro";
    btn.innerHTML = "SKIP INTRO <span>→</span>";
    btn.addEventListener("click", () => { intro.skipping = true; });
    hero.appendChild(btn);
    intro.btn = btn;
    window.addEventListener("keydown", (event) => { if (event.key === "Escape") intro.skipping = true; });
  }

  let chamber = null;
  let chamberRing = null;
  let hovered = null;
  let lastTime = 0;
  let elapsed = 0;
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(2, 2);
  const clock = new THREE.Clock();
  const cameraPointer = new THREE.Vector2(0, 0);
  const selectedStudy = () => state.selected?.userData.payload || WORLD_STUDIES.cosmic;

  function hitBook(event) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(state.mode === "library" ? libTargets : hitTargets, false);
    const hit = hits.find((h) => h.object.userData.bookRoot?.visible !== false);
    return hit ? hit.object.userData.bookRoot : null;
  }

  function selectGroup(group) {
    if (!group) return;
    if (state.selected && state.selected !== group) state.selected.userData.focused = false;
    state.selected = group;
    group.userData.focused = true;
    const rawData = group.userData.payload || WORLD_STUDIES.cosmic;
    const data = { ...rawData, world: rawData.world || worldTypeForGenre(rawData.genre) };
    group.userData.payload = data;
    const isReal = data.id != null && !String(data.id).startsWith("world-");
    setDossier(data, isReal);
    endIntro();
  }

  canvas.addEventListener("pointermove", (event) => {
    if (!finePointer || state.mode === "chamber" || state.mode === "library") return;
    const rect = canvas.getBoundingClientRect();
    state.pointer.nx = ((event.clientX - rect.left) / rect.width - .5) * 2;
    state.pointer.ny = ((event.clientY - rect.top) / rect.height - .5) * 2;
    cameraPointer.set(state.pointer.nx, state.pointer.ny);
    const next = hitBook(event);
    if (next !== hovered) {
      hovered = next;
      $("cw-cursor")?.classList.toggle("is-book", Boolean(hovered));
      canvas.style.cursor = hovered ? "none" : "crosshair";
    }
  }, { passive: true });
  canvas.addEventListener("pointerleave", () => {
    hovered = null;
    $("cw-cursor")?.classList.remove("is-book");
    canvas.style.cursor = "default";
    cameraPointer.set(0, 0);
  });
  canvas.addEventListener("click", (event) => {
    if (state.mode === "chamber" || state.mode === "library") return;
    const target = hitBook(event) || hovered;
    if (target) selectGroup(target);
  });

  function removeChamber() {
    if (!chamber) return;
    scene.remove(chamber);
    chamber.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    chamber = null;
    chamberRing = null;
  }

  function makeChamber(type) {
    removeChamber();
    chamber = new THREE.Group();
    const metal = new THREE.MeshStandardMaterial({ color: 0x333b3b, roughness: .9, metalness: .2 });
    const stone = new THREE.MeshStandardMaterial({ color: 0x222b2c, roughness: .96 });
    const lit = new THREE.MeshBasicMaterial({ color: 0xc7a16c, transparent: true, opacity: .72 });
    const cool = new THREE.MeshBasicMaterial({ color: 0x819ba5, transparent: true, opacity: .45 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.2, .055, 10, 160), lit);
    ring.position.set(0, .15, -10);
    chamber.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6.05, .018, 8, 160), cool);
    ring2.position.set(0, .15, -10.4);
    ring2.rotation.z = .21;
    chamber.add(ring2);
    chamberRing = ring;

    const floor = new THREE.Mesh(new THREE.CircleGeometry(12, 72), new THREE.MeshBasicMaterial({ color: 0x10171b, transparent: true, opacity: .42, side: THREE.DoubleSide }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -5.4, -7);
    chamber.add(floor);

    if (type === "fantasy") {
      for (let i = 0; i < 18; i++) {
        const angle = i / 18 * Math.PI * 2;
        const height = random(3.2, 10);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(random(.2, .42), random(.3, .6), height, 7), stone);
        pillar.position.set(Math.cos(angle) * 10, -5 + height / 2, -8 + Math.sin(angle) * 8);
        pillar.rotation.z = random(-.13, .13);
        chamber.add(pillar);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(.9, .23, .9), metal);
        cap.position.copy(pillar.position);
        cap.position.y += height / 2;
        chamber.add(cap);
      }
      for (let i = 0; i < 12; i++) {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(random(.45, 1.1), 0), metal);
        rock.position.set(random(-11, 11), random(-4, 5), random(-18, -7));
        rock.rotation.set(random(0, 3), random(0, 3), random(0, 3));
        chamber.add(rock);
      }
    } else if (type === "mystery") {
      for (let i = 0; i < 8; i++) {
        const angle = i / 8 * Math.PI * 2;
        const x = Math.cos(angle) * 9;
        const z = -8 + Math.sin(angle) * 8;
        const frame = new THREE.Group();
        const left = new THREE.Mesh(new THREE.BoxGeometry(.22, 6.7, .42), metal);
        left.position.set(-1.12, -1.4, 0);
        const right = left.clone(); right.position.x = 1.12;
        const top = new THREE.Mesh(new THREE.BoxGeometry(2.45, .25, .5), metal);
        top.position.set(0, 1.98, 0);
        frame.add(left, right, top);
        frame.position.set(x, 0, z);
        frame.lookAt(0, 0, 0);
        chamber.add(frame);
        const slit = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 5.9), new THREE.MeshBasicMaterial({ color: 0xb7a07b, transparent: true, opacity: .06, side: THREE.DoubleSide }));
        slit.position.copy(frame.position);
        slit.position.y = .1;
        slit.lookAt(0, 0, 0);
        chamber.add(slit);
      }
    } else if (type === "romance") {
      const warmPlanet = new THREE.Mesh(new THREE.SphereGeometry(3.2, 40, 32), new THREE.MeshStandardMaterial({ color: 0x745347, roughness: .8, emissive: 0x26150f, emissiveIntensity: .35 }));
      warmPlanet.position.set(7, 3.8, -14);
      chamber.add(warmPlanet);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(4.8, .035, 10, 120), lit);
      halo.position.copy(warmPlanet.position);
      halo.rotation.set(1.12, .22, -.4);
      chamber.add(halo);
      for (let i = 0; i < 35; i++) {
        const fleck = new THREE.Mesh(new THREE.PlaneGeometry(random(.14, .34), random(.19, .42)), new THREE.MeshBasicMaterial({ color: 0xe3d0b0, side: THREE.DoubleSide, transparent: true, opacity: .58 }));
        fleck.position.set(random(-10, 10), random(-5, 7), random(-19, -4));
        fleck.rotation.set(random(0, 3), random(0, 3), random(0, 3));
        chamber.add(fleck);
      }
    } else {
      const planet = new THREE.Mesh(new THREE.SphereGeometry(3.5, 52, 40), new THREE.MeshStandardMaterial({ color: 0x71818a, roughness: .68, metalness: .16, emissive: 0x172b39, emissiveIntensity: .26 }));
      planet.position.set(8, 3.5, -17);
      chamber.add(planet);
      const planetaryRing = new THREE.Mesh(new THREE.TorusGeometry(5.2, .055, 10, 140), new THREE.MeshBasicMaterial({ color: 0xc4a777, transparent: true, opacity: .62 }));
      planetaryRing.position.copy(planet.position);
      planetaryRing.rotation.set(1.18, .24, -.32);
      chamber.add(planetaryRing);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(.8, 28, 20), new THREE.MeshStandardMaterial({ color: 0xaaa08c, roughness: .96 }));
      moon.position.set(-8, 4, -13);
      chamber.add(moon);
    }
    scene.add(chamber);
    scene.fog = new THREE.FogExp2(type === "fantasy" ? "#0b1213" : type === "mystery" ? "#080e13" : type === "romance" ? "#120e0e" : "#07101a", .012);
    cameraTarget.set(0, 0, 20);
  }

  function enterWorld(type) {
    if (state.mode === "library") { state.fromLibrary = true; restoreVortexScene(); }
    state.mode = "chamber";
    const book = state.selected;
    if (book) {
      book.userData.focused = true;
      book.userData.chamberTarget = true;
    }
    makeChamber(type || "cosmic");
    $("cw-scene-state").textContent = "WORLD CHAMBER";
    hero.classList.add("is-chamber");
  }

  function returnWorld() {
    state.mode = "vortex";
    removeChamber();
    if (state.selected) state.selected.userData.focused = false;
    scene.fog = new THREE.FogExp2("#05070a", .0085);
    cameraTarget.copy(cameraHome);
    $("cw-scene-state").textContent = state.paused ? "CURRENT PAUSED" : "CURRENT RUNNING";
    hero.classList.remove("is-chamber");
    if (state.fromLibrary) { state.fromLibrary = false; enterLibrary(); }
  }

  // ---- The Living Library: a walkable nave built in library.js, loaded on demand ----
  let library = null;
  let libHover = null;
  const walk = { x: 6, z: 6, yaw: 0, pitch: 0, keys: new Set(), fwd: 0, drag: null, bob: 0 };
  walk.x = 0;
  const tmpV = new THREE.Vector3();
  const libLights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffc98a, 150, 42, 1.5); l.visible = false; scene.add(l); return l; });
  const savedLights = { key: keyLight.intensity, cool: coolLight.intensity, rim: rimLight.intensity };
  const setVortexVisible = (v) => [vortex, starsFar, starsNear, starsMid, ...loosePages, ...books].forEach((o) => { o.visible = v; });

  async function ensureLibrary() {
    if (library) return library;
    const mod = await import("./library.js?v=20261218");
    library = mod.buildLibrary(THREE, { mobile: window.innerWidth < 760, random });
    library.root.visible = false;
    scene.add(library.root);
    library.slots.forEach((slot, i) => {
      const g = makeBookGroup(i);
      g.scale.setScalar(1.15);
      g.position.set(slot.x, slot.y, slot.z);
      g.userData.base = { y: slot.y, rotY: -slot.side * .4, scale: 1.15 };
      g.rotation.x = -.3;
      g.traverse((child) => { if (child.isMesh) { child.userData.bookRoot = g; libTargets.push(child); } });
      g.visible = false;
      library.root.add(g);
      pedestalBooks.push(g);
    });
    assignPedestals();
    return library;
  }

  // Real catalogue books go on the lecterns; until any exist, the four world studies do.
  function assignPedestals() {
    if (!library) return;
    const real = state.books.length > 0;
    const count = Math.min(real ? state.books.length : sceneStudies.length, pedestalBooks.length);
    pedestalBooks.forEach((g, i) => {
      g.visible = i < count;
      if (i >= count) return;
      const front = g.userData.frontMaterial;
      if (real) {
        const b = state.books[i];
        g.userData.payload = { ...b, world: worldTypeForGenre(b.genre) };
        front.map = coverFor(b).texture;
      } else {
        g.userData.payload = sceneStudies[i];
        front.map = blankTextures[i % blankTextures.length];
      }
      front.needsUpdate = true;
    });
  }

  async function enterLibrary() {
    endIntro();
    try { await ensureLibrary(); } catch (error) { console.warn("The library could not be built.", error); return; }
    closeDossier();
    state.mode = "library";
    setVortexVisible(false);
    library.root.visible = true;
    scene.background.set("#0b0806");
    scene.fog = new THREE.FogExp2(0x0b0806, .017);
    keyLight.intensity = coolLight.intensity = rimLight.intensity = 0;
    libLights.forEach((l) => { l.visible = true; });
    camera.fov = 66;
    camera.updateProjectionMatrix();
    camera.rotation.order = "YXZ";
    hero.classList.remove("is-chamber");
    hero.classList.add("is-library");
    $("cw-scene-state").textContent = "THE LIVING LIBRARY";
  }

  function restoreVortexScene() {
    if (library) library.root.visible = false;
    libLights.forEach((l) => { l.visible = false; });
    setVortexVisible(true);
    keyLight.intensity = savedLights.key; coolLight.intensity = savedLights.cool; rimLight.intensity = savedLights.rim;
    scene.background.set("#05070a");
    scene.fog = new THREE.FogExp2("#05070a", .0085);
    camera.fov = 48;
    camera.updateProjectionMatrix();
    camera.rotation.order = "XYZ";
    camera.up.set(0, 1, 0);
    hero.classList.remove("is-library");
    libHover = null;
    walk.keys.clear(); walk.fwd = 0; walk.drag = null;
  }

  function leaveLibrary() {
    restoreVortexScene();
    state.mode = "vortex";
    closeDossier();
    cameraTarget.copy(cameraHome);
    $("cw-scene-state").textContent = state.paused ? "CURRENT PAUSED" : "CURRENT RUNNING";
  }

  function updateLibrary(dt, t) {
    const k = walk.keys;
    const f = clamp((k.has("w") || k.has("arrowup") ? 1 : 0) - (k.has("s") || k.has("arrowdown") ? 1 : 0) + walk.fwd, -1, 1);
    const s = (k.has("d") ? 1 : 0) - (k.has("a") ? 1 : 0);
    if (k.has("arrowleft")) walk.yaw += 1.6 * dt;
    if (k.has("arrowright")) walk.yaw -= 1.6 * dt;
    const speed = k.has("shift") ? 8 : 4.2;
    const sin = Math.sin(walk.yaw), cos = Math.cos(walk.yaw);
    walk.x += (-sin * f + cos * s) * speed * dt;
    walk.z += (-cos * f - sin * s) * speed * dt;
    tmpV.set(walk.x, 0, walk.z);
    library.constrain(tmpV);
    walk.x = tmpV.x; walk.z = tmpV.z;
    walk.bob += dt * (f || s ? 9 : 0);
    camera.position.set(walk.x, 1.75 + (reducedMotion ? 0 : Math.sin(walk.bob) * .035), walk.z);
    camera.rotation.set(walk.pitch, walk.yaw, 0);
    libLights[0].position.set(walk.x + 2, 9, walk.z - 5);
    libLights[1].position.set(walk.x - 2, 9, walk.z - 26);
    libLights[2].position.set(walk.x, 7, walk.z + 6);
    library.update(t);
    pedestalBooks.forEach((g, i) => {
      if (!g.visible) return;
      const b = g.userData.base, hot = g === libHover;
      g.position.y = b.y + Math.sin(t * .8 + i) * .05 + (hot ? .12 : 0);
      g.scale.setScalar(lerp(g.scale.x, b.scale * (hot ? 1.18 : 1), .12));
      g.rotation.y = lerp(g.rotation.y, hot ? b.rotY * .3 : b.rotY + Math.sin(t * .3 + i) * .12, .1);
    });
    composer.render();
  }

  window.addEventListener("keydown", (event) => {
    if (state.mode !== "library" || event.target.closest?.("input,textarea")) return;
    const key = event.key.toLowerCase();
    if (key === "escape") { leaveLibrary(); return; }
    walk.keys.add(key);
    if (key.startsWith("arrow") || key === " ") event.preventDefault();
  });
  window.addEventListener("keyup", (event) => walk.keys.delete(event.key.toLowerCase()));
  window.addEventListener("blur", () => walk.keys.clear());
  canvas.addEventListener("wheel", (event) => {
    if (state.mode !== "library") return;
    event.preventDefault();
    const d = clamp(event.deltaY * .01, -2, 2);
    walk.x += -Math.sin(walk.yaw) * d; walk.z += -Math.cos(walk.yaw) * d;
  }, { passive: false });
  canvas.addEventListener("pointerdown", (event) => {
    if (state.mode !== "library") return;
    walk.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: 0 };
    canvas.setPointerCapture?.(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (state.mode !== "library") return;
    const d = walk.drag;
    if (d && d.id === event.pointerId) {
      const dx = event.clientX - d.x, dy = event.clientY - d.y;
      d.x = event.clientX; d.y = event.clientY; d.moved += Math.abs(dx) + Math.abs(dy);
      walk.yaw -= dx * .0042;
      walk.pitch = clamp(walk.pitch - dy * .0035, -1.1, 1.1);
      return;
    }
    libHover = hitBook(event);
    canvas.style.cursor = libHover ? "pointer" : "grab";
  });
  canvas.addEventListener("pointerup", (event) => {
    if (state.mode !== "library") return;
    const d = walk.drag;
    walk.drag = null;
    if (d && d.moved < 8) { const hit = hitBook(event); if (hit) selectGroup(hit); }
  });

  const enterBtn = document.createElement("button");
  enterBtn.type = "button"; enterBtn.className = "cw-enter-library"; enterBtn.innerHTML = "ENTER THE LIBRARY <span>↗</span>";
  enterBtn.addEventListener("click", enterLibrary);
  hero.appendChild(enterBtn);
  const libUI = document.createElement("div");
  libUI.className = "cw-lib-ui";
  libUI.innerHTML = '<button type="button" class="cw-lib-leave">LEAVE THE LIBRARY <span>↑</span></button><p class="cw-lib-hint">DRAG TO LOOK · W A S D OR ARROWS TO WALK · SCROLL TO MOVE · CLICK A BOOK</p><div class="cw-lib-pad"><button type="button" data-dir="1" aria-label="Walk forward">▲</button><button type="button" data-dir="-1" aria-label="Walk back">▼</button></div>';
  hero.appendChild(libUI);
  libUI.querySelector(".cw-lib-leave").addEventListener("click", leaveLibrary);
  libUI.querySelectorAll(".cw-lib-pad button").forEach((button) => {
    const dir = Number(button.dataset.dir);
    button.addEventListener("pointerdown", (event) => { event.preventDefault(); walk.fwd = dir; });
    ["pointerup", "pointerleave", "pointercancel"].forEach((name) => button.addEventListener(name, () => { walk.fwd = 0; }));
  });

  window.__CLICKERS_WORLD__ = {
    setTheme(type) {
      const themes = {
        classics: { bg: "#261a15", fog: "#261a15", ambient: 0xb18a62, key: 0xc89d54, fill: 0x8d6041 },
        fantasy: { bg: "#18231b", fog: "#18231b", ambient: 0x718d72, key: 0x8eaa70, fill: 0x315b43 },
        mystery: { bg: "#1b252d", fog: "#1b252d", ambient: 0x71899a, key: 0x9ab4c4, fill: 0x526f89 },
        cosmic: { bg: "#1A1412", fog: "#1A1412", ambient: 0xb18a62, key: 0xc89d54, fill: 0x8a7660 }
      };
      const palette = themes[type] || themes.cosmic;
      scene.background.set(palette.bg);
      scene.fog.color.set(palette.fog);
      ambientLight.color.setHex(palette.ambient);
      keyLight.color.setHex(palette.key);
      coolLight.color.setHex(palette.fill);
    },
    setCatalogue(catalogue) {
      if (!Array.isArray(catalogue) || !catalogue.length) return;
      books.forEach((group, index) => {
        const book = catalogue[index % catalogue.length];
        group.userData.payload = { ...book, world: worldTypeForGenre(book.genre) };
        const front = group.userData.frontMaterial;
        front.map = coverFor(book).texture;
        front.needsUpdate = true;
      });
      assignPedestals();
    },
    openStudy(study) {
      const group = state.selected || books.find((item) => item.userData.payload?.id === study.id) || books[Math.floor(Math.random() * books.length)];
      if (group) {
        state.selected = group;
        group.userData.payload = study;
        group.userData.focused = true;
      }
      setDossier(study, false);
    },
    enterChamber: enterWorld,
    returnToVortex: returnWorld
  };
  window.__CLICKERS_WORLD__.setCatalogue(state.books);

  function resize() {
    const width = hero.clientWidth;
    const height = hero.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 760 ? 1.35 : 1.65));
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    bloom.setSize(width, height);
  }
  window.addEventListener("resize", resize, { passive: true });

  const intersection = new IntersectionObserver((entries) => {
    state.visible = entries[0].isIntersecting;
  }, { threshold: .02 });
  intersection.observe(hero);
  document.addEventListener("visibilitychange", () => { state.visible = !document.hidden; });

  function animate(now = 0) {
    state.raf = requestAnimationFrame(animate);
    if (!state.visible) return;
    const dt = Math.min(.05, (now - lastTime) / 1000 || 0);
    lastTime = now;
    if (!state.paused) elapsed += dt * state.speed * state.speedBurst;
    const t = elapsed;
    if (state.mode === "library" && library) { updateLibrary(dt, t); return; }
    if (intro.active) {
      intro.t += dt / 5.2 * (intro.skipping ? 8 : 1);
      const k = Math.min(1, intro.t);
      const e = 1 - Math.pow(1 - k, 3.4);
      camera.position.set(lerp(4.5, 0, e), lerp(-2.6, 0, e), lerp(68, cameraHome.z, e));
      camera.fov = lerp(82, 48, e);
      camera.updateProjectionMatrix();
      const roll = (1 - e) * .5;
      camera.up.set(Math.sin(roll), Math.cos(roll), 0);
      state.speedBurst = 1 + (1 - e) * 3.2;
      camera.lookAt(0, 0, 0);
      if (intro.t >= 1) endIntro();
    } else {
      camera.position.x = lerp(camera.position.x, cameraTarget.x + cameraPointer.x * (state.mode === "chamber" ? .5 : .85), .035);
      camera.position.y = lerp(camera.position.y, cameraTarget.y - cameraPointer.y * .55, .035);
      camera.position.z = lerp(camera.position.z, cameraTarget.z, .025);
      camera.lookAt(0, 0, 0);
    }
    vortex.rotation.z = t * .018;
    starsFar.rotation.z = t * .001;
    starsNear.rotation.z = -t * .004;
    starsMid.rotation.z = t * .0025;
    keyLight.position.x = -5 + Math.sin(t * .22) * 2;
    coolLight.position.y = -2 + Math.cos(t * .17) * 2;

    books.forEach((book, index) => {
      const data = book.userData;
      const active = data.focused || (state.mode === "chamber" && book === state.selected);
      if (active) {
        const targetScale = state.mode === "chamber" ? 0.001 : 2.12;
        const targetZ = state.mode === "chamber" ? -1 : 4.5;
        book.position.x = lerp(book.position.x, 0, .055);
        book.position.y = lerp(book.position.y, 0, .055);
        book.position.z = lerp(book.position.z, targetZ, .055);
        book.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), .05);
        book.rotation.x = lerp(book.rotation.x, 0, .06);
        book.rotation.y = lerp(book.rotation.y, 0, .06);
        book.rotation.z = lerp(book.rotation.z, 0, .06);
        return;
      }
      if (state.mode === "chamber") {
        book.visible = false;
        return;
      }
      book.visible = true;
      const z = ((data.offset + t * (reducedMotion ? 1.2 : 7.7)) % 79) - 54;
      const angle = data.phase + t * data.spin * .27 + z * .085;
      const radius = data.radius + Math.sin(t * .45 + data.phase) * .45;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius * .68 + Math.sin(t * .55 + data.phase) * .22;
      book.position.x = lerp(book.position.x, px, .11);
      book.position.y = lerp(book.position.y, py, .11);
      book.position.z = z;
      const near = clamp((z + 25) / 25, 0, 1);
      const hoverBoost = book === hovered ? 1.23 : 1;
      const targetScale = data.scale * (1 + near * .56) * hoverBoost;
      book.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), .09);
      book.rotation.x = Math.sin(t * data.spin + data.phase) * .25 + data.tilt;
      book.rotation.y = Math.cos(t * data.spin * .7 + data.phase) * .3 + Math.sin(angle) * .28;
      book.rotation.z += (data.spin * .003) * (index % 2 ? 1 : -1);
      if (book === hovered) {
        book.rotation.x = lerp(book.rotation.x, 0, .3);
        book.rotation.y = lerp(book.rotation.y, -.3, .3);
      }
    });

    loosePages.forEach((page) => {
      const p = page.userData;
      if (!state.paused) {
        page.position.z += dt * p.speed * state.speedBurst;
        page.position.x = p.startX + Math.sin(t * .7 + p.phase) * p.sway;
        page.position.y = p.startY + Math.cos(t * .6 + p.phase) * p.sway;
        page.rotation.x += dt * .38;
        page.rotation.y += dt * .24;
        page.rotation.z += dt * .3;
        if (page.position.z > 20) page.position.z = -47;
      }
    });
    if (chamberRing) chamberRing.rotation.z = Math.sin(t * .12) * .08;
    composer.render();
  }
  startIntro();
  requestAnimationFrame(animate);
  window.addEventListener("pagehide", () => cancelAnimationFrame(state.raf), { once: true });
}

function startFallback() {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0, height = 0, time = 0, paused = reducedMotion;
  const objects = Array.from({ length: 65 }, (_, index) => ({
    x: Math.random(), y: Math.random(), z: Math.random(), size: 13 + Math.random() * 40,
    angle: Math.random() * Math.PI * 2, speed: .14 + Math.random() * .5, tone: index % 3
  }));
  function resize() {
    const bounds = hero.getBoundingClientRect();
    width = canvas.width = Math.round(bounds.width * Math.min(devicePixelRatio, 1.6));
    height = canvas.height = Math.round(bounds.height * Math.min(devicePixelRatio, 1.6));
    canvas.style.width = bounds.width + "px";
    canvas.style.height = bounds.height + "px";
    ctx.setTransform(Math.min(devicePixelRatio, 1.6), 0, 0, Math.min(devicePixelRatio, 1.6), 0, 0);
  }
  function draw() {
    requestAnimationFrame(draw);
    if (paused) return;
    time += .007;
    const w = width / Math.min(devicePixelRatio, 1.6), h = height / Math.min(devicePixelRatio, 1.6);
    ctx.clearRect(0, 0, w, h);
    const glow = ctx.createRadialGradient(w * .68, h * .48, 4, w * .68, h * .48, h * .72);
    glow.addColorStop(0, "rgba(143,112,76,.12)"); glow.addColorStop(1, "rgba(5,7,10,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
    objects.forEach((book) => {
      book.z += book.speed * .002;
      if (book.z > 1) { book.z = 0; book.x = Math.random(); book.y = Math.random(); }
      const depth = .18 + book.z * 1.1;
      const x = w * (.68 + (book.x - .5) * depth) + Math.cos(time + book.angle) * 22;
      const y = h * (.5 + (book.y - .5) * depth) + Math.sin(time * .8 + book.angle) * 15;
      const size = book.size * depth;
      ctx.save(); ctx.translate(x, y); ctx.rotate(book.angle + time * book.speed * .1);
      ctx.shadowColor = "rgba(194,157,101,.35)"; ctx.shadowBlur = 18 * depth;
      ctx.fillStyle = ["#273b42", "#514032", "#39343e"][book.tone];
      ctx.fillRect(-size * .35, -size * .5, size * .7, size);
      ctx.fillStyle = "#d1b487"; ctx.globalAlpha = .65;
      ctx.fillRect(-size * .29, -size * .42, size * .58, 1);
      ctx.globalAlpha = .2; ctx.fillRect(-size * .29, size * .28, size * .58, 1);
      ctx.restore();
    });
  }
  resize(); window.addEventListener("resize", resize, { passive: true });
  $("cw-pause")?.addEventListener("click", () => { paused = !paused; });
  $("cw-scene-state").textContent = "ILLUSTRATED FALLBACK";
  requestAnimationFrame(draw);
}

startThreeWorld().catch((error) => {
  console.warn("The 3D renderer is unavailable; using the lightweight scene fallback.", error);
  startFallback();
});

$("year").textContent = String(new Date().getFullYear());