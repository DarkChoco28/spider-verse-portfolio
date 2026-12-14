import * as THREE from "three";
import { typescriptCompute, type IntroComputeAdapter, type WebBuffers } from "./introCompute";

export interface IntroSceneHandle {
  setProgress: (progress: number) => void;
  setWebBuffers: (buffers: WebBuffers) => void;
  destroy: () => void;
}

type Point = [number, number];

const RED = new THREE.Color("#ff1744");
const BLUE = new THREE.Color("#00a3ff");
const VIOLET = new THREE.Color("#7c3aed");

export function createIntroScene(
  canvas: HTMLCanvasElement,
  compute: IntroComputeAdapter = typescriptCompute
): IntroSceneHandle {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x07050c, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-800, 800, 450, -450, 0.1, 3000);
  camera.position.z = 1000;

  const world = new THREE.Group();
  scene.add(world);

  // Layer 0 + 1: crimson/blue/violet backlight aura and halftone screen texture.
  const backgroundMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform float uProgress;

      float aura(vec2 uv, vec2 center, vec2 radius) {
        vec2 d = (uv - center) / radius;
        return exp(-dot(d, d) * 1.7);
      }

      void main() {
        vec3 col = vec3(0.027, 0.020, 0.047);
        float boost = 0.7 + 0.45 * uProgress;

        col += vec3(1.0, 0.09, 0.27) * aura(vUv, vec2(0.34, 0.52), vec2(0.34, 0.58)) * 0.34 * boost;
        col += vec3(0.0, 0.64, 1.0) * aura(vUv, vec2(0.66, 0.52), vec2(0.34, 0.58)) * 0.34 * boost;
        col += vec3(0.49, 0.23, 0.93) * aura(vUv, vec2(0.50, 0.50), vec2(0.44, 0.62)) * 0.20 * boost;

        vec2 grid = fract(vUv * vec2(150.0, 110.0)) - 0.5;
        float dotMask = 1.0 - smoothstep(0.12, 0.20, length(grid));
        float radial = smoothstep(0.10, 0.62, length((vUv - 0.5) * vec2(1.3, 1.0)));
        col += vec3(0.10, 0.10, 0.14) * dotMask * radial;

        float leftTint = smoothstep(0.45, 0.02, vUv.x);
        float rightTint = smoothstep(0.55, 0.98, vUv.x);
        col += vec3(1.0, 0.09, 0.27) * dotMask * leftTint * 0.15;
        col += vec3(0.0, 0.64, 1.0) * dotMask * rightTint * 0.15;

        col *= 0.95 + 0.05 * sin(vUv.y * 900.0 + uTime * 0.6);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const background = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backgroundMaterial);
  background.position.z = -600;
  world.add(background);

  // Layer 2: progressive spiderweb built from radial spokes and sagging rings.
  const initialBuffers = compute.buildWebBuffers();
  const webGeometry = new THREE.BufferGeometry();
  webGeometry.setAttribute("position", new THREE.Float32BufferAttribute(initialBuffers.positions, 3));
  webGeometry.setAttribute("color", new THREE.Float32BufferAttribute(initialBuffers.colors, 3));
  webGeometry.setDrawRange(0, 0);
  const webMaterial = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const web = new THREE.LineSegments(webGeometry, webMaterial);
  web.position.z = -120;
  world.add(web);
  let webVertexCount = initialBuffers.positions.length / 3;

  // Layer 2B: rising neon energy shards.
  const particleCount = 42;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const particleSizes = new Float32Array(particleCount);
  const particleSpeeds = new Float32Array(particleCount);
  const palette = [RED, BLUE, VIOLET];

  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 1700;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 1000;
    particlePositions[i * 3 + 2] = -50;
    const color = palette[i % palette.length];
    particleColors[i * 3] = color.r;
    particleColors[i * 3 + 1] = color.g;
    particleColors[i * 3 + 2] = color.b;
    particleSizes[i] = 2 + Math.random() * 3.5;
    particleSpeeds[i] = 0.35 + Math.random() * 0.9;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
  particleGeometry.setAttribute("aColor", new THREE.BufferAttribute(particleColors, 3));
  particleGeometry.setAttribute("aSize", new THREE.BufferAttribute(particleSizes, 1));
  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: { uPixelRatio: { value: renderer.getPixelRatio() } },
    vertexShader: `
      attribute float aSize;
      attribute vec3 aColor;
      uniform float uPixelRatio;
      varying vec3 vColor;
      void main() {
        vColor = aColor;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPixelRatio;
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float alpha = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vColor, pow(alpha, 1.5) * 0.85);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  world.add(particles);

  // Layer 3: neon skyline silhouette with lit windows.
  const windowGeometry = new THREE.PlaneGeometry(6, 3);
  const windowSpecs: Array<{ x: number; y: number; color: THREE.Color }> = [];

  function addBuilding(points: Point[], neon: THREE.Color): void {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
    shape.closePath();

    const fill = new THREE.Mesh(
      new THREE.ShapeGeometry(shape),
      new THREE.MeshBasicMaterial({ color: 0x0a0712 })
    );
    fill.position.z = -220;
    world.add(fill);

    const outlinePoints = points.map((p) => new THREE.Vector3(p[0], p[1], -219));
    outlinePoints.push(outlinePoints[0].clone());
    const outline = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(outlinePoints),
      new THREE.LineBasicMaterial({ color: neon, transparent: true, opacity: 0.35 })
    );
    world.add(outline);

    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 3; col++) {
        if ((Math.round(minX) + row * 7 + col * 5) % 4 !== 0) continue;
        const wx = minX + (maxX - minX) * (0.25 + col * 0.25);
        const wy = minY + (maxY - minY) * (0.18 + row * 0.13);
        if (wy < -450 || wy > 60) continue;
        windowSpecs.push({ x: wx, y: wy, color: neon });
      }
    }
  }

  const leftTowers: Point[][] = [
    [[-800, -450], [-800, -120], [-725, -105], [-705, -450]],
    [[-695, -450], [-675, 5], [-590, -15], [-600, -450]],
    [[-585, -450], [-570, -180], [-495, -190], [-495, -450]],
    [[-480, -450], [-455, 45], [-385, 20], [-400, -450]],
    [[-385, -450], [-370, -160], [-295, -170], [-300, -450]],
    [[-285, -450], [-265, -60], [-195, -75], [-200, -450]],
    [[-185, -450], [-170, -230], [-105, -235], [-100, -450]],
  ];
  const centerTowers: Point[][] = [
    [[-90, -450], [-90, -235], [-25, -235], [-25, -450]],
    [[-10, -450], [5, -180], [50, -180], [60, -450]],
    [[70, -450], [85, -200], [130, -190], [140, -450]],
    [[150, -450], [165, -230], [220, -220], [225, -450]],
  ];
  const rightTowers: Point[][] = [
    [[235, -450], [245, -210], [315, -220], [320, -450]],
    [[330, -450], [350, 25], [420, 5], [410, -450]],
    [[425, -450], [440, -180], [520, -190], [520, -450]],
    [[535, -450], [555, 70], [640, 45], [625, -450]],
    [[640, -450], [660, -250], [745, -240], [740, -450]],
    [[755, -450], [770, 50], [800, 30], [800, -450]],
  ];
  leftTowers.forEach((tower) => addBuilding(tower, RED));
  centerTowers.forEach((tower) => addBuilding(tower, VIOLET));
  rightTowers.forEach((tower) => addBuilding(tower, BLUE));

  const windows = new THREE.InstancedMesh(
    windowGeometry,
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }),
    windowSpecs.length
  );
  const windowTransform = new THREE.Object3D();
  windowSpecs.forEach((spec, index) => {
    windowTransform.position.set(spec.x, spec.y, -218);
    windowTransform.updateMatrix();
    windows.setMatrixAt(index, windowTransform.matrix);
    windows.setColorAt(index, spec.color);
  });
  windows.instanceMatrix.needsUpdate = true;
  if (windows.instanceColor) windows.instanceColor.needsUpdate = true;
  world.add(windows);

  // Layer 3B: kinetic comic slash arcs and the vertical crimson laser.
  const redArc = new THREE.Shape();
  redArc.moveTo(-620, 170);
  redArc.quadraticCurveTo(-470, -260, -40, -330);
  redArc.quadraticCurveTo(-380, -240, -560, 160);
  redArc.closePath();
  const redArcMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(redArc),
    new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.72, depthWrite: false })
  );
  redArcMesh.position.z = -180;
  world.add(redArcMesh);

  const blueArc = new THREE.Shape();
  blueArc.moveTo(210, -280);
  blueArc.quadraticCurveTo(590, -405, 760, -110);
  blueArc.quadraticCurveTo(585, -250, 230, -245);
  blueArc.closePath();
  const blueArcMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(blueArc),
    new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.72, depthWrite: false })
  );
  blueArcMesh.position.z = -180;
  world.add(blueArcMesh);

  const laserMaterial = new THREE.ShaderMaterial({
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      void main() {
        gl_FragColor = vec4(1.0, 0.09, 0.27, smoothstep(0.0, 1.0, vUv.y) * 0.95);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const laser = new THREE.Mesh(new THREE.PlaneGeometry(2, 260), laserMaterial);
  laser.position.set(0, 320, -170);
  world.add(laser);

  let width = 0;
  let height = 0;

  function resize(): void {
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const aspect = width / height;
    if (aspect >= 16 / 9) {
      camera.top = 450;
      camera.bottom = -450;
      camera.left = -450 * aspect;
      camera.right = 450 * aspect;
    } else {
      camera.left = -800;
      camera.right = 800;
      camera.top = 800 / aspect;
      camera.bottom = -800 / aspect;
    }
    camera.updateProjectionMatrix();
    background.scale.set((camera.right - camera.left) * 1.02, (camera.top - camera.bottom) * 1.02, 1);
    particleMaterial.uniforms.uPixelRatio.value = renderer.getPixelRatio();
  }

  resize();
  // Compile shaders up front so the first animated frame does not stall.
  renderer.compile(scene, camera);
  window.addEventListener("resize", resize);

  const webStart = performance.now() + 150;
  let lastFrame = performance.now();
  let frameId = 0;

  function tick(now: number): void {
    const delta = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    const drawn = Math.max(
      0,
      Math.min(webVertexCount, Math.floor(((now - webStart) / 1400) * webVertexCount / 2) * 2)
    );
    webGeometry.setDrawRange(0, drawn);

    const positionAttribute = particleGeometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < particleCount; i++) {
      let y = positionAttribute.getY(i) + particleSpeeds[i] * delta * 60;
      if (y > 520) y = -520;
      positionAttribute.setY(i, y);
      positionAttribute.setX(i, positionAttribute.getX(i) + Math.sin(now * 0.0004 + i) * 0.12 * delta * 60);
    }
    positionAttribute.needsUpdate = true;

    backgroundMaterial.uniforms.uTime.value = now * 0.001;
    renderer.render(scene, camera);
    frameId = requestAnimationFrame(tick);
  }

  frameId = requestAnimationFrame(tick);

  function setProgress(progress: number): void {
    backgroundMaterial.uniforms.uProgress.value = THREE.MathUtils.clamp(progress / 100, 0, 1);
  }

  function setWebBuffers(buffers: WebBuffers): void {
    webGeometry.setAttribute("position", new THREE.Float32BufferAttribute(buffers.positions, 3));
    webGeometry.setAttribute("color", new THREE.Float32BufferAttribute(buffers.colors, 3));
    webVertexCount = buffers.positions.length / 3;
  }

  function destroy(): void {
    cancelAnimationFrame(frameId);
    window.removeEventListener("resize", resize);
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else if (material) material.dispose();
    });
    renderer.dispose();
  }

  return { setProgress, setWebBuffers, destroy };
}
