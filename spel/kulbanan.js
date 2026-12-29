/* Kulbanan – bygg en kulbana på en trävägg och släpp kulan.
   b_fysik = kulans rörelse (fasta steg, samma resultat varje gång), b2_banor = 20 banor och färdiga mallar,
   b3_delar = 3D-modellerna, c_motor = WebGL, d_spel = spelet. Banorna tas fram och kontrolleras av nivaer.js.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  // ---------- Former ----------
  // Bilden är 4 × 3 enheter: x från -2 till 2, y från 0 (nederst) till 3. z pekar mot betraktaren.
  // En form är {v: hörn, n: normaler, i: trianglar}. Teckningen ritas ur samma former som 3D-figuren.
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  const geo = () => ({v: [], n: [], i: []});
  const nrm = (x, y, z) => { const l = hyp(x, y, z) || 1; return [x / l, y / l, z / l]; };
  function sam(...gs){ const g = geo(); gs.flat().forEach(q => { const o = g.v.length / 3; g.v = g.v.concat(q.v); g.n = g.n.concat(q.n); q.i.forEach(k => g.i.push(k + o)); }); return g; }
  // Flytta, vrid (z, sedan y, sedan x) och skala en form.
  function T(g, o){ const s = o.s || [1, 1, 1], p = o.p || [0, 0, 0], q = geo(); q.i = g.i.slice(); const R = (x, y, z) => { if(o.rz){ const c = cos(o.rz), d = sin(o.rz); [x, y] = [x * c - y * d, x * d + y * c]; } if(o.ry){ const c = cos(o.ry), d = sin(o.ry); [x, z] = [x * c + z * d, -x * d + z * c]; } if(o.rx){ const c = cos(o.rx), d = sin(o.rx); [y, z] = [y * c - z * d, y * d + z * c]; } return [x, y, z]; };
    for(let k = 0; k < g.v.length; k += 3){ const a = R(g.v[k] * s[0], g.v[k + 1] * s[1], g.v[k + 2] * s[2]); q.v.push(a[0] + p[0], a[1] + p[1], a[2] + p[2]); const b = R(g.n[k] / s[0], g.n[k + 1] / s[1], g.n[k + 2] / s[2]); q.n.push(...nrm(...b)); } return q; }
  // Två likadana delar, en på var sida: fb(z => form).
  const fb = f => sam(f(1), f(-1));
  function ell(x, y, z, rx, ry, rz, rot, seg){ const q = Math.max(rx, ry, rz), S = seg || (q < .035 ? 10 : q < .07 ? 16 : q < .16 ? 24 : 32), V = S >> 1, g = geo(); for(let a = 0; a <= V; a++) for(let b = 0; b <= S; b++){ const t = PI * a / V, u = 2 * PI * b / S, X = sin(t) * cos(u), Y = cos(t), Z = sin(t) * sin(u); g.v.push(X * rx, Y * ry, Z * rz); g.n.push(...nrm(X / rx, Y / ry, Z / rz)); }
    for(let a = 0; a < V; a++) for(let b = 0; b < S; b++){ const k = a * (S + 1) + b; g.i.push(k, k + 1, k + S + 2, k, k + S + 2, k + S + 1); } return T(g, {rz: rot || 0, p: [x, y, z]}); }
  // Svarvad form: P = [[radie, höjd]...], runt axeln ax.
  function lat(P, o){ o = o || {}; const S = o.seg || 44, ax = o.ax || 'y', g = geo(), N = P.slice(1).map((p, k) => { const dr = p[0] - P[k][0], dh = p[1] - P[k][1], l = hyp(dr, dh) || 1; return [dh / l, -dr / l]; });
    N.forEach((n, k) => { [0, 1].forEach(e => { const m = N[k + (e ? 1 : -1)], mj = m && m[0] * n[0] + m[1] * n[1] > .68, q = mj ? nrm(n[0] + m[0], n[1] + m[1], 0) : n, [r, h] = P[k + e]; for(let b = 0; b <= S; b++){ const u = 2 * PI * b / S, c = cos(u), s = sin(u); if(ax === 'y'){ g.v.push(r * c, h, r * s); g.n.push(q[0] * c, q[1], q[0] * s); } else if(ax === 'z'){ g.v.push(r * c, r * s, h); g.n.push(q[0] * c, q[0] * s, q[1]); } else { g.v.push(h, r * c, r * s); g.n.push(q[1], q[0] * c, q[0] * s); } } });
      const o0 = k * 2 * (S + 1); for(let b = 0; b < S; b++){ const a = o0 + b, d = a + S + 1; g.i.push(a, a + 1, d + 1, a, d + 1, d); } });
    return o.p || o.rz || o.s || o.rx || o.ry ? T(g, o) : g; }
  function kurva(P, n){ n = n || 8; const Q = [P[0].map((v, k) => 2 * v - P[1][k]), ...P, P[P.length - 1].map((v, k) => 2 * v - P[P.length - 2][k])], o = []; for(let i = 1; i < Q.length - 2; i++) for(let k = 0; k < n; k++){ const t = k / n; o.push(P[0].map((_, j) => { const a = Q[i - 1][j], b = Q[i][j], c = Q[i + 1][j], d = Q[i + 2][j]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); })); } o.push(P[P.length - 1]); return o; }
  // Rör med varierande tjocklek längs punkter [x, y, z, radie]. zs plattar till det i djupled.
  function tub(P, o){ o = o || {}; const q = Math.max(...P.map(p => p[3])), S = o.seg || (q < .03 ? 8 : q < .06 ? 14 : 22), zs = o.zs || 1, C = o.rak ? P : kurva(P, o.n || 6), g = geo(), R = [];
    const tan = k => { const a = C[Math.max(0, k - 1)], b = C[Math.min(C.length - 1, k + 1)]; return nrm(b[0] - a[0], b[1] - a[1], b[2] - a[2]); };
    const ring = (c, r, t, sl) => R.push([c, Math.max(r, .0008), t, sl]);
    const t0 = tan(0), t1 = tan(C.length - 1), a = C[0], b = C[C.length - 1]; for(let k = 5; k > 0; k--){ const f = k / 5 * PI / 2; ring([a[0] - t0[0] * a[3] * sin(f), a[1] - t0[1] * a[3] * sin(f), a[2] - t0[2] * a[3] * sin(f)], a[3] * cos(f), t0, -sin(f)); }
    C.forEach((c, k) => ring(c, c[3], tan(k), 0)); for(let k = 1; k <= 5; k++){ const f = k / 5 * PI / 2; ring([b[0] + t1[0] * b[3] * sin(f), b[1] + t1[1] * b[3] * sin(f), b[2] + t1[2] * b[3] * sin(f)], b[3] * cos(f), t1, sin(f)); }
    R.forEach(([c, r, t, sl]) => { let ref = Math.abs(t[2]) > .9 ? [1, 0, 0] : [0, 0, 1], N = nrm(t[1] * ref[2] - t[2] * ref[1], t[2] * ref[0] - t[0] * ref[2], t[0] * ref[1] - t[1] * ref[0]), B = [N[1] * t[2] - N[2] * t[1], N[2] * t[0] - N[0] * t[2], N[0] * t[1] - N[1] * t[0]]; const cs = Math.sqrt(1 - sl * sl);
      for(let k = 0; k <= S; k++){ const u = 2 * PI * k / S, x = cos(u), y = sin(u), d = [0, 1, 2].map(j => N[j] * x + B[j] * y); g.v.push(c[0] + d[0] * r, c[1] + d[1] * r, c[2] + d[2] * r * zs); g.n.push(...nrm(d[0] * cs + t[0] * sl, d[1] * cs + t[1] * sl, (d[2] * cs + t[2] * sl) / zs)); } });
    for(let a2 = 0; a2 < R.length - 1; a2++) for(let k = 0; k < S; k++){ const q = a2 * (S + 1) + k; g.i.push(q, q + 1, q + S + 2, q, q + S + 2, q + S + 1); } return g; }
  const rr = (x, y, w, h, r, n) => { n = n || 6; r = Math.min(r, w / 2, h / 2); const P = []; [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]].forEach(([a, b, s]) => { for(let k = 0; k <= n; k++){ const t = (s + 90 * k / n) * PI / 180; P.push([x + a + r * cos(t), y + b + r * sin(t)]); } }); return P; };
  const circ = (x, y, r, ry, n) => Array.from({length: n || 48}, (_, k) => [x + r * cos(2 * PI * k / (n || 48)), y + (ry || r) * sin(2 * PI * k / (n || 48))]);
  // Mjuk sluten kontur genom punkter.
  const mju = (P, n) => { const N = P.length, o = []; n = n || 7; for(let i = 0; i < N; i++) for(let k = 0; k < n; k++){ const t = k / n, [a, b, c, d] = [0, 1, 2, 3].map(j => P[(i + j - 1 + N) % N]); o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } return o; };
  const stj = (x, y, r, k, n, v) => Array.from({length: 2 * (n || 5)}, (_, i) => { const a = PI / 2 + (v || 0) + i * PI / (n || 5), q = i % 2 ? r * (k || .45) : r; return [x + q * cos(a), y + q * sin(a)]; });
  const area = P => { let a = 0; P.forEach((p, k) => { const q = P[(k + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a / 2; };
  function oron(P){ const I = P.map((_, k) => k), o = [], cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); let vakt = 0;
    while(I.length > 3 && vakt++ < 4000){ let ok = false; for(let k = 0; k < I.length; k++){ const a = I[(k + I.length - 1) % I.length], b = I[k], c = I[(k + 1) % I.length]; if(cr(P[a], P[b], P[c]) <= 1e-12) continue; if(I.some(j => j !== a && j !== b && j !== c && cr(P[a], P[b], P[j]) >= 0 && cr(P[b], P[c], P[j]) >= 0 && cr(P[c], P[a], P[j]) >= 0)) continue; o.push(a, b, c); I.splice(k, 1); ok = true; break; } if(!ok){ I.splice(0, 1); } }
    if(I.length === 3) o.push(...I); return o; }
  // Platta med rundade kanter: konturen P, från z0 till z1, fas b.
  function ext(P, z0, z1, b, o){ P = P.filter((p, k) => { const q = P[(k + 1) % P.length]; return hyp(p[0] - q[0], p[1] - q[1]) > 1e-5; }); if(area(P) < 0) P = P.slice().reverse(); b = Math.min(b === undefined ? .04 : b, (z1 - z0) / 2); const N = P.length, g = geo(), en = P.map((p, k) => { const q = P[(k + 1) % N]; return nrm(q[1] - p[1], p[0] - q[0], 0); }), vn = P.map((_, k) => { const a = en[(k + N - 1) % N], c = en[k], d = Math.max(.35, 1 + a[0] * c[0] + a[1] * c[1]); return [(a[0] + c[0]) / d, (a[1] + c[1]) / d]; });
    const inn = d => P.map((p, k) => [p[0] - vn[k][0] * d, p[1] - vn[k][1] * d]), L = []; for(let k = 0; k <= 4; k++){ const f = k / 4 * PI / 2; L.push([b * (1 - sin(f)), z1 - b * (1 - cos(f)), sin(f), cos(f)]); } for(let k = 0; k <= 4; k++){ const f = k / 4 * PI / 2; L.push([b * (1 - cos(f)), z0 + b * (1 - sin(f)), cos(f), -sin(f)]); }
    for(let k = 0; k < N; k++){ const j = (k + 1) % N, mj = (a, c) => a[0] * c[0] + a[1] * c[1] > .6, na = mj(en[(k + N - 1) % N], en[k]) ? nrm(vn[k][0], vn[k][1], 0) : en[k], nb = mj(en[k], en[j]) ? nrm(vn[j][0], vn[j][1], 0) : en[k], o0 = g.v.length / 3; L.forEach(([d, z, s, c]) => { g.v.push(P[k][0] - vn[k][0] * d, P[k][1] - vn[k][1] * d, z, P[j][0] - vn[j][0] * d, P[j][1] - vn[j][1] * d, z); g.n.push(na[0] * s, na[1] * s, c, nb[0] * s, nb[1] * s, c); }); for(let q = 0; q < L.length - 1; q++){ const a = o0 + q * 2; g.i.push(a, a + 2, a + 3, a, a + 3, a + 1); } }
    const Q = inn(b), tr = oron(Q); [[z1, 1], [z0, -1]].forEach(([z, s]) => { const o0 = g.v.length / 3; Q.forEach(p => { g.v.push(p[0], p[1], z); g.n.push(0, 0, s); }); tr.forEach(k => g.i.push(k + o0)); }); return o ? T(g, o) : g; }
  const lada = (x0, y0, x1, y1, z0, z1, r, b) => ext(rr((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, r === undefined ? .05 : r), z0, z1, b === undefined ? .04 : b);
  // Plattar till undersidan så att figuren sitter på marken.
  const sitt = (g, y) => { for(let k = 1; k < g.v.length; k += 3) if(g.v[k] < y) g.v[k] = y; return g; };
  const rakt = (a, b, r, r2) => tub([[...a, r], [...b, r2 || r]], {rak: 1, seg: 16});
  // ---------- Fysiken ----------
  // Väggen är BW × BH rutor, y uppåt. En del ligger på hela rutor: {t: typ, x, y (nedre vänstra rutan), v: läge}.
  // Kulan är en rullande cirkel mot raka bitar (seg) med tjockleken TJ. Loop, hjul, hiss och kanon för kulan längs en
  // bestämd bana (skena), så att den aldrig fastnar där. Allt räknas i fasta steg och blir därför likadant varje gång.
  const BW = 9, BH = 8, TJ = .05, GR = 12, DT = 1 / 480;
  const KULOR = {glas: {namn: 'Glaskula', r: .21, e: .34}, stal: {namn: 'Stålkula', r: .21, e: .12, tung: 1}, gummi: {namn: 'Gummiboll', r: .21, e: .66}, jatte: {namn: 'Jättekula', r: .31, e: .28}};
  const bage = (cx, cy, r, a0, a1, n) => Array.from({length: n + 1}, (_, k) => { const a = a0 + (a1 - a0) * k / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const kedja = P => P.slice(1).map((p, k) => [P[k][0], P[k][1], p[0], p[1]]);
  const PI2 = Math.PI * 2;
  // Ytan för de delar som är en sammanhängande ränna, från hög till låg ände (läge 0 = åt höger).
  const YTA = {
    ranna: [[.02, .78], [1.98, .30]], lang: [[.02, .84], [2.98, .24]], domino: [[.02, .72], [2.98, .24]],
    rutsch: [[.05, 1.85], [.22, 1.62], [.45, 1.28], [.72, .92], [1.02, .62], [1.35, .42], [1.68, .33], [1.98, .32]],
    kurva: bage(1.86, 1.86, 1.62, Math.PI, Math.PI * 1.5, 12).concat([[1.98, .24]])
  };
  const DELAR = {
    ranna: {namn: 'Ränna', w: 2, h: 1, n: 2, fang: [.5, .9]}, lang: {namn: 'Lång ränna', w: 3, h: 1, n: 2, fang: [.6, .9]}, rutsch: {namn: 'Rutschkana', w: 2, h: 2, n: 2, fang: [.45, 1.7]}, kurva: {namn: 'Kurva', w: 2, h: 2, n: 2, fang: [.62, 1.9]},
    tratt: {namn: 'Tratt', w: 2, h: 1, n: 1, fang: [1, .9]}, studs: {namn: 'Studsmatta', w: 2, h: 1, n: 2, fang: [1, .6]}, loop: {namn: 'Loop', w: 3, h: 3, n: 2, fang: [.4, .9]}, hjul: {namn: 'Vattenhjul', w: 2, h: 2, n: 2, fang: [1, 1.9]},
    kanon: {namn: 'Kanon', w: 2, h: 2, n: 4, fang: [1, 1.7]}, hiss: {namn: 'Hiss', w: 1, h: 3, n: 2}, vippa: {namn: 'Vippa', w: 2, h: 1, n: 2, fang: [1, .9]}, domino: {namn: 'Domino', w: 3, h: 1, n: 2, fang: [.6, .9]},
    klocka: {namn: 'Klocka', w: 1, h: 1, n: 1}, farg: {namn: 'Färgdusch', w: 1, h: 1, n: 1},
    start: {namn: 'Start', w: 1, h: 1, n: 1}, mal: {namn: 'Mål', w: 2, h: 2, n: 3, fang: [1, 1.2]}
  };
  const KANON = [[.785, 7.4], [1.22, 8.2], [Math.PI - 1.22, 8.2], [Math.PI - .785, 7.4]];   // vinkel och fart
  // Loopens väg för kulans mitt: in, ett varv, ut. z skjuter loopen lite i sidled så att vägarna går förbi varandra.
  const LOOP = (() => { const r = .98, cy = .36 + r, P = [[.62, .60, .20], [.95, .44, .20], [1.25, .375, .20]]; for(let k = 0; k <= 40; k++){ const a = -Math.PI / 2 + PI2 * k / 40; P.push([1.5 + r * Math.cos(a), cy + r * Math.sin(a), .20 - .40 * k / 40]); } P.push([1.75, .355, -.20], [2.3, .35, -.12], [3.0, .34, 0]); return P; })();
  const HISS = [[.5, .42, 0], [.5, 2.40, 0], [.62, 2.56, 0], [1.02, 2.58, 0]];
  // Räknar ut segment i världen för en del. Egenskaper: {e: egen studs, p: vilken del, lyft: studsmatta}.
  function segment(p, S){
    const D = DELAR[p.t], fl = D.n === 2 && p.v % 2, X = x => p.x + (fl ? D.w - x : x), Y = y => p.y + y, ut = [], l = (P, o) => kedja(P).forEach(s => ut.push(Object.assign({a: X(s[0]), b: Y(s[1]), c: X(s[2]), d: Y(s[3]), p}, o)));
    if(YTA[p.t]){ l(YTA[p.t]); const a = YTA[p.t][0]; if(p.t !== 'kurva' && p.t !== 'rutsch') l([[a[0], a[1] + .34], a]); }
    if(p.t === 'tratt'){ l([[.02, .97], [.60, .34], [.60, .18]]); l([[1.98, .97], [1.40, .34], [1.40, .18]]); }
    if(p.t === 'studs') l([[.10, .56], [1.90, .24]], {lyft: 1});
    if(p.t === 'loop') l([[.02, .72], [.62, .38]]);
    if(p.t === 'vippa'){ const k = S && S.vip.get(p.id) || 0, d = (p.v + k) % 2 ? -1 : 1; ut.length = 0; const c = [p.x + 1, p.y + .46]; ut.push({a: c[0] - .80, b: c[1] + .24 * d, c: c[0] + .80, d: c[1] - .24 * d, p}); ut.push({a: c[0], b: c[1], c: c[0], d: c[1] + .16, p}); }
    if(p.t === 'mal'){ l([[.04, 1.18], [.20, .92], [.26, .10]]); l([[1.96, 1.18], [1.80, .92], [1.74, .10]]); }
    return ut;
  }
  function langs(P){ const L = [0]; for(let k = 1; k < P.length; k++) L.push(L[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); return {P, L, tot: L[L.length - 1], pa(s){ let k = 1; while(k < P.length - 1 && L[k] < s) k++; const u = (s - L[k - 1]) / ((L[k] - L[k - 1]) || 1), a = P[k - 1], b = P[k], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return {x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, z: a[2] + (b[2] - a[2]) * u, tx: (b[0] - a[0]) / d, ty: (b[1] - a[1]) / d}; }}; }
  const rutor = p => { const D = DELAR[p.t], R = []; for(let i = 0; i < D.w; i++) for(let j = 0; j < D.h; j++) R.push((p.x + i) + (p.y + j) * 100); return R; };
  const inne = p => { const D = DELAR[p.t]; return p.x >= 0 && p.y >= 0 && p.x + D.w <= BW && p.y + D.h <= BH; };
  const krock = (p, L) => { const A = new Set(rutor(p)); return L.some(q => q.id !== p.id && rutor(q).some(r => A.has(r))); };

  // En värld: delar + kulor. ev(typ, uppgifter) anropas när något händer. magnet > 0 styr kulan lätt mot nästa del.
  function varld(ev, magnet){
    const S = {delar: [], kulor: [], seg: [], vip: new Map(), hjul: new Map(), t: 0, magnet: magnet || 0}; let nr = 0; ev = ev || (() => {});
    const byggOm = S.byggOm = () => { S.seg = [{a: 0, b: -1, c: 0, d: BH + 3, p: null}, {a: BW, b: -1, c: BW, d: BH + 3, p: null}]; S.delar.forEach(p => segment(p, S).forEach(s => S.seg.push(s))); S.seg.forEach(s => { s.x0 = Math.min(s.a, s.c) - .4; s.x1 = Math.max(s.a, s.c) + .4; s.y0 = Math.min(s.b, s.d) - .4; s.y1 = Math.max(s.b, s.d) + .4; }); };
    S.satt = L => { S.delar = L; byggOm(); };
    S.slapp = (sort, dx) => { const st = S.delar.find(p => p.t === 'start'); if(!st) return null; const K = KULOR[sort] || KULOR.glas, k = {nr: nr++, sort: KULOR[sort] ? sort : 'glas', r: K.r, e: K.e, x: st.x + .5 + (dx || 0), y: st.y + .34, z: 0, vx: 0, vy: 0, w: 0, rot: 0, t: 0, still: 0, luft: 0, sist: null, tagna: new Set(), hx: st.x, hy: st.y, ht: 0, puff: 0, farg: null, skena: null}; S.kulor.push(k); return k; };
    const speg = (p, P) => { const D = DELAR[p.t], fl = D.n === 2 && p.v % 2; return P.map(q => [p.x + (fl ? D.w - q[0] : q[0]), p.y + q[1], q[2] || 0]); };
    const paSkena = (k, p, typ, P, o) => { const B = langs(P), a = B.pa(0); k.skena = Object.assign({p, typ, B, s: 0, v: 1, ox: k.x - a.x, oy: k.y - a.y, vanta: 0}, o); k.sist = p; k.still = 0; k.ht = 0; };
    const ror = (k, p) => { if(k.sist !== p){ k.sist = p; } if(!k.tagna.has(p)){ k.tagna.add(p); ev('ny', {k, p}); } };
    function sensorer(k){
      for(const p of S.delar){ const D = DELAR[p.t], x = k.x - p.x, y = k.y - p.y; if(x < -.4 || y < -.4 || x > D.w + .4 || y > D.h + .4) continue; const fl = D.n === 2 && p.v % 2, lx = fl ? D.w - x : x, vx = fl ? -k.vx : k.vx;
        if(p.t === 'klocka' || p.t === 'farg'){ const nara = Math.hypot(x - .5, y - .5) < .40 + k.r; if(nara && k['i' + p.id] !== 1){ k['i' + p.id] = 1; ror(k, p); ev(p.t, {k, p}); } else if(!nara && Math.hypot(x - .5, y - .5) > .55 + k.r) k['i' + p.id] = 0; }
        else if(p.t === 'domino'){ if(lx > 0 && lx < 3 && y > .2 && y < 1.15 && k.sist === p && !k['d' + p.id]){ k['d' + p.id] = 1; ev('domino', {k, p, x: lx}); } }
        else if(p.t === 'loop'){ if(lx > .50 && lx < .95 && y > .3 && y < .95 && k.sist === p && vx > -.5){ ror(k, p); paSkena(k, p, 'loop', speg(p, LOOP), {v: Math.max(6.6, Math.hypot(k.vx, k.vy))}); ev('loop', {k, p}); return; } }
        else if(p.t === 'hjul'){ const dx = x - 1, dy = y - 1, d = Math.hypot(dx, dy); if(d < .80 + k.r && dy > .12){ const s = fl ? -1 : 1, a0 = Math.max(.30, Math.min(Math.PI - .30, Math.atan2(dy, dx * s))), P = []; for(let i = 0; i <= 24; i++){ const a = a0 + (-.42 - a0) * i / 24; P.push([p.x + 1 + s * .80 * Math.cos(a), p.y + 1 + .80 * Math.sin(a), 0]); } P.push([P[24][0] + s * .16, P[24][1] - .14, 0]); ror(k, p); paSkena(k, p, 'hjul', P, {v: .9}); ev('hjul', {k, p}); return; } }
        else if(p.t === 'kanon'){ if(Math.hypot(x - 1, y - .95) < .52 + k.r * .6 && !(k.skott === p && k.t - k.skT < .7)){ const [a, v] = KANON[p.v % 4]; ror(k, p); paSkena(k, p, 'kanon', [[p.x + 1, p.y + .85, 0], [p.x + 1 + .98 * Math.cos(a), p.y + .85 + .98 * Math.sin(a), 0]], {v: 0, vanta: 1.0, skott: v}); ev('ladda', {k, p}); return; } }
        else if(p.t === 'hiss'){ if(y > .02 && y < .95 && x > -.12 && x < 1.12 && !(k.skott === p && k.t - k.skT < 1.2)){ ror(k, p); paSkena(k, p, 'hiss', speg(p, HISS), {v: 1.5}); ev('hiss', {k, p}); return; } }
        else if(p.t === 'mal'){ if(x > .26 && x < 1.74 && y < .82){ k.mal = p; ror(k, p); ev('mal', {k, p}); return; } }
      }
    }
    function skena(k){ const q = k.skena; k.ht = 0; if(q.vanta > 0){ q.vanta -= DT; q.ox *= .985; q.oy *= .985; const a = q.B.pa(0); k.x = a.x + q.ox; k.y = a.y + q.oy; k.vx = k.vy = 0; if(q.vanta <= 0){ q.v = q.skott; ev('skott', {k, p: q.p}); } return; }
      const a = q.B.pa(q.s); if(q.typ === 'loop'){ q.v -= GR * .714 * a.ty * DT; if(q.v < 2.6) q.v = 2.6; } else if(q.typ === 'hjul') q.v = Math.min(3.0, q.v + 2.6 * DT); q.s += q.v * DT; const f = q.typ === 'hiss' ? .990 : .985; q.ox *= f; q.oy *= f; const b = q.B.pa(Math.min(q.s, q.B.tot)); k.x = b.x + q.ox; k.y = b.y + q.oy; k.z = b.z; k.vx = b.tx * q.v; k.vy = b.ty * q.v; k.w = -(b.tx >= 0 ? 1 : -1) * q.v / k.r * (q.typ === 'loop' ? 1 : .25);
      if(q.typ === 'hjul') S.hjul.set(q.p.id, -(q.p.v % 2 ? -1 : 1) * q.v / .8);
      if(q.s >= q.B.tot){ if(q.typ === 'hiss'){ k.vx = Math.sign(b.tx) * 1.7; k.vy = 0; } k.skott = q.p; k.skT = k.t; k.z = 0; k.skena = null; ev('av', {k, p: q.p}); } }
    function steg(k){
      k.t += DT; k.rot += k.w * DT; if(k.skena){ skena(k); return; }
      if(S.magnet && k.luft > .04 && k.vy < .5){ let bast = null, L = 1e9; for(const p of S.delar){ const D = DELAR[p.t]; if(!D.fang || p === k.sist) continue; const fx = p.x + (D.n === 2 && p.v % 2 ? D.w - D.fang[0] : D.fang[0]), fy = p.y + D.fang[1], dy = k.y - fy, dx = fx - k.x; if(dy < -.1 || dy > 3.6 || Math.abs(dx) > 1.55) continue; const l = Math.abs(dx) * 1.6 + dy; if(l < L){ L = l; bast = dx; } } if(bast !== null) k.vx += Math.max(-13, Math.min(13, bast * 16 - k.vx * 4.2)) * S.magnet * DT; }
      k.vy -= GR * DT; k.x += k.vx * DT; k.y += k.vy * DT; k.luft += DT; const R = k.r + TJ;
      for(const s of S.seg){ if(k.x < s.x0 || k.x > s.x1 || k.y < s.y0 || k.y > s.y1) continue; const ux = s.c - s.a, uy = s.d - s.b, l2 = ux * ux + uy * uy; let u = ((k.x - s.a) * ux + (k.y - s.b) * uy) / l2; u = u < 0 ? 0 : u > 1 ? 1 : u; const dx = k.x - s.a - ux * u, dy = k.y - s.b - uy * u, d2 = dx * dx + dy * dy; if(d2 >= R * R || d2 < 1e-9) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d; k.x += nx * (R - d); k.y += ny * (R - d); const vn = k.vx * nx + k.vy * ny; k.luft = 0; if(s.p) ror(k, s.p);
        if(vn < 0){ const tx = -ny, ty = nx; let ut; if(s.lyft && ny > .5){ ut = Math.max(6.0, Math.min(8, -vn * .92)); ev('studs', {k, p: s.p}); } else { ut = vn < -.7 ? -vn * k.e : 0; if(vn < -.9) ev('duns', {k, p: s.p, v: -vn}); } const jn = ut - vn; k.vx += nx * jn; k.vy += ny * jn; const vt = k.vx * tx + k.vy * ty, rel = vt - k.w * k.r, mx = .55 * jn, jt = Math.max(-mx, Math.min(mx, -rel * 2 / 7)); k.vx += tx * jt; k.vy += ty * jt; k.w -= jt / (.4 * k.r); }
      }
      const f = Math.hypot(k.vx, k.vy); if(f > 13){ k.vx *= 13 / f; k.vy *= 13 / f; }
      if(k.sist && k.sist.t === 'vippa'){ const p = k.sist; if(k['v' + p.id] === undefined && k.luft === 0) k['v' + p.id] = 1; if(k['v' + p.id] === 1 && (k.y < p.y + .15 || Math.abs(k.x - p.x - 1) > 1.05)){ k['v' + p.id] = 2; S.vip.set(p.id, (S.vip.get(p.id) || 0) + 1); byggOm(); ev('vippa', {k, p}); } }
      sensorer(k);
      // Har kulan fastnat? Ge den en liten knuff, och ta hem den om det inte hjälper.
      if(Math.abs(k.x - k.hx) > .45 || k.y < k.hy - .45){ k.hx = k.x; k.hy = k.y; k.ht = 0; } else { k.hy = Math.min(k.hy, k.y + .45); k.ht += DT; if(k.ht > 2.2){ k.ht = 0; k.puff++; if(k.puff > 4) k.slut = 'fast'; else { k.vx += (k.puff % 2 ? 1 : -1) * (k.sist && k.sist.v % 2 ? -1 : 1) * (1.2 + k.puff * .5); k.vy += 1.4; ev('knuff', {k}); } } }
      if(k.y < -.75) k.slut = 'golv'; if(k.t > 60) k.slut = 'fast';
    }
    S.steg = () => { S.t += DT; for(const k of S.kulor) if(!k.mal && !k.slut) steg(k); };
    return S;
  }
  // Kör en bana utan bild. Ger ordningen delarna träffas i, vägen och hur det slutade.
  function provkor(L, o){ o = o || {}; const H = [], T = [], S = varld((t, u) => { if(t === 'ny') H.push(u.p); if(t === 'knuff') S.kn = 1; }, o.magnet || 0); S.satt(L); const k = S.slapp(o.kula || 'glas', o.dx || 0); if(!k) return null; const N = (o.tid || 30) / DT; for(let i = 0; i < N && !k.mal && !k.slut; i++){ S.steg(); if(i % 12 === 0) T.push([k.x, k.y, k.sist, k.t]); } return {mal: !!k.mal, slut: k.slut, t: k.t, H, T, knuff: !!S.kn}; }
  // Banorna är framtagna av nivaer.js och kontrollerade med samma fysik. f = fasta delar, l = delarna barnet får (med en lösning).
  const NIVAER = [
    {'f':[['start',3,7,0],['mal',7,0,0]],'l':[['ranna',3,5,0]]},
    {'f':[['start',0,7,0],['tratt',2,1,0],['mal',6,0,0]],'l':[['ranna',0,6,0]]},
    {'f':[['start',0,7,0],['mal',7,0,0]],'l':[['lang',0,6,0],['ranna',5,2,0]]},
    {'f':[['start',3,7,0],['lang',0,4,0],['ranna',3,3,0],['mal',7,0,0],['klocka',3,4,0]],'l':[['kurva',2,5,1]]},
    {'f':[['start',8,7,0],['ranna',5,6,1],['mal',0,0,2]],'l':[['lang',3,5,1],['studs',7,6,1]]},
    {'f':[['start',5,7,0],['ranna',5,6,0],['mal',3,0,2],['klocka',4,2,0]],'l':[['lang',0,1,0],['loop',6,3,1]]},
    {'f':[['start',0,7,0],['rutsch',2,2,0],['studs',3,1,0],['mal',7,0,2]],'l':[['hjul',0,5,0],['ranna',5,1,1]]},
    {'f':[['start',6,7,0],['kanon',5,5,1],['kurva',7,4,1],['mal',2,0,0],['klocka',2,3,0]],'l':[['ranna',0,3,0],['studs',3,2,0]]},
    {'f':[['start',8,7,0],['vippa',3,3,0],['mal',0,0,0]],'l':[['studs',2,1,0],['kurva',4,1,1],['lang',6,4,1]]},
    {'f':[['start',4,7,0],['domino',4,4,0],['lang',6,3,1],['mal',1,0,0],['klocka',3,4,0]],'l':[['hiss',0,0,0],['kanon',4,1,2]]},
    {'f':[['start',1,7,0],['loop',1,4,0],['studs',7,3,0],['mal',0,0,0]],'l':[['tratt',3,3,0],['ranna',5,1,1],['kanon',3,0,3]]},
    {'f':[['start',7,7,0],['domino',6,5,1],['studs',5,3,1],['kurva',2,2,1],['mal',4,0,1],['klocka',5,4,0],['klocka',3,4,0]],'l':[['lang',1,1,0],['hiss',4,2,0]]},
    {'f':[['start',6,7,0],['ranna',2,2,1],['kanon',3,0,1],['mal',7,0,0]],'l':[['domino',4,6,1],['hjul',1,3,1],['studs',0,1,0]]},
    {'f':[['start',1,7,0],['kanon',1,2,0],['domino',6,3,1],['mal',7,0,0],['klocka',0,6,0]],'l':[['ranna',1,6,1],['rutsch',5,1,0],['hiss',0,3,0]]},
    {'f':[['start',1,7,0],['kurva',1,5,1],['mal',1,0,1]],'l':[['domino',1,3,0],['ranna',0,4,0],['studs',4,0,0],['lang',5,1,1]]},
    {'f':[['start',5,7,0],['vippa',1,7,0],['loop',0,4,0],['ranna',3,3,1],['mal',7,0,0],['klocka',5,1,0],['klocka',8,2,0]],'l':[['kanon',4,5,2],['lang',1,2,0],['studs',3,1,0]]},
    {'f':[['start',7,7,0],['hjul',7,5,0],['hiss',8,2,1],['tratt',6,3,0],['mal',0,0,2],['klocka',2,1,0],['klocka',5,2,0]],'l':[['studs',3,0,1],['ranna',6,2,1],['vippa',4,1,1]]},
    {'f':[['start',0,7,0],['lang',2,4,0],['vippa',6,3,1],['mal',4,0,2],['klocka',3,2,0]],'l':[['lang',1,1,0],['kurva',0,5,0],['ranna',6,4,0],['domino',4,2,1]]},
    {'f':[['start',0,7,0],['ranna',0,6,0],['tratt',6,3,0],['mal',2,0,0],['klocka',4,2,0]],'l':[['ranna',6,2,0],['loop',3,3,0],['studs',4,0,0],['lang',6,1,1]]},
    {'f':[['start',1,7,0],['studs',3,2,1],['hjul',6,5,0],['ranna',6,4,1],['mal',4,0,2],['klocka',3,5,0],['klocka',8,4,0]],'l':[['loop',0,2,0],['rutsch',1,5,1],['domino',6,2,1],['kanon',3,3,1]]}
  ];
  const MALLAR = [
    [['start',8,7,0],['ranna',7,6,1],['tratt',6,5,0],['kanon',6,3,3],['mal',0,0,2],['klocka',3,5,0],['klocka',1,4,0]],
    [['start',8,7,0],['loop',6,4,1],['kanon',3,2,2],['kurva',0,4,0],['tratt',1,3,0],['mal',0,0,1],['klocka',2,6,0],['klocka',1,6,0]],
    [['start',0,7,0],['kanon',0,5,0],['hjul',4,6,0],['rutsch',6,3,1],['kurva',4,2,0],['domino',5,1,1],['mal',3,0,0],['klocka',6,2,0],['klocka',6,6,0]],
    [['start',8,7,0],['studs',7,4,1],['kanon',4,3,2],['ranna',0,6,1],['loop',1,2,1],['domino',0,1,0],['mal',3,0,2],['klocka',5,5,0],['klocka',2,5,0]],
    [['start',4,7,0],['kanon',3,5,0],['hiss',8,4,1],['loop',5,3,1],['tratt',2,2,0],['ranna',0,3,0],['lang',1,1,0],['mal',4,0,2],['klocka',7,6,0],['klocka',4,3,0]],
    [['start',0,7,0],['hjul',0,5,1],['vippa',0,4,0],['kanon',2,2,0],['domino',6,3,1],['ranna',5,1,1],['studs',4,0,1],['mal',1,0,2],['klocka',6,4,0],['klocka',3,1,0]],
    [['start',4,7,0],['rutsch',4,5,0],['vippa',6,4,0],['hiss',7,1,1],['studs',5,2,1],['kanon',3,1,3],['hjul',0,2,0],['mal',1,0,2],['klocka',3,3,0],['klocka',6,3,0],['klocka',8,4,0]],
    [['start',2,7,0],['kanon',2,5,1],['studs',5,7,0],['tratt',7,7,0],['rutsch',7,3,1],['ranna',5,2,0],['ranna',6,1,1],['mal',4,0,2],['klocka',7,2,0],['klocka',5,3,0],['klocka',8,5,0]]
  ];
  // ---------- Delarna i 3D ----------
  const VZ = -.62;   // väggens yta
  const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const d = (b, g, c, o) => ({b, g, c, o: o || {}}), VIT = '#ffffff', GULD = '#f2bd3a', SV = '#2a2830';
  const klot = (x, y, z, r, q) => ell(x, y, z, r, r, r, 0, q || 24);
  // En halvöppen ränna längs punkter [x, y, z]. Bakkanten är hög och framkanten låg, så att kulan syns.
  function spar(P, o){ o = o || {}; const R = o.r || .285, t = .040, f0 = o.f0 === undefined ? -1.75 : o.f0, f1 = o.f1 === undefined ? .62 : o.f1, N = 14, g = geo(), n = P.length, prof = []; for(let k = 0; k <= N; k++){ const f = f0 + (f1 - f0) * k / N; prof.push([-cos(f) * R, sin(f) * R, -(-cos(f)), -sin(f)]); } prof.push([-cos(f1) * (R + t), sin(f1) * (R + t), 0, 0]); for(let k = N; k >= 0; k--){ const f = f0 + (f1 - f0) * k / N; prof.push([-cos(f) * (R + t), sin(f) * (R + t), -cos(f), sin(f)]); } prof.push([prof[0][0], prof[0][1], 0, 0]);
    const M = prof.length; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, h = o.mitt ? 0 : R - TJ; prof.forEach(q => { g.v.push(p[0] + nx * (q[0] + h), p[1] + ny * (q[0] + h), (p[2] || 0) + q[1]); g.n.push(...nrm(nx * q[2], ny * q[2], q[3])); }); });
    for(let i = 0; i < n - 1; i++) for(let k = 0; k < M - 1; k++){ const a = i * M + k; g.i.push(a, a + 1, a + M + 1, a, a + M + 1, a + M); }
    [0, n - 1].forEach(i => { const o0 = g.v.length / 3; for(let k = 0; k < M; k++){ const q = (i * M + k) * 3; g.v.push(g.v[q], g.v[q + 1], g.v[q + 2]); g.n.push(i ? 1 : -1, .01, 0); } for(let k = 0; k < N; k++) g.i.push(o0 + k, o0 + k + 1, o0 + M - 2 - k, o0 + k + 1, o0 + M - 3 - k, o0 + M - 2 - k); }); return g; }
  const tata = (P, n) => { const o = []; P.slice(1).forEach((p, k) => { for(let i = 0; i < n; i++) o.push(P[k].map((v, j) => v + (p[j] - v) * i / n)); }); o.push(P[P.length - 1]); return o; };
  const pinne = (x, y, z, r) => lat([[.0001, VZ], [(r || .07) * 1.7, VZ], [(r || .07) * 1.7, VZ + .05], [r || .07, VZ + .07], [r || .07, z], [.0001, z]], {ax: 'z', p: [x, y, 0], seg: 18});
  const skruv = (x, y) => lat([[.0001, -.02], [.05, -.02], [.05, .02], [.0001, .03]], {ax: 'z', p: [x, y, .16], seg: 14});
  const FARG = {ranna: '#e8473c', lang: '#2f6fd6', rutsch: '#ffc42e', kurva: '#35a853', tratt: '#f28a2e', studs: '#9a5bd6', loop: '#19b5c9', hjul: '#c98a4b', kanon: '#3c4152', hiss: '#4fb84a', vippa: '#ff6fa8', domino: '#8a5fe0', klocka: GULD, farg: '#ff8fb7', start: '#e8473c', mal: '#d9a05b'};
  const lappar = (P, c) => d('v', sam(P.map(([x, y]) => skruv(x, y))), c || '#fff3d0', {gl: 1});
  const rak = (t, c2) => { const [a, b] = YTA[t], L = b[0] - a[0], n = Math.round(L * 3); return [d('v', spar(tata([a, b], n)), FARG[t], {gl: 1}), d('v', sam([.22, .80].map(u => pinne(a[0] + L * u, a[1] + (b[1] - a[1]) * u + .05, -.31))), '#c98a4b'), d('v', T(ext(rr(0, 0, .09, .52, .04), -.30, .16, .03), {p: [a[0], a[1] + .20, 0]}), c2 || VIT, {gl: .8})]; };
  const LAPP = {
    ranna: () => rak('ranna'), lang: () => rak('lang'),
    rutsch: () => [d('v', spar(kurva(YTA.rutsch, 4)), FARG.rutsch, {gl: 1.2}), d('v', sam(pinne(.30, 1.55, -.31), pinne(1.5, .45, -.31)), '#c98a4b')],
    kurva: () => [d('v', spar(YTA.kurva, {}), FARG.kurva, {gl: 1.2}), d('v', sam(pinne(.36, 1.45, -.31), pinne(1.45, .38, -.31)), '#c98a4b')],
    tratt: () => { const g = lat([[.38, .10], [.41, .10], [.43, .33], [.72, .64], [1.0, .95], [1.0, 1.0], [.95, 1.0], [.66, .70], [.36, .36], [.38, .10]], {s: [1, 1, .48], p: [1, 0, 0]}); return [d('v', g, FARG.tratt, {gl: 1.2}), d('v', lat([[.98, .93], [1.02, .97], [.98, 1.01], [.94, .97], [.98, .93]], {s: [1, 1, .48], p: [1, 0, 0]}), '#ffd46b', {gl: 1}), d('v', pinne(1, .45, -.18), '#c98a4b')]; },
    studs: () => [d('duk', T(ext(rr(0, 0, 1.66, .07, .03), -.27, .27, .02), {rz: -.176, p: [1, .40, 0]}), '#5a6272', {gl: .4}), d('duk', sam([-.5, -.17, .17, .5].map(x => T(lada(-.02, -.045, .02, .045, -.25, .275, .01, .005), {rz: -.176, p: [1 + x * 1.2, .40 - x * 1.2 * .178, 0]}))), '#c9b3ff'), d('v', T(sam([-1, 1].map(s => tub([[s * .86, 0, -.30, .06], [s * .90, 0, 0, .06], [s * .86, 0, .30, .06]], {seg: 12}))), {rz: -.176, p: [1, .40, 0]}), FARG.studs, {gl: 1.2}), d('v', T(sam([-.30, .30].map(z => rakt([-.86, 0, z], [.86, 0, z], .06))), {rz: -.176, p: [1, .40, 0]}), FARG.studs, {gl: 1.2}), d('v', sam(rakt([.30, .48, -.28], [.30, .06, -.28], .05), rakt([1.70, .24, -.28], [1.70, .02, -.28], .05), pinne(1, .34, -.28)), '#c98a4b')],
    loop: () => { const P = LOOP, inn = [[.0, .88, .1], [.3, .74, .15]].concat(P.slice(0, 3)); return [d('v', spar(kurva(inn, 3), {mitt: 1, r: .27}), FARG.loop, {gl: 1.3}), d('v', spar(P.slice(3, 44), {mitt: 1, r: .27, f0: -1.5, f1: .55}), FARG.loop, {gl: 1.3}), d('v', spar(kurva(P.slice(43), 5), {mitt: 1, r: .27}), FARG.loop, {gl: 1.3}), d('pil', sam([0, 1, 2].map(k => T(ext([[-.07, -.09], [.02, -.09], [.10, 0], [.02, .09], [-.07, .09], [.01, 0]], .155, .175, .004), {p: [.42 + k * .2, .47 - k * .07, .05], rz: -.4}))), '#ffe25a', {lj: .9}), d('v', sam(pinne(1.5, 2.56, -.31), pinne(.50, 1.45, -.31), pinne(2.5, 1.45, -.31)), '#c98a4b')]; },
    hjul: () => { const S = []; for(let k = 0; k < 8; k++){ const a = k * PI / 4; S.push(T(sam(lada(.18, -.035, .72, .035, -.20, .20, .01, .02), T(lada(-.035, -.02, .035, .24, -.20, .20, .02, .02), {p: [.72, 0, 0], rz: -.35})), {rz: a, p: [1, 1, 0]})); } return [d('snurr', sam(S), '#c98a4b', {gl: .5}), d('snurr', sam([-.21, .21].map(z => lat([[.66, z - .02], [.74, z - .02], [.74, z + .02], [.66, z + .02], [.66, z - .02]], {ax: 'z', p: [1, 1, 0]}))), '#4a9ee8', {gl: 1}), d('snurr', lat([[.0001, -.24], [.20, -.24], [.20, .24], [.12, .30], [.0001, .30]], {ax: 'z', p: [1, 1, 0]}), '#e8473c', {gl: 1}), d('v', pinne(1, 1, -.2, .10), '#8a5a34')]; },
    kanon: () => [d('ror', sam(lat([[.0001, -.42], [.20, -.40], [.33, -.26], [.36, 0], [.33, .40], [.29, .80], [.34, .84], [.34, .96], [.28, .98], [.25, .90], [.25, .1], [.0001, .1]], {ax: 'x', p: [1, .85, 0]})), FARG.kanon, {gl: 1.6}), d('ror', sam([-.12, .34].map(x => lat([[.33, x - .05], [.385, x - .05], [.385, x + .05], [.33, x + .05]], {ax: 'x', p: [1, .85, 0]}))), GULD, {gl: 1.6}), d('v', lat([[.22, 1.10], [.26, 1.12], [.62, 1.60], [.62, 1.66], [.57, 1.66], [.20, 1.18]], {p: [1, 0, 0], s: [1, 1, .55]}), '#e8473c', {gl: 1}), d('v', sam(lat([[.0001, .30], [.17, .30], [.17, .36], [.0001, .38]], {ax: 'z', p: [1, .85, 0]}), ext(mju([[.45, 0], [.62, .62], [1.0, .88], [1.38, .62], [1.55, 0]], 5), .20, .32, .03)), '#c98a4b', {gl: .4}), d('v', ext(mju([[.45, 0], [.62, .62], [1.0, .88], [1.38, .62], [1.55, 0]], 5), -.52, -.34, .03), '#a86f3a'), d('st', klot(1, 1.34, .16, .05, 10), '#ff7a2e', {lj: 1})],
    hiss: () => [d('v', sam([-1, 1].map(s => rakt([.5 + s * .40, .06, -.26], [.5 + s * .40, 2.88, -.26], .05)), rakt([.10, 2.88, -.26], [.90, 2.88, -.26], .06), [.75, 1.45, 2.15].map(y => rakt([.10, y, -.28], [.90, y, -.28], .025))), FARG.hiss, {gl: 1}), d('v', lat([[.0001, -.08], [.14, -.08], [.10, 0], [.14, .08], [.0001, .08]], {ax: 'z', p: [.5, 2.86, -.12]}), '#ffd23c', {gl: 1.2}), d('korg', sam(lada(.14, .04, .86, .12, -.24, .24, .03, .02), lada(.14, .10, .86, .52, -.27, -.21, .03, .02), lada(.14, .08, .86, .22, .20, .26, .03, .02)), '#ffd23c', {gl: .8}), d('korg', rakt([.5, .5, -.24], [.5, .95, -.20], .02), SV), d('v', T(ext([[-.10, -.10], [.02, -.10], [.14, .0], [.02, .10], [-.10, .10], [.0, 0]], -.02, .02, .008), {p: [.96, 2.62, -.18]}), '#ffe25a', {lj: .7}), d('v', sam(pinne(.5, 2.6, -.28), pinne(.5, .3, -.30)), '#c98a4b')],
    vippa: () => [d('br', sam(lada(-.84, -.06, .84, .02, -.26, .26, .03, .025), lada(-.035, 0, .035, .20, -.24, .10, .02, .015)), FARG.vippa, {gl: 1.1}), d('br', sam([-1, 1].map(s => lada(s * .80 - .04, -.07, s * .80 + .04, .05, -.27, .27, .02, .02))), VIT, {gl: .8}), d('v', sam(ext([[.62, 0], [1.38, 0], [1.05, .42], [.95, .42]], -.34, -.28, .02), pinne(1, .44, -.31)), '#c98a4b'), d('v', lat([[.0001, .26], [.09, .26], [.09, .31], [.0001, .33]], {ax: 'z', p: [1, .44, 0]}), GULD, {gl: 1.4})],
    domino: () => rak('domino').concat(Array.from({length: 8}, (_, k) => { const x = .42 + k * .30, y = .72 - (x - .02) * .162; return [d('d' + k, lada(x - .035, y - .02, x + .035, y + .50, -.17, .17, .015, .015), ['#e8473c', '#ffd23c', '#4fb84a', '#4a9ee8'][k % 4], {gl: .9}), d('d' + k, sam(klot(x - .036, y + .36, 0, .035, 8), klot(x - .036, y + .16, 0, .035, 8)), VIT)]; }).flat()),
    klocka: () => [d('v', sam(rakt([.5, .93, -.55], [.5, .93, -.16], .035), pinne(.5, .93, -.5)), '#8a5a34'), d('kl', lat([[.0001, .84], [.07, .82], [.14, .72], [.17, .50], [.22, .36], [.27, .28], [.25, .25], [.0001, .30]], {p: [.5, 0, -.18]}), GULD, {gl: 2.2}), d('kl', sam(klot(.5, .22, -.18, .065, 14), lat([[.03, .82], [.03, .93]], {p: [.5, 0, -.18]})), '#a87410', {gl: 1.4})],
    farg: () => [d('v', sam([[-.22, .74, .15], [0, .80, .20], [.22, .74, .15], [0, .68, .16]].map(([x, y, r]) => klot(.5 + x, y, -.28, r, 16))), VIT, {gl: .4}), ...['#e8473c', '#ffd23c', '#4fb84a', '#4a9ee8', '#9a5bd6'].map((c, k) => d('dr' + k, sam(ell(.26 + k * .12, .40, -.28, .035, .055, .035, 0, 10)), c, {gl: 1.2, lj: .2})), d('v', pinne(.5, .76, -.3), '#c98a4b')],
    start: () => [d('v', sam(lada(.06, .12, .16, .98, -.30, .30, .02, .02), lada(.84, .12, .94, .98, -.30, .30, .02, .02), lada(.06, .12, .94, .98, -.36, -.28, .03, .02)), FARG.start, {gl: 1}), d('v', lada(.04, .06, .96, .16, .22, .32, .02, .02), FARG.start, {gl: 1}), d('lu', lada(.14, .04, .86, .10, -.28, .28, .02, .02), '#ffd23c', {gl: 1}), d('v', T(ext([[-.12, .08], [.12, .08], [0, -.12]], .32, .345, .008), {p: [.5, .10, 0]}), VIT, {lj: .4}), d('v', sam(pinne(.3, .7, -.34), pinne(.7, .7, -.34)), '#c98a4b')],
    mal: v => { const f = [['#ff6fa8', '#ffd23c'], ['#4a9ee8', '#ffffff'], ['#d9a05b', '#a8703a']][v % 3], ut = [d('v', lat([[.0001, .02], [.72, .02], [.76, .10], [.84, .60], [.97, 1.12], [.99, 1.16], [.95, 1.18], [.90, 1.10], [.78, .60], [.70, .10], [.0001, .08]], {s: [1, 1, .42], p: [1, 0, .02]}), f[0], v % 3 === 2 ? {m: 6, f: 5, c2: '#b57f3f'} : {gl: 1, m: 5, f: 2.6, c2: f[1]}), d('v', lat([[.94, 1.10], [1.0, 1.15], [.94, 1.20], [.89, 1.15], [.94, 1.10]], {s: [1, 1, .43], p: [1, 0, .02]}), v % 3 === 2 ? '#8a5a2e' : '#ffffff', {gl: 1})];
      if(v % 3 === 0) ut.push(d('fi', T(ext(stj(0, 0, .30, .5), -.05, .05, .03), {p: [1, 1.62, -.22]}), '#ffd23c', {gl: 1.2, lj: .3}), d('v', rakt([1, 1.0, -.24], [1, 1.5, -.24], .035), VIT));
      if(v % 3 === 1) ut.push(d('fi', lat([[.0001, .62], [.17, .62], [.24, .80], [.27, 1.15], [.24, 1.52], [.14, 1.82], [.0001, 2.02]], {p: [1, 0, -.27]}), '#f4f6fa', {gl: 1.2}), d('fi', lat([[.215, 1.60], [.14, 1.825], [.0001, 2.03]], {p: [1, 0, -.27], s: [1.03, 1, 1.03]}), '#e8473c', {gl: 1.2}), d('fi', lat([[.0001, 0], [.11, 0], [.09, .04], [.0001, .05]], {ax: 'z', p: [1, 1.38, -.02]}), '#7ec8f2', {gl: 2}), d('fi', fb(s => ext([[1 + s * .22, .95], [1 + s * .46, .62], [1 + s * .42, .50], [1 + s * .18, .66]], -.31, -.23, .02)), '#e8473c', {gl: 1}), d('fl', lat([[.0001, .05], [.10, .35], [.15, .60], [.0001, .64]], {p: [1, 0, -.27]}), '#ff9a2e', {lj: 1}), d('fl', lat([[.0001, .22], [.06, .42], [.08, .62], [.0001, .64]], {p: [1, 0, -.10]}), '#ffe25a', {lj: 1}));
      if(v % 3 === 2) ut.push(d('fi', sam(ell(1, 1.42, -.22, .34, .29, .26), ell(1, 1.05, -.26, .36, .36, .24)), '#f2963c'), d('fi', fb(s => lat([[.13, 0], [.09, .10], [.0001, .24]], {seg: 16, p: [1 + s * .21, 1.62, -.22], rz: -s * .25})), '#f2963c'), d('fi', fb(s => T(lat([[.07, 0], [.0001, .14]], {seg: 12}), {p: [1 + s * .21, 1.645, -.15], rz: -s * .25})), '#ffb9c6'), d('fi', sam(ell(1, 1.33, .0, .14, .09, .07)), '#fff1dc'), d('fi', ell(1, 1.375, .065, .032, .022, .02, 0, 10), '#e8627a'), d('fi', sam([0, 1].map(k => rakt([.98 + k * .04, 1.66, .0], [.97 + k * .06, 1.55, .035], .016))), '#b8601c'), d('sov', fb(s => tub([[1 + s * .06, 1.44, .035, .013], [1 + s * .12, 1.415, .035, .013], [1 + s * .18, 1.44, .015, .013]], {seg: 8})), SV), d('vak', fb(s => ell(1 + s * .12, 1.45, .015, .062, .075, .04, 0, 16)), VIT, {gl: 1}), d('vak', fb(s => ell(1 + s * .12, 1.45, .045, .034, .048, .02, 0, 12)), '#2f8f44', {gl: 1.2}), d('tas', fb(s => ell(1 + s * .26, 1.17, .30, .10, .075, .10, 0, 14)), '#fff1dc'));
      return ut; }
  };
  const VAGG = () => [d('v', {v: [-.1, -1, VZ, BW + .1, -1, VZ, BW + .1, BH + .3, VZ, -.1, BH + .3, VZ], n: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], i: [0, 1, 2, 0, 2, 3]}, '#e9c48f', {m: 8, f: 1, c2: '#8a5f34'}), d('v', sam(lada(-.42, -1.05, -.02, BH + .55, VZ - .1, .36, .08, .06), lada(BW + .02, -1.05, BW + .42, BH + .55, VZ - .1, .36, .08, .06), lada(-.42, BH + .16, BW + .42, BH + .58, VZ - .1, .36, .08, .06), lada(-.42, -1.22, BW + .42, -.98, VZ - .1, .42, .08, .06), lada(-.05, -1.0, BW + .05, -.62, .30, .40, .04, .03)), '#b97b45', {gl: .5}), d('v', sam([[-.22, BH + .37], [BW + .22, BH + .37], [-.22, -.9], [BW + .22, -.9]].map(([x, y]) => lat([[.0001, .36], [.09, .36], [.09, .40], [.05, .42], [.0001, .42]], {ax: 'z', p: [x, y, 0], seg: 18}))), GULD, {gl: 1.6}),
    d('v', {v: [-30, -16, -4, 40, -16, -4, 40, 26, -4, -30, 26, -4], n: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], i: [0, 1, 2, 0, 2, 3]}, '#bfe3f2', {m: 5, f: .55, c2: '#b0d9ec'})];
  const KULA3 = {glas: () => [d('v', klot(0, 0, 0, .21, 30), '#2f8fe8', {gl: 3, m: 1, f: 5, c2: '#bff0ff'})], stal: () => [d('v', klot(0, 0, 0, .21, 30), '#9aa4b2', {gl: 4, m: 5, f: 3, c2: '#cdd5df'})], gummi: () => [d('v', klot(0, 0, 0, .21, 30), '#ff5a9c', {gl: 1, m: 3, f: 7, c2: '#ffe25a'})], jatte: () => [d('v', klot(0, 0, 0, .31, 34), '#ff9a2e', {gl: 1.4, m: 1, f: 3.2, c2: '#fff3d0'})]};
  // ---------- Rita i 3D ----------
  const mul = (a, b) => { const o = new Float32Array(16); for(let c = 0; c < 4; c++) for(let r = 0; r < 4; r++){ let s = 0; for(let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  const flytt = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]), skala = (x, y, z) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
  const vrid = (x, y, z) => { const cx = cos(x), sx = sin(x), cy = cos(y), sy = sin(y), cz = cos(z), sz = sin(z); return mul(mul(new Float32Array([1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1]), new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1])), new Float32Array([cz, sz, 0, 0, -sz, cz, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])); };
  // Läget runt en punkt: r = [rx, ry, rz, dx, dy, dz, skala eller [sx, sy, sz]].
  const lage = (p, r) => { if(!r) return flytt(0, 0, 0); const s = r[6] === undefined ? 1 : r[6]; return mul(mul(flytt(p[0] + (r[3] || 0), p[1] + (r[4] || 0), p[2] + (r[5] || 0)), vrid(r[0] || 0, r[1] || 0, r[2] || 0)), mul(Array.isArray(s) ? skala(...s) : skala(s, s, s), flytt(-p[0], -p[1], -p[2]))); };
  const VS = `attribute vec3 aP,aN,aC,aD;attribute vec4 aM,aS;uniform mat4 uM,uV,uK;uniform float uSk,uPu,uT,uSp;uniform vec3 uVi;varying vec3 vN,vC,vD,vW,vO,vQ;varying vec4 vM;
void main(){vec3 p=aP+aN*uPu;float w=aS.x;if(w>0.){float t=clamp(aS.y,0.,1.);if(aS.z>1.5){p.x+=w*t*(.13*sin(uT*3.2)+.0);}else if(aS.z>.5){p.z+=w*t*.09*sin(uT*7.-aP.x*9.);p.y+=w*t*.02*sin(uT*6.-aP.x*8.);}else{float q=w*t*t;p.z+=q*(.022*sin(uT*2.6+aP.x*6.+aP.y*4.)+.05*uSp*.0);p.x+=q*.012*sin(uT*2.1+aP.y*5.);p.xz+=normalize(aP.xz+vec2(.0001,.0))*q*uSp;p.y+=q*uSp*.55;p+=uVi*q*(1.+.25*sin(uT*17.+aP.y*9.+aP.x*7.));}}
vec4 g=uM*vec4(p,1.);if(uSk>.5)g=uK*g;vN=mat3(uM)*aN;vC=aC;vD=aD;vM=aM;vW=g.xyz;vO=aP;vQ=aN;gl_Position=uV*g;}`;
  const FS = `precision highp float;varying vec3 vN,vC,vD,vW,vO,vQ;varying vec4 vM;uniform float uSk,uGl,uA;uniform vec3 uE,uLc,uHi,uLo,uDim;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){if(uSk>.5){gl_FragColor=vec4(.05,.035,.03,1.)*uA;return;}
vec3 c=vC;vec3 a=abs(vQ);vec2 q=a.y>max(a.x,a.z)?vO.xz:(a.z>a.x?vO.xy:vO.zy);q*=vM.y;float m=vM.x;float lj=vM.w;
if(m>.5){float k=0.;vec2 f=fract(q);if(m<1.5)k=smoothstep(.46,.54,f.y)*smoothstep(1.,.94,f.y);else if(m<2.5){vec2 s=step(.5,f);k=abs(s.x-s.y);}else if(m<3.5){vec2 z=q+vec2(.5*mod(floor(q.y),2.),0.);k=1.-smoothstep(.24,.29,length(fract(z)-.5));}else if(m<4.5){vec2 s=smoothstep(.55,.60,f)*smoothstep(1.,.95,f);k=(s.x+s.y)*.36;float l=step(.24,f.x)*step(f.x,.29)+step(.24,f.y)*step(f.y,.29);k=max(k,l*.8);}else if(m<5.5)k=smoothstep(.46,.54,f.x)*smoothstep(1.,.94,f.x);else if(m<6.5)k=1.-step(.035,f.x)*step(.035,f.y);else if(m>7.5){float pl=hs(vec2(floor(vO.x),3.)),gr=sin(vO.y*2.1+pl*40.+2.2*sin(vO.x*5.+pl*9.))*sin(vO.x*23.+pl*30.+sin(vO.y*1.3)*2.);c*=.95+.09*pl+.022*gr;c*=1.-.22*(1.-smoothstep(.0,.022,min(fract(vO.x),1.-fract(vO.x))));vec2 hp=fract(vO.xy)-.5;k=1.-smoothstep(.045,.060,length(hp));}else{float r=hs(floor(q)+floor(vC.xy*99.));float i=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.80);k=i;lj=max(lj,i*step(.45,r)*1.);if(r<=.45)k*=.12;}c=mix(c,vD,clamp(k,0.,1.));}
c=pow(c,vec3(2.2))*.94+.010;vec3 n=normalize(vN),v=normalize(uE-vW);if(dot(n,v)<0.)n=-n;vec3 l=normalize(vec3(-.45,.85,.80));float d=max(0.,dot(n,l)*.74+.26),h=n.y*.5+.5;
vec3 b=mix(uLo,uHi,h)*.88+uLc*d*d*1.02;vec3 k=normalize(l+v);float s=pow(max(0.,dot(n,k)),44.)*(.07+vM.z*.42);float fr=pow(1.-max(0.,dot(n,v)),3.);
vec3 o=c*b+uLc*s+uHi*fr*.24*(.3+.7*h);o=mix(o,c*1.25+.03,clamp(lj,0.,1.));o*=mix(uDim,vec3(1.),clamp(lj,0.,1.));float al=uA;
if(uGl>.5){al=.10+fr*.55+s*3.;o=mix(vec3(.75,.88,1.),vec3(1.),fr)*.9+s*3.;al=min(al,.9)*uA;}
gl_FragColor=vec4(pow(max(o,0.),vec3(1./2.2)),al);}`;
  const VB = 'attribute vec2 aU;varying vec2 v;void main(){v=aU;gl_Position=vec4(aU*2.-1.,.9999,1.);}', FB = 'precision mediump float;varying vec2 v;uniform vec3 uA,uB,uC;void main(){gl_FragColor=vec4(v.y>.45?mix(uB,uA,(v.y-.45)/.55):mix(uC,uB,v.y/.45),1.);}';
  const RG = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255);
  function motor(cv){
    const gl = cv.getContext('webgl', {alpha: true, antialias: true, stencil: true, premultipliedAlpha: true}); if(!gl || !gl.getExtension('OES_element_index_uint')) return null;
    const prog = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); if(!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(q)); gl.attachShader(p, q); }); gl.linkProgram(p); const u = {}, a = {}; for(let k = 0; k < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); k++){ const n = gl.getActiveUniform(p, k).name; u[n] = gl.getUniformLocation(p, n); } for(let k = 0; k < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); k++){ const n = gl.getActiveAttrib(p, k).name; a[n] = gl.getAttribLocation(p, n); } return {p, u, a}; };
    const A = prog(VS, FS), B = prog(VB, FB), Fv = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, Fv); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); let U = null;
    // Slår ihop alla delar med samma ben till en buffert. glas ritas för sig, sist.
    function mesh(D){ const G = {}; D.forEach(x => { const n = x.b + '|' + (x.o.glas ? 'g' : x.o.alfa || ''); (G[n] = G[n] || []).push(x); }); return Object.keys(G).map(n => { let nv = 0, ni = 0; G[n].forEach(x => { nv += x.g.v.length / 3; ni += x.g.i.length; }); const v = new Float32Array(nv * 20), I = new Uint32Array(ni); let o = 0, oi = 0;
        G[n].forEach(({g, c, o: q}) => { const C = RG(c), C2 = RG(q.c2 || c), b0 = o; if(q.mjuk) mjuka(g); for(let k = 0; k < g.v.length; k += 3){ let t = 0; if(q.sv){ t = q.svans ? Math.max(0, (-g.v[k + 2] - .14) / 1.02) : q.flagg ? (g.v[k] - .32) / .56 : (g.v[k + 1] - q.y0) / (q.y1 - q.y0); } let C1 = C; if(q.topp){ const h = ss(q.topp[0], q.topp[1], g.v[k + 1]); C1 = C.map((a, i) => a + (C2[i] - a) * h); } v.set([g.v[k], q.klipp && g.v[k + 1] > q.klipp ? q.klipp : g.v[k + 1], g.v[k + 2], g.n[k], g.n[k + 1], g.n[k + 2], ...C1, ...C2, q.m || 0, q.f || 1, q.gl || 0, q.lj || 0, q.sv || 0, t, q.svans ? 2 : q.flagg ? 1 : 0, 0], o * 20); o++; } g.i.forEach(k => { I[oi++] = k + b0; }); });
        const vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW); return {ben: n.split('|')[0], glas: n.endsWith('|g'), alfa: +n.split('|')[1] || 0, vb, ib, n: ni}; }); }
    const bort = M => M && M.forEach(m => { gl.deleteBuffer(m.vb); gl.deleteBuffer(m.ib); });
    const en = m => { gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); [['aP', 3, 0], ['aN', 3, 12], ['aC', 3, 24], ['aD', 3, 36], ['aM', 4, 48], ['aS', 4, 64]].forEach(([n, z, o]) => { const l = A.a[n]; if(l === undefined) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, z, gl.FLOAT, false, 80, o); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); };
    return {gl, mesh, bort,
      // s: {vy: [x, y, bredd, höjd i bildpunkter], cam: {x, y, h, luta}, ljus, bg, saker: [{M: [mesh], m: matris per ben, puff, alfa, skugga}], t, vind, snurr}
      rita(s){ const [x, y, w, h] = s.vy, C = s.cam, E = C.E || 16, asp = w / h; gl.viewport(x, y, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(x, y, w, h); gl.clearColor(0, 0, 0, 0); gl.clearStencil(0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); const L = s.ljus || LJUS.dag;
        if(s.bg){ gl.useProgram(B.p); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindBuffer(gl.ARRAY_BUFFER, Fv); for(let k = 0; k < 8; k++) gl.disableVertexAttribArray(k); gl.enableVertexAttribArray(B.a.aU); gl.vertexAttribPointer(B.a.aU, 2, gl.FLOAT, false, 0, 0); gl.uniform3fv(B.u.uA, RG(s.bg[0])); gl.uniform3fv(B.u.uB, RG(s.bg[1])); gl.uniform3fv(B.u.uC, RG(s.bg[2] || s.bg[1])); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
        const f = 2 * E / C.h, nr = 3, fr = 60, P = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0]), V = mul(P, mul(flytt(0, 0, -E), mul(vrid(C.luta || .10, C.ry || 0, 0), flytt(-C.x, -C.y, -(C.z || 0))))); const lu = C.luta || .10;
        gl.useProgram(A.p); U = A.u; gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.uniformMatrix4fv(U.uV, false, V); gl.uniform3f(U.uE, C.x, C.y + sin(lu) * E, (C.z || 0) + cos(lu) * E); gl.uniform1f(U.uT, s.t || 0); gl.uniform3fv(U.uVi, s.vind || [0, 0, 0]); gl.uniform1f(U.uSp, s.snurr || 0); gl.uniform3fv(U.uLc, L[0]); gl.uniform3fv(U.uHi, L[1]); gl.uniform3fv(U.uLo, L[2]); gl.uniform3fv(U.uDim, L[3] || [1, 1, 1]); gl.uniform1f(U.uGl, 0); gl.uniform1f(U.uSk, 0); gl.uniform1f(U.uA, 1);
        const alla = (vill, q) => s.saker.forEach(o => { if(!vill(o)) return; gl.uniform1f(U.uPu, o.puff || 0); o.M.forEach(m => { if(q === 2 ? m.glas || !(m.alfa || o.alfa) : q !== undefined && (m.glas !== q || (!q && (m.alfa || o.alfa)))) return; if(q === 2) gl.uniform1f(U.uA, m.alfa || o.alfa); gl.uniformMatrix4fv(U.uM, false, o.m[m.ben] || (o.m.length ? o.m : ENH)); en(m); }); });
        alla(() => 1, false);
        if(s.saker.some(o => o.skugga)){ gl.uniform1f(U.uSk, 1); gl.uniform1f(U.uA, .27); const z0 = VZ + .012; gl.uniformMatrix4fv(U.uK, false, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, .34, -.62, 0, 0, -.34 * z0, .62 * z0, z0, 1])); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false); alla(o => o.skugga); gl.disable(gl.STENCIL_TEST); gl.uniform1f(U.uSk, 0); gl.uniform1f(U.uA, 1); gl.depthMask(true); gl.disable(gl.BLEND); }
        gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); alla(() => 1, 2); gl.uniform1f(U.uA, 1); gl.uniform1f(U.uGl, 1); alla(() => 1, true); gl.uniform1f(U.uGl, 0); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST);
      }, slut(){ const e = gl.getExtension('WEBGL_lose_context'); if(e) e.loseContext(); }};
  }
  // Räknar om normalerna för böjda tyger.
  function mjuka(g){ if(g.ok) return; g.ok = 1; g.n = g.n.map(() => 0); for(let t = 0; t < g.i.length; t += 3){ const [a, b, c] = [0, 1, 2].map(k => g.i[t + k] * 3), u = [0, 1, 2].map(k => g.v[b + k] - g.v[a + k]), v = [0, 1, 2].map(k => g.v[c + k] - g.v[a + k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; [a, b, c].forEach(q => { for(let k = 0; k < 3; k++) g.n[q + k] += n[k]; }); } for(let k = 0; k < g.n.length; k += 3){ const n = nrm(g.n[k], g.n[k + 1], g.n[k + 2]); g.n[k] = n[0]; g.n[k + 1] = n[1]; g.n[k + 2] = n[2]; } }
  const ENH = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  const LJUS = {rum: [[1, .95, .86], [.56, .56, .60], [.36, .31, .28]]};
  const CSS = `
.kb{height:100%;display:flex;flex-direction:column;gap:9px;padding:10px 12px 12px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden;position:relative}
.kb button{font:inherit;font-weight:800;color:inherit;border:0;cursor:pointer}
.kb-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-height:46px}
.kb-title{font-size:1.5rem;font-weight:800;line-height:1.1;margin-right:auto}
.kb-b{background:var(--card,#fff);border-radius:999px;padding:7px 14px;font-size:1rem;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.kb-b[aria-pressed="true"]{box-shadow:inset 0 0 0 4px var(--accent,#2F6FD6)}
.kb-b[disabled]{opacity:.4}
.kb-main{flex:1;min-height:0;display:flex;gap:12px}
.kb-main.port{flex-direction:column}
.kb-scen{flex:1;min-width:0;min-height:0;position:relative;border-radius:24px;overflow:hidden;background:#bfe3f2;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.kb-scen>canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}
.kb-side{flex:0 0 218px;display:flex;flex-direction:column;gap:9px;min-height:0}
.kb-main.port .kb-side{flex:0 0 auto}
.kb-delar{flex:1;min-height:0;overflow:hidden auto;display:grid;grid-template-columns:repeat(2,1fr);gap:8px;align-content:start;touch-action:pan-y;padding:2px;-webkit-overflow-scrolling:touch}
.kb-main.port .kb-delar{flex:none;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:96px;overflow:auto hidden;touch-action:pan-x}
.kb-del{position:relative;background:linear-gradient(#f6fafd,#d8e6f3);color:#1D2842!important;border-radius:16px;padding:3px 3px 6px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:flex;flex-direction:column;align-items:center;touch-action:inherit}
.kb-del canvas{width:100%;aspect-ratio:5/4;display:block;pointer-events:none}
.kb-del span{font-size:.8rem;line-height:1.05;pointer-events:none}
.kb-del i{position:absolute;top:5px;right:6px;min-width:26px;height:26px;border-radius:13px;background:var(--accent,#2F6FD6);color:#fff;font-style:normal;display:grid;place-items:center;font-size:.95rem;padding:0 6px;box-sizing:border-box}
.kb-del.slut{opacity:.35}
.kb-tom{grid-column:1/-1;font-weight:700;text-align:center;padding:10px 6px;opacity:.8}
.kb-go{background:var(--done,#F2B33D)!important;color:#2B1E00!important;border-radius:20px;font-size:1.3rem;padding:12px 10px;box-shadow:0 4px 0 rgba(120,75,0,.35)}
.kb-go:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(120,75,0,.35)}
.kb-kulor{display:flex;gap:6px;justify-content:center}
.kb-kula{width:46px;height:46px;border-radius:50%;padding:0;background:var(--card,#fff);box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:grid;place-items:center}
.kb-kula canvas{width:36px;height:36px}
.kb-kula[aria-pressed="true"]{box-shadow:inset 0 0 0 4px var(--accent,#2F6FD6)}
.kb-rad{display:flex;flex-direction:column;gap:9px}
.kb-main.port .kb-rad{flex-direction:row;gap:10px;align-items:center}.kb-main.port .kb-go{flex:1}
.kb-sag{position:absolute;top:12px;left:50%;transform:translate(-50%,-12px);background:rgba(29,40,66,.9);color:#fff;font-weight:800;font-size:1.15rem;border-radius:999px;padding:8px 20px;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;max-width:92%;text-align:center}
.kb-sag.on{opacity:1;transform:translate(-50%,0)}
.kb-slut{position:absolute;left:0;right:0;bottom:16px;display:none;gap:10px;justify-content:center;flex-wrap:wrap}
.kb-slut.on{display:flex}
.kb-slut button{border-radius:999px;font-size:1.2rem;padding:11px 24px;background:var(--card,#fff);box-shadow:0 5px 16px rgba(20,40,70,.35)}
.kb-slut .nasta{background:var(--done,#F2B33D);color:#2B1E00}
.kb-valj{position:absolute;inset:0;background:var(--sky,#DCEAF6);display:none;flex-direction:column;gap:14px;padding:16px;z-index:5;overflow:auto}
.kb-valj.on{display:flex}
.kb-niv{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:12px}
.kb-niv button{aspect-ratio:1;border-radius:22px;background:var(--card,#fff);font-size:1.7rem;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);position:relative}
.kb-niv button.klar{background:var(--done,#F2B33D);color:#2B1E00;box-shadow:none}
.kb-niv button.klar::after{content:"★";position:absolute;top:2px;right:8px;font-size:1.1rem}
.kb-niv button[disabled]{opacity:.35}
.kb-drag{position:fixed;left:0;top:0;width:150px;height:120px;pointer-events:none;z-index:9;filter:drop-shadow(0 8px 10px rgba(20,30,50,.35))}
.kb-main.lag .kb-side{flex-basis:200px}.kb-main.lag .kb-go{padding:7px;font-size:1.1rem}.kb-main.lag .kb-kula{width:38px;height:38px}.kb-main.lag .kb-kula canvas{width:28px;height:28px}
@media (max-width:560px){.kb{padding:7px;gap:6px}.kb-title{font-size:1rem}.kb-b{padding:6px 8px;font-size:.8rem}.kb-top{gap:5px}.kb-main.port .kb-delar{grid-auto-columns:78px}.kb-del span{font-size:.68rem}.kb-kula{width:38px;height:38px}.kb-kula canvas{width:28px;height:28px}.kb-go{font-size:1.08rem;padding:10px 6px}.kb-sag{font-size:.95rem;width:max-content;border-radius:18px}.kb-slut button{font-size:1rem;padding:9px 16px}.kb-niv{grid-template-columns:repeat(auto-fill,minmax(60px,1fr))}}`;
  const TUM = {}, TON = [262, 294, 330, 392, 440, 523, 587, 659, 784], BYGG = ['ranna', 'lang', 'rutsch', 'kurva', 'tratt', 'studs', 'loop', 'hjul', 'kanon', 'hiss', 'vippa', 'domino', 'klocka', 'farg'];
  const KONF = ['#e8473c', '#ffd23c', '#2f9e44', '#2f6fd6', '#ff8fb7', '#9a5bd6'];

  function start(root, opts){
    opts = opts || {}; const stor = opts.level === 'big', store = opts.storage || {get(){ return null; }, set(){}}, las = (k, d0) => { try{ const v = JSON.parse(store.get(k) || 'null'); return v === null ? d0 : v; }catch(e){ return d0; } }, spara = (k, v) => { try{ store.set(k, JSON.stringify(v)); }catch(e){} };
    const lugn = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    if(!document.getElementById('kb-css')){ const s = document.createElement('style'); s.id = 'kb-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = ''; const el = document.createElement('div'); el.className = 'kb'; root.append(el);
    el.innerHTML = `<div class="kb-top"><div class="kb-title">Kulbanan</div>${stor ? '<button type="button" class="kb-b" data-a="banor" aria-pressed="true">🎯 Banor</button><button type="button" class="kb-b" data-a="fri" aria-pressed="false">🔧 Bygg fritt</button>' : ''}<button type="button" class="kb-b" data-a="tips">💡 Tips</button><button type="button" class="kb-b" data-a="mall">🎲 Färdig bana</button><button type="button" class="kb-b" data-a="tom">Töm</button><button type="button" class="kb-b" data-a="angra" aria-label="Ångra">↶</button><button type="button" class="kb-b" data-a="folj" aria-pressed="false" aria-label="Följ kulan">🎥</button></div>
      <div class="kb-main"><div class="kb-scen"><canvas aria-label="Kulbanan"></canvas><div class="kb-sag" aria-live="polite"></div><div class="kb-slut"><button type="button" class="igen">↻ Igen</button><button type="button" class="nasta">Nästa bana ▶</button></div></div>
      <div class="kb-side"><div class="kb-delar" role="group" aria-label="Delar"></div><div class="kb-rad"><div class="kb-kulor" role="group" aria-label="Kulor"></div><button type="button" class="kb-go">Släpp kulan!</button></div></div></div><div class="kb-valj"></div>`;
    const $ = q => el.querySelector(q), cv = $('.kb-scen>canvas'), scenEl = $('.kb-scen'), mainEl = $('.kb-main'), delarEl = $('.kb-delar'), sagEl = $('.kb-sag'), slutEl = $('.kb-slut'), valjEl = $('.kb-valj'), kn = a => $(`[data-a="${a}"]`);

    // ---------- Ljud ----------
    let ac = null, dod = false, brusB = null, rull = null;
    const actx = () => { if(!opts.sound || dod) return null; try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume(); }catch(e){ return null; } return ac; };
    const buf = a => { if(!brusB){ brusB = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const q = brusB.getChannelData(0); for(let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1; } return brusB; };
    function ton(ty, P, vol, t, dur, filt){ const a = actx(); if(!a) return; const o = a.createOscillator(), g = a.createGain(), T0 = a.currentTime + (t || 0) + .005; o.type = ty; P.forEach(([q, f], k) => k ? o.frequency.exponentialRampToValueAtTime(f, T0 + q) : o.frequency.setValueAtTime(f, T0)); g.gain.setValueAtTime(.0001, T0); g.gain.linearRampToValueAtTime(vol, T0 + .008); g.gain.exponentialRampToValueAtTime(.0001, T0 + dur); let n = o; if(filt){ const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filt; o.connect(f); n = f; } n.connect(g).connect(a.destination); o.start(T0); o.stop(T0 + dur + .02); }
    function brus(t, dur, f, vol, ty){ const a = actx(); if(!a) return; const s = a.createBufferSource(), fi = a.createBiquadFilter(), g = a.createGain(), T0 = a.currentTime + (t || 0) + .005; s.buffer = buf(a); s.loop = true; fi.type = ty || 'lowpass'; fi.frequency.value = f; g.gain.setValueAtTime(.0001, T0); g.gain.linearRampToValueAtTime(vol, T0 + .01); g.gain.exponentialRampToValueAtTime(.0001, T0 + dur); s.connect(fi).connect(g).connect(a.destination); s.start(T0); s.stop(T0 + dur + .02); }
    const kling = (f, v) => { ton('sine', [[0, f]], .16 * (v || 1), 0, 1.3); ton('sine', [[0, f * 2.76]], .05 * (v || 1), 0, .7); ton('sine', [[0, f * 5.4]], .02 * (v || 1), 0, .3); };
    // Rullandet: ett svagt brus som följer kulans fart.
    function rulla(v, tung){ const a = opts.sound && ac && ac.state === 'running' && !dod ? ac : null; if(!a) return; if(!rull){ const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = buf(a); s.loop = true; f.type = 'bandpass'; f.Q.value = 1.1; g.gain.value = 0; s.connect(f).connect(g).connect(a.destination); s.start(); rull = {f, g}; } rull.g.gain.setTargetAtTime(Math.min(.11, v * .022), a.currentTime, .05); rull.f.frequency.setTargetAtTime((tung ? 170 : 300) + v * 90, a.currentTime, .05); }
    function say(t){ if(!opts.sound || !window.speechSynthesis) return; try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'sv-SE'; u.rate = .95; const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){} }
    let sagT = 0; const visa = (t, s) => { if(sagEl.dataset.fast) return; sagEl.textContent = t; sagEl.classList.add('on'); clearTimeout(sagT); sagT = setTimeout(() => sagEl.classList.remove('on'), (s || 3) * 1000); };

    // ---------- Banan ----------
    let idn = 1, delar = [], given = [], vy = stor ? 'banor' : 'fri', niva = 0, klara = las('klara', []), hist = [], kulaTyp = las('kula', 'glas'), folj = las('folj', false), mall = las('mall', 0), spar3 = null, sparPts = [], tipsV = null, vunnit = null, vantaNasta = 0;
    const ny = ([t, x, y, v], fast) => ({t, x, y, v: v || 0, id: idn++, fast: !!fast}), rad = p => [p.t, p.x, p.y, p.v];
    const fx = {}, fxa = p => fx[p.id] || (fx[p.id] = {sv: 0, svv: 0, a: 0, av: 0, d: [], t: -9, h: 0, vt: 0}), korn = [];
    const S = varld(handelse, stor ? 0 : .8);
    const bygg = () => S.satt(delar);
    const fri = () => vy === 'fri';
    function sparaFri(){ if(fri()) spara('fri', delar.map(rad)); }
    const minnas = () => { hist.push(JSON.stringify([delar.map(p => [...rad(p), p.fast ? 1 : 0]), given])); if(hist.length > 40) hist.shift(); };
    function laddaFri(L){ delar = L.map(q => ny(q)); if(!delar.some(p => p.t === 'start')) delar.push(ny(['start', 1, 7])); if(!delar.some(p => p.t === 'mal')) delar.push(ny(['mal', 6, 0])); }
    function rensa(){ S.kulor.length = 0; vunnit = null; vantaNasta = 0; slutEl.classList.remove('on'); sparPts = []; if(spar3 && M) M.bort(spar3); spar3 = null; tipsV = null; korn.length = 0; }
    function startaFri(){ vy = 'fri'; rensa(); hist = []; const L = las('fri', null); if(Array.isArray(L) && L.length && L.every(q => DELAR[q[0]])) laddaFri(L); else laddaFri(MALLAR[0]); given = []; bygg(); panel(); }
    function startaNiva(n){ vy = 'banor'; niva = n; rensa(); hist = []; spara('niva', n); const N = NIVAER[n]; delar = N.f.map(q => ny(q, 1)); given = N.l.map(q => q[0]); bygg(); panel(); const kl = N.f.filter(q => q[0] === 'klocka').length; visa(`Bana ${n + 1}: ${kl ? (kl > 1 ? 'pling på alla klockor och få kulan i korgen' : 'pling på klockan och få kulan i korgen') : 'få kulan i korgen'}!`, 4); say(kl ? 'Pling på klockan och få kulan i korgen!' : 'Få kulan i korgen!'); }

    // ---------- Händelser från fysiken ----------
    const gnistra = (x, y, n, f, r) => { for(let i = 0; i < n && korn.length < 170; i++){ const a = Math.random() * 6.28, v = (r || 2) * (.4 + Math.random()); korn.push({typ: 'stj', x, y, z: .35, vx: v * cos(a), vy: v * sin(a) + .8, vz: 0, s: .05 + Math.random() * .05, t: 0, L: .5 + Math.random() * .4, f: f || 1, g: 3}); } };
    let dunsT = 0;
    function handelse(typ, u){ const k = u.k, p = u.p, F = p && fxa(p);
      if(typ === 'duns'){ if(S.t - dunsT < .03) return; dunsT = S.t; const v = Math.min(1, u.v / 7), h = k.sort === 'stal' ? 1.5 : k.sort === 'jatte' ? .55 : 1; if(k.sort === 'gummi') ton('sine', [[0, 240], [.08, 130]], .2 * v, 0, .13); else { ton('triangle', [[0, 1250 * h], [.03, 700 * h]], .13 * v, 0, .07); ton('sine', [[0, 210 * h], [.06, 120 * h]], .22 * v, 0, .10); } }
      else if(typ === 'studs'){ F.t = tt; ton('sine', [[0, 170], [.12, 430], [.3, 260]], .2, 0, .32); }
      else if(typ === 'klocka'){ F.svv += (k.vx >= 0 ? 1 : -1) * 9; kling(TON[Math.min(8, p.y)]); gnistra(p.x + .5, p.y + .5, 8, 1, 2); k.kl = (k.kl || new Set()).add(p.id); if(!fri() && delar.filter(q => q.t === 'klocka').every(q => k.kl.has(q.id)) && delar.filter(q => q.t === 'klocka').length > 1) ton('sine', [[0, 1047], [.1, 1568]], .08, .25, .4); }
      else if(typ === 'farg'){ k.farg = (k.farg === null ? 0 : k.farg + 1) % 6; for(let i = 0; i < 14; i++) korn.push({typ: 'klot', x: p.x + .5 + (Math.random() - .5) * .6, y: p.y + .6, z: .2, vx: (Math.random() - .5) * 2.4, vy: Math.random() * 1.6, vz: .4, s: .05, t: 0, L: .7, f: k.farg, g: 7}); ton('sine', [[0, 500], [.18, 1300]], .12, 0, .25); brus(0, .25, 2600, .10, 'highpass'); }
      else if(typ === 'domino'){ F.fall = tt; for(let i = 0; i < 8; i++) ton('triangle', [[0, 900 + i * 90], [.03, 500 + i * 60]], .12, i * .075, .06); }
      else if(typ === 'loop') ton('sine', [[0, 260], [.4, 820], [.85, 300]], .10, 0, .95);
      else if(typ === 'hjul'){ [0, .16, .32, .48].forEach(t => ton('triangle', [[0, 420], [.03, 260]], .12, t, .07)); }
      else if(typ === 'ladda'){ F.ladd = tt; brus(0, .95, 4200, .05, 'highpass'); ton('sine', [[0, 190], [.1, 90]], .2, 0, .15); }
      else if(typ === 'skott'){ F.skott = tt; brus(0, .5, 800, .5); ton('sine', [[0, 150], [.25, 40]], .5, 0, .35); const [a] = KANON[p.v % 4]; for(let i = 0; i < 12; i++) korn.push({typ: 'rok', x: p.x + 1 + 1.0 * cos(a), y: p.y + .85 + 1.0 * sin(a), z: .1, vx: cos(a) * (1 + Math.random() * 2) + (Math.random() - .5), vy: sin(a) * (1 + Math.random() * 2) + (Math.random() - .5), vz: .2, s: .12 + Math.random() * .10, t: 0, L: .7, f: 0, g: -.4}); }
      else if(typ === 'hiss'){ for(let i = 0; i < 9; i++) ton('square', [[0, 300 + i * 38]], .025, i * .2, .05, 1800); }
      else if(typ === 'vippa'){ ton('triangle', [[0, 330], [.08, 180]], .2, .05, .13); }
      else if(typ === 'knuff'){ ton('sine', [[0, 500], [.08, 760]], .08, 0, .12); gnistra(k.x, k.y, 5, 4, 1.2); }
      else if(typ === 'mal') framme(k, p); }
    function framme(k, p){ const F = fxa(p), kl = delar.filter(q => q.t === 'klocka'), ok = fri() || kl.every(q => k.kl && k.kl.has(q.id)); ton('sine', [[0, 180], [.1, 90]], .25, 0, .18); if(!ok){ visa('Nästan! Kulan måste plinga på ' + (kl.length > 1 ? 'alla klockorna' : 'klockan') + ' också.', 4); say('Nästan!'); k.slut = 'mal'; k.st = tt; return; }
      F.fin = tt; k.st = tt; const v = p.v % 3; [523, 659, 784, 1047].forEach((f, i) => { ton('triangle', [[0, f]], .16, i * .12, i === 3 ? .7 : .2); }); if(v === 0){ brus(.05, .3, 1500, .35, 'bandpass'); for(let i = 0; i < 90; i++){ const a = PI / 2 + (Math.random() - .5) * 1.5, q = 4 + Math.random() * 6; korn.push({typ: 'konf', x: p.x + 1, y: p.y + 1.2, z: .1 + Math.random() * .4, vx: cos(a) * q, vy: sin(a) * q, vz: Math.random() * .6, s: .075, t: -Math.random() * .25, L: 3, f: i % 6, g: 5, luft: 1.4}); } } else if(v === 1){ brus(.5, 2.2, 500, .4); ton('sawtooth', [[0, 60], [1.6, 190]], .10, .5, 2.0, 500); } else { [[.55, 560, 860, 460], [1.5, 640, 940, 520]].forEach(([t, a, b, c]) => { ton('sawtooth', [[0, a], [.16, b], [.6, c]], .07, t, .65, 1700); }); }
      if(!fri()){ vunnit = tt; if(!klara.includes(niva)){ klara.push(niva); spara('klara', klara); } say(['Bra byggt!', 'Den gick i!', 'Snyggt!', 'Vilken kulbana!'][niva % 4]); visa('⭐ I mål!', 3); vantaNasta = tt + 2.6; if(typeof opts.onFinish === 'function') opts.onFinish(); }
      else { if(!F.forsta){ F.forsta = 1; say(['Hurra!', 'I mål!', 'Bra byggt!'][Math.floor(Math.random() * 3)]); } if(typeof opts.onFinish === 'function') opts.onFinish(); } }
    function slapp(){ if(S.kulor.filter(k => !k.slut && !k.mal).length >= (fri() ? 6 : 1)) return; if(vunnit !== null) return; actx(); tipsV = null; delar.forEach(p => { const F = fxa(p); if(!S.kulor.some(k => !k.slut && !k.mal)){ F.fall = undefined; if(p.t === 'domino') F.res = tt; } if(p.t === 'mal' && !S.kulor.some(k => !k.slut && !k.mal)) F.fin = undefined; }); if(!S.kulor.some(k => !k.slut && !k.mal)){ S.vip.clear(); S.byggOm(); sparPts = []; } const k = S.slapp(fri() ? kulaTyp : 'glas', S.kulor.length ? (Math.random() - .5) * .05 : 0); if(!k) return; k.sp = !S.kulor.some(q => q !== k && q.sp && !q.slut && !q.mal); const st = delar.find(p => p.t === 'start'); fxa(st).t = tt; ton('triangle', [[0, 500], [.05, 260]], .2, 0, .09); }

    // ---------- 3D ----------
    let M = null; try{ M = motor(cv); }catch(e){ M = null; } if(!M){ visa('Kulbanan behöver en nyare webbläsare', 9e4); sagEl.dataset.fast = 1; }
    let tt = 0, sist = 0, raf = 0, ack = 0, cam = null, skarpa = 2, seg = .017, segT = 3, lyft = null, ghost = null, vaggM = null; const mesh = {}, FM = {};
    const delMesh = p => { const n = p.t === 'mal' ? 'mal' + p.v % 3 : p.t; return mesh[n] || (mesh[n] = M.mesh(LAPP[p.t](p.v))); };
    const kulMesh = k => { const n = k.farg === null ? 'k_' + k.sort : 'k_' + k.sort + k.farg; if(!mesh[n]){ const D = KULA3[k.sort](); if(k.farg !== null) D[0].c = KONF[k.farg]; mesh[n] = M.mesh(D); } return mesh[n]; };
    const KG = {stj: f => [ext(stj(0, 0, 1, .5), -.15, .15, .06), f === 4 ? '#ff8fb7' : '#ffe25a', {lj: .8}], klot: f => [klot(0, 0, 0, 1, 8), KONF[f], {gl: 1}], rok: () => [klot(0, 0, 0, 1, 12), '#f4f1ee', {lj: .3}], konf: f => [lada(-.9, -.6, .9, .6, -.06, .06, .02, .02), KONF[f], {}]};
    const kornMesh = (t, f) => FM[t + f] || (FM[t + f] = M.mesh([d('v', ...KG[t](f))]));
    const spegla = p => DELAR[p.t].n === 2 && p.v % 2 && p.t !== 'vippa';
    function ramar(p, x, y, z, sk){ const D = DELAR[p.t], F = fxa(p), b = mul(flytt(x, y, z), spegla(p) ? mul(flytt(D.w, 0, 0), skala(-1, 1, 1)) : ENH), m = {v: b}; if(sk) m.v = mul(mul(flytt(x + D.w / 2, y + D.h / 2, z), skala(sk, sk, 1)), mul(flytt(-D.w / 2, -D.h / 2, 0), spegla(p) ? mul(flytt(D.w, 0, 0), skala(-1, 1, 1)) : ENH)); const B = m.v, L = (n, q, r) => { m[n] = mul(B, lage(q, r)); };
      if(p.t === 'klocka') L('kl', [.5, .93, -.18], [0, 0, F.sv]); if(p.t === 'hjul') L('snurr', [1, 1, 0], [0, 0, F.a * (spegla(p) ? -1 : 1)]);
      if(p.t === 'kanon'){ const u = tt - (F.skott === undefined ? -9 : F.skott), bak = u < .5 ? .22 * Math.exp(-u * 7) : 0, a = KANON[p.v % 4][0], l = F.ladd !== undefined && tt - F.ladd < 1.0 ? tt - F.ladd : -1; L('ror', [1, .85, 0], [0, 0, a, -cos(a) * bak, -sin(a) * bak, 0, l >= 0 ? 1 + .05 * sin(l * 30) * l : 1]); L('st', [1, 1.34, .16], [0, 0, 0, 0, 0, 0, l >= 0 ? 1 + .5 * sin(tt * 40) : .001]); }
      if(p.t === 'hiss'){ const k = S.kulor.find(q => q.skena && q.skena.p === p); F.h += ((k ? Math.max(0, Math.min(2.0, k.y - p.y - k.r - .20)) : 0) - F.h) * (k ? .5 : .06); L('korg', [0, 0, 0], [0, 0, 0, 0, F.h, 0]); }
      if(p.t === 'vippa'){ const v = ((p.v + (S.vip.get(p.id) || 0)) % 2 ? -1 : 1); if(F.vt === 0) F.vt = v; F.vt += (v - F.vt) * .2; m.br = mul(B, mul(flytt(1, .46, 0), vrid(0, 0, -.291 * F.vt))); }
      if(p.t === 'domino'){ for(let i = 0; i < 8; i++){ let a = 0; if(F.fall !== undefined) a = -1.28 * ss(0, .22, tt - F.fall - i * .075); else if(F.res !== undefined) a = -1.28 * (1 - ss(0, .3, tt - F.res)) * (F.fallt ? 1 : 0); if(i === 7 && F.fall !== undefined) F.fallt = 1; const x0 = .42 + i * .30 + .03; L('d' + i, [x0, .72 - (x0 - .02) * .162, 0], [0, 0, a]); } }
      if(p.t === 'studs'){ const u = tt - F.t, q = u < .7 ? .13 * Math.exp(-u * 6) * cos(u * 26) : 0; L('duk', [1, .40, 0], [0, 0, 0, 0, -q, 0]); }
      if(p.t === 'farg') for(let i = 0; i < 5; i++){ const u = (tt * .8 + i * .37) % 1; L('dr' + i, [.26 + i * .12, .4, -.28], [0, 0, 0, 0, .12 - .34 * u, 0, Math.max(.001, sin(u * PI))]); }
      if(p.t === 'loop') L('pil', [0, 0, 0], [0, 0, 0, .04 * sin(tt * 6), -.015 * sin(tt * 6), 0]);
      if(p.t === 'start'){ const u = tt - F.t; L('lu', [.14, .07, 0], [0, 0, u < .55 ? -1.35 * ss(0, .06, u) * (1 - ss(.35, .55, u)) : 0]); }
      if(p.t === 'mal'){ const f = F.fin === undefined ? -1 : tt - F.fin, v = p.v % 3; if(v === 0) L('fi', [1, 1.62, -.22], [0, f >= 0 && f < 3 ? f * 7 : .25 * sin(tt * 1.5), 0, 0, 0, 0, f >= 0 && f < 3 ? 1 + .35 * Math.abs(sin(f * 6)) : 1]); if(v === 1){ const u = f > .5 ? f - .5 : 0, h = f < 0 ? 0 : f < 4.2 ? 5.5 * u * u * .5 + .0 : Math.max(0, (1 - ss(4.2, 6, f)) * 9), sk2 = f >= 0 && f < .8 ? .02 * sin(tt * 70) : 0; L('fi', [1, 1.2, -.27], [0, u * 1.5 * (f < 4.2 ? 1 : 0), sk2, sk2, h, f > .4 && f < 6 ? .55 * ss(.5, .9, f) * (1 - ss(5.5, 6, f)) : 0]); L('fl', [1, .62, -.27], [0, 0, 0, 0, h, f > .4 && f < 6 ? .55 * ss(.5, .9, f) * (1 - ss(5.5, 6, f)) : 0, f > .25 && f < 5.8 ? 1.3 + .4 * sin(tt * 37) : .001]); }
        if(v === 2){ const vk = f >= .35 && f < 5.5, h = vk ? .16 * ss(.35, .5, f) + .13 * Math.abs(sin((f - .5) * 6)) * (f < 3.5 ? 1 : 0) : .02 * sin(tt * 1.8), r = vk ? .12 * sin(f * 6) : 0; L('fi', [1, 1.1, -.25], [0, 0, r, 0, h, 0]); m.sov = vk ? mul(B, skala(.001, .001, .001)) : m.fi; m.vak = vk ? m.fi : mul(B, skala(.001, .001, .001)); L('tas', [1, 1.17, .3], [0, 0, 0, 0, vk ? .06 * Math.abs(sin(f * 12)) : 0, 0]); } }
      return m; }
    const storlek = () => { const w = scenEl.clientWidth, h = scenEl.clientHeight, D = Math.min(skarpa, window.devicePixelRatio || 1); if(w && h && (cv.width !== Math.round(w * D) || cv.height !== Math.round(h * D))){ cv.width = Math.round(w * D); cv.height = Math.round(h * D); } };
    const LUTA = .13;
    // Från skärm till väggens plan (z = zp).
    function plan3(e, zp){ const r = scenEl.getBoundingClientRect(), E = 16, f = 2 * E / cam.h, asp = r.width / r.height, dx = ((e.clientX - r.left) / r.width * 2 - 1) * asp / f, dy = (1 - (e.clientY - r.top) / r.height * 2) / f, c = cos(LUTA), s = sin(LUTA); const oy = E * s * 1, oz = E * c; const wy = dy * c - s, wz = -dy * s - c, l = ((zp || 0) - oz) / wz; return [cam.x + dx * l, cam.y + oy + wy * l]; }

    function ram(t){ if(dod) return; raf = requestAnimationFrame(ram); if(document.hidden){ sist = t; return; } const dt = Math.max(0, Math.min(.05, (t - (sist || t)) / 1000)); sist = t; tt += dt; storlek(); if(!M || !cv.width) return; if(dt > 0){ seg += (dt - seg) * .04; if(seg > .03 && tt - segT > 2 && skarpa > 1){ skarpa = Math.max(1, skarpa - .4); seg = .017; segT = tt; } } tummar();
      ack += dt; let n = 0; const lev = S.kulor.some(k => !k.mal && !k.slut); while(ack >= DT && n++ < 40){ ack -= DT; if(lev) S.steg(); } if(ack > DT) ack = 0;
      const A = S.kulor.filter(k => !k.mal && !k.slut), k0 = A.find(k => k.sp) || A[0]; if(k0 && k0.sp && (!sparPts.length || hyp(k0.x - sparPts[sparPts.length - 1][0], k0.y - sparPts[sparPts.length - 1][1]) > .24) && sparPts.length < 260) sparPts.push([k0.x, k0.y]);
      const ny1 = A.filter(k => k.luft < .05 || (k.skena && k.skena.typ !== 'kanon')); rulla(ny1.length ? Math.max(...ny1.map(k => hyp(k.vx, k.vy))) : 0, ny1.some(k => k.sort === 'jatte' || k.sort === 'stal'));
      S.kulor.forEach(k => { if(k.slut && k.st === undefined){ k.st = tt; if(k.slut === 'golv'){ ton('sine', [[0, 160], [.1, 70]], .25, 0, .2); } if(k.sp){ ritaSpar(); if(vunnit === null) nastan(k); } } }); for(let i = S.kulor.length - 1; i >= 0; i--){ const k = S.kulor[i]; if(k.st !== undefined && tt - k.st > (k.mal ? 2.5 : .8)) S.kulor.splice(i, 1); }
      delar.forEach(p => { const F = fxa(p); if(p.t === 'klocka'){ F.svv += (-F.sv * 60 - F.svv * 1.6) * dt; F.sv += F.svv * dt; F.sv = Math.max(-1, Math.min(1, F.sv)); } if(p.t === 'hjul'){ const k = S.kulor.find(q => q.skena && q.skena.p === p); if(k) F.av = S.hjul.get(p.id) || 0; else F.av *= Math.exp(-dt * .9); F.a += F.av * dt; } });
      if(vantaNasta && tt > vantaNasta){ vantaNasta = 0; $('.nasta').style.display = niva < NIVAER.length - 1 ? '' : 'none'; slutEl.classList.add('on'); }
      // Kameran
      const asp = cv.width / cv.height, hel = {x: 4.5, y: 3.72, h: Math.max(10.2, 10.9 / asp)}; let mal = hel; if(folj && k0 && !lyft && !lugn){ const h = Math.max(4.8, 4.6 / asp); mal = {x: Math.max(1.6, Math.min(7.4, k0.x + k0.vx * .12)), y: Math.max(1.2, Math.min(6.4, k0.y + k0.vy * .08)), h}; } if(!cam) cam = {...hel}; const ck = 1 - Math.exp(-dt * (mal === hel ? 5 : 6.5)); ['x', 'y', 'h'].forEach(q => { cam[q] += (mal[q] - cam[q]) * ck; });
      const saker = []; if(!vaggM) vaggM = M.mesh(VAGG()); if(spar3) saker.push({M: spar3, m: ENH});
      delar.forEach(p => { if(lyft && lyft.p === p) return; const F = fxa(p), u = tt - (F.nyss === undefined ? -9 : F.nyss); saker.push({M: delMesh(p), m: ramar(p, p.x, p.y, 0, u < .3 ? 1 + .12 * sin(u / .3 * PI) : 0), skugga: 1}); });
      const visaGhost = (q, f) => { const p = {t: q.t, x: q.x, y: q.y, v: q.v, id: 'g' + f}; saker.push({M: delMesh(p), m: ramar(p, q.x, q.y, -.05, 0), alfa: q.a}); };
      if(!fri() && vunnit === null && (niva < 3 || (tipsV && tt < tipsV.till))){ const L = niva < 3 ? NIVAER[niva].l : [tipsV.q]; L.forEach((q, i) => { if(!delar.some(p => p.t === q[0] && p.x === q[1] && p.y === q[2])) visaGhost({t: q[0], x: q[1], y: q[2], v: q[3], a: .28 + .12 * sin(tt * 4)}, 't' + i); }); }
      if(lyft && lyft.inne){ if(ghost) visaGhost({...ghost, a: .38}, 'l'); saker.push({M: delMesh(lyft.p), m: ramar(lyft.p, lyft.x, lyft.y, .75, 1.05), skugga: 1}); }
      const st = delar.find(p => p.t === 'start'); if(st && !(lyft && lyft.p === st) && !A.some(k => k.t < .45)) saker.push({M: kulMesh({sort: fri() ? kulaTyp : 'glas', farg: null}), m: mul(flytt(st.x + .5, st.y + .16 + KULOR[fri() ? kulaTyp : 'glas'].r, 0), vrid(.3, .5, 0)), skugga: 1});
      S.kulor.forEach(k => { let s = 1, y = k.y; if(k.st !== undefined && !k.mal) s = Math.max(.01, 1 - (tt - k.st) / .7); if(k.mal) y = Math.max(k.mal.y + .12 + k.r, k.y - (tt - k.st) * 2.2); if(k.slut === 'golv') y = Math.max(-.62, k.y); if(k.skena && k.skena.typ === 'kanon' && k.skena.vanta > 0) s = Math.max(.7, 1); saker.push({M: kulMesh(k), m: mul(mul(flytt(k.x, y, k.z), vrid(0, 0, k.rot)), skala(s, s, s)), skugga: 1}); });
      for(let i = korn.length - 1; i >= 0; i--){ const q = korn[i]; q.t += dt; if(q.t < 0) continue; if(q.t > q.L){ korn.splice(i, 1); continue; } q.vy -= q.g * dt; if(q.luft){ const f = Math.exp(-dt * q.luft); q.vx *= f; if(q.vy > 0) q.vy *= f; else q.vy = Math.max(-1.8, q.vy); q.vz *= f; } q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const s = q.s * (q.typ === 'rok' ? 1 + q.t * 2 : 1) * (1 - ss(.7, 1, q.t / q.L)); saker.push({M: kornMesh(q.typ, q.f), m: mul(flytt(q.x, q.y, q.z), mul(vrid(q.typ === 'konf' ? q.t * 7 + i : 0, q.typ === 'konf' ? q.t * 5 : 0, q.t * 3 + i), skala(s, s, s))), alfa: q.typ === 'rok' ? .5 * (1 - q.t / q.L) : undefined}); }
      saker.push({M: vaggM, m: ENH});
      M.rita({vy: [0, 0, cv.width, cv.height], cam: {x: cam.x, y: cam.y, h: cam.h, luta: LUTA}, ljus: LJUS.rum, bg: ['#cfeaf6', '#bfe3f2'], saker, t: tt}); }
    function ritaSpar(){ if(!M) return; if(spar3) M.bort(spar3); spar3 = null; if(sparPts.length > 2) spar3 = M.mesh([d('v', sam(sparPts.map(([x, y]) => lat([[.0001, 0], [.045, 0], [.0001, .012]], {ax: 'z', p: [x, y, VZ + .015], seg: 10}))), '#fff7dc', {lj: .55})]); }
    let miss = 0; function nastan(k){ if(fri()) return; miss++; visa(miss % 3 === 0 ? 'Prova 💡 om du vill ha ett tips. Prickarna visar vart kulan åkte.' : 'Oj! Prickarna visar vart kulan åkte.', 3.4); }

    // ---------- Små bilder ----------
    const ko = []; function tumme(id, cn, rita, w, h){ w = w || 180; h = h || 144; const klar = () => { cn.width = w; cn.height = h; cn.getContext('2d').drawImage(TUM[id], 0, 0); }; if(TUM[id]) klar(); else if(M) ko.push(() => { if(!TUM[id]){ const c = document.createElement('canvas'); c.width = w; c.height = h; rita(w, h); c.getContext('2d').drawImage(cv, 0, cv.height - h, w, h, 0, 0, w, h); TUM[id] = c; } klar(); }); }
    const tummar = () => { if(!ko.length || cv.width < 185 || cv.height < 150) return; const T0 = performance.now(); while(ko.length && performance.now() - T0 < 9) ko.shift()(); };
    const ritaDel = t => (w, h) => { const D = DELAR[t], p = {t, x: 0, y: 0, v: 0, id: 'tum'}; M.rita({vy: [0, 0, w, h], cam: {x: D.w / 2, y: D.h / 2, h: Math.max(D.h * 1.12, D.w * 1.08 * h / w), luta: .16}, ljus: LJUS.rum, saker: [{M: delMesh(p), m: ramar(p, 0, 0, 0, 0)}], t: 0}); };

    // ---------- Panelen ----------
    const antal = () => { const n = {}; given.forEach(t => { n[t] = (n[t] || 0) + 1; }); return n; };
    function panel(){ const f = fri(); delarEl.innerHTML = ''; const n = antal(), L = f ? BYGG : [...new Set(NIVAER[niva].l.map(q => q[0]))]; L.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.className = 'kb-del' + (!f && !n[t] ? ' slut' : ''); b.dataset.t = t; b.innerHTML = '<canvas width="180" height="144"></canvas><span></span>' + (f ? '' : `<i>${n[t] || 0}</i>`); b.children[1].textContent = DELAR[t].namn; b.setAttribute('aria-label', DELAR[t].namn); delarEl.append(b); tumme(t, b.firstChild, ritaDel(t)); });
      if(stor){ kn('banor').setAttribute('aria-pressed', String(!f)); kn('fri').setAttribute('aria-pressed', String(f)); } $('.kb-title').textContent = f ? 'Kulbanan' : `Bana ${niva + 1}`; kn('tips').hidden = f; kn('mall').hidden = !f; $('.kb-kulor').style.display = f ? '' : 'none'; kn('tom').textContent = f ? 'Töm' : 'Börja om'; kn('folj').setAttribute('aria-pressed', String(!!folj)); kn('angra').disabled = !hist.length; }
    Object.keys(KULOR).forEach(id => { const b = document.createElement('button'); b.type = 'button'; b.className = 'kb-kula'; b.setAttribute('aria-label', KULOR[id].namn); b.setAttribute('aria-pressed', String(id === kulaTyp)); b.innerHTML = '<canvas width="96" height="96"></canvas>'; b.addEventListener('click', () => { kulaTyp = id; spara('kula', id); $('.kb-kulor').querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', String(q === b))); ton('sine', [[0, 600]], .08, 0, .12); say(KULOR[id].namn); }); $('.kb-kulor').append(b); tumme('kula' + id, b.firstChild, (w, h) => M.rita({vy: [0, 0, w, h], cam: {x: 0, y: 0, h: .72, luta: .1}, ljus: LJUS.rum, saker: [{M: kulMesh({sort: id, farg: null}), m: vrid(.4, .5, .3)}], t: 0}), 96, 96); });

    // ---------- Bygga ----------
    function plats(p, x, y){ const D = DELAR[p.t], X = Math.max(0, Math.min(BW - D.w, Math.round(x))), Y = Math.max(0, Math.min(BH - D.h, Math.round(y))); let b = null, L = 1e9; for(let i = -2; i <= 2; i++) for(let j = -2; j <= 2; j++){ const q = {t: p.t, x: X + i, y: Y + j, v: p.v, id: p.id}; if(!inne(q) || krock(q, delar)) continue; const l = hyp(q.x - x, q.y - y); if(l < L && l < 1.9){ L = l; b = q; } } return b; }
    function satt(p, q, nyDel){ minnas(); if(nyDel){ p.x = q.x; p.y = q.y; delar.push(p); if(!fri()) given.splice(given.indexOf(p.t), 1); } else { p.x = q.x; p.y = q.y; } fxa(p).nyss = tt; ton('triangle', [[0, 420], [.04, 260]], .2, 0, .07); ton('sine', [[0, 700]], .06, .05, .1); klart(); }
    function bort(p){ minnas(); delar = delar.filter(q => q !== p); if(!fri()) given.push(p.t); ton('sine', [[0, 420], [.12, 200]], .12, 0, .16); klart(); }
    function klart(){ S.kulor.forEach(k => { if(k.skena && !delar.includes(k.skena.p)) k.skena = null; }); if(vunnit === null) { bygg(); } sparaFri(); panel(); }
    const last = () => vunnit !== null;
    const traff = (x, y) => { let b = null, L = 1e9; delar.forEach(p => { const D = DELAR[p.t], dx = Math.max(p.x - x, 0, x - p.x - D.w), dy = Math.max(p.y - y, 0, y - p.y - D.h), l = hyp(dx, dy); if(l < .35 && l * 10 + hyp(x - p.x - D.w / 2, y - p.y - D.h / 2) < L){ L = l * 10 + hyp(x - p.x - D.w / 2, y - p.y - D.h / 2); b = p; } }); return b; };
    let pek = null;
    function flyttaLyft(e){ const r = scenEl.getBoundingClientRect(); lyft.inne = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; const [x, y] = plan3(e, .75), D = DELAR[lyft.p.t]; lyft.x = x - lyft.gx; lyft.y = y - lyft.gy + (e.pointerType === 'touch' ? lyft.upp : 0); lyft.upp = Math.min(.55, lyft.upp + .04); ghost = lyft.inne ? plats(lyft.p, lyft.x, lyft.y) : null; }
    cv.addEventListener('pointerdown', e => { if(pek || lyft || !M) return; e.preventDefault(); actx(); if(last()) return; const [x, y] = plan3(e, 0), p = traff(x, y); if(!p) return; try{ cv.setPointerCapture(e.pointerId); }catch(q){} pek = {id: e.pointerId, p, x0: e.clientX, y0: e.clientY, gx: x - p.x, gy: y - p.y}; });
    cv.addEventListener('pointermove', e => { if(!pek || e.pointerId !== pek.id) return; if(!lyft){ if(hyp(e.clientX - pek.x0, e.clientY - pek.y0) < 9) return; if(pek.p.fast){ skaka(pek.p); pek = null; return; } lyft = {p: pek.p, gx: pek.gx, gy: pek.gy, upp: 0, ny: false}; ton('sine', [[0, 480]], .08, 0, .08); } flyttaLyft(e); });
    const upp = e => { if(!pek || e.pointerId !== pek.id) return; const q = pek; pek = null; if(lyft){ const l = lyft, g = ghost; lyft = null; ghost = null; if(e.type === 'pointercancel') return; if(!l.inne && !['start', 'mal'].includes(l.p.t)) bort(l.p); else if(g){ if(g.x !== l.p.x || g.y !== l.p.y) satt(l.p, g); } return; } if(e.type === 'pointerup') tryck(q.p); };
    cv.addEventListener('pointerup', upp); cv.addEventListener('pointercancel', upp);
    const skaka = p => { fxa(p).nyss = tt; ton('square', [[0, 170]], .05, 0, .08, 900); visa(p.t === 'klocka' ? 'Klockan sitter fast.' : 'Den delen sitter fast. Använd dina egna delar.', 2.2); };
    function tryck(p){ if(p.t === 'klocka'){ fxa(p).svv += 7; kling(TON[Math.min(8, p.y)]); return; } if(p.t === 'start'){ slapp(); return; } if(p.fast){ skaka(p); return; } const D = DELAR[p.t]; if(D.n < 2 || (p.t === 'mal' && !fri())){ fxa(p).nyss = tt; return; } minnas(); p.v = (p.v + 1) % D.n; fxa(p).nyss = tt; fxa(p).fin = undefined; ton('sine', [[0, 520], [.08, 780]], .12, 0, .12); klart(); }
    // Dra en del från panelen, eller tryck så hamnar den på en ledig plats.
    let dr = null;
    delarEl.addEventListener('pointerdown', e => { const b = e.target.closest('[data-t]'); if(!b || dr || last() || !M) return; dr = {b, t: b.dataset.t, id: e.pointerId, x: e.clientX, y: e.clientY}; });
    const kanTa = t => fri() ? delar.length < 48 : given.includes(t);
    el.addEventListener('pointermove', e => { if(!dr || e.pointerId !== dr.id) return; const dx = e.clientX - dr.x, dy = e.clientY - dr.y; if(!dr.g){ if(hyp(dx, dy) < 11) return; const port = mainEl.classList.contains('port'), ut = port ? -dy > Math.abs(dx) * .7 : Math.abs(dx) > Math.abs(dy) * .7; if((e.pointerType !== 'mouse' && !ut) || !kanTa(dr.t)){ dr = null; return; } const g = document.createElement('canvas'); g.width = 180; g.height = 144; g.className = 'kb-drag'; g.getContext('2d').drawImage(dr.b.firstChild, 0, 0); el.append(g); dr.g = g; const r = g.getBoundingClientRect(); dr.o = [r.left, r.top]; try{ delarEl.setPointerCapture(e.pointerId); }catch(q){} const D = DELAR[dr.t]; lyft = {p: ny([dr.t, 0, 0, 0]), gx: D.w / 2, gy: D.h / 2, upp: .2, ny: true}; ton('sine', [[0, 480]], .08, 0, .08); } e.preventDefault(); flyttaLyft(e); dr.g.style.transform = `translate(${e.clientX - dr.o[0] - 75}px,${e.clientY - dr.o[1] - 75}px)`; dr.g.style.visibility = lyft.inne ? 'hidden' : 'visible'; });
    let nyssDr = 0; const drU = e => { if(!dr || e.pointerId !== dr.id) return; const q = dr; dr = null; if(!q.g) return; q.g.remove(); nyssDr = performance.now(); const l = lyft, g = ghost; lyft = null; ghost = null; if(g && l && e.type === 'pointerup') satt(l.p, g, true); };
    el.addEventListener('pointerup', drU); el.addEventListener('pointercancel', drU);
    delarEl.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if(!b || performance.now() - nyssDr < 350 || last() || !kanTa(b.dataset.t)) return; const t = b.dataset.t, D = DELAR[t], p = ny([t, 0, 0, 0]), s = sparPts[sparPts.length - 1]; let q = null, L = 1e9; for(let x = 0; x <= BW - D.w; x++) for(let y = 0; y <= BH - D.h; y++){ const k = {t, x, y, v: 0, id: p.id}; if(krock(k, delar)) continue; const l = hyp(x + D.w / 2 - 4.5, y + D.h / 2 - 4.2); if(l < L){ L = l; q = k; } } if(q){ satt(p, q, true); say(D.namn); } });

    // ---------- Knappar ----------
    $('.kb-go').addEventListener('click', slapp);
    kn('folj').addEventListener('click', () => { folj = !folj; spara('folj', folj); panel(); visa(folj ? 'Kameran följer kulan' : 'Hela banan syns', 1.8); });
    kn('angra').addEventListener('click', () => { if(!hist.length || last()) return; const [L, g] = JSON.parse(hist.pop()); const gl = delar; delar = L.map(q => { const f = gl.find(p => p.t === q[0] && p.x === q[1] && p.y === q[2] && !p.tagen); const p = ny(q, q[4]); if(f){ fx[p.id] = fx[f.id]; } return p; }); given = g; ton('sine', [[0, 500], [.1, 350]], .1, 0, .14); klart(); });
    kn('tom').addEventListener('click', () => { if(!fri()){ startaNiva(niva); return; } minnas(); const h = hist.slice(); rensa(); delar = delar.filter(p => p.t === 'start' || p.t === 'mal'); hist = h; klart(); });
    kn('mall').addEventListener('click', () => { minnas(); const h = hist.slice(); mall = (mall + 1) % MALLAR.length; spara('mall', mall); rensa(); laddaFri(MALLAR[mall]); delar.forEach((p, i) => { fxa(p).nyss = tt + i * .05; }); hist = h; ton('sine', [[0, 523]], .1, 0, .12); ton('sine', [[0, 784]], .1, .1, .2); klart(); });
    kn('tips').addEventListener('click', () => { const L = NIVAER[niva].l, q = L.find(q => !delar.some(p => !p.fast && p.t === q[0] && p.x === q[1] && p.y === q[2] && p.v === q[3])); if(!q || last()) return; tipsV = {q, till: tt + 6}; const p = delar.find(p => !p.fast && p.t === q[0] && p.x === q[1] && p.y === q[2]); visa(p ? `Tryck på ${DELAR[q[0]].namn.toLowerCase()} så att den vrids.` : `${DELAR[q[0]].namn} passar här!`, 3.5); say(p ? 'Vrid den här!' : DELAR[q[0]].namn + ' passar här!'); if(p) fxa(p).nyss = tt; });
    $('.igen').addEventListener('click', () => { slutEl.classList.remove('on'); vunnit = null; vantaNasta = 0; S.kulor.length = 0; bygg(); slapp(); }); $('.nasta').addEventListener('click', () => { startaNiva(Math.min(NIVAER.length - 1, niva + 1)); });
    function valj(){ valjEl.innerHTML = '<div class="kb-top"><div class="kb-title">Välj bana</div><button type="button" class="kb-b">✕ Stäng</button></div><div class="kb-niv"></div>'; const max = Math.max(-1, ...klara) + 3; NIVAER.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = i + 1; b.disabled = i > max; if(klara.includes(i)) b.className = 'klar'; b.addEventListener('click', () => { valjEl.classList.remove('on'); startaNiva(i); }); valjEl.querySelector('.kb-niv').append(b); }); valjEl.querySelector('.kb-b').addEventListener('click', () => valjEl.classList.remove('on')); valjEl.classList.add('on'); }
    if(stor){ kn('banor').addEventListener('click', () => { if(fri()) startaNiva(Math.min(NIVAER.length - 1, las('niva', 0))); else valj(); }); kn('fri').addEventListener('click', () => { if(!fri()) startaFri(); }); }

    const layout = () => { const w = mainEl.clientWidth, h = mainEl.clientHeight; mainEl.classList.toggle('port', h > w * 1.02); mainEl.classList.toggle('lag', h <= w * 1.02 && h < 430); }; const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(mainEl); layout();
    if(stor) startaNiva(Math.min(NIVAER.length - 1, las('niva', 0))); else { startaFri(); setTimeout(() => { if(!dod){ visa('Släpp kulan och bygg om hur du vill!', 3.5); say('Släpp kulan!'); } }, 500); }
    raf = requestAnimationFrame(ram);
    return {stop(){ dod = true; cancelAnimationFrame(raf); clearTimeout(sagT); if(ro) ro.disconnect(); if(M) M.slut(); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {S, slapp, startaNiva, startaFri, delar: () => delar.map(rad), given: () => given.slice(), info: () => ({lage: vy, niva, klara: klara.slice(), kulor: S.kulor.map(k => [+k.x.toFixed(2), +k.y.toFixed(2), k.slut || (k.mal ? 'mal' : '')]), vunnit: vunnit !== null, ko: ko.length, tt}), losning(){ NIVAER[niva].l.forEach(q => { if(given.includes(q[0])) satt(ny(q), {x: q[1], y: q[2]}, true); }); }, ladda(L){ rensa(); laddaFri(L); klart(); }, skarm(x, y){ const r = scenEl.getBoundingClientRect(), E = 16, f = 2 * E / cam.h, c = cos(LUTA), s = sin(LUTA), Y = y - cam.y, py = Y * c, pz = Y * s - E, X = x - cam.x; return [r.left + r.width / 2 + X / -pz * f * r.height / 2, r.top + r.height / 2 - py / -pz * f * r.height / 2]; }}};
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'kulbanan', title: 'Kulbanan', icon: '🔮',
    about: 'Bygg en kulbana i 3D på träväggen: rännor, trattar, loopar, vattenhjul, kanon, hiss och klockor. Släpp kulan och se om den hittar till målet. Liten nivå bygger fritt från en färdig bana. Stor nivå har 20 banor att lösa och fri byggning.',
    start, _test: {NIVAER, MALLAR, provkor}
  });
})();
