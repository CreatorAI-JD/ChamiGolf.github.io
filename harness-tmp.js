(function(){
const salePrice=x=>x;
const LOOK_DEF = { style: 'polo', legs: 'pants', hat: 'cap', hatc: '#B3122B', pat: '', patc: '' };
  const LOOK_PRESETS = [
    { name: 'Stryke Classic', look: { style: 'polo', jacket: '#eeeeea', shirt: '#B3122B', tie: '#B3122B', pants: '#1f2c4d', legs: 'pants', shoes: '#eeeeea', hat: 'cap', hatc: '#B3122B', trim: '#F2C14E', pat: '', patc: '', skin: '#e0ac7e', hair: '#3b2416' } },
    { name: 'Red & Gold', price: 1500, look: { style: 'polo', jacket: '#B3122B', shirt: '#F2C14E', tie: '#F2C14E', pants: '#111113', legs: 'pants', shoes: '#0a0a0a', hat: 'cap', hatc: '#111113', pat: '', patc: '' } },
    { name: 'Summer Shorts', price: 1200, look: { style: 'polo', jacket: '#ef7a63', shirt: '#ffffff', tie: '#f2f2ee', pants: '#d8cfb8', legs: 'shorts', shoes: '#eeeeea', hat: 'visor', hatc: '#eeeeea', pat: '', patc: '' } },
    { name: 'Sky Quarter-Zip', price: 1600, look: { style: 'quarter', jacket: '#6fb3e0', shirt: '#ffffff', tie: '#f2f2ee', pants: '#d8cfb8', legs: 'pants', shoes: '#eeeeea', hat: 'cap', hatc: '#eeeeea', pat: '', patc: '' } },
    { name: 'Tour Blackout', price: 1800, look: { style: 'quarter', jacket: '#111113', shirt: '#111113', tie: '#f2f2ee', pants: '#3a3d42', legs: 'pants', shoes: '#0a0a0a', hat: 'cap', hatc: '#111113', pat: '', patc: '' } },
    { name: 'Retro Stripe', price: 2000, look: { style: 'polo', jacket: '#eeeeea', shirt: '#1f2c4d', tie: '#1f2c4d', pants: '#b9a47c', legs: 'pants', shoes: '#4a2c17', hat: 'flat', hatc: '#b9a47c', pat: 'stripe', patc: '#1f2c4d' } },
    { name: 'Links Vest', price: 2200, look: { style: 'vest', jacket: '#1f2c4d', shirt: '#bcd6f2', tie: '#f2f2ee', pants: '#8a8d93', legs: 'pants', shoes: '#4a2c17', hat: 'flat', hatc: '#1f2c4d', pat: '', patc: '' } },
    { name: 'Gold Rush', price: 4000, look: { style: 'polo', jacket: '#C9962B', shirt: '#111113', tie: '#09090a', pants: '#eeeeea', legs: 'pants', shoes: '#eeeeea', hat: 'visor', hatc: '#eeeeea', pat: '', patc: '' } },
    { name: 'Clubhouse Sweater', lock: 'senior', look: { style: 'sweater', jacket: '#f4f1ea', trim: '#F2C14E', shirt: '#bcd6f2', tie: '#2747a8', pants: '#8a8d93', legs: 'pants', shoes: '#111111', hat: 'flat', hatc: '#8a8d93', pat: '', patc: '' } },
    { name: 'Champion\'s Green', lock: 'masters', look: { style: 'vest', jacket: '#1f5a34', shirt: '#ffffff', tie: '#F2C14E', pants: '#b9a47c', legs: 'pants', shoes: '#eeeeea', hat: 'cap', hatc: '#1f5a34', pat: '', patc: '' } },
    // (Nov 3 2026) the hardest outfit in the game: finish UNDER par on every course
    { name: 'Stryke Legend', lock: 'chamiman', look: { style: 'quarter', jacket: '#6b0f1e', shirt: '#6b0f1e', tie: '#F2C14E', pants: '#111113', legs: 'pants', shoes: '#111111', hat: 'cap', hatc: '#6b0f1e', pat: 'pin', patc: '#F2C14E' } },
    // level-up outfits
    { name: 'Range Rat', lock: 'lv10', look: { style: 'polo', jacket: '#2c4f73', shirt: '#ffffff', tie: '#B3122B', pants: '#b9a47c', legs: 'shorts', shoes: '#4a2c17', hat: 'bucket', hatc: '#b9a47c', pat: 'stripe', patc: '#e9eef5' } },
    { name: 'Tour Elite', lock: 'lv25', look: { style: 'vest', jacket: '#3d2266', shirt: '#ffffff', tie: '#F2C14E', pants: '#18181c', legs: 'pants', shoes: '#111111', hat: 'cap', hatc: '#3d2266', pat: 'argyle', patc: '#c9a7ff' } },
    { name: 'Stryke Platinum', lock: 'lv50', look: { style: 'quarter', jacket: '#b9c0ca', shirt: '#b9c0ca', tie: '#B3122B', pants: '#24262c', legs: 'pants', shoes: '#16181d', hat: 'cap', hatc: '#16181d', pat: 'chev', patc: '#ffffff' } },
    // (Dec 5 2026) Christmas Pass tier 6
    { name: 'Christmas Sweater', lock: 'xmas26', look: { style: 'sweater', jacket: '#1f5a34', trim: '#ffffff', shirt: '#ffffff', tie: '#B3122B', pants: '#1c1c22', legs: 'pants', shoes: '#111111', hat: 'cap', hatc: '#B3122B', pat: 'fair', patc: '#ffffff' } },
    { name: 'Hall of Fame', lock: 'lv100', look: { style: 'polo', jacket: '#d9a92e', shirt: '#111113', tie: '#111113', pants: '#111113', legs: 'pants', shoes: '#111111', hat: 'cap', hatc: '#111113', pat: 'diamond', patc: '#fff2b8' } },
  ];
  // ================= Golfer =================
  // Built facing +z with the target out to his left (+x), so the swing happens in the x/z plane.
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), UP = V3(0, 1, 0);
  const TILT = 0.45, HIP_Y = 0.95;
  const SHOULDER = V3(0, 0.58 * Math.cos(TILT), 0.58 * Math.sin(TILT));   // relative to the hips
  const HANDS = V3(0.03, -0.62, 0.12);                                     // relative to the shoulders
  const CLUB_LEN = { wood: 1.15, iron: 0.98, wedge: 0.92, putter: 0.86 };
  const clubKind = c => c.putter ? 'putter' : c.slot <= 1 ? 'wood' : c.slot >= 5 ? 'wedge' : 'iron';
  const stance = k => 0.39 + Math.sqrt(Math.max(0.01, CLUB_LEN[k] ** 2 - 0.81 * 0.81 - 0.0009));   // feet-to-ball distance

  // a small red crest for the clubhouse sweater's chest (an original mark, not the school's logo)
  const CREST_TEX = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#B3122B'; g.strokeStyle = '#B3122B'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(64, 14); g.lineTo(64, 116); g.stroke();                   // staff
    g.beginPath(); g.moveTo(30, 44); g.lineTo(98, 44); g.stroke();                    // cross bar
    g.beginPath(); g.arc(64, 82, 30, Math.PI * 0.15, Math.PI * 0.85, false); g.stroke();   // anchor
    g.fillStyle = '#F2C14E'; g.beginPath(); g.arc(64, 44, 7, 0, Math.PI * 2); g.fill();
    const t = new THREE.CanvasTexture(c); return t;
  })();
  function lookMats() {
    const m = {};
    ['jacket', 'shirt', 'tie', 'pants', 'shoes', 'skin', 'hair'].forEach(k => m[k] = new THREE.MeshLambertMaterial({ color: 0xffffff }));
    m.metal = new THREE.MeshPhongMaterial({ color: 0xc9cdd3, specular: 0xffffff, shininess: 90 });
    m.dark = new THREE.MeshPhongMaterial({ color: 0x1d1d22, specular: 0x777777, shininess: 70 });
    m.grip = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
    m.glove = new THREE.MeshLambertMaterial({ color: 0xf5f5f0 });
    m.trim = new THREE.MeshLambertMaterial({ color: 0xF2C14E });
    m.lapel = new THREE.MeshLambertMaterial({ color: 0xffffff });
    m.button = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5 });
    m.stripe = new THREE.MeshLambertMaterial({ color: 0xB3122B });
    m.crest = new THREE.MeshLambertMaterial({ map: CREST_TEX, transparent: true, alphaTest: 0.3 });
    // club heads in the golfer's hands (painted with the club colour you bought in the Clubs tab)
    m.headW = new THREE.MeshPhongMaterial({ color: 0x1d1d22, specular: 0x777777, shininess: 70 });
    m.headI = new THREE.MeshPhongMaterial({ color: 0xc9cdd3, specular: 0xffffff, shininess: 90 });
    m.styled = [];   // suit-only / sweater-only parts of every golfer built with these materials
    m.square = new THREE.MeshLambertMaterial({ color: 0xffffff });   // (Nov 20 2026) pocket square
    // (Dec 5 2026) golf clothes: hat, socks, belt and a face
    m.hatc = new THREE.MeshLambertMaterial({ color: 0xB3122B });
    m.sock = new THREE.MeshLambertMaterial({ color: 0xf4f4f0 });
    m.eyeW = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 60 });
    m.eye = new THREE.MeshPhongMaterial({ color: 0x2a1c14, specular: 0x555555, shininess: 90 });
    m.lip = new THREE.MeshLambertMaterial({ color: 0xa0574a });
    m.buckle = new THREE.MeshPhongMaterial({ color: 0xd9dde2, specular: 0xffffff, shininess: 90 });
    m.tagged = [];   // [mesh, look => visible?] for every style-, hat- or legs-only part
    return m;
  }
  // (Nov 20 2026) designer jackets: a woven pattern (pinstripe, windowpane check, herringbone or diamond), contrast lapels,
  // a pocket square and gold buttons. Plain outfits leave these empty.
  const patCache = {};
  function jacketPattern(kind, base, ink) {
    const key = kind + base + ink; if (patCache[key]) return patCache[key];
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 128, 128); g.strokeStyle = ink; g.fillStyle = ink;
    if (kind === 'pin') { g.globalAlpha = 0.55; g.lineWidth = 1.6; for (let x = 4; x < 128; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); } }
    else if (kind === 'check') { g.globalAlpha = 0.5; g.lineWidth = 2; for (let x = 8; x < 128; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.moveTo(0, x); g.lineTo(128, x); g.stroke(); } }
    else if (kind === 'herring') { g.globalAlpha = 0.22; g.lineWidth = 2; for (let x = 0; x < 128; x += 16) for (let y = -16; y < 144; y += 8) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + 6); g.lineTo(x + 16, y); g.stroke(); } }
    else if (kind === 'stripe') { g.globalAlpha = 0.9; for (let y = 0; y < 128; y += 32) g.fillRect(0, y, 128, 12); }
    else if (kind === 'chev') { g.globalAlpha = 0.45; g.lineWidth = 3; for (let y = -16; y < 160; y += 22) { g.beginPath(); for (let x = 0; x <= 128; x += 16) g.lineTo(x, y + ((x / 16) % 2 ? 8 : 0)); g.stroke(); } }
    else if (kind === 'argyle') { g.globalAlpha = 0.55; g.beginPath(); g.moveTo(64, 0); g.lineTo(128, 64); g.lineTo(64, 128); g.lineTo(0, 64); g.closePath(); g.fill();
      g.globalAlpha = 0.8; g.lineWidth = 1.5; g.strokeStyle = base === '#ffffff' ? '#111' : '#ffffff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(128, 128); g.moveTo(128, 0); g.lineTo(0, 128); g.stroke(); }
    else if (kind === 'fair') { g.globalAlpha = 0.95; g.lineWidth = 4;
      g.fillRect(0, 14, 128, 6); g.fillRect(0, 108, 128, 6);
      for (let x = 8; x < 128; x += 32) { const y = 64; g.beginPath(); for (let a = 0; a < 6; a++) { const r = a % 2 ? 7 : 16, an = a * Math.PI / 3; g.moveTo(x + 8, y); g.lineTo(x + 8 + Math.cos(an) * r, y + Math.sin(an) * r); } g.stroke(); }
      for (let x = 0; x < 128; x += 16) { g.beginPath(); g.moveTo(x, 34); g.lineTo(x + 8, 26); g.lineTo(x + 16, 34); g.stroke(); g.beginPath(); g.moveTo(x, 94); g.lineTo(x + 8, 102); g.lineTo(x + 16, 94); g.stroke(); } }
    else if (kind === 'diamond') { g.globalAlpha = 0.3; g.lineWidth = 1.5; for (let i = -128; i < 256; i += 24) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke(); } }
    // a soft woven grain over everything
    g.globalAlpha = 0.06; g.fillStyle = '#000'; for (let y = 0; y < 128; y += 2) g.fillRect(0, y, 128, 1);
    const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(kind === 'fair' || kind === 'argyle' ? 4 : 5, kind === 'fair' ? 2 : kind === 'argyle' ? 3 : 5); tx.anisotropy = 4;
    return (patCache[key] = tx);
  }
  function applyLook(m, look) {
    look = Object.assign({}, LOOK_DEF, look);
    for (const k in look) if (m[k] && m[k].color && k !== 'style') m[k].color.set(look[k]);
    const sw = look.style === 'sweater';
    if (look.jacket) m.lapel.color.set(look.jacket).multiplyScalar(sw ? 0.86 : 0.8);
    const pat = look.pat && look.jacket ? jacketPattern(look.pat, look.jacket, look.patc || '#ffffff') : null;
    if (m.jacket.map !== pat) { m.jacket.map = pat; m.jacket.needsUpdate = true; }
    if (pat) m.jacket.color.set(0xffffff);
    if (look.hair) m.hair.color.set(look.hair);
    m.tagged.forEach(([o, f]) => { o.visible = !!f(look); });
  }
  function limb(a, b, r1, r2, mat) {
    const d = V3(0, 0, 0).subVectors(b, a), L = d.length();
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, L, 16), mat);
    mesh.position.copy(a).addScaledVector(d, 0.5);
    mesh.quaternion.setFromUnitVectors(UP, d.normalize());
    mesh.castShadow = true; return mesh;
  }
  function part(geo, mat, x, y, z, parent) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; }

  // ---- club heads (shared by the golfer and the clubs in the bag) ----
  // Origin = where the shaft meets the hosel. Toe points +z (away from the golfer), the face points +x (at the target), sole is 0.03 below.
  const IRON_GEO = (() => {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0.004); sh.quadraticCurveTo(0.002, 0, 0.012, 0); sh.lineTo(0.068, 0); sh.quadraticCurveTo(0.082, 0.001, 0.083, 0.018);
    sh.quadraticCurveTo(0.083, 0.044, 0.066, 0.047); sh.lineTo(0.016, 0.033); sh.quadraticCurveTo(0.002, 0.03, 0, 0.02); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 8 });
    geo.translate(0, 0, -0.006); return geo;
  })();
  const WOOD_GEO = new THREE.SphereGeometry(0.062, 28, 18), HOSEL_GEO = new THREE.CylinderGeometry(0.0065, 0.008, 0.034, 10);
  const PUTTER_GEO = new THREE.BoxGeometry(0.024, 0.024, 0.1, 1, 1, 1), FACE_GEO = new THREE.BoxGeometry(0.003, 0.04, 0.08);
  function clubHead(kind, m) {
    const g = new THREE.Group();
    const hosel = new THREE.Mesh(HOSEL_GEO, kind === 'wood' ? m.dark : m.metal); hosel.position.set(0, -0.013, 0); g.add(hosel);
    if (kind === 'wood') {
      const h = new THREE.Mesh(WOOD_GEO, m.headW || m.dark); h.scale.set(0.92, 0.56, 1); h.position.set(-0.028, 0.004, 0.05); g.add(h);
      const face = new THREE.Mesh(FACE_GEO, m.metal); face.position.set(0.026, 0.003, 0.05); g.add(face);
    } else if (kind === 'putter') {
      const h = new THREE.Mesh(PUTTER_GEO, m.headI || m.metal); h.position.set(0, -0.018, 0.045); g.add(h);
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.002, 0.004), m.glove); line.position.set(-0.002, -0.0055, 0.045); g.add(line);
    } else {
      const h = new THREE.Mesh(IRON_GEO, m.headI || m.metal); h.rotation.y = -Math.PI / 2; h.position.set(0, -0.03, -0.012);
      h.rotation.z = kind === 'wedge' ? 0 : 0; g.add(h);
    }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    return g;
  }
  function makeGolfer(m) {
    const root = new THREE.Group();
    const BALL = new THREE.SphereGeometry(1, 20, 14);   // one smooth sphere, squashed into rounded body parts
    const blob = (mat, x, y, z, sx, sy, sz, parent) => { const o = part(BALL, mat, x, y, z, parent); o.scale.set(sx, sy, sz); return o; };
    m.belt = m.belt || new THREE.MeshPhongMaterial({ color: 0x1a1a1c, specular: 0x333333, shininess: 30 });
    // (Dec 5 2026) golf clothes instead of suits: every style/hat/legs-only part is tagged and shown by applyLook
    const T = (o, f) => { m.tagged.push([o, f]); return o; };
    const ST = (...st) => l => st.includes(l.style), HAT = h => l => l.hat === h, LEG = g => l => (l.legs || 'pants') === g;
    for (const sx of [-1, 1]) {
      // legs with a soft athletic knee flex: thigh, knee, calf, then a rounded shoe
      const hip = V3(sx * 0.12, HIP_Y - 0.02, 0), knee = V3(sx * 0.14, 0.5, 0.075), ankle = V3(sx * 0.15, 0.09, 0.03);
      const mid = hip.clone().lerp(knee, 0.62);
      // pants: full thigh + calf. Shorts: a wider short leg that stops above the knee, then bare leg and a white sock
      root.add(T(limb(knee, hip, 0.068, 0.092, m.pants), LEG('pants')));
      root.add(T(limb(ankle, knee, 0.05, 0.068, m.pants), LEG('pants')));
      T(blob(m.pants, knee.x, knee.y, knee.z, 0.069, 0.069, 0.069, root), LEG('pants'));
      root.add(T(limb(mid, hip, 0.088, 0.098, m.pants), LEG('shorts')));
      root.add(T(limb(knee, mid, 0.058, 0.07, m.skin), LEG('shorts')));
      T(blob(m.skin, knee.x, knee.y, knee.z, 0.06, 0.062, 0.06, root), LEG('shorts'));
      root.add(T(limb(ankle.clone().lerp(knee, 0.32), knee, 0.046, 0.058, m.skin), LEG('shorts')));
      root.add(T(limb(ankle, ankle.clone().lerp(knee, 0.32), 0.05, 0.05, m.sock), LEG('shorts')));
      blob(m.shoes, sx * 0.15, 0.048, 0.085, 0.066, 0.048, 0.155, root);                 // shoe
      blob(m.shoes, sx * 0.15, 0.072, 0.02, 0.055, 0.04, 0.07, root);                    // heel / ankle collar
      blob(m.sock, sx * 0.15, 0.03, 0.085, 0.068, 0.012, 0.158, root);                   // white midsole
    }
    const upper = new THREE.Group(); upper.position.y = HIP_Y; root.add(upper);          // turns in the swing
    blob(m.pants, 0, -0.01, 0, 0.215, 0.13, 0.15, upper);                                 // hips
    // belt with a silver buckle (shows under a tucked-in polo or vest)
    { const bt = part(new THREE.CylinderGeometry(0.218, 0.218, 0.04, 28, 1, true), m.belt, 0, 0.085, 0, upper); bt.scale.z = 0.7; T(bt, ST('polo', 'vest'));
      T(part(new THREE.BoxGeometry(0.05, 0.034, 0.012), m.buckle, 0, 0.085, 0.153, upper), ST('polo', 'vest')); }
    const torso = new THREE.Group(); torso.rotation.x = TILT; upper.add(torso);           // bent over the ball
    const torsoProf = [[0, 0], [0.198, 0], [0.212, 0.06], [0.226, 0.2], [0.24, 0.38], [0.246, 0.5], [0.24, 0.58], [0.215, 0.64], [0.16, 0.685], [0.08, 0.705], [0, 0.71]]
      .map(([x, y]) => new THREE.Vector2(x, y));
    const chest = part(new THREE.LatheGeometry(torsoProf, 44), m.jacket, 0, 0.02, 0, torso); chest.scale.z = 0.62;
    const soft = (pts, depth = 0.006) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); sh.closePath();
      const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -depth / 2); return g; };
    const front = y => 0.62 * (y < 0.38 ? 0.226 + (y - 0.2) * 0.078 : 0.246) + 0.002;
    // ---- polo: a folded collar with two points, a 3-button placket in the accent colour ----
    T(part(new THREE.CylinderGeometry(0.075, 0.088, 0.045, 22, 1, true), m.shirt, 0, 0.708, 0.008, torso), ST('polo', 'vest'));
    for (const sx of [-1, 1]) {
      const cp = T(part(soft([[0, 0.03], [sx * 0.06, 0.02], [sx * 0.045, -0.045]], 0.005), m.shirt, sx * 0.012, 0.675, 0.112, torso), ST('polo', 'vest'));
      cp.rotation.x = -0.35; cp.rotation.y = sx * 0.25;
    }
    T(part(soft([[-0.016, 0.07], [0.016, 0.07], [0.016, -0.07], [-0.016, -0.07]], 0.004), m.tie, 0, 0.585, front(0.58) + 0.002, torso), ST('polo'));
    for (const by of [0.62, 0.585, 0.55]) T(part(new THREE.SphereGeometry(0.007, 8, 6), m.shirt, 0, by, front(by) + 0.009, torso), ST('polo'));
    // ---- quarter-zip: a tall stand collar and a zip down the chest with a pull ----
    T(part(new THREE.CylinderGeometry(0.083, 0.094, 0.075, 24, 1, true), m.jacket, 0, 0.715, 0.008, torso), ST('quarter'));
    T(part(new THREE.CylinderGeometry(0.084, 0.084, 0.012, 24, 1, true), m.tie, 0, 0.748, 0.008, torso), ST('quarter'));
    T(part(soft([[-0.006, 0.09], [0.006, 0.09], [0.006, -0.09], [-0.006, -0.09]], 0.004), m.tie, 0, 0.555, front(0.55) + 0.003, torso), ST('quarter'));
    T(part(new THREE.BoxGeometry(0.014, 0.028, 0.008), m.buckle, 0.008, 0.615, front(0.58) + 0.01, torso), ST('quarter'));
    // ---- sweater vest: the polo underneath shows in a deep V with accent piping, plus a ribbed hem ----
    T(part(soft([[-0.08, 0.12], [0.08, 0.12], [0, -0.12]]), m.shirt, 0, 0.54, front(0.54) + 0.001, torso), ST('vest', 'sweater'));
    for (const sx of [-1, 1]) {
      // piping along both edges of the V (top out wide, meeting at the point)
      const vt = T(part(soft([[-0.009, 0.128], [0.009, 0.128], [0.009, -0.128], [-0.009, -0.128]]), m.tie, sx * 0.042, 0.54, front(0.54) + 0.005, torso), ST('vest')); vt.rotation.z = -sx * 0.33;
      const sv = T(part(soft([[-0.012, 0.128], [0.012, 0.128], [0.012, -0.128], [-0.012, -0.128]]), m.lapel, sx * 0.044, 0.54, front(0.54) + 0.004, torso), ST('sweater')); sv.rotation.z = -sx * 0.33;
    }
    { const vh = T(part(new THREE.CylinderGeometry(0.207, 0.205, 0.06, 28, 1, true), m.tie, 0, 0.05, 0, torso), ST('vest')); vh.scale.z = 0.64; }
    // ---- sweater: cardigan placket, buttons, ribbed hem and a small crest ----
    T(part(soft([[-0.012, 0.15], [0.012, 0.15], [0.012, -0.15], [-0.012, -0.15]]), m.lapel, 0, 0.2, front(0.2) + 0.002, torso), ST('sweater'));
    for (const by of [0.33, 0.24, 0.15, 0.07]) T(part(new THREE.SphereGeometry(0.011, 10, 8), m.lapel, 0, by, front(by) + 0.008, torso), ST('sweater'));
    { const hem = T(part(new THREE.CylinderGeometry(0.207, 0.205, 0.07, 14, 1, true), m.lapel, 0, 0.055, 0, torso), ST('sweater')); hem.scale.z = 0.64; }
    { const crest = T(part(new THREE.PlaneGeometry(0.075, 0.075), m.crest, 0.1, 0.43, 0.141, torso), ST('sweater')); crest.rotation.y = 0.32; crest.castShadow = false; }
    T(part(new THREE.CylinderGeometry(0.068, 0.078, 0.05, 18), m.shirt, 0, 0.7, 0.01, torso), ST('sweater'));   // shirt collar under the sweater
    // shoulders: the top's colour, or the polo's under a vest
    for (const sx of [-1, 1]) {
      T(part(new THREE.SphereGeometry(0.078, 18, 12), m.jacket, sx * 0.2, 0.58, 0, torso), ST('polo', 'quarter', 'sweater'));
      T(part(new THREE.SphereGeometry(0.075, 18, 12), m.shirt, sx * 0.2, 0.58, 0, torso), ST('vest'));
    }
    // ---- head: neck, a rounder face with eyes, brows and a mouth, fuller hair ----
    part(new THREE.CylinderGeometry(0.052, 0.06, 0.12, 12), m.skin, 0, 0.69, 0.01, torso);
    const head = part(new THREE.SphereGeometry(0.12, 24, 18), m.skin, 0, 0.82, 0.02, torso); head.scale.set(0.95, 1.1, 1);
    blob(m.skin, 0, 0.745, 0.06, 0.075, 0.05, 0.07, torso);                                  // jaw and chin
    blob(m.skin, 0, 0.8, 0.14, 0.02, 0.026, 0.022, torso);                                 // nose
    for (const sx of [-1, 1]) {
      blob(m.skin, sx * 0.114, 0.82, 0.01, 0.018, 0.034, 0.026, torso);                     // ears
      blob(m.eyeW, sx * 0.042, 0.835, 0.126, 0.019, 0.014, 0.008, torso);                    // eye whites
      blob(m.eye, sx * 0.042, 0.834, 0.132, 0.0105, 0.0105, 0.005, torso);                  // irises
      const br = blob(m.hair, sx * 0.043, 0.866, 0.124, 0.024, 0.006, 0.008, torso); br.rotation.z = sx * -0.12;   // brows
      blob(m.hair, sx * 0.105, 0.8, 0.04, 0.012, 0.035, 0.02, torso);                      // sideburns
    }
    blob(m.lip, 0, 0.762, 0.128, 0.02, 0.005, 0.007, torso);                                // mouth
    const hair = part(new THREE.SphereGeometry(0.129, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), m.hair, 0, 0.84, -0.004, torso);
    hair.scale.set(0.98, 1.08, 1.05); hair.rotation.x = -0.42;
    blob(m.hair, 0, 0.8, -0.075, 0.105, 0.1, 0.06, torso);                                  // back of the head
    // ---- hats ----
    const hg = new THREE.Group(); hg.position.set(0, 0.84, 0.01); hg.rotation.x = -0.18; torso.add(hg);
    const brim = (r, sz, y, z, tilt) => { const b = part(new THREE.CylinderGeometry(r, r, 0.009, 24, 1, false, -Math.PI / 2, Math.PI), m.hatc, 0, y, z, hg); b.scale.z = sz; b.rotation.x = tilt; return b; };
    { const d = part(new THREE.SphereGeometry(0.136, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), m.hatc, 0, 0.01, 0, hg); d.scale.set(1, 0.86, 1.06); T(d, HAT('cap'));
      T(brim(0.1, 1.1, 0.012, 0.075, 0.12), HAT('cap')); T(part(new THREE.SphereGeometry(0.012, 8, 6), m.hatc, 0, 0.128, 0, hg), HAT('cap')); }
    { const band = part(new THREE.CylinderGeometry(0.132, 0.134, 0.04, 24, 1, true), m.hatc, 0, 0.03, 0, hg); band.scale.z = 1.04; T(band, HAT('visor'));
      T(brim(0.11, 1.15, 0.014, 0.08, 0.15), HAT('visor')); }
    { T(part(new THREE.CylinderGeometry(0.11, 0.135, 0.1, 24), m.hatc, 0, 0.06, 0, hg), HAT('bucket'));
      const b = part(new THREE.CylinderGeometry(0.2, 0.19, 0.01, 28), m.hatc, 0, 0.012, 0, hg); b.rotation.x = 0.05; T(b, HAT('bucket')); }
    { const f = blob(m.hatc, 0, 0.055, 0.02, 0.145, 0.06, 0.16, hg); T(f, HAT('flat')); T(brim(0.075, 0.75, 0.035, 0.12, 0.25), HAT('flat')); }
    // hair on top only shows bare-headed (or round the band of a visor)
    T(hair, l => l.hat === 'none' || l.hat === 'visor');

    const pivot = new THREE.Group(); pivot.position.copy(SHOULDER); upper.add(pivot);    // arms + club swing from here
    for (const sx of [-1, 1]) {
      const a = V3(sx * 0.21, 0, 0), at = t => a.clone().lerp(HANDS, t), rr = t => 0.058 + (0.045 - 0.058) * t + 0.004;
      // long sleeves (quarter-zip, sweater) or short sleeves + bare forearms (polo, and the polo under a vest)
      pivot.add(T(limb(a, HANDS, 0.058, 0.045, m.jacket), ST('quarter', 'sweater')));
      pivot.add(T(limb(a, at(0.44), 0.066, 0.06, m.jacket), ST('polo')));
      pivot.add(T(limb(a, at(0.44), 0.064, 0.058, m.shirt), ST('vest')));
      pivot.add(T(limb(at(0.4), at(0.45), rr(0.4) + 0.008, rr(0.45) + 0.006, m.tie), ST('polo')));        // sleeve rim
      pivot.add(T(limb(at(0.42), HANDS, 0.047, 0.04, m.skin), ST('polo', 'vest')));                        // forearm
      pivot.add(T(limb(at(0.88), at(0.96), rr(0.88) + 0.002, rr(0.96) + 0.002, m.tie), ST('quarter')));      // cuff
      pivot.add(T(limb(at(0.86), at(0.96), rr(0.86), rr(0.96), m.lapel), ST('sweater')));
      [[0.5, 0.545, m.stripe], [0.555, 0.61, m.trim], [0.62, 0.665, m.stripe]].forEach(([t0, t1, mt]) => {
        pivot.add(T(limb(at(t0), at(t1), rr(t0), rr(t1), mt), ST('sweater')));
      });
    }
    const gl = part(new THREE.SphereGeometry(0.055, 16, 12), m.glove, HANDS.x, HANDS.y, HANDS.z, pivot); gl.scale.set(0.9, 1.15, 0.9);
    const hinge = new THREE.Group(); hinge.position.copy(HANDS); pivot.add(hinge);      // wrist cock
    const clubs = {}, axis = {}, B = {};
    for (const k of Object.keys(CLUB_LEN)) {
      B[k] = stance(k);
      const head = V3(-0.03, 0.03 - (HIP_Y + SHOULDER.y + HANDS.y), B[k] - SHOULDER.z - HANDS.z);
      const g = new THREE.Group(), dir = head.clone().normalize();
      g.add(limb(dir.clone().multiplyScalar(-0.06), dir.clone().multiplyScalar(0.22), 0.02, 0.02, m.grip));
      g.add(limb(dir.clone().multiplyScalar(0.2), head, 0.011, 0.011, m.metal));
      const hm = clubHead(k, m); hm.position.copy(head).add(V3(0, 0.03, -0.02)); g.add(hm);
      g.visible = false; hinge.add(g); clubs[k] = g;
      // swing plane holds the target line (x) and the line from the shoulders to the ball
      const sball = V3(0, 0.03 - (HIP_Y + SHOULDER.y), B[k] - SHOULDER.z).normalize();
      axis[k] = V3(0, -sball.z, sball.y).normalize();
    }
    root.traverse(o => { if (o.isMesh) o.castShadow = true; });
    return { root, upper, pivot, hinge, clubs, axis, B, kind: null };
  }
  // a = arm swing (+ back, − through), h = wrist cock, t = body turn
  function poseGolfer(g, kind, a, h, t) {
    if (g.kind !== kind) { for (const k in g.clubs) g.clubs[k].visible = k === kind; g.kind = kind; }
    g.pivot.quaternion.setFromAxisAngle(g.axis[kind], a);
    g.hinge.quaternion.setFromAxisAngle(g.axis[kind], h);
    g.upper.rotation.y = t;
  }
  const easeIn = x => x * x, easeOut = x => 1 - (1 - x) * (1 - x);
  const lerpPose = (p, q, k) => ({ a: p.a + (q.a - p.a) * k, h: p.h + (q.h - p.h) * k, t: p.t + (q.t - p.t) * k });
  const backPose = (putt, p) => putt ? { a: 0.12 + 0.45 * p, h: 0, t: 0 } : { a: 0.25 + 1.6 * p, h: 0.25 + 1.25 * p, t: -0.15 - 0.75 * p };
  const IMPACT = { a: 0, h: 0, t: 0.12 };
  const finishPose = (putt, p) => putt ? { a: -0.15 - 0.45 * p, h: 0, t: 0 } : { a: -2.2, h: -1.2, t: 1.15 };


const W=1200,H=700; let cv=document.getElementById('tcv'); if(!cv){cv=document.createElement('canvas');cv.id='tcv';cv.style.cssText='position:fixed;left:0;top:0;width:1200px;height:700px;z-index:99999;background:#9fd0f2';document.body.appendChild(cv);}
const r=new THREE.WebGLRenderer({canvas:cv,antialias:true}); r.setSize(W,H,false); r.setClearColor(0x9fd0f2);
const sc=new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xeaf4ff,0x40602f,0.8)); const dl=new THREE.DirectionalLight(0xfff0d8,.8); dl.position.set(2.5,4,3); sc.add(dl);
const rim=new THREE.DirectionalLight(0xbfe0ff,.45); rim.position.set(-3,2.5,-3); sc.add(rim);
const cam=new THREE.PerspectiveCamera(30,W/H,.1,80); cam.position.set(0,1.5,window.__camZ||9); cam.lookAt(0,0.85,0);
const ids=window.__ids||[0,2,3,6,8,11,12,14];
ids.forEach((pi,i)=>{ const m=lookMats(); const g=makeGolfer(m); applyLook(m,Object.assign({skin:'#e0ac7e',hair:'#3b2416',trim:'#F2C14E'},LOOK_PRESETS[pi].look)); poseGolfer(g,'iron',0,0,0); g.clubs.iron.visible=true;
  g.root.rotation.y=window.__rot!=null?window.__rot:0.9; g.root.position.x=(i-(ids.length-1)/2)*0.95; sc.add(g.root); });
r.render(sc,cam); return 'ok';
})()