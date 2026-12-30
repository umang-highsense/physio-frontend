import type { Group, Mesh, MeshStandardMaterial } from "three";

export type Region = "neck" | "mid" | "low";
export type SpineView = { set: (region: Region, bend: number) => void; play: (on: boolean) => void; dispose: () => void };

/** Vertebrae from the bottom up. `lean` is the natural forward tilt in degrees, which gives the S-curve. */
const sections: { region: Region; count: number; gap: [number, number]; radius: [number, number]; lean: [number, number]; flex: number }[] = [
  { region: "low", count: 5, gap: [0.4, 0.36], radius: [0.37, 0.33], lean: [24, -12], flex: 52 },
  { region: "mid", count: 12, gap: [0.32, 0.24], radius: [0.31, 0.21], lean: [-14, 24], flex: 34 },
  { region: "neck", count: 7, gap: [0.215, 0.19], radius: [0.19, 0.165], lean: [20, -10], flex: 60 },
];
const distance: Record<Region, number> = { neck: 7.8, mid: 10.5, low: 8.2 };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Builds the 3D spine inside `host`. three.js loads only when this is called. */
export async function createSpine(host: HTMLElement, calm: boolean, onPick: (r: Region) => void): Promise<SpineView> {
  const T = await import("three");
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 60);
  scene.add(new T.HemisphereLight(0xffffff, 0x9fcfc4, 1.9));
  const key = new T.DirectionalLight(0xfff3e0, 2.6); key.position.set(4, 6, 6);
  const rim = new T.DirectionalLight(0x8fe6d2, 1.8); rim.position.set(-5, 2, -5);
  scene.add(key, rim);
  const root = new T.Group();
  scene.add(root);

  const boneColor = new T.Color("#f6ecd9"), hotBone = new T.Color("#ffc9b8"), discColor = new T.Color("#3fae97"), hotDisc = new T.Color("#e2384b");
  const bone = () => new T.MeshStandardMaterial({ color: boneColor, roughness: 0.5 });
  const nerveMat = new T.MeshStandardMaterial({ color: "#ffc61a", emissive: "#ffb000", emissiveIntensity: 0.35, roughness: 0.4 });

  // Body of a vertebra: a rounded drum with a narrower waist.
  const profile = [[0, -0.5], [0.86, -0.5], [0.99, -0.42], [0.98, -0.3], [0.86, 0], [0.98, 0.3], [0.99, 0.42], [0.86, 0.5], [0, 0.5]].map(([x, y]) => new T.Vector2(x, y));
  const drum = new T.LatheGeometry(profile, 36);
  const discGeo = new T.CylinderGeometry(0.95, 0.95, 1, 36);
  const wing = new T.CapsuleGeometry(0.5, 1.6, 6, 14);
  const ring = new T.TorusGeometry(0.62, 0.17, 12, 28);
  const spark = new T.SphereGeometry(0.036, 12, 10);

  type Bone = { group: Group; mat: MeshStandardMaterial; disc: Mesh; discMat: MeshStandardMaterial; nerves: Group; sparks: { m: Mesh; at: (t: number) => { x: number; y: number; z: number } }[]; region: Region; lean: number; gap: number; share: number };
  const bones: Bone[] = [];
  for (const s of sections) for (let i = 0; i < s.count; i++) {
    const k = i / (s.count - 1), r = mix(...s.radius, k), gap = mix(...s.gap, k), h = gap * 0.74;
    const group = new T.Group(), mat = bone();
    const add = (g: ConstructorParameters<typeof T.Mesh>[0], x: number, y: number, z: number, sx: number, sy: number, sz: number, rx = 0, rz = 0) => {
      const m = new T.Mesh(g, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, 0, rz); m.userData.region = s.region; group.add(m);
    };
    add(drum, 0, 0, 0, r * 1.12, h, r * 0.86);
    add(ring, 0, 0, -r * 1.12, r * 0.86, r * 0.8, r * 1.3, Math.PI / 2);
    const long = s.region === "mid" ? 1.25 : 1;
    add(wing, 0, -h * (s.region === "mid" ? 0.62 : 0.12), -r * 2.15, r * 0.24, r * 0.5 * long, r * 0.42, s.region === "mid" ? -0.95 : -1.45);
    for (const side of [-1, 1]) add(wing, side * r * 1.35, 0, -r * 0.98, r * 0.24, r * 0.46, r * 0.26, -0.25, side * 1.42);

    const discMat = new T.MeshStandardMaterial({ color: discColor, roughness: 0.35 });
    const disc = new T.Mesh(discGeo, discMat);
    disc.position.y = -gap / 2; disc.scale.set(r * 1.1, gap * 0.3, r * 0.84);
    group.add(disc);

    const nerves = new T.Group(), sparks: Bone["sparks"] = [];
    for (const side of [-1, 1]) {
      const curve = new T.CatmullRomCurve3([[0.3, 0, -1.05], [1.2, -0.35, -0.75], [2.1, -0.95, -0.35], [2.9, -1.9, 0.1]].map(([x, y, z]) => new T.Vector3(side * x * r, y * r - gap * 0.4, z * r)));
      nerves.add(new T.Mesh(new T.TubeGeometry(curve, 26, 0.017, 8), nerveMat));
      const m = new T.Mesh(spark, new T.MeshBasicMaterial({ color: "#e2384b" }));
      nerves.add(m); sparks.push({ m, at: (t) => curve.getPoint(t) });
    }
    group.add(nerves); root.add(group);
    bones.push({ group, mat, disc, discMat, nerves, sparks, region: s.region, lean: mix(...s.lean, k), gap, share: s.flex / s.count });
  }

  // Tailbone below, and a simple see-through head above.
  const base = new T.Mesh(new T.ConeGeometry(0.44, 0.95, 32), bone());
  base.scale.z = 0.5; root.add(base); base.rotation.x = Math.PI - 0.5;
  const head = new T.Group();
  const skin = new T.MeshStandardMaterial({ color: "#14797b", transparent: true, opacity: 0.3, roughness: 0.3, depthWrite: false });
  // One sphere pushed into a head shape: narrow jaw, flat lower back, chin, nose and brow.
  const face = new T.SphereGeometry(1, 72, 56), v = face.attributes.position;
  const bump = (y: number, at: number, width: number) => Math.exp(-(((y - at) / width) ** 2));
  for (let i = 0; i < v.count; i++) {
    let x = v.getX(i), z = v.getZ(i);
    const y = v.getY(i), low = Math.max(0, -y - 0.05), front = Math.max(0, z), mid = Math.exp(-((x / 0.17) ** 2));
    x *= 0.77 * (1 - 0.34 * low);
    if (z < 0) z *= 1 - 0.62 * T.MathUtils.smoothstep(-y, -0.15, 1);
    z += (front > 0 ? 1 : 0) * (mid * (0.24 * bump(y, -0.16, 0.13) + 0.07 * bump(y, -0.5, 0.08)) + 0.2 * bump(y, -0.84, 0.2) * Math.exp(-((x / 0.3) ** 2)) + 0.05 * bump(y, 0.12, 0.1)) + 0.3 * low * Math.min(1, front * 2);
    v.setXYZ(i, x, y * 1.12, z * 0.98);
  }
  face.computeVertexNormals();
  const skull = new T.Mesh(face, skin); skull.scale.setScalar(0.6); skull.position.set(0, 0.42, 0.2);
  head.add(skull); root.add(head);

  let region: Region = "neck", goal = 0, intro = calm ? 0 : 1.5, spin = -0.95, vel = 0, dragging = false, raf = 0, last = 0, time = 0, dirty = true;
  const bend: Record<Region, number> = { neck: 0, mid: 0, low: 0 };
  let camX = 0, camY = 0, camDist = 17;
  const D = Math.PI / 180;

  const pose = () => {
    let y = 0, z = 0, extra = 0;
    for (const b of bones) {
      const before = b.lean * D + extra;
      extra += b.share * bend[b.region] * D;
      const a = b.lean * D + extra;
      y += Math.cos((a + before) / 2) * b.gap; z += Math.sin((a + before) / 2) * b.gap;
      b.group.position.set(0, y, z); b.group.rotation.x = a;
    }
    head.position.set(0, y + 0.1 * Math.cos(extra), z + 0.1 * Math.sin(extra)); head.rotation.x = extra;
    base.position.set(0, -0.32, -0.12);
  };
  pose();
  const middle = (head.position.y + 1.2) / 2;
  camY = middle;
  /** Centre of the chosen part, so the camera follows it as it bends. */
  const centre = () => {
    const part = bones.filter((b) => b.region === region);
    let y = part.reduce((s, b) => s + b.group.position.y, 0) / part.length, z = part.reduce((s, b) => s + b.group.position.z, 0) / part.length;
    if (region === "neck") { y = mix(y, head.position.y + 0.4, 0.55); z = mix(z, head.position.z + 0.2, 0.55); }
    return { y, z };
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016; last = now; time += dt;
    const e = calm ? 1 : 1 - Math.exp(-dt * 5);
    if (intro > 0) intro -= dt;
    for (const r of ["neck", "mid", "low"] as const) bend[r] += ((r === region ? goal : 0) - bend[r]) * e;
    pose();
    // Turn towards a side view while the slider is in use, so the bend is easy to see.
    if (!dragging) { spin += vel; vel *= 0.94; if (!calm) spin += bend[region] > 0.05 ? (Math.round((spin + 1.2) / (Math.PI * 2)) * Math.PI * 2 - 1.2 - spin) * e * 0.5 : dt * 0.22; }
    root.rotation.y = spin;
    for (const b of bones) {
      const on = b.region === region && intro <= 0;
      b.mat.color.lerp(on ? hotBone : boneColor, e);
      b.discMat.color.lerp(on ? discColor.clone().lerp(hotDisc, Math.min(1, bend[region] * 1.3)) : discColor, e);
      const grow = b.nerves.scale.x + ((on ? 1 : 0.001) - b.nerves.scale.x) * e;
      b.nerves.scale.setScalar(grow); b.nerves.visible = grow > 0.02;
      if (on) b.sparks.forEach((s, i) => { const p = s.at((time * 0.55 + b.group.position.y * 0.37 + i * 0.5) % 1); s.m.position.set(p.x, p.y, p.z); s.m.visible = !calm; });
    }
    const c = intro > 0 ? { y: middle, z: 0 } : centre(), pull = calm ? 1 : e * 0.6;
    camX += (c.z * Math.sin(spin) - camX) * pull; camY += (c.y - camY) * pull;
    camDist += ((intro > 0 ? 17 : distance[region] * (1 + bend[region] * 0.18)) - camDist) * pull;
    camera.position.set(camX, camY + 0.5, camDist * (camera.aspect < 0.8 ? 1.12 : 1)); camera.lookAt(camX, camY, 0);
    renderer.render(scene, camera);
    if (calm && !dirty && !dragging) { cancelAnimationFrame(raf); raf = 0; }
    dirty = false;
  };
  const wake = () => { dirty = true; if (!raf && playing) { last = 0; raf = requestAnimationFrame(frame); } };
  let playing = false;

  const size = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); wake();
  });
  size.observe(host);

  let sx = 0, moved = 0;
  const ray = new T.Raycaster();
  const down = (e: PointerEvent) => { dragging = true; sx = e.clientX; moved = 0; vel = 0; host.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => { if (!dragging) return; const d = e.clientX - sx; sx = e.clientX; moved += Math.abs(d); vel = d * 0.006; spin += d * 0.009; wake(); };
  const up = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    if (e.type !== "pointerup" || moved > 5) return;
    const b = host.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), camera);
    const hit = ray.intersectObjects(root.children).find((h) => h.object.userData.region);
    if (hit) onPick(hit.object.userData.region);
  };
  host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move);
  host.addEventListener("pointerup", up); host.addEventListener("pointercancel", up);

  return {
    set: (r, b) => { region = r; goal = b; wake(); },
    play: (on) => { playing = on; cancelAnimationFrame(raf); raf = 0; if (on) wake(); },
    dispose: () => {
      cancelAnimationFrame(raf); size.disconnect();
      host.removeEventListener("pointerdown", down); host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up); host.removeEventListener("pointercancel", up);
      scene.traverse((o) => { const m = o as Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as MeshStandardMaterial).dispose(); } });
      renderer.dispose(); renderer.domElement.remove();
    },
  };
}
