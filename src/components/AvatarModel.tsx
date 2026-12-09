import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface AvatarModelProps {
  particleCount?: number;
}

const STEADY_STAR_VERTEX_SHADER = `
  attribute vec3 color;
  attribute float aScale;
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vAlpha = aAlpha;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aScale * (250.0 / -mvPosition.z), 1.2, 6.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STEADY_STAR_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float strength = pow(1.0 - dist * 2.0, 1.8);
    gl_FragColor = vec4(vColor, strength * vAlpha);
  }
`;

export const AvatarModel: React.FC<AvatarModelProps> = ({
  particleCount = 12000,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Scene, Camera, and WebGL Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06080e, 0.0012);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1400);
    camera.position.set(0, 0, 260);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      // The CSS hero background remains visible when WebGL is unavailable.
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 768 ? 1.5 : 2));

    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.maxWidth = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    // 2. Tilted 3D Spiral Galaxy Group (XZ plane disk tilted in 3D space)
    const galaxyGroup = new THREE.Group();
    galaxyGroup.rotation.x = 0.62;
    galaxyGroup.rotation.z = -0.18;
    scene.add(galaxyGroup);

    const galaxyGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);

    const galaxyArms = 4;
    const galaxyRadius = 185;

    const colorCoreIvory = new THREE.Color("#FFF7E6");
    const colorCoreGold = new THREE.Color("#FDE68A");
    const colorMidCyan = new THREE.Color("#7DD3FC");
    const colorMidBlue = new THREE.Color("#93C5FD");
    const colorOuterIndigo = new THREE.Color("#818CF8");
    const colorOuterViolet = new THREE.Color("#6366F1");
    const tempColorA = new THREE.Color();
    const tempColorB = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const r = Math.pow(Math.random(), 1.65) * galaxyRadius;
      const armAngle = ((i % galaxyArms) * Math.PI * 2) / galaxyArms;
      const spinAngle = r * 0.032;
      const angle = armAngle + spinAngle;

      const scatterX =
        Math.pow(Math.random(), 2.2) * (Math.random() < 0.5 ? 1 : -1) * (8 + r * 0.24);
      const scatterZ =
        Math.pow(Math.random(), 2.2) * (Math.random() < 0.5 ? 1 : -1) * (8 + r * 0.24);
      const spreadY =
        (Math.random() - 0.5) * (14 * Math.exp(-r / 65) + 4 + r * 0.04);

      positions[i3 + 0] = Math.cos(angle) * r + scatterX;
      positions[i3 + 1] = spreadY;
      positions[i3 + 2] = Math.sin(angle) * r + scatterZ;

      const normDist = r / galaxyRadius;
      if (normDist < 0.25) {
        const t = normDist / 0.25;
        tempColorA.copy(colorCoreIvory).lerp(colorCoreGold, t);
      } else if (normDist < 0.6) {
        const t = (normDist - 0.25) / 0.35;
        tempColorB.copy(colorMidCyan).lerp(colorMidBlue, Math.random());
        tempColorA.copy(colorCoreGold).lerp(tempColorB, t);
      } else {
        const t = (normDist - 0.6) / 0.4;
        tempColorB.copy(colorOuterIndigo).lerp(colorOuterViolet, Math.random());
        tempColorA.copy(colorMidBlue).lerp(tempColorB, t);
      }

      colors[i3 + 0] = tempColorA.r;
      colors[i3 + 1] = tempColorA.g;
      colors[i3 + 2] = tempColorA.b;

      scales[i] = 1.2 + Math.random() * 2.4;
      alphas[i] = (0.5 + Math.random() * 0.45) * (1.0 - Math.pow(normDist, 1.8) * 0.45);
    }

    galaxyGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    galaxyGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    galaxyGeometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    galaxyGeometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));

    const galaxyMaterial = new THREE.ShaderMaterial({
      vertexShader: STEADY_STAR_VERTEX_SHADER,
      fragmentShader: STEADY_STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const galaxyPoints = new THREE.Points(galaxyGeometry, galaxyMaterial);
    galaxyGroup.add(galaxyPoints);

    // 3. Subtle Steady Deep-Space Background Star Layer (non-sparkling)
    const bgCount = 1200;
    const bgGeometry = new THREE.BufferGeometry();
    const bgPositions = new Float32Array(bgCount * 3);
    const bgColors = new Float32Array(bgCount * 3);
    const bgScales = new Float32Array(bgCount);
    const bgAlphas = new Float32Array(bgCount);

    for (let i = 0; i < bgCount; i++) {
      const i3 = i * 3;
      const radius = 320 + Math.random() * 240;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      bgPositions[i3 + 0] = radius * Math.sin(phi) * Math.cos(theta);
      bgPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      bgPositions[i3 + 2] = radius * Math.cos(phi);

      const tint = Math.random();
      if (tint > 0.7) {
        bgColors[i3 + 0] = 0.82;
        bgColors[i3 + 1] = 0.9;
        bgColors[i3 + 2] = 1.0;
      } else if (tint > 0.4) {
        bgColors[i3 + 0] = 0.98;
        bgColors[i3 + 1] = 0.95;
        bgColors[i3 + 2] = 0.88;
      } else {
        bgColors[i3 + 0] = 0.92;
        bgColors[i3 + 1] = 0.94;
        bgColors[i3 + 2] = 0.98;
      }

      bgScales[i] = 0.8 + Math.random() * 1.0;
      bgAlphas[i] = 0.25 + Math.random() * 0.25;
    }

    bgGeometry.setAttribute("position", new THREE.BufferAttribute(bgPositions, 3));
    bgGeometry.setAttribute("color", new THREE.BufferAttribute(bgColors, 3));
    bgGeometry.setAttribute("aScale", new THREE.BufferAttribute(bgScales, 1));
    bgGeometry.setAttribute("aAlpha", new THREE.BufferAttribute(bgAlphas, 1));

    const bgMaterial = new THREE.ShaderMaterial({
      vertexShader: STEADY_STAR_VERTEX_SHADER,
      fragmentShader: STEADY_STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const bgStars = new THREE.Points(bgGeometry, bgMaterial);
    scene.add(bgStars);

    // 4. Silky-Smooth Damped Camera Mouse Parallax
    const targetTilt = { x: 0, y: 0 };
    const currentTilt = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;

      targetTilt.x = nx;
      targetTilt.y = ny;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 5. Rotation loop. Paused while the hero is off-screen so scrolling the
    //    rest of the page never competes with 12k WebGL particles.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = 0;
    let running = false;
    let elapsed = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      animationFrameId = requestAnimationFrame(tick);
      // Clamp delta so a background tab doesn't snap the galaxy forward.
      elapsed += Math.min(clock.getDelta(), 0.1);

      galaxyPoints.rotation.y = -elapsed * 0.085;
      bgStars.rotation.y = elapsed * 0.008;

      currentTilt.x += (targetTilt.x - currentTilt.x) * 0.03;
      currentTilt.y += (targetTilt.y - currentTilt.y) * 0.03;

      camera.position.x = currentTilt.x * 16;
      camera.position.y = currentTilt.y * 12;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const start = () => {
      if (running || prefersReducedMotion) return;
      running = true;
      clock.start();
      tick();
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(animationFrameId);
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0 }
    );
    visibilityObserver.observe(container);

    // Always paint one frame, including for reduced-motion visitors.
    renderer.render(scene, camera);

    // 6. Responsive Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;

      const scale = width < 640 ? 0.76 : 1.0;
      galaxyGroup.scale.set(scale, scale, scale);

      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 768 ? 1.5 : 2));
      renderer.setSize(width, height);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.maxWidth = "100%";
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      stop();
      visibilityObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      galaxyGeometry.dispose();
      galaxyMaterial.dispose();
      bgGeometry.dispose();
      bgMaterial.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [particleCount]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none overflow-hidden w-full h-full max-w-full"
    />
  );
};
