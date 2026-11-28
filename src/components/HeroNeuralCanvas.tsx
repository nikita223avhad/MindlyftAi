import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const _targetVec = new THREE.Vector3();
const _mouseTarget = new THREE.Vector2(0, 0);

interface HeroNeuralCanvasProps {
  variant?: 'hero' | 'cta' | 'rd';
  className?: string;
}

export function HeroNeuralCanvas({ variant = 'hero', className = '' }: HeroNeuralCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070a19, 0.045);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.set(0, 0, variant === 'cta' ? 14 : 16);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Neural Network Nodes & Dynamic Synaptic Edges
    const nodeCount = variant === 'cta' ? 56 : 84;
    const spreadX = variant === 'cta' ? 18 : 20;
    const spreadY = variant === 'cta' ? 9 : 11;
    const spreadZ = 8;

    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const velocities: Array<{ x: number; y: number; z: number }> = [];

    const purple = new THREE.Color('#5F37D7');
    const blue = new THREE.Color('#447FE7');
    const white = new THREE.Color('#FFFFFF');
    const tmpColor = new THREE.Color();

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * spreadX + (variant === 'hero' ? 2.5 : 0);
      const y = (Math.random() - 0.5) * spreadY;
      const z = (Math.random() - 0.5) * spreadZ;
      nodePositions[i3] = x;
      nodePositions[i3 + 1] = y;
      nodePositions[i3 + 2] = z;

      velocities.push({
        x: (Math.random() - 0.5) * 0.45,
        y: (Math.random() - 0.5) * 0.45,
        z: (Math.random() - 0.5) * 0.25,
      });

      const mix = Math.random();
      if (mix < 0.45) {
        tmpColor.copy(purple).lerp(white, 0.22);
      } else if (mix < 0.88) {
        tmpColor.copy(blue).lerp(white, 0.2);
      } else {
        tmpColor.copy(white);
      }
      nodeColors[i3] = tmpColor.r;
      nodeColors[i3 + 1] = tmpColor.g;
      nodeColors[i3 + 2] = tmpColor.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: variant === 'cta' ? 0.14 : 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // Pre-allocate line buffer for synaptic connections
    const maxSegments = (nodeCount * (nodeCount - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    const lineColAttr = new THREE.BufferAttribute(lineColors, 3);
    lineColAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeo.setAttribute('position', linePosAttr);
    lineGeo.setAttribute('color', lineColAttr);

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(lines);

    // 2. Sculptural 3D Neural Lattice Ring Cluster (Hero & R&D focus)
    const latticeGroup = new THREE.Group();
    if (variant === 'hero') {
      latticeGroup.position.set(4.5, 0.1, -1.5);
    } else if (variant === 'rd') {
      latticeGroup.position.set(4.0, 0, -1.2);
    } else {
      latticeGroup.position.set(0, 0, -3);
    }

    const outerGeo = new THREE.IcosahedronGeometry(3.1, 1);
    const outerWireMat = new THREE.MeshBasicMaterial({
      color: 0x447fe7,
      wireframe: true,
      transparent: true,
      opacity: variant === 'cta' ? 0.14 : 0.24,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerWireMat);

    const innerGeo = new THREE.OctahedronGeometry(1.85, 1);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x5f37d7,
      wireframe: true,
      transparent: true,
      opacity: variant === 'cta' ? 0.18 : 0.34,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerWireMat);

    const orbitalGeo = new THREE.TorusGeometry(4.1, 0.018, 12, 96);
    const orbitalMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });
    const orbitalMesh = new THREE.Mesh(orbitalGeo, orbitalMat);
    orbitalMesh.rotation.x = Math.PI / 3;

    const orbital2Geo = new THREE.TorusGeometry(3.55, 0.015, 12, 96);
    const orbital2Mat = new THREE.MeshBasicMaterial({
      color: 0x447fe7,
      transparent: true,
      opacity: 0.28,
    });
    const orbital2Mesh = new THREE.Mesh(orbital2Geo, orbital2Mat);
    orbital2Mesh.rotation.y = Math.PI / 4;
    orbital2Mesh.rotation.x = -Math.PI / 5;

    latticeGroup.add(outerMesh, innerMesh, orbitalMesh, orbital2Mesh);
    rootGroup.add(latticeGroup);

    const connectThreshold = variant === 'cta' ? 3.5 : 3.7;
    const connectThresholdSq = connectThreshold * connectThreshold;

    const updateSynapses = () => {
      let ptr = 0;
      let vertexCount = 0;
      for (let i = 0; i < nodeCount; i++) {
        const ix = nodePositions[i * 3];
        const iy = nodePositions[i * 3 + 1];
        const iz = nodePositions[i * 3 + 2];

        for (let j = i + 1; j < nodeCount; j++) {
          const jx = nodePositions[j * 3];
          const jy = nodePositions[j * 3 + 1];
          const jz = nodePositions[j * 3 + 2];

          const dx = ix - jx;
          const dy = iy - jy;
          const dz = iz - jz;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < connectThresholdSq) {
            const alpha = 1 - Math.sqrt(distSq) / connectThreshold;
            linePositions[ptr] = ix;
            linePositions[ptr + 1] = iy;
            linePositions[ptr + 2] = iz;
            linePositions[ptr + 3] = jx;
            linePositions[ptr + 4] = jy;
            linePositions[ptr + 5] = jz;

            // Blend purple (#5F37D7) to blue (#447FE7) scaled by alpha
            lineColors[ptr] = (0.37 + alpha * 0.25) * alpha;
            lineColors[ptr + 1] = (0.22 + alpha * 0.28) * alpha;
            lineColors[ptr + 2] = (0.85 + alpha * 0.15) * alpha;
            lineColors[ptr + 3] = (0.27 + alpha * 0.2) * alpha;
            lineColors[ptr + 4] = (0.5 + alpha * 0.25) * alpha;
            lineColors[ptr + 5] = (0.91 + alpha * 0.09) * alpha;

            ptr += 6;
            vertexCount += 2;
          }
        }
      }
      lineGeo.setDrawRange(0, vertexCount);
      linePosAttr.needsUpdate = true;
      lineColAttr.needsUpdate = true;
    };

    updateSynapses();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      _mouseTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      _mouseTarget.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const halfX = spreadX / 2 + (variant === 'hero' ? 2.5 : 0);
    const minX = -spreadX / 2 + (variant === 'hero' ? 2.5 : 0);
    const halfY = spreadY / 2;
    const halfZ = spreadZ / 2;

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);

      if (!prefersReducedMotion) {
        for (let i = 0; i < nodeCount; i++) {
          const i3 = i * 3;
          const v = velocities[i];
          nodePositions[i3] += v.x * dt;
          nodePositions[i3 + 1] += v.y * dt;
          nodePositions[i3 + 2] += v.z * dt;

          if (nodePositions[i3] > halfX || nodePositions[i3] < minX) v.x *= -1;
          if (nodePositions[i3 + 1] > halfY || nodePositions[i3 + 1] < -halfY) v.y *= -1;
          if (nodePositions[i3 + 2] > halfZ || nodePositions[i3 + 2] < -halfZ) v.z *= -1;
        }
        (particleGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
        updateSynapses();

        outerMesh.rotation.y += dt * 0.14;
        outerMesh.rotation.x += dt * 0.07;
        innerMesh.rotation.y -= dt * 0.22;
        innerMesh.rotation.z += dt * 0.12;
        orbitalMesh.rotation.z += dt * 0.18;
        orbital2Mesh.rotation.z -= dt * 0.15;

        // Smooth camera parallax toward pointer
        _targetVec.set(_mouseTarget.x * 1.15, _mouseTarget.y * 0.75, camera.position.z);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetVec.x, 3.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetVec.y, 3.2, dt);
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      outerGeo.dispose();
      outerWireMat.dispose();
      innerGeo.dispose();
      innerWireMat.dispose();
      orbitalGeo.dispose();
      orbitalMat.dispose();
      orbital2Geo.dispose();
      orbital2Mat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
