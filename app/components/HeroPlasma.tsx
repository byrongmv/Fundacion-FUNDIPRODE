"use client";

/* =============================================================================
   HeroPlasma — fondo animado del hero "FUNDIPRODE".
   Corriente de luz verde (líneas onduladas) renderizada con WebGL puro,
   SIN dependencias externas. Versión "Sobrio": movimiento lento, bajo
   contraste, base oscura para no comprometer la legibilidad del texto.

   Salvaguardas:
   - Móvil (≤768px) / sin WebGL / Save-Data  → no se pinta el canvas; queda el
     degradado de respaldo de heroPlasma.module.css (cero GPU).
   - prefers-reduced-motion: reduce          → un único fotograma estático.
   - Fuera de viewport / pestaña oculta       → se pausa el bucle (batería).
   - devicePixelRatio capado a 1.5 y render interno a 0.75× (el plasma es
     difuso: no se nota y ahorra GPU).
   ========================================================================== */

import { useEffect, useRef, useState } from "react";
import styles from "./heroPlasma.module.css";

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Rampa de color 100% verdes de marca (sin morado).
const FRAG = `
precision highp float;
uniform float u_time;
uniform vec2  u_res;

const vec3 BASE  = vec3(0.0784, 0.2118, 0.1490); // #143626 base oscura
const vec3 DEEP  = vec3(0.1804, 0.4196, 0.3098); // #2E6B4F verde profundo
const vec3 BRAND = vec3(0.3020, 0.5608, 0.4196); // #4D8F6B verde FUNDIPRODE
const vec3 SUN   = vec3(0.8824, 0.9804, 0.7216); // #E1FAB8 verde sol (acento)

float flow(vec2 p, float t) {
  float v = 0.0;
  v += sin(p.x * 3.0 + t * 0.6);
  v += sin(p.x * 5.3 - t * 0.4 + p.y * 2.0);
  v += sin((p.x + p.y) * 4.0 + t * 0.5);
  return v / 3.0;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv;
  p.x *= u_res.x / u_res.y;        // corrige aspecto
  float t = u_time * 1.35;          // velocidad del movimiento (base 0.15 · 9)

  // Domain warp suave para que las líneas "fluyan".
  float w = flow(p * 1.2, t);
  float lines = sin(p.y * 6.0 + w * 2.2 + t);
  float band = smoothstep(0.0, 1.0, 0.5 + 0.5 * lines);

  // Base: degradado vertical profundo->oscuro.
  vec3 col = mix(BASE, DEEP, smoothstep(0.0, 1.0, uv.y * 0.6 + 0.2));
  // Ondas: mezcla discreta hacia el verde de marca.
  col = mix(col, BRAND, band * 0.35);
  // Filo luminoso (verde sol) SOLO en crestas finas, muy baja opacidad.
  float crest = smoothstep(0.85, 1.0, band);
  col = mix(col, SUN, crest * 0.12);

  // Viñeta sutil: refuerza el centro oscuro para la legibilidad.
  float vig = smoothstep(1.15, 0.30, length(uv - 0.5));
  col *= mix(0.82, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export default function HeroPlasma() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ¿Debe pintarse el canvas? Si no, queda el degradado de respaldo.
    const small = window.matchMedia("(max-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } })
      .connection;
    if (small || conn?.saveData) return;

    const gl = (canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    }) ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return; // sin WebGL → degradado de respaldo

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // Quad a pantalla completa (dos triángulos).
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");

    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const SCALE = 0.75; // render interno reducido (el plasma es difuso)

    function resize() {
      const w = Math.max(1, Math.floor(canvas!.clientWidth * DPR * SCALE));
      const h = Math.max(1, Math.floor(canvas!.clientHeight * DPR * SCALE));
      if (canvas!.width !== w || canvas!.height !== h) {
        canvas!.width = w;
        canvas!.height = h;
        gl!.viewport(0, 0, w, h);
      }
    }

    let raf = 0;
    let start = 0;
    let visible = true;

    function draw(now: number) {
      if (!start) start = now;
      resize();
      gl!.uniform1f(uTime, (now - start) / 1000);
      gl!.uniform2f(uRes, canvas!.width, canvas!.height);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
    }

    function loop(now: number) {
      draw(now);
      raf = requestAnimationFrame(loop);
    }

    setActive(true);

    if (reduce) {
      // Un solo fotograma estático: estética sin movimiento.
      resize();
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(loop);
    }

    // Pausa cuando el hero sale de viewport (batería/GPU).
    const io = new IntersectionObserver(
      ([entry]) => {
        const onScreen = entry.isIntersecting;
        if (reduce) return; // estático: nada que pausar
        if (onScreen && !visible) {
          visible = true;
          start = 0; // re-sincroniza el tiempo al volver
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(loop);
        } else if (!onScreen && visible) {
          visible = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    // Pausa al ocultar la pestaña.
    function onVisibility() {
      if (reduce) return;
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else if (visible) {
        start = 0;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    }
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <div className={styles.wrap} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} data-active={active} />
      <div className={styles.scrim} />
    </div>
  );
}
