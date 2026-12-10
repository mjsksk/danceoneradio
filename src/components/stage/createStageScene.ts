// Live Stage scene, built with plain three.js on purpose: the dev-mode component
// tagger adds data-* props to JSX elements, which crash react-three-fiber objects.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export type StageLevels = { bars: number[]; bass: number; mid: number; high: number };
export type StageScene = { dispose: () => void };

const BANDS = 64;
const TAU = Math.PI * 2;

const HSL = /* glsl */ `
vec3 hsl2rgb(float h, float s, float l){
  vec3 rgb = clamp(abs(mod(h*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0, 0.0, 1.0);
  return l + s*(rgb-0.5)*(1.0-abs(2.0*l-1.0));
}`;

const NOISE = /* glsl */ `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx; vec3 x2 = x0 - i2 + C.yyy; vec3 x3 = x0 - D.yyy;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0; vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy; vec4 y = y_ * ns.x + ns.yyyy; vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0; vec4 s1 = floor(b1)*2.0 + 1.0; vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x); vec3 p1 = vec3(a0.zw, h.y); vec3 p2 = vec3(a1.xy, h.z); vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0); m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}`;

const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending } as const;

export function createStageScene(canvas: HTMLCanvasElement, getLevels: () => StageLevels): StageScene {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
  const shared = { uTime: { value: 0 }, uBass: { value: 0 }, uMid: { value: 0 }, uHigh: { value: 0 } };

  const specData = new Uint8Array(BANDS);
  const specTex = new THREE.DataTexture(specData, BANDS, 1, THREE.RedFormat);
  specTex.magFilter = THREE.LinearFilter; specTex.minFilter = THREE.LinearFilter; specTex.needsUpdate = true;

  // ---------- sky ----------
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(180, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: shared,
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `${NOISE}
        uniform float uTime,uBass,uMid; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float n = snoise(d*1.6 + vec3(0.0, uTime*0.015, uTime*0.01))*0.5 + snoise(d*3.4 - uTime*0.02)*0.25 + 0.5;
          vec3 base = mix(vec3(0.010,0.004,0.030), vec3(0.050,0.010,0.090), smoothstep(0.2,0.9,n));
          base += vec3(0.00,0.035,0.06) * smoothstep(0.62,1.0,n) * (0.6+uMid);
          base += vec3(0.09,0.01,0.07) * smoothstep(0.7,1.05, snoise(d*2.3+7.0+uTime*0.01)*0.5+0.5);
          float horizon = exp(-abs(d.y)*7.0);
          base += mix(vec3(0.20,0.03,0.30), vec3(0.02,0.18,0.30), 0.5+0.5*sin(atan(d.z,d.x)*2.0+uTime*0.1)) * horizon * (0.2+uBass*0.4);
          base *= mix(0.25, 1.0, smoothstep(-0.35, 0.05, d.y));
          gl_FragColor = vec4(base, 1.0);
        }`,
    }),
  );
  scene.add(sky);

  const starCount = 2600;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const u = Math.random(), a = Math.random() * TAU, y = 0.04 + u * 0.96, r = Math.sqrt(1 - y * y);
    starPos.set([Math.cos(a) * r * 150, y * 150, Math.sin(a) * r * 150], i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 1.6, sizeAttenuation: false, ...additive, opacity: 0.75 }));
  scene.add(stars);

  // ---------- floor: polar light grid with spectrum waves and beat shockwaves ----------
  const beats = new THREE.Vector4(-99, -99, -99, -99);
  const floorGeo = new THREE.CircleGeometry(90, 96);
  floorGeo.rotateX(-Math.PI / 2);
  const floor = new THREE.Mesh(
    floorGeo,
    new THREE.ShaderMaterial({
      ...additive,
      uniforms: { ...shared, uSpec: { value: specTex }, uBeats: { value: beats } },
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `${HSL}
        uniform float uTime,uBass,uHigh; uniform sampler2D uSpec; uniform vec4 uBeats; varying vec3 vW;
        void main(){
          float r = length(vW.xz); float a = atan(vW.z, vW.x);
          float px = length(fwidth(vW.xz));
          float rs = r*0.4 - uTime*0.12;
          float ring = 1.0 - smoothstep(0.0, px*0.4*1.6 + 0.012, abs(fract(rs)-0.5));
          float sa = a/6.2831853*72.0;
          float spoke = 1.0 - smoothstep(0.0, 72.0/6.2831853*px/max(r,0.5)*1.6 + 0.01, abs(fract(sa)-0.5));
          spoke *= smoothstep(4.0, 9.0, r);
          float e = texture2D(uSpec, vec2(clamp((r-9.5)/38.0, 0.0, 1.0), 0.5)).r * smoothstep(9.0, 11.0, r);
          float shock = 0.0;
          for(int i=0;i<4;i++){ float age = uTime-uBeats[i]; float rr = 4.0 + age*22.0; shock += exp(-pow((r-rr)*0.7,2.0))*exp(-age*1.8)*step(0.0,age); }
          vec3 col = hsl2rgb(fract(a/6.2831853 + uTime*0.02 + r*0.008), 1.0, 0.55);
          float fade = exp(-r*0.038);
          vec3 c = col*(max(ring,spoke*0.6)*(0.11 + e*0.8 + uBass*0.12) + e*0.04) * fade;
          c += mix(col, vec3(1.0), 0.35)*shock*0.6*exp(-r*0.02);
          c += hsl2rgb(fract(uTime*0.03+0.78), 0.9, 0.5) * exp(-r*r*0.03) * (0.06 + uBass*0.28);
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  );
  floor.renderOrder = 1;
  scene.add(floor);

  // ---------- spectrum bar rings ----------
  const barShader = (mirror: number, gain: number) =>
    new THREE.ShaderMaterial({
      uniforms: { ...shared, uMirror: { value: mirror }, uGain: { value: gain } },
      ...(mirror < 0 ? { ...additive, side: THREE.DoubleSide } : {}),
      vertexShader: `attribute float aHue; uniform float uMirror; varying float vY; varying float vHue; varying float vH; varying vec3 vL;
        void main(){ vY = position.y+0.5; vHue = aHue; vL = position;
          vec4 w = modelMatrix*instanceMatrix*vec4(position,1.0); vH = w.y; w.y *= uMirror;
          gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `${HSL}
        uniform float uMirror,uTime,uGain; varying float vY; varying float vHue; varying float vH; varying vec3 vL;
        void main(){
          vec3 col = hsl2rgb(fract(vHue + uTime*0.015 + vH*0.014), 1.0, 0.52);
          float seg = smoothstep(0.06, 0.2, fract(vH*2.4));
          float edge = smoothstep(0.34, 0.5, max(abs(vL.x), abs(vL.z)));
          vec3 c = col*mix(0.15, 1.0, vY)*(0.3+0.7*seg) + vec3(1.0)*edge*0.22*vY*seg;
          c += vec3(1.0)*smoothstep(0.47,0.5,vL.y)*0.35;
          float a = uMirror < 0.0 ? 0.22*exp(-vH*0.55) : 1.0;
          gl_FragColor = vec4(c*uGain, a);
        }`,
    });

  type Ring = { count: number; radius: number; width: number; maxH: number; mesh: THREE.InstancedMesh; mirror: THREE.InstancedMesh; caps?: THREE.InstancedMesh; smooth: Float32Array; peaks: Float32Array; spin: number };
  const makeRing = (count: number, radius: number, width: number, maxH: number, gain: number, spin: number, withCaps: boolean): Ring => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const hues = new Float32Array(count);
    for (let i = 0; i < count; i++) hues[i] = (i / count) * 2 % 1;
    geo.setAttribute('aHue', new THREE.InstancedBufferAttribute(hues, 1));
    const mesh = new THREE.InstancedMesh(geo, barShader(1, gain), count);
    const mirror = new THREE.InstancedMesh(geo, barShader(-1, gain), count);
    mirror.instanceMatrix = mesh.instanceMatrix;
    mesh.frustumCulled = mirror.frustumCulled = false;
    mirror.renderOrder = 2;
    scene.add(mesh, mirror);
    let caps: THREE.InstancedMesh | undefined;
    if (withCaps) {
      caps = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.3, 1.7) }), count);
      caps.frustumCulled = false;
      scene.add(caps);
    }
    return { count, radius, width, maxH, mesh, mirror, caps, smooth: new Float32Array(count), peaks: new Float32Array(count), spin };
  };
  const rings = [makeRing(128, 9.5, 0.24, 5.5, 1, 0.04, true), makeRing(64, 38, 0.7, 22, 0.3, -0.015, false)];
  const dummy = new THREE.Object3D();

  // ---------- core ----------
  const core = new THREE.Group();
  core.position.y = 5.8;
  scene.add(core);
  const orb = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.7, 40),
    new THREE.ShaderMaterial({
      uniforms: shared,
      vertexShader: `${NOISE}
        uniform float uTime,uBass,uMid; varying vec3 vView; varying float vN;
        void main(){
          float n = snoise(position*0.85 + uTime*0.35); float n2 = snoise(position*2.4 - uTime*0.6);
          float d = n*(0.16+uBass*0.55) + n2*(0.04+uMid*0.22);
          vec4 mv = modelViewMatrix*vec4(position*(1.0+d),1.0); vView = mv.xyz; vN = d;
          gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform float uTime,uBass,uHigh; varying vec3 vView; varying float vN;
        void main(){
          vec3 n = normalize(cross(dFdx(vView), dFdy(vView))); vec3 v = normalize(-vView);
          float fres = pow(1.0 - max(dot(n,v), 0.0), 2.2);
          vec3 pal = 0.5+0.5*cos(6.2831853*(vec3(0.0,0.33,0.67) + vN*1.3 + uTime*0.05 + fres*0.55));
          vec3 c = pal*(0.07+0.3*uBass) + pal.zxy*fres*(1.0+uHigh*1.2) + vec3(1.0)*pow(fres,6.0)*0.9;
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  );
  core.add(orb);
  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(3, 1)),
    new THREE.LineBasicMaterial({ color: new THREE.Color(0.4, 0.7, 1.2), ...additive, opacity: 0.4 }),
  );
  core.add(shell);
  const gyro = [[1.5, 0.2, 1.1], [0.2, 1.0, 1.5], [1.4, 1.1, 0.25]].map(([r, g, b], i) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(3.7 + i * 0.5, 0.022, 8, 180), new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) }));
    m.rotation.set(i * 1.1, i * 0.7, 0);
    core.add(m);
    return m;
  });
  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = haloCanvas.height = 128;
  const hctx = haloCanvas.getContext('2d');
  if (hctx) {
    const g = hctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.25, 'rgba(255,255,255,0.28)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    hctx.fillStyle = g; hctx.fillRect(0, 0, 128, 128);
  }
  const haloTex = new THREE.CanvasTexture(haloCanvas);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, ...additive, opacity: 0.4, color: 0xa855f7 }));
  core.add(halo);

  // ---------- particle vortex ----------
  const P = 7000;
  const seeds = new Float32Array(P * 4);
  for (let i = 0; i < P; i++) seeds.set([5 + Math.pow(Math.random(), 1.6) * 34, Math.random() * TAU, Math.random() * 16 - 0.5, Math.random()], i * 4);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P * 3), 3));
  pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  const uPx = { value: 1 };
  const particles = new THREE.Points(
    pGeo,
    new THREE.ShaderMaterial({
      ...additive, uniforms: { ...shared, uPx },
      vertexShader: `attribute vec4 aSeed; uniform float uTime,uBass,uMid,uHigh,uPx; varying float vHue; varying float vA;
        void main(){
          float r = aSeed.x; float ang = aSeed.y + uTime*(1.1/(1.0+r*0.16));
          float y = aSeed.z + sin(uTime*0.6 + aSeed.w*40.0)*0.7 + uBass*aSeed.w*1.8;
          vec4 mv = viewMatrix*vec4(cos(ang)*r, y, sin(ang)*r, 1.0);
          gl_PointSize = (1.5+aSeed.w*4.5)*(1.0+uHigh*2.2)*uPx*(14.0/max(-mv.z,1.0));
          vHue = fract(aSeed.y/6.2831853 + uTime*0.02 + aSeed.w*0.15); vA = 0.35+0.65*fract(aSeed.w*7.0);
          gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `${HSL} varying float vHue; varying float vA;
        void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(hsl2rgb(vHue, 0.9, 0.6)*0.9, a*a*vA*0.7); }`,
    }),
  );
  particles.frustumCulled = false;
  particles.renderOrder = 3;
  scene.add(particles);

  // ---------- light beams ----------
  const beamGeo = new THREE.CylinderGeometry(2.2, 0.05, 44, 24, 1, true);
  beamGeo.translate(0, 22, 0);
  const beamColors = [0xff2e88, 0x22d3ee, 0xa855f7, 0xfacc15, 0x34d399, 0xfb7185, 0x60a5fa, 0xf97316, 0xe879f9, 0x2dd4bf];
  const beams = beamColors.map((hex, i) => {
    const mat = new THREE.ShaderMaterial({
      ...additive, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color(hex) }, uOpacity: { value: 0.1 } },
      vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main(){ float soft = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); float along = pow(1.0-vUv.y, 1.7);
          gl_FragColor = vec4(uColor*0.9, soft*along*uOpacity); }`,
    });
    const m = new THREE.Mesh(beamGeo, mat);
    const a = (i / beamColors.length) * TAU;
    m.position.set(Math.cos(a) * 15, 0, Math.sin(a) * 15);
    m.rotation.order = 'YXZ';
    m.rotation.y = -a + Math.PI / 2;
    m.renderOrder = 4;
    scene.add(m);
    return m;
  });

  // ---------- post ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.45, 0.6, 0.62);
  composer.addPass(bloom);
  const lens = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uAmount: { value: 0 }, uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uAmount,uTime; varying vec2 vUv;
      void main(){ vec2 d = vUv-0.5; float l = length(d); vec2 off = d*l*uAmount;
        vec3 c = vec3(texture2D(tDiffuse, vUv+off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv-off).b);
        c *= mix(1.0, 0.3, smoothstep(0.35, 0.95, l));
        float g = fract(sin(dot(vUv*vec2(1920.0,1080.0)+uTime, vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor = vec4(max(c + (g-0.5)*0.02, 0.0), 1.0); }`,
  });
  composer.addPass(lens);
  composer.addPass(new OutputPass());

  // ---------- sizing ----------
  const host = canvas.parentElement ?? canvas;
  const resize = () => {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    uPx.value = pixelRatio * (h / 800);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  // ---------- loop ----------
  const bands = new Float32Array(BANDS);
  let bass = 0, mid = 0, high = 0, bassAvg = 0, punch = 0, lastBeat = -1, beatIdx = 0;
  let t = 0, last = -1, raf = 0, slowFrames = 0, disposed = false;
  const haloColor = new THREE.Color();

  const frame = (now: number) => {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    // the first frame's timestamp can predate scene creation, so never step backwards
    const rawDt = last < 0 ? 0 : Math.max(0, (now - last) / 1000);
    last = now;
    const dt = Math.min(rawDt, 0.05);
    t += dt;

    // adapt quality on slow devices
    if (rawDt > 0.045 && rawDt < 0.5) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames > 90 && pixelRatio > 0.75) { pixelRatio = pixelRatio > 1 ? 1 : 0.75; slowFrames = 0; resize(); }

    const src = getLevels();
    const live = src.bars.length > 0 && (src.bass + src.mid + src.high) > 0.01;
    const k = 1 - Math.exp(-16 * dt);
    for (let i = 0; i < BANDS; i++) {
      const target = live ? Math.pow(Math.min(1, src.bars[Math.floor((i / BANDS) * src.bars.length)] ?? 0), 1.7) : 0.07 + 0.06 * Math.sin(t * 0.9 + i * 0.35) * Math.sin(t * 0.37 + i * 0.11);
      bands[i] += (target - bands[i]) * k;
      specData[i] = Math.max(0, Math.min(255, bands[i] * 255));
    }
    specTex.needsUpdate = true;
    const avg = (a: number, b: number) => { let s = 0; for (let i = a; i < b; i++) s += bands[i]; return s / (b - a); };
    bass = avg(0, 8); mid = avg(8, 32); high = avg(32, 64);
    bassAvg += (bass - bassAvg) * (1 - Math.exp(-1.5 * dt));
    if (live && bass > 0.3 && bass > bassAvg * 1.18 && t - lastBeat > 0.28) {
      lastBeat = t; punch = 1;
      beats.setComponent(beatIdx, t); beatIdx = (beatIdx + 1) % 4;
    }
    punch *= Math.exp(-5 * dt);

    shared.uTime.value = t; shared.uBass.value = bass; shared.uMid.value = mid; shared.uHigh.value = high;

    for (const ring of rings) {
      const half = ring.count / 2;
      for (let i = 0; i < ring.count; i++) {
        const m = i < half ? i : ring.count - 1 - i; // mirror the spectrum so bass meets at the seams
        const target = bands[Math.min(BANDS - 1, Math.floor((m / half) * BANDS))];
        ring.smooth[i] += (target - ring.smooth[i]) * (1 - Math.exp(-18 * dt));
        ring.peaks[i] = Math.max(ring.smooth[i], ring.peaks[i] - dt * 0.3);
        const h = 0.25 + ring.smooth[i] * ring.maxH;
        const a = (i / ring.count) * TAU + t * ring.spin;
        const x = Math.cos(a) * ring.radius, z = Math.sin(a) * ring.radius;
        dummy.position.set(x, h / 2, z); dummy.rotation.set(0, -a, 0); dummy.scale.set(ring.width, h, ring.width); dummy.updateMatrix();
        ring.mesh.setMatrixAt(i, dummy.matrix);
        if (ring.caps) {
          dummy.position.set(x, 0.45 + ring.peaks[i] * ring.maxH, z); dummy.scale.set(ring.width * 1.15, 0.07, ring.width * 1.15); dummy.updateMatrix();
          ring.caps.setMatrixAt(i, dummy.matrix);
        }
      }
      ring.mesh.instanceMatrix.needsUpdate = true;
      if (ring.caps) ring.caps.instanceMatrix.needsUpdate = true;
    }

    core.position.y = 5.8 + Math.sin(t * 0.5) * 0.3;
    orb.scale.setScalar(1 + bass * 0.35 + punch * 0.12);
    orb.rotation.y += dt * (0.15 + mid * 0.8);
    shell.rotation.x += dt * 0.12; shell.rotation.y -= dt * (0.18 + high);
    shell.scale.setScalar(1 + punch * 0.18);
    (shell.material as THREE.LineBasicMaterial).opacity = 0.2 + high * 0.5 + punch * 0.2;
    gyro.forEach((g, i) => {
      g.rotation.x += dt * (0.25 + i * 0.15) * (1 + mid * 2.5);
      g.rotation.y += dt * (0.2 + i * 0.1);
      g.scale.setScalar(1 + bass * 0.12 * (i + 1));
    });
    haloColor.setHSL((t * 0.03 + 0.75) % 1, 0.9, 0.55);
    (halo.material as THREE.SpriteMaterial).color.copy(haloColor);
    (halo.material as THREE.SpriteMaterial).opacity = 0.1 + bass * 0.22 + punch * 0.1;
    halo.scale.setScalar(9 + bass * 5 + punch * 2);

    beams.forEach((b, i) => {
      b.rotation.x = -0.35 + Math.sin(t * (0.35 + i * 0.05) + i * 1.7) * 0.45;
      b.rotation.z = Math.cos(t * (0.3 + i * 0.04) + i) * 0.5;
      (b.material as THREE.ShaderMaterial).uniforms.uOpacity.value = 0.03 + high * 0.22 + punch * 0.08 + (live ? 0 : 0.05);
    });

    stars.rotation.y = t * 0.004;

    const speed = reducedMotion ? 0.02 : 0.07;
    const portrait = camera.aspect < 1;
    const radius = (portrait ? 30 : 21) - (reducedMotion ? 0 : punch * 0.9) + Math.sin(t * 0.11) * 2.5;
    camera.position.set(Math.sin(t * speed) * radius, 8 + Math.sin(t * 0.13) * 2.6, Math.cos(t * speed) * radius);
    camera.lookAt(0, portrait ? 5 : 4.2, 0);
    bloom.strength = 0.4 + bass * 0.25 + punch * 0.12;
    lens.uniforms.uAmount.value = reducedMotion ? 0.004 : 0.006 + punch * 0.022;
    lens.uniforms.uTime.value = t;

    composer.render();
  };
  raf = requestAnimationFrame(frame);

  const onLost = (e: Event) => e.preventDefault();
  canvas.addEventListener('webglcontextlost', onLost);

  return {
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mat) => mat.dispose());
      });
      specTex.dispose(); haloTex.dispose();
      composer.dispose();
      renderer.dispose();
    },
  };
}
