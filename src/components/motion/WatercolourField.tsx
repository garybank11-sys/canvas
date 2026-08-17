"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * WebGL backdrop for the hero.
 *
 * Four soft colour fields — peach, gold, green, blue — drift on fBm noise and
 * blend multiplicatively, exactly like the four overlapping circles in the
 * "whole child" diagram further down the page. So the hero isn't decorated
 * with an abstract gradient; it's the school's own model of a child, moving.
 *
 * Costs one full-screen quad and one fragment shader. It pauses when
 * scrolled out of view, when the tab is hidden, and renders a single static
 * frame when the visitor has asked for reduced motion.
 */

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2  uRes;
  uniform vec2  uMouse;
  uniform float uIntensity;

  // --- Ashima 2D simplex noise -------------------------------------------
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                            + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
                            dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x  = 2.0 * fract(p * C.www) - 1.0;
    vec3 h  = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  // One colour field. The boundary is displaced by noise so it blooms like
  // watercolour soaking into paper rather than sitting there as a circle.
  float field(vec2 p, vec2 c, float r, float seed) {
    vec2 d = p - c;
    float n = fbm(d * 1.55 + vec2(seed, seed * 1.7) + uTime * 0.055);
    float dist = length(d) - n * 0.115;
    return 1.0 - smoothstep(r * 0.28, r, dist);
  }

  // Cheap per-pixel grain so flat areas never band.
  float grain(vec2 uv) {
    return fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect;
    vec2 m = (uMouse - 0.5) * aspect;

    float t = uTime * 0.105;

    vec2 c1 = vec2(-0.34 + sin(t * 0.90) * 0.10,  0.20 + cos(t * 0.70) * 0.09);
    vec2 c2 = vec2( 0.30 + cos(t * 0.80) * 0.11,  0.26 + sin(t * 1.10) * 0.08);
    vec2 c3 = vec2(-0.26 + cos(t * 1.05) * 0.09, -0.24 + sin(t * 0.85) * 0.10);
    vec2 c4 = vec2( 0.34 + sin(t * 0.75) * 0.10, -0.20 + cos(t * 0.95) * 0.09);

    // The pointer leans the field rather than dragging it — the further a
    // blob already is, the less it cares.
    c1 += m * 0.050;
    c2 += m * 0.035;
    c3 += m * 0.045;
    c4 += m * 0.030;

    float f1 = field(p, c1, 0.44, 1.3);
    float f2 = field(p, c2, 0.40, 3.7);
    float f3 = field(p, c3, 0.42, 6.1);
    float f4 = field(p, c4, 0.38, 9.4);

    const vec3 PEACH = vec3(1.000, 0.557, 0.769);
    const vec3 GOLD  = vec3(1.000, 0.898, 0.000);
    const vec3 GREEN = vec3(0.498, 0.820, 0.769);
    const vec3 BLUE  = vec3(0.561, 0.718, 0.910);

    // Multiply blending — the same compositing the printed venn uses.
    vec3 col = vec3(1.0);
    col *= mix(vec3(1.0), PEACH, f1 * uIntensity);
    col *= mix(vec3(1.0), GOLD,  f2 * uIntensity);
    col *= mix(vec3(1.0), GREEN, f3 * uIntensity);
    col *= mix(vec3(1.0), BLUE,  f4 * uIntensity);

    float cover = clamp(f1 + f2 + f3 + f4, 0.0, 1.0);

    // Feather the canvas edges so the field dissolves into the paper
    // instead of stopping at the section boundary.
    vec2 e = smoothstep(vec2(0.0), vec2(0.30), vUv)
           * smoothstep(vec2(0.0), vec2(0.30), 1.0 - vUv);
    cover *= e.x * e.y;

    col -= (grain(vUv * uRes * 0.5) - 0.5) * 0.022;

    gl_FragColor = vec4(col, cover * 0.92);
  }
`;

export default function WatercolourField({
  className,
  intensity = 0.72,
}: {
  className?: string;
  intensity?: number;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    // A missing WebGL context must not take the hero down with it.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.setClearAlpha(0);
    // Past ~1.75 the extra pixels buy nothing on a soft gradient.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();

    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uIntensity: { value: intensity },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w, h);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // Pointer target is lerped rather than applied, so a fast flick across
    // the hero glides instead of snapping.
    const target = new THREE.Vector2(0.5, 0.5);
    const onPointer = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !reduced) start();
      },
      { threshold: 0 },
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.visibilityState === "visible" && visible && !reduced) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    let frame = 0;
    let running = false;
    const clock = new THREE.Clock();

    const tick = () => {
      if (!visible || document.hidden) {
        running = false;
        return;
      }
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.lerp(target, 0.045);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    if (reduced) {
      // One frame, held. Still gives the hero its colour without any motion.
      uniforms.uTime.value = 3.2;
      renderer.render(scene, camera);
    } else {
      start();
    }

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [intensity]);

  return <div ref={host} aria-hidden className={className} />;
}
