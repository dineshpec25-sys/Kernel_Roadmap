// ============================================================
// Three.js — custom GLSL shader background + hero icosahedron core
// ============================================================
(function(){
  if(typeof THREE === 'undefined') return;

  // ---------- full-page procedural shader background ----------
  const bgCanvas = document.getElementById('netCanvas');
  const renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,0,1);

  const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    uMouse: { value: new THREE.Vector2(0.5,0.5) }
  };

  const vertexShader = `
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }
  `;
  const fragmentShader = `
    precision highp float;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec2 uMouse;
    varying vec2 vUv;

    float grid(vec2 uv, float size){
      vec2 g = abs(fract(uv*size - 0.5) - 0.5) / max(fwidth(uv*size), 0.0001);
      float line = min(g.x, g.y);
      return 1.0 - min(line, 1.0);
    }

    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
    float noise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      float a = hash(i), b = hash(i+vec2(1,0)), c = hash(i+vec2(0,1)), d = hash(i+vec2(1,1));
      vec2 u = f*f*(3.0-2.0*f);
      return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
    }

    void main(){
      vec2 uv = vUv;
      vec2 p = uv*2.0-1.0;
      p.x *= uResolution.x/uResolution.y;

      float t = uTime*0.12;
      vec2 mouseOff = (uMouse - 0.5) * 0.3;

      float wave = sin(p.x*2.2 + t*1.6 + mouseOff.x*3.0) * cos(p.y*2.2 - t*1.1 + mouseOff.y*3.0) * 0.18;
      vec2 warped = p + wave + mouseOff*0.15;

      float n = noise(warped*1.4 + t*0.6) * 0.12;

      float g1 = grid(warped*0.5 + t*0.015, 7.0) * 0.16;
      float g2 = grid(warped*0.5, 34.0) * 0.06;

      float dist = length(p);
      float vign = smoothstep(1.35, 0.15, dist);

      vec3 deep = vec3(0.01, 0.01, 0.025);
      vec3 indigo = vec3(0.32, 0.35, 0.86);
      vec3 cyan = vec3(0.13, 0.65, 0.72);
      vec3 purple = vec3(0.55, 0.35, 0.85);

      vec3 col = deep;
      col += indigo * g1;
      col += cyan * g2;
      col += purple * n * 0.5;

      float scanY = fract(uv.y - t*0.08);
      float scan = smoothstep(0.985, 1.0, scanY) + smoothstep(0.015, 0.0, scanY);
      col += vec3(0.5, 0.55, 0.9) * scan * 0.5;

      col *= vign;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
  const geometry = new THREE.PlaneGeometry(2,2);
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  let targetMouseX = 0.5, targetMouseY = 0.5;
  window.addEventListener('mousemove', (e) => {
    targetMouseX = e.clientX / window.innerWidth;
    targetMouseY = 1.0 - e.clientY / window.innerHeight;
  });

  const clock = new THREE.Clock();
  function animateBg(){
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uMouse.value.x += (targetMouseX - uniforms.uMouse.value.x) * 0.04;
    uniforms.uMouse.value.y += (targetMouseY - uniforms.uMouse.value.y) * 0.04;
    renderer.render(scene, camera);
    requestAnimationFrame(animateBg);
  }
  animateBg();

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
  });

  // ---------- hero icosahedron ----------
  const heroCanvas = document.getElementById('heroIco');
  if(heroCanvas){
    const w = heroCanvas.clientWidth || 180, h = heroCanvas.clientHeight || 140;
    const heroRenderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha:true, antialias:true });
    heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    heroRenderer.setSize(w, h, false);

    const heroScene = new THREE.Scene();
    const heroCam = new THREE.PerspectiveCamera(45, w/h, 0.1, 100);
    heroCam.position.z = 6.5;

    const icoGeo = new THREE.IcosahedronGeometry(2.1, 0);
    const edges = new THREE.EdgesGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({ color:0x9ca8ff, transparent:true, opacity:0.9 });
    const ico = new THREE.LineSegments(edges, icoMat);
    heroScene.add(ico);

    const innerGeo = new THREE.IcosahedronGeometry(1.3, 0);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({ color:0x22d3ee, transparent:true, opacity:0.55 });
    const inner = new THREE.LineSegments(innerEdges, innerMat);
    heroScene.add(inner);

    const coreGeo = new THREE.SphereGeometry(0.55, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({ color:0xc084fc, transparent:true, opacity:0.85 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    heroScene.add(core);

    let heroT = 0;
    function animateHero(){
      heroT += 0.016;
      ico.rotation.x += 0.004; ico.rotation.y += 0.006;
      inner.rotation.x -= 0.006; inner.rotation.y -= 0.003;
      const pulse = 0.85 + Math.sin(heroT*2.5)*0.15;
      core.scale.setScalar(pulse);
      heroRenderer.render(heroScene, heroCam);
      requestAnimationFrame(animateHero);
    }
    animateHero();
  }
})();
