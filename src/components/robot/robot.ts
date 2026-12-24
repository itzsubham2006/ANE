import {
  BoxGeometry, CanvasTexture, DirectionalLight, Group, HemisphereLight, Material,
  Mesh, MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry,
  Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { SERVICES } from "./services";

const DEEP = "#0f0f12", DARK = "#1b1b1f", LIGHT = "#ffffff";
type V3 = [number, number, number];

export interface RobotHandle {
  setService(index: number): void;
  destroy(): void;
}

export function createRobot(canvas: HTMLCanvasElement): RobotHandle {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 60);
  scene.add(new HemisphereLight(0xfff6ee, 0xd9d2c8, 2.2));
  const sun = new DirectionalLight(0xffffff, 1.4);
  sun.position.set(-3, 5, 4);
  scene.add(sun);

  const cube = new BoxGeometry(1, 1, 1);
  const plane = new PlaneGeometry(1, 1);
  const trash: { dispose(): void }[] = [cube, plane];
  const keep = <T extends { dispose(): void }>(x: T) => (trash.push(x), x);

  const white = keep(new MeshLambertMaterial({ color: "#eeebe6" }));
  const stone = keep(new MeshLambertMaterial({ color: "#2a2928" }));
  const dark = keep(new MeshLambertMaterial({ color: DEEP }));
  const joint = keep(new MeshLambertMaterial({ color: DARK }));

  const add = (parent: Group | Scene, mat: Material, size: V3, pos: V3) => {
    const mesh = new Mesh(cube, mat);
    mesh.scale.set(...size);
    mesh.position.set(...pos);
    parent.add(mesh);
    return mesh;
  };

  const label = (w: number, h: number) => {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    const ctx = el.getContext("2d")!;
    const texture = keep(new CanvasTexture(el));
    texture.colorSpace = SRGBColorSpace;
    const material = keep(new MeshBasicMaterial({ map: texture }));
    return { ctx, texture, material };
  };

  const write = (ctx: CanvasRenderingContext2D, text: string, size: number) => {
    ctx.fillStyle = LIGHT;
    ctx.font = `700 ${size}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, ctx.canvas.width / 2, ctx.canvas.height / 2);
  };

  // Robot
  const bot = new Group();
  scene.add(bot);

  const head = new Group();
  head.position.y = 1.35;
  bot.add(head);
  add(head, white, [2, 1.25, 1.2], [0, 0, 0]);
  add(head, dark, [1.76, 1, 0.08], [0, 0, 0.62]);
  add(head, joint, [0.2, 0.5, 0.5], [-1.1, 0, 0]);
  add(head, joint, [0.2, 0.5, 0.5], [1.1, 0, 0]);

  // Gradient rim around the face
  const rim = label(256, 160);
  const sweep = rim.ctx.createConicGradient((110 * Math.PI) / 180, 128, 80);
  ["#ffb347", "#ff8a3d", "#ff5a5f", "#ff3d8b", "#ff5a5f", "#ff8a3d", "#ffb347"]
    .forEach((color, i) => sweep.addColorStop(i / 6, color));
  rim.ctx.fillStyle = sweep;
  rim.ctx.fillRect(0, 0, 256, 160);
  const frame = new Mesh(plane, rim.material);
  frame.scale.set(1.92, 1.17, 1);
  frame.position.z = 0.605;
  head.add(frame);

  const face = label(256, 136);
  const screen = new Mesh(plane, face.material);
  screen.scale.set(1.6, 0.85, 1);
  screen.position.z = 0.665;
  head.add(screen);

  add(bot, dark, [0.4, 0.14, 0.4], [0, 0.71, 0]); // neck

  // 3 x 3 chest; the centre block is the recessed service slot
  for (const x of [-0.5, 0, 0.5]) {
    for (const y of [-0.5, 0, 0.5]) {
      const slot = x === 0 && y === 0;
      add(bot, slot ? dark : white, [0.46, 0.46, slot ? 0.6 : 0.8],
        [x, y - 0.05, slot ? -0.1 : 0]);
    }
  }

  ["#ff8a3d", "#ff5a5f", "#ff3d8b"].forEach((color, i) => {
    add(bot, keep(new MeshBasicMaterial({ color })), [0.06, 0.06, 0.02], [(i - 1) * 0.1, 0.45, 0.41]);
  });

  const hands = [-1, 1].map((side) => {
    const arm = new Group();
    arm.position.set(side * 1.12, -0.05, 0);
    bot.add(arm);
    add(arm, joint, [0.3, 0.7, 0.4], [0, 0.1, 0]);
    add(arm, white, [0.4, 0.3, 0.5], [0, -0.52, 0]);
    return arm;
  });

  for (const x of [-0.4, 0.4]) {
    add(bot, dark, [0.42, 0.5, 0.5], [x, -1.12, 0]);
    add(bot, white, [0.55, 0.22, 0.7], [x, -1.48, 0.08]);
  }
  add(scene, stone, [2.4, 0.2, 1.8], [0, -1.7, 0]);
  add(scene, stone, [3, 0.2, 2.2], [0, -1.9, 0]);

  // One cube per service
  const modules = SERVICES.map((service) => {
    const group = new Group();
    add(group, joint, [0.38, 0.38, 0.38], [0, 0, 0]);
    const tag = label(128, 128);
    tag.ctx.fillStyle = DARK;
    tag.ctx.fillRect(0, 0, 128, 128);
    write(tag.ctx, service.short, 40);
    const front = new Mesh(plane, tag.material);
    front.scale.set(0.38, 0.38, 1);
    front.position.z = 0.192;
    group.add(front);
    scene.add(group);
    return group;
  });

  let active = 0;
  let blinking = false;

  const drawFace = () => {
    const { ctx, texture } = face;
    ctx.fillStyle = DEEP;
    ctx.fillRect(0, 0, 256, 136);
    ctx.fillStyle = LIGHT;
    const eye = blinking ? 4 : 24;
    ctx.fillRect(72, 40 - eye / 2, 24, eye);
    ctx.fillRect(160, 40 - eye / 2, 24, eye);
    ctx.save();
    ctx.translate(0, 28);
    write(ctx, SERVICES[active].short, 48);
    ctx.restore();
    texture.needsUpdate = true;
  };

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0 };
  const target = new Vector3();
  let clock = 0;
  let last = 0;

  const update = (dt: number) => {
    clock += dt;
    const still = motion.matches;
    const ease = still ? 1 : 1 - Math.exp(-dt * 7);

    modules.forEach((m, i) => {
      const docked = i === active;
      const angle = clock * 0.25 + (i / modules.length) * Math.PI * 2;
      if (docked) target.set(0, -0.05, 0.42);
      else target.set(Math.cos(angle) * 2.3, -0.05 + Math.sin(angle * 2) * 0.2,
        Math.sin(angle) * 1.5);
      m.position.lerp(target, ease);
      m.scale.setScalar(docked ? 1.12 : 1);
    });

    if (!still) {
      bot.position.y = Math.sin(clock * 1.4) * 0.03;
      head.rotation.y += (pointer.x * 0.45 - head.rotation.y) * ease;
      head.rotation.x += (pointer.y * 0.18 - head.rotation.x) * ease;
      hands.forEach((h, i) => { h.position.y = -0.05 + Math.sin(clock * 1.4 + i * 2) * 0.05; });
      const blink = clock % 4 > 3.85;
      if (blink !== blinking) { blinking = blink; drawFace(); }
    }
    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
  };

  // Render only while on screen, in a visible tab, with motion allowed
  let onScreen = true;
  const sync = () => {
    const run = onScreen && !document.hidden && !motion.matches;
    last = performance.now();
    renderer.setAnimationLoop(run ? loop : null);
    if (!run) update(0);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement!;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 0.7, camera.aspect < 0.95 ? 10.5 / camera.aspect : 11);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    update(0);
  };

  const move = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const seen = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); });
  const sized = new ResizeObserver(resize);
  drawFace();
  resize();
  seen.observe(canvas);
  sized.observe(canvas.parentElement!);
  window.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  sync();

  return {
    setService(index) {
      active = index;
      drawFace();
      if (motion.matches) update(0);
    },
    destroy() {
      renderer.setAnimationLoop(null);
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      trash.forEach((x) => x.dispose());
      renderer.dispose();
    },
  };
}
