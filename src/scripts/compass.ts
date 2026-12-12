import {
  AmbientLight, BufferAttribute, CanvasTexture, DirectionalLight, ExtrudeGeometry, Group,
  Mesh, MeshPhongMaterial, OrthographicCamera, Path, Scene, Shape, SRGBColorSpace,
  Vector2, WebGLRenderer
} from 'three';

// Follow the source icon's 162.3 × 187.41 view box, with its centre at the origin.
function hexagon(radius: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = Math.PI * i / 3;
    return new Vector2(Math.sin(angle) * radius, Math.cos(angle) * radius);
  });
}

function finish(orange: boolean) {
  const surface = document.createElement('canvas');
  surface.width = surface.height = 1024;
  const ctx = surface.getContext('2d')!;
  const gradient = ctx.createLinearGradient(240, 0, 740, 1024);
  const stops = orange
    ? ['#ffb14c', '#ff9428', '#ff7d0c', '#f45e00', '#ff8f19']
    : ['#97989c', '#fdfdfd', '#c6c5c4', '#f6f5f2', '#918f8b'];
  stops.forEach((colour, i) => gradient.addColorStop(i / 4, colour));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);
  const pixels = ctx.getImageData(0, 0, 1024, 1024);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const grain = (Math.random() - 0.5) * (orange ? 10 : 30);
    for (let channel = 0; channel < 3; channel++) pixels.data[i + channel] += grain;
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new CanvasTexture(surface);
  map.colorSpace = SRGBColorSpace;
  return map;
}

function extrude(shape: Shape, depth: number, orange = false) {
  const geometry = new ExtrudeGeometry(shape, {
    depth, bevelThickness: 1.7, bevelSize: 1.3, bevelSegments: 5
  });
  geometry.translate(0, 0, -depth / 2);
  const pos = geometry.getAttribute('position');
  const uv = new Float32Array(pos.count * 2);
  const span = orange ? 110 : 195;
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / span + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / span + 0.5;
  }
  geometry.setAttribute('uv', new BufferAttribute(uv, 2));
  return new Mesh(geometry, [
    new MeshPhongMaterial({ map: finish(orange), shininess: 45, specular: 0x24211e }),
    new MeshPhongMaterial({ color: orange ? 0xd85d04 : 0x8a8989,
      shininess: 28, specular: orange ? 0xff9740 : 0xffffff })
  ]);
}

export function mount(root: HTMLElement, reduced: MediaQueryList) {
  const canvas = root.querySelector('canvas')!;
  const fallback = root.querySelector('img')!;
  const toggle = root.querySelector('button')!;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const camera = new OrthographicCamera(-141, 141, 141, -141, 1, 600);
  camera.position.z = 300;
  const scene = new Scene();
  const mark = new Group();
  const frame = new Shape(hexagon(92.2));
  frame.holes.push(new Path(hexagon(68.6).reverse()));
  const needle = extrude(new Shape([
    new Vector2(0, 50), new Vector2(-37, -32), new Vector2(0, -10), new Vector2(37, -32)
  ]), 21, true);
  needle.position.z = 5;
  mark.add(extrude(frame, 20), needle);
  scene.add(mark, new AmbientLight(0xffffff, 0.65));
  function light(x: number, y: number, z: number, power: number, colour: number) {
    const lamp = new DirectionalLight(colour, power);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }
  light(-4, 6, 8, 2.65, 0xffffff);
  light(4, 2, 1, 1.45, 0xe7efff);
  light(-2, -3, -1, 1.1, 0xff9744);

  let targetX = 0.16;
  let targetY = -0.31;
  mark.rotation.set(targetX, targetY, -0.045);
  root.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = root.getBoundingClientRect();
    targetY = -0.31 + ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
    targetX = 0.16 + ((event.clientY - rect.top) / rect.height - 0.5) * 0.45;
  });
  root.addEventListener('pointerleave', () => {
    targetX = 0.16;
    targetY = -0.31;
  });
  let frameId = 0;
  let visible = true;
  let paused = false;
  let last = 0;
  let elapsed = 0;
  function draw(time: number) {
    frameId = requestAnimationFrame(draw);
    if (time - last < 32) return;
    elapsed += Math.min(time - last, 50);
    last = time;
    const progress = Math.min(1, Math.max(0, ((elapsed % 10500) - 3800) / 4400));
    needle.rotation.z = -Math.PI * (1 - Math.cos(progress * Math.PI));
    mark.rotation.x += (targetX - mark.rotation.x) * 0.12;
    mark.rotation.y += (targetY - mark.rotation.y) * 0.12;
    renderer.render(scene, camera);
  }
  function update() {
    cancelAnimationFrame(frameId);
    const usePoster = reduced.matches || renderer.getContext().isContextLost();
    fallback.hidden = !usePoster;
    canvas.hidden = toggle.hidden = usePoster;
    if (visible && !paused && !usePoster && !document.hidden) frameId = requestAnimationFrame(draw);
  }
  function resize() {
    const size = Math.min(1152, root.clientWidth * devicePixelRatio);
    renderer.setSize(size, size, false);
    renderer.render(scene, camera);
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-label', paused ? 'Play compass animation' : 'Pause compass animation');
    toggle.firstElementChild!.classList.toggle('hidden', paused);
    toggle.lastElementChild!.classList.toggle('hidden', !paused);
    update();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(root);
  new ResizeObserver(resize).observe(root);
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  canvas.addEventListener('webglcontextlost', update);
  canvas.addEventListener('webglcontextrestored', update);
  resize();
  update();
}
