import * as THREE from "https://jsdelivr.net";

const PROVINCES = [
  "01 Adana|Akdeniz","02 Adıyaman|Güneydoğu","03 Afyonkarahisar|Ege","04 Ağrı|Doğu Anadolu",
  "05 Amasya|Karadeniz","06 Ankara|İç Anadolu","07 Antalya|Akdeniz","08 Artvin|Karadeniz",
  "09 Aydın|Ege","10 Balıkesir|Marmara","11 Bilecik|Marmara","12 Bingöl|Doğu Anadolu",
  "13 Bitlis|Doğu Anadolu","14 Bolu|Karadeniz","15 Burdur|Akdeniz","16 Bursa|Marmara",
  "17 Çanakkale|Marmara","18 Çankırı|İç Anadolu","19 Çorum|Karadeniz","20 Denizli|Ege",
  "21 Diyarbakır|Güneydoğu","22 Edirne|Marmara","23 Elazığ|Doğu Anadolu","24 Erzincan|Doğu Anadolu",
  "25 Erzurum|Doğu Anadolu","26 Eskişehir|İç Anadolu","27 Gaziantep|Güneydoğu","28 Giresun|Karadeniz",
  "29 Gümüşhane|Karadeniz","30 Hakkâri|Doğu Anadolu","31 Hatay|Akdeniz","32 Isparta|Akdeniz",
  "33 Mersin|Akdeniz","34 İstanbul|Marmara","35 İzmir|Ege","36 Kars|Doğu Anadolu",
  "37 Kastamonu|Karadeniz","38 Kayseri|İç Anadolu","39 Kırklareli|Marmara","40 Kırşehir|İç Anadolu",
  "41 Kocaeli|Marmara","42 Konya|İç Anadolu","43 Kütahya|Ege","44 Malatya|Doğu Anadolu",
  "45 Manisa|Ege","46 Kahramanmaraş|Akdeniz","47 Mardin|Güneydoğu","48 Muğla|Ege",
  "49 Muş|Doğu Anadolu","50 Nevşehir|İç Anadolu","51 Niğde|İç Anadolu","52 Ordu|Karadeniz",
  "53 Rize|Karadeniz","54 Sakarya|Marmara","55 Samsun|Karadeniz","56 Siirt|Güneydoğu",
  "57 Sinop|Karadeniz","58 Sivas|İç Anadolu","59 Tekirdağ|Marmara","60 Tokat|Karadeniz",
  "61 Trabzon|Karadeniz","62 Tunceli|Doğu Anadolu","63 Şanlıurfa|Güneydoğu","64 Uşak|Ege",
  "65 Van|Doğu Anadolu","66 Yozgat|İç Anadolu","67 Zonguldak|Karadeniz","68 Aksaray|İç Anadolu",
  "69 Bayburt|Karadeniz","70 Karaman|İç Anadolu","71 Kırıkkale|İç Anadolu","72 Batman|Güneydoğu",
  "73 Şırnak|Güneydoğu","74 Bartın|Karadeniz","75 Ardahan|Doğu Anadolu","76 Iğdır|Doğu Anadolu",
  "77 Yalova|Marmara","78 Karabük|Karadeniz","79 Kilis|Güneydoğu","80 Osmaniye|Akdeniz","81 Düzce|Karadeniz"
];

const REGION_PALETTE = {
  "Marmara": { ground: 0x3b4248, bldg: [0xcbd5e1, 0x94a3b8, 0xe2e8f0, 0x64748b], tree: 0x166534, sea: true },
  "Ege": { ground: 0x57534e, bldg: [0xf8fafc, 0xf1f5f9, 0xe0f2fe, 0xdbeafe], tree: 0x15803d, sea: true },
  "Akdeniz": { ground: 0x6b5b45, bldg: [0xfef3c7, 0xf8fafc, 0xfde68a, 0xe2e8f0], tree: 0x16a34a, sea: true },
  "İç Anadolu": { ground: 0x786851, bldg: [0xd6d3d1, 0xe7e5e4, 0xc7d2fe, 0xa8a29e], tree: 0x4d7c0f, sea: false },
  "Karadeniz": { ground: 0x264631, bldg: [0xe2e8f0, 0xd97706, 0xcbd5e1, 0x9ca3af], tree: 0x14532d, sea: true },
  "Doğu Anadolu": { ground: 0x685c53, bldg: [0xd6d3d1, 0x9ca3af, 0xe5e7eb, 0x78716c], tree: 0x3f6212, sea: false },
  "Güneydoğu": { ground: 0x8c7355, bldg: [0xfde68a, 0xd97706, 0xe7e5e4, 0xd6c3a5], tree: 0x65a30d, sea: false }
};

const citySelect = document.getElementById("citySelect");
PROVINCES.forEach((p, idx) => {
  const [name, reg] = p.split("|");
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = `${name} (${reg})`;
  if (idx === 33) opt.selected = true;
  citySelect.appendChild(opt);
});

const canvas = document.getElementById("gameCanvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 650);
scene.add(camera);

const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x334155, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
sunLight.position.set(120, 180, 90);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 480;
const d = 160;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
scene.add(sunLight);

function applyWeather(mode) {
  if (mode === "sunset") {
    scene.background = new THREE.Color(0xd97706);
    scene.fog = new THREE.FogExp2(0xc2410c, 0.0032);
    sunLight.color.setHex(0xfb923c);
    sunLight.intensity = 2.4;
    hemiLight.color.setHex(0xfed7aa);
  } else if (mode === "overcast") {
    scene.background = new THREE.Color(0x64748b);
    scene.fog = new THREE.FogExp2(0x64748b, 0.0055);
    sunLight.color.setHex(0xe2e8f0);
    sunLight.intensity = 1.2;
    hemiLight.color.setHex(0xcbd5e1);
  } else {
    scene.background = new THREE.Color(0x60a5fa);
    scene.fog = new THREE.FogExp2(0x93c5fd, 0.0024);
    sunLight.color.setHex(0xfffbeb);
    sunLight.intensity = 2.2;
    hemiLight.color.setHex(0xe0f2fe);
  }
}
const worldGroup = new THREE.Group();
scene.add(worldGroup);

let colliders = [];
let vehicles = [];
let enemies = [];
let pickups = [];
let bullets = [];

function makeAsphaltTex() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#1e242b";
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    g.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.08)";
    g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  g.fillStyle = "#facc15";
  g.fillRect(125, 0, 6, 90);
  g.fillRect(125, 140, 6, 90);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function makeFacadeTex(baseHex) {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#" + baseHex.toString(16).padStart(6, "0");
  g.fillRect(0, 0, 128, 256);
  for (let y = 14; y < 236; y += 26) {
    for (let x = 12; x < 110; x += 28) {
      g.fillStyle = Math.random() > 0.25 ? "#1e293b" : "#fef08a";
      g.fillRect(x, y, 18, 16);
      g.strokeStyle = "rgba(255,255,255,.22)";
      g.strokeRect(x, y, 18, 16);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

const roadTex = makeAsphaltTex();

function seededRand(seed) {
  let s = (seed + 1) * 9301 + 49297;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function createVehicleMesh(colorHex, isPolice = false) {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, metalness: 0.65, roughness: 0.25 });
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 4.5), bodyMat);
  chassis.position.y = 0.75;
  chassis.castShadow = true;
  car.add(chassis);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.72, 2.3),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.15 })
  );
  cabin.position.set(0, 1.48, -0.2);
  cabin.castShadow = true;
  car.add(cabin);

  if (isPolice) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.16, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 1.4 })
    );
    bar.position.set(0, 1.92, -0.2);
    car.add(bar);
  }

  const wGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 12);
  wGeo.rotateZ(Math.PI / 2);
  const wMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });
  [[-1.1, 0.42, 1.4], [1.1, 0.42, 1.4], [-1.1, 0.42, -1.4], [1.1, 0.42, -1.4]].forEach(p => {
    const w = new THREE.Mesh(wGeo, wMat);
    w.position.set(...p);
    car.add(w);
  });
  return car;
}

function createEnemyMesh() {
  const g = new THREE.Group();
  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 1.15, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7 })
  );
  torso.position.y = 1.15;
  torso.castShadow = true;
  g.add(torso);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.6 })
  );
  head.position.y = 1.98;
  head.castShadow = true;
  g.add(head);

  const gun = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.14, 0.75),
    new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.8, roughness: 0.3 })
  );
  gun.position.set(0.35, 1.32, 0.35);
  g.add(gun);
  return g;
}

function buildCity(provinceIdx) {
  while (worldGroup.children.length) worldGroup.remove(worldGroup.children[0]);
  colliders = []; vehicles = []; enemies = []; pickups = []; bullets = [];

  const [provName, region] = PROVINCES[provinceIdx].split("|");
  const pal = REGION_PALETTE[region];
  const rand = seededRand(provinceIdx);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(520, 520),
    new THREE.MeshStandardMaterial({ color: pal.ground, roughness: 0.92 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  worldGroup.add(ground);

  if (pal.sea) {
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(520, 180),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.75, roughness: 0.18 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(0, 0.06, -245);
    worldGroup.add(sea);
  }

  const step = 48;
  for (let x = -192; x <= 192; x += step) {
    const rNS = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 420),
      new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.75 })
    );
    rNS.rotation.x = -Math.PI / 2;
    rNS.position.set(x, 0.04, 0);
    rNS.receiveShadow = true;
    worldGroup.add(rNS);

    const rEW = new THREE.Mesh(
      new THREE.PlaneGeometry(420, 12),
      new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.75 })
    );
    rEW.rotation.x = -Math.PI / 2;
    rEW.position.set(0, 0.05, x);
    rEW.receiveShadow = true;
    worldGroup.add(rEW);
  }

  for (let gx = -168; gx <= 168; gx += step) {
    for (let gz = -144; gz <= 168; gz += step) {
      if (Math.abs(gx) < 28 && Math.abs(gz) < 28) continue;
      const w = 18 + rand() * 11;
      const d = 18 + rand() * 11;
      const h = (provinceIdx === 33 || provinceIdx === 5 || provinceIdx === 34)
        ? 18 + rand() * 44
        : 10 + rand() * 24;
      const col = pal.bldg[Math.floor(rand() * pal.bldg.length)];
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ map: makeFacadeTex(col), roughness: 0.65, metalness: 0.1 })
      );
      mesh.position.set(gx, h / 2, gz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      worldGroup.add(mesh);
      colliders.push({ minX: gx - w / 2 - 0.7, maxX: gx + w / 2 + 0.7, minZ: gz - d / 2 - 0.7, maxZ: gz + d / 2 + 0.7 });

      if (rand() > 0.35) {
        const tree = new THREE.Mesh(
          new THREE.ConeGeometry(2.2, 6.5, 8),
          new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.85 })
        );
        tree.position.set(gx + w / 2 + 2.4, 3.25, gz);
        tree.castShadow = true;
        worldGroup.add(tree);
      }
    }
  }

  const carColors = [0xdc2626, 0xf8fafc, 0x1e293b, 0x2563eb, 0xf59e0b, 0x059669];
  for (let i = 0; i < 14; i++) {
    const lane = (-4 + (i % 9)) * step;
    const axis = i % 2 === 0 ? "z" : "x";
    const mesh = createVehicleMesh(carColors[i % carColors.length], i % 5 === 0);
    if (axis === "z") mesh.position.set(lane + 2.6, 0, -160 + i * 24);
    else { mesh.position.set(-160 + i * 24, 0, lane - 2.6); mesh.rotation.y = Math.PI / 2; }
    worldGroup.add(mesh);
    vehicles.push({ mesh, axis, dir: i % 3 === 0 ? -1 : 1, speed: 12 + (i % 5) * 2 });
  }

  for (let i = 0; i < 8; i++) {
    const em = createEnemyMesh();
    const ang = (i / 8) * Math.PI * 2;
    const rad = 55 + (i % 3) * 38;
    em.position.set(Math.cos(ang) * rad, 0, Math.sin(ang) * rad);
    worldGroup.add(em);
    enemies.push({ mesh: em, hp: 100, fireCd: 1 + rand() * 1.5 });
  }

  for (let i = 0; i < 6; i++) {
    const pk = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.1, 1.1),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x10b981 : 0x38bdf8,
        emissive: i % 2 === 0 ? 0x059669 : 0x0284c7,
        emissiveIntensity: 0.6
      })
    );
    pk.position.set((-2 + i) * 32, 0.8, (i % 2 === 0 ? 24 : -24));
    worldGroup.add(pk);
    pickups.push({ mesh: pk, type: i % 2 === 0 ? "hp" : "armor" });
  }
}
const WEAPONS = [
  { name: "SAR-9 TABANCA", mag: 15, ammo: 15, reserve: 90, dmg: 34, rate: 0.22, zoom: 62 },
  { name: "MPT-76 PİYADE TÜFEĞİ", mag: 30, ammo: 30, reserve: 150, dmg: 28, rate: 0.11, zoom: 55 },
  { name: "POMPALI TÜFEK", mag: 8, ammo: 8, reserve: 40, dmg: 85, rate: 0.65, zoom: 65 },
  { name: "BORA-12 KESKİN NİŞANCI", mag: 5, ammo: 5, reserve: 25, dmg: 140, rate: 0.9, zoom: 22 }
];

const gunGroup = new THREE.Group();
const gunBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.11, 0.14, 0.62),
  new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.25 })
);
const muzzleFlash = new THREE.PointLight(0xfbbf24, 0, 8);
muzzleFlash.position.set(0, 0.04, -0.42);
gunGroup.add(gunBody, muzzleFlash);
gunGroup.position.set(0.28, -0.24, -0.52);
camera.add(gunGroup);

const player = {
  pos: new THREE.Vector3(0, 1.75, 0),
  velY: 0, yaw: 0, pitch: 0,
  hp: 100, armor: 100, cash: 2500, stars: 0,
  wepIdx: 1, fireTimer: 0, zooming: false,
  inCar: null, carSpeed: 0,
  kills: 0, targetKills: 5, provIdx: 33
};

const keys = {};
let isFiring = false, isLocked = false;

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(t._tm);
  t._tm = setTimeout(() => { t.style.display = "none"; }, 2600);
}

function updateHUD() {
  const [name, reg] = PROVINCES[player.provIdx].split("|");
  document.getElementById("hudCity").textContent = `${name.toUpperCase()} • ${reg.toUpperCase()}`;
  document.getElementById("hudMission").textContent =
    `Görev: Bölge hedeflerini temizle (${player.kills}/${player.targetKills})`;
  document.getElementById("hudStars").textContent =
    "★".repeat(player.stars) + "☆".repeat(5 - player.stars);
  document.getElementById("hudCash").textContent = "₺ " + player.cash.toLocaleString("tr-TR");
  document.getElementById("hpVal").textContent = Math.max(0, Math.round(player.hp));
  document.getElementById("hpBar").style.width = Math.max(0, player.hp) + "%";
  document.getElementById("arVal").textContent = Math.max(0, Math.round(player.armor));
  document.getElementById("arBar").style.width = Math.max(0, player.armor) + "%";
  const w = WEAPONS[player.wepIdx];
  document.getElementById("wepName").textContent = w.name;
  document.getElementById("ammoTxt").textContent = `${w.ammo} / ${w.reserve}`;
}

function selectWeapon(idx) {
  player.wepIdx = idx;
  gunBody.scale.z = idx === 0 ? 0.55 : idx === 3 ? 1.45 : 1.0;
  updateHUD();
}

function reloadWeapon() {
  const w = WEAPONS[player.wepIdx];
  const need = w.mag - w.ammo;
  if (need <= 0 || w.reserve <= 0) return;
  const load = Math.min(need, w.reserve);
  w.ammo += load;
  w.reserve -= load;
  showToast("Şarjör Yenilendi!");
  updateHUD();
}

function fireWeapon() {
  if (player.inCar) return;
  const w = WEAPONS[player.wepIdx];
  if (player.fireTimer > 0) return;
  if (w.ammo <= 0) { reloadWeapon(); return; }

  w.ammo--;
  player.fireTimer = w.rate;
  muzzleFlash.intensity = 6;
  gunGroup.position.z = -0.42;
  player.pitch = Math.min(1.4, player.pitch + 0.018);

  const ray = new THREE.Raycaster();
  ray.setFromCamera(new THREE.Vector2(0, 0), camera);

  for (let i = enemies.length - 1; i >= 0; i--) {
    const em = enemies[i];
    const hits = ray.intersectObject(em.mesh, true);
    if (hits.length && hits[0].distance < 190) {
      em.hp -= w.dmg;
      if (em.hp <= 0) {
        worldGroup.remove(em.mesh);
        enemies.splice(i, 1);
        player.kills++;
        player.cash += 1500;
        player.stars = Math.min(5, player.stars + 1);
        showToast("+₺1.500 • Hedef Etkisiz Hale Getirildi!");
        if (player.kills >= player.targetKills) {
          player.kills = 0;
          player.targetKills += 2;
          player.cash += 10000;
          showToast("OPERASYON TAMAMLANDI! +₺10.000 ÖDÜL");
          const nextIdx = (player.provIdx + 1) % PROVINCES.length;
          startProvince(nextIdx);
        }
      }
      break;
    }
  }
  updateHUD();
}

function toggleVehicle() {
  if (player.inCar) {
    player.pos.copy(player.inCar.mesh.position).add(new THREE.Vector3(2.8, 1.75, 0));
    player.inCar = null;
    player.carSpeed = 0;
    gunGroup.visible = true;
    document.getElementById("hudVehHint").textContent = "[E] Yakındaki Araca Bin";
    return;
  }
  let nearest = null, best = 7;
  vehicles.forEach(v => {
    const dist = v.mesh.position.distanceTo(player.pos);
    if (dist < best) { best = dist; nearest = v; }
  });
  if (nearest) {
    player.inCar = nearest;
    gunGroup.visible = false;
    document.getElementById("hudVehHint").textContent = "[E] Araçtan İn • W/S Gaz-Fren";
    showToast("Araca Binildi!");
  }
}

function startProvince(idx) {
  player.provIdx = idx;
  player.pos.set(0, 1.75, 0);
  player.inCar = null;
  gunGroup.visible = true;
  applyWeather(document.getElementById("weatherSelect").value);
  buildCity(idx);
  updateHUD();
}

document.getElementById("startBtn").addEventListener("click", () => {
  const idx = parseInt(document.getElementById("citySelect").value, 10) || 33;
  document.getElementById("menuOverlay").style.display = "none";
  document.getElementById("hud").style.display = "block";
  startProvince(idx);
  if (canvas.requestPointerLock) canvas.requestPointerLock();
});

document.addEventListener("pointerlockchange", () => {
  isLocked = document.pointerLockElement === canvas;
});

canvas.addEventListener("click", () => {
  if (!isLocked && document.getElementById("menuOverlay").style.display === "none") {
    if (canvas.requestPointerLock) canvas.requestPointerLock();
  }
});

document.addEventListener("mousemove", e => {
  if (!isLocked) return;
  const sens = player.zooming ? 0.0008 : 0.0022;
  player.yaw -= e.movementX * sens;
  player.pitch = Math.max(-1.35, Math.min(1.35, player.pitch - e.movementY * sens));
});

document.addEventListener("mousedown", e => {
  if (document.getElementById("menuOverlay").style.display !== "none") return;
  if (e.button === 0) { isFiring = true; fireWeapon(); }
  if (e.button === 2) {
    player.zooming = true;
    camera.fov = WEAPONS[player.wepIdx].zoom;
    camera.updateProjectionMatrix();
    if (player.wepIdx === 3) document.getElementById("scopeOverlay").style.display = "block";
  }
});

document.addEventListener("mouseup", e => {
  if (e.button === 0) isFiring = false;
  if (e.button === 2) {
    player.zooming = false;
    camera.fov = 72;
    camera.updateProjectionMatrix();
    document.getElementById("scopeOverlay").style.display = "none";
  }
});
document.addEventListener("contextmenu", e => e.preventDefault());

document.addEventListener("keydown", e => {
  keys[e.code] = true;
  if (e.code === "Digit1") selectWeapon(0);
  if (e.code === "Digit2") selectWeapon(1);
  if (e.code === "Digit3") selectWeapon(2);
  if (e.code === "Digit4") selectWeapon(3);
  if (e.code === "KeyR") reloadWeapon();
  if (e.code === "KeyE") toggleVehicle();
  if (e.code === "KeyM") {
    if (document.exitPointerLock) document.exitPointerLock();
    document.getElementById("menuOverlay").style.display = "flex";
  }
});
document.addEventListener("keyup", e => { keys[e.code] = false; });

const bindHold = (id, code) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("touchstart", e => { e.preventDefault(); keys[code] = true; });
  el.addEventListener("touchend", e => { e.preventDefault(); keys[code] = false; });
};
bindHold("btnFwd", "KeyW"); bindHold("btnBack", "KeyS");
bindHold("btnLeft", "KeyA"); bindHold("btnRight", "KeyD");
document.getElementById("btnFire")?.addEventListener("touchstart", e => { e.preventDefault(); isFiring = true; fireWeapon(); });
document.getElementById("btnFire")?.addEventListener("touchend", () => { isFiring = false; });
document.getElementById("btnReload")?.addEventListener("click", reloadWeapon);
document.getElementById("btnCar")?.addEventListener("click", toggleVehicle);
document.getElementById("btnCity")?.addEventListener("click", () => {
  document.getElementById("menuOverlay").style.display = "flex";
});

function hitsBuilding(x, z) {
  for (const c of colliders) {
    if (x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ) return true;
  }
  return Math.abs(x) > 220 || Math.abs(z) > 220;
}

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());

  if (player.fireTimer > 0) player.fireTimer -= dt;
  if (isFiring) fireWeapon();
  muzzleFlash.intensity = Math.max(0, muzzleFlash.intensity - dt * 45);
  gunGroup.position.z += (-0.52 - gunGroup.position.z) * Math.min(1, dt * 15);

  vehicles.forEach(v => {
    if (v === player.inCar) return;
    if (v.axis === "z") {
      v.mesh.position.z += v.dir * v.speed * dt;
      if (Math.abs(v.mesh.position.z) > 195) v.dir *= -1;
      v.mesh.rotation.y = v.dir > 0 ? 0 : Math.PI;
    } else {
      v.mesh.position.x += v.dir * v.speed * dt;
      if (Math.abs(v.mesh.position.x) > 195) v.dir *= -1;
      v.mesh.rotation.y = v.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
  });

  if (document.getElementById("menuOverlay").style.display === "none") {
    if (player.inCar) {
      const car = player.inCar.mesh;
      if (keys["KeyW"]) player.carSpeed = Math.min(34, player.carSpeed + 26 * dt);
      else if (keys["KeyS"]) player.carSpeed = Math.max(-14, player.carSpeed - 28 * dt);
      else player.carSpeed *= 0.96;

      if (Math.abs(player.carSpeed) > 0.5) {
        const turn = (keys["KeyA"] ? 1 : 0) - (keys["KeyD"] ? 1 : 0);
        car.rotation.y += turn * 2.1 * dt * Math.sign(player.carSpeed);
      }
      const nx = car.position.x + Math.sin(car.rotation.y) * player.carSpeed * dt;
      const nz = car.position.z + Math.cos(car.rotation.y) * player.carSpeed * dt;
      if (!hitsBuilding(nx, nz)) { car.position.x = nx; car.position.z = nz; }
else player.carSpeed = -player.carSpeed * 0.4;
camera.position.set(
car.position.x - Math.sin(car.rotation.y) * 7.5,
car.position.y + 3.6,
car.position.z - Math.cos(car.rotation.y) * 7.5
);
camera.lookAt(car.position.x, car.position.y + 1.4, car.position.z);
} else {
const spd = keys["ShiftLeft"] ? 14 : 8.5;
const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
const move = new THREE.Vector3();
if (keys["KeyW"]) move.add(fwd);
if (keys["KeyS"]) move.sub(fwd);
if (keys["KeyD"]) move.add(right);
if (keys["KeyA"]) move.sub(right);
if (move.lengthSq() > 0) move.normalize().multiplyScalar(spd * dt);
if (!hitsBuilding(player.pos.x + move.x, player.pos.z)) player.pos.x += move.x;
if (!hitsBuilding(player.pos.x, player.pos.z + move.z)) player.pos.z += move.z;
if (keys["Space"] && player.pos.y <= 1.76) player.velY = 7.2;
player.velY -= 19.5 * dt;
player.pos.y += player.velY * dt;
if (player.pos.y < 1.75) { player.pos.y = 1.75; player.velY = 0; }
camera.position.copy(player.pos);
camera.rotation.order = "YXZ";
camera.rotation.y = player.yaw;
camera.rotation.x = player.pitch;
}
enemies.forEach(em => {
const dist = em.mesh.position.distanceTo(player.pos);
em.mesh.lookAt(player.pos.x, 0, player.pos.z);
if (dist > 14 && dist < 110) {
const dir = new THREE.Vector3().subVectors(player.pos, em.mesh.position).setY(0).normalize();
const nx = em.mesh.position.x + dir.x * 3.8 * dt;
const nz = em.mesh.position.z + dir.z * 3.8 * dt;
if (!hitsBuilding(nx, nz)) { em.mesh.position.x = nx; em.mesh.position.z = nz; }
}
em.fireCd -= dt;
if (dist < 65 && em.fireCd <= 0) {
em.fireCd = 1.6;
if (player.armor > 0) player.armor = Math.max(0, player.armor - 8);
else player.hp = Math.max(0, player.hp - 10);
if (player.hp <= 0) {
player.hp = 100; player.armor = 100; player.stars = 0;
player.pos.set(0, 1.75, 0);
showToast("Hastanede Tedavi Edildin! Operasyona Devam.");
}
updateHUD();
}
});
for (let i = pickups.length - 1; i >= 0; i--) {
const pk = pickups[i];
pk.mesh.rotation.y += 2 * dt;
if (pk.mesh.position.distanceTo(player.pos) < 2.4) {
if (pk.type === "hp") player.hp = Math.min(100, player.hp + 40);
else player.armor = Math.min(100, player.armor + 50);
worldGroup.remove(pk.mesh);
pickups.splice(i, 1);
showToast(pk.type === "hp" ? "+40 Sağlık Alındı" : "+50 Çelik Yelek Alındı");
updateHUD();
}
}
}
renderer.render(scene, camera);
}
window.addEventListener("resize", () => {
camera.aspect = window.innerWidth / window.innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(window.innerWidth, window.innerHeight);
});
applyWeather("day");
buildCity(33);
animate();
