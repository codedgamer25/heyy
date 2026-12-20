import React, { useEffect, useRef } from 'react';
import { isReducedMotion } from '../utils/scrollEngine';

interface GoldSilkShaderProps {
  className?: string;
}

const VERTEX_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Domain-warped molten burnished-gold silk caustics over deep velvet obsidian
const FRAGMENT_SRC = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.85;

    float t = u_time * 0.14;
    vec2 ptr = (u_pointer - 0.5) * 0.35;

    vec2 q = vec2(
      fbm(p + vec2(t * 0.55, -t * 0.35) + ptr),
      fbm(p + vec2(-t * 0.4, t * 0.5) + vec2(4.2, 1.8))
    );

    float fold = fbm(p + 2.4 * q + vec2(t * 0.28, t * 0.22));
    float ribbon = smoothstep(0.46, 0.86, fold);
    float sheen = pow(clamp(fold, 0.0, 1.0), 3.4);

    // Subtle antique gold silk tones over transparent black for clean screen blending
    vec3 obsidian = vec3(0.0, 0.0, 0.0);
    vec3 antiqueGold = vec3(0.56, 0.41, 0.14);
    vec3 luminousGold = vec3(0.90, 0.75, 0.43);

    vec3 col = mix(obsidian, antiqueGold, ribbon * 0.62);
    col += luminousGold * sheen * 0.42;

    // Soft radial vignette so caustics glow subtly behind portrait & headline
    float dist = length((uv - vec2(0.58, 0.48)) * vec2(1.15, 1.25));
    float mask = smoothstep(1.08, 0.18, dist);
    col *= mask * 0.55;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Lightweight GPU-accelerated WebGL GLSL liquid gold silk ambient shader.
 * Automatically pauses when off-screen, honors prefers-reduced-motion,
 * and falls back silently if WebGL is unavailable.
 */
export function GoldSilkShader({ className = '' }: GoldSilkShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const ptrLoc = gl.getUniformLocation(program, 'u_pointer');

    const pointer = { x: 0.55, y: 0.45, tx: 0.55, ty: 0.45 };
    const reduced = isReducedMotion();
    let visible = true;
    let rafId = 0;
    let lastDraw = 0;
    const start = performance.now();

    const resize = () => {
      // Cap resolution at 0.75x CSS pixels for ultra-smooth 60fps liquid shader glow
      const scale = Math.min(window.devicePixelRatio || 1, 1) * 0.75;
      const w = Math.max(1, Math.floor(canvas.clientWidth * scale));
      const h = Math.max(1, Math.floor(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      rafId = 0;
      if (!visible) return;

      // Smooth ~30fps cap keeps shader silky while never starving headless/mobile CPU
      if (now - lastDraw >= 32 || lastDraw === 0) {
        lastDraw = now;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        resize();
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, reduced ? 4.2 : (now - start) * 0.001);
        gl.uniform2f(ptrLoc, pointer.x, pointer.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!reduced && visible) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(window.innerWidth, 1);
      pointer.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !rafId) {
          rafId = window.requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', resize);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
