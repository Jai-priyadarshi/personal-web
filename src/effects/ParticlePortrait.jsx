import { useEffect, useRef } from 'react';

/**
 * The shadow half of the portrait, re-rendered as a drifting point field.
 *
 * Written against raw WebGL rather than three.js on purpose: this is a single
 * gl.POINTS draw call with one shader pair, and three would have added ~150 KB
 * gzipped to a page that is already image-heavy.
 *
 * Points are sampled from the image itself, so the field *is* the face — the
 * further left a point sits (away from the seam) the more it dissolves and the
 * more it drifts, which is why the head stays legible near the split and
 * scatters toward the outer edge.
 */

const VERT = `
attribute vec2  a_pos;    // base position, clip space
attribute vec3  a_meta;   // x: dissolve 0..1 · y: seed 0..1 · z: alpha 0..1

uniform float u_time;
uniform vec2  u_mouse;    // clip space; far offscreen when the cursor is away
uniform float u_dpr;
uniform float u_intro;    // 0 → 1 on first paint
uniform float u_aspect;   // w / h, keeps drift isotropic in pixels

varying float v_alpha;
varying float v_dissolve;

void main() {
  float dissolve = a_meta.x;
  float seed     = a_meta.y;
  float alpha    = a_meta.z;

  // Each point wanders its own slow ellipse, scaled by how dissolved it is.
  float t = u_time * 0.22 + seed * 6.2831853;
  vec2 drift = vec2(sin(t), cos(t * 0.83)) * dissolve * 0.05;

  // On first paint everything arrives from further out.
  float settle = 1.0 - u_intro;
  drift += vec2(sin(seed * 91.7), cos(seed * 47.3)) * settle * 0.30;

  drift.x *= 1.0 / u_aspect;   // equal pixel travel on both axes
  vec2 p = a_pos + drift;

  // Cursor nudges points aside.
  vec2  away = p - u_mouse;
  float d    = length(away);
  p += normalize(away + vec2(1e-5)) * smoothstep(0.36, 0.0, d) * 0.07;

  gl_Position  = vec4(p, 0.0, 1.0);
  gl_PointSize = (1.1 + dissolve * 2.0) * u_dpr;

  v_alpha    = alpha * (0.30 + dissolve * 0.70) * u_intro;
  v_dissolve = dissolve;
}
`;

const FRAG = `
precision mediump float;

varying float v_alpha;
varying float v_dissolve;

uniform vec3 u_near;   // colour close to the seam
uniform vec3 u_far;    // colour out at the dissolving edge

void main() {
  // round off the square point sprite
  vec2  c = gl_PointCoord - 0.5;
  float r = dot(c, c);
  if (r > 0.25) discard;

  vec3  col = mix(u_near, u_far, v_dissolve);
  float a   = v_alpha * smoothstep(0.25, 0.02, r);
  gl_FragColor = vec4(col * a, a);   // premultiplied
}
`;

function compile(gl, type, source) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[ParticlePortrait] shader failed:', gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/**
 * Reads the image into a low-res buffer and turns qualifying pixels into points.
 * Only the left half is sampled — the right half of the portrait stays
 * photographic.
 */
function buildPoints(img, cols = 240) {
  const rows = Math.round((cols * img.naturalHeight) / img.naturalWidth);
  const c = document.createElement('canvas');
  c.width = cols;
  c.height = rows;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);

  const pos = [];
  const meta = [];

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const u = (i + 0.5) / cols;
      if (u > 0.5) continue;                    // shadow half only

      const k = (j * cols + i) * 4;
      const lum = 0.2126 * data[k] + 0.7152 * data[k + 1] + 0.0722 * data[k + 2];

      // Keep the mid-tones. Below ~25 is hair; the source has been levelled so
      // its backdrop now sits at the paper value — anything above ~215 is
      // background and must not become particles.
      const tone = smooth(25, 78, lum) * (1 - smooth(184, 216, lum));
      if (tone < 0.05) continue;

      const v = (j + 0.5) / rows;
      // guard the extreme edges; the parent's CSS mask does the rest
      const edge = smooth(0.0, 0.10, u) * smooth(0.0, 0.10, v) * (1 - smooth(0.93, 1.0, v));
      const alpha = tone * edge;
      if (alpha < 0.05) continue;

      // 1 at the outer edge → 0 at the seam
      const dissolve = smooth(0.5, 0.05, u);

      pos.push(u * 2 - 1, 1 - v * 2);
      meta.push(dissolve, Math.random(), Math.min(1, alpha) * 0.88);
    }
  }

  return { pos: new Float32Array(pos), meta: new Float32Array(meta), count: pos.length / 2 };
}

export default function ParticlePortrait({ src, enabled, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: 'low-power',
    });
    if (!gl) return;   // no WebGL → the static portrait underneath is the design

    let raf = 0;
    let disposed = false;
    let program = null;
    let posBuf = null;
    let metaBuf = null;
    let ro = null;
    const mouse = { x: 99, y: 99 };   // parked offscreen until the cursor arrives

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = 1 - ((e.clientY - r.top) / r.height) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const img = new Image();
    img.decoding = 'async';

    img.onload = () => {
      if (disposed) return;

      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return;

      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      // shaders are owned by the program once linked
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.warn('[ParticlePortrait] link failed:', gl.getProgramInfoLog(program));
        return;
      }

      const { pos, meta, count } = buildPoints(img);
      if (!count) return;

      gl.useProgram(program);

      const aPos = gl.getAttribLocation(program, 'a_pos');
      const aMeta = gl.getAttribLocation(program, 'a_meta');
      posBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      metaBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, metaBuf);
      gl.bufferData(gl.ARRAY_BUFFER, meta, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(aMeta);
      gl.vertexAttribPointer(aMeta, 3, gl.FLOAT, false, 0, 0);

      const U = (n) => gl.getUniformLocation(program, n);
      const uTime = U('u_time');
      const uMouse = U('u_mouse');
      const uDpr = U('u_dpr');
      const uIntro = U('u_intro');
      const uAspect = U('u_aspect');

      // Ink at the seam, warming to clay as the print dissolves outward.
      gl.uniform3f(U('u_near'), 0.07, 0.07, 0.08);
      gl.uniform3f(U('u_far'), 0.72, 0.31, 0.23);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);  // premultiplied
      gl.clearColor(0, 0, 0, 0);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const resize = () => {
        const r = canvas.getBoundingClientRect();
        if (!r.width || !r.height) return;
        canvas.width = Math.round(r.width * dpr);
        canvas.height = Math.round(r.height * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(uAspect, r.width / r.height);
      };
      resize();
      ro = new ResizeObserver(resize);
      ro.observe(canvas);

      const t0 = performance.now();
      const draw = (now) => {
        if (disposed) return;
        const elapsed = (now - t0) / 1000;
        const intro = Math.min(1, elapsed / 1.5);

        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uDpr, dpr);
        gl.uniform1f(uIntro, intro * intro * (3 - 2 * intro));  // ease
        gl.uniform2f(uMouse, mouse.x, mouse.y);

        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.POINTS, 0, count);
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    };

    img.src = src;

    // Free GL resources in the effect cleanup — never in a memo. Losing the
    // context explicitly is what actually releases the driver-side allocation.
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro?.disconnect();
      img.onload = null;
      if (posBuf) gl.deleteBuffer(posBuf);
      if (metaBuf) gl.deleteBuffer(metaBuf);
      if (program) gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [src, enabled]);

  if (!enabled) return null;
  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
