import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const VERTEX_SOURCE = `
attribute vec2 aCell;
uniform float uArc, uSpan, uYaw, uAspect;
varying vec2 vUv;
varying float vLight;

void main() {
  float angle = uArc + aCell.x * uSpan + uYaw;
  vec3 wall = vec3(sin(angle), (0.5 - aCell.y) * 0.48, cos(angle));
  vec3 rel = wall - vec3(0.0, 0.0, 0.34);
  vec3 view = vec3(rel.x, rel.y * 0.993 - rel.z * 0.12, rel.y * 0.12 + rel.z * 0.993);
  gl_Position = vec4(view.x * 2.14 / uAspect, view.y * 2.14, 0.0, -view.z);
  vUv = vec2(1.0 - aCell.x, aCell.y);
  vLight = dot(vec3(-wall.x, 0.0, -wall.z), normalize(-rel));
}`;

const FRAGMENT_SOURCE = `
precision mediump float;
uniform sampler2D uTexture;
uniform float uImageAspect, uPanelAspect;
varying vec2 vUv;
varying float vLight;

void main() {
  float ratio = uImageAspect / uPanelAspect;
  vec2 uv = (vUv - 0.5) / vec2(max(1.0, ratio), max(1.0, 1.0 / ratio)) + 0.5;
  vec3 color = texture2D(uTexture, uv).rgb;
  float light = mix(0.72, 1.0, clamp(vLight, 0.0, 1.0));
  gl_FragColor = vec4(mix(vec3(1.0), color * light, 0.78), 1.0);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SOURCE],
    [gl.FRAGMENT_SHADER, FRAGMENT_SOURCE],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  gl.deleteProgram(program);
  return null;
}

function loadTexture(gl: WebGLRenderingContext, image: HTMLImageElement) {
  const texture = gl.createTexture();
  if (!texture) return null;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return { texture, aspect: image.naturalWidth / image.naturalHeight };
}

export interface RotundaSlide {
  imageBase: string;
  href: string;
  label: string;
}

interface RotundaBackgroundProps {
  slides: readonly RotundaSlide[];
  playing: boolean;
}

export default function RotundaBackground({ slides, playing }: RotundaBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wake = useRef<(() => void) | null>(null);
  const pick = useRef<((x: number, y: number) => RotundaSlide | undefined) | null>(null);
  const hovering = useRef(false);
  const active = useRef(playing);
  const [ready, setReady] = useState(false);
  const [generation, setGeneration] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    active.current = playing;
    wake.current?.();
  }, [playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { alpha: true, antialias: true, depth: false });
    if (!canvas || !gl || !slides.length) return;
    const program = createProgram(gl);
    if (!program) return;
    const mesh = gl.createBuffer();
    if (!mesh) {
      gl.deleteProgram(program);
      return;
    }

    const facets = 24;
    const vertices = new Float32Array((facets + 1) * 4);
    for (let i = 0; i <= facets; i++) vertices.set([i / facets, 0, i / facets, 1], i * 4);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    const cell = gl.getAttribLocation(program, 'aCell');
    gl.enableVertexAttribArray(cell);
    gl.vertexAttribPointer(cell, 2, gl.FLOAT, false, 0, 0);

    const uniforms = Object.fromEntries(
      ['uArc', 'uSpan', 'uYaw', 'uAspect', 'uTexture', 'uImageAspect', 'uPanelAspect'].map((name) => [
        name,
        gl.getUniformLocation(program, name),
      ]),
    );
    const turn = 2 * Math.PI;
    const step = turn / slides.length;
    const span = step * 0.91;
    gl.uniform1i(uniforms.uTexture, 0);
    gl.uniform1f(uniforms.uSpan, span);
    gl.uniform1f(uniforms.uPanelAspect, span / 0.48);
    gl.clearColor(0, 0, 0, 0);

    const textures = new Map<string, NonNullable<ReturnType<typeof loadTexture>>>();
    const sources = Array.from(new Set(slides.map(({ imageBase }) => `${imageBase}.webp`)));
    let lost = false;
    let visible = true;
    let frame = 0;
    let lastTime: number | null = null;
    let yaw = Math.PI - span / 2;
    let painted = false;

    pick.current = (clientX, clientY) => {
      if (lost || !painted) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const viewX = ((2 * (clientX - rect.left)) / rect.width - 1) * (canvas.width / canvas.height) / 2.14;
      const viewY = (1 - (2 * (clientY - rect.top)) / rect.height) / 2.14;
      const tiltCos = 0.993;
      const tiltSin = 0.12;
      const dx = viewX * (tiltCos ** 2 + tiltSin ** 2);
      const dy = tiltCos * viewY - tiltSin;
      const dz = -tiltSin * viewY - tiltCos;
      const cameraZ = 0.34;
      const radial = dx * dx + dz * dz;
      const offset = cameraZ * dz;
      const distance = (-offset + Math.sqrt(offset * offset + radial * (1 - cameraZ ** 2))) / radial;
      if (Math.abs(distance * dy) > 0.24) return;
      const angle = Math.atan2(distance * dx, cameraZ + distance * dz);
      const panelAngle = (((angle - yaw) % turn) + turn) % turn;
      const index = Math.floor(panelAngle / step);
      const slide = slides[index];
      if (slide && panelAngle - index * step <= span) return slide;
    };

    function schedule() {
      if (!frame && !lost && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      if (!gl || !canvas || lost || document.hidden || !visible) return;
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      const density = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(clientWidth * density);
      const height = Math.round(clientHeight * density);
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      const rotating = active.current && !hovering.current;
      if (rotating && lastTime !== null) {
        yaw = (yaw + Math.min((now - lastTime) / 1000, 0.045) * 0.14) % turn;
      }
      lastTime = rotating ? now : null;
      gl.viewport(0, 0, width, height);
      gl.uniform1f(uniforms.uAspect, width / height);
      gl.uniform1f(uniforms.uYaw, yaw);
      gl.clear(gl.COLOR_BUFFER_BIT);
      slides.forEach(({ imageBase }, index) => {
        const image = textures.get(`${imageBase}.webp`);
        if (!image) return;
        gl.bindTexture(gl.TEXTURE_2D, image.texture);
        gl.uniform1f(uniforms.uImageAspect, image.aspect);
        gl.uniform1f(uniforms.uArc, index * step);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (facets + 1) * 2);
      });
      if (!painted && settled >= sources.length && textures.size > 0) {
        painted = true;
        setReady(true);
      }
      if (rotating && painted) schedule();
    }

    let settled = 0;
    const pending = sources.map((src) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        settled += 1;
        if (lost || !image.naturalWidth) return;
        const data = loadTexture(gl, image);
        if (data) textures.set(src, data);
        schedule();
      };
      image.onerror = () => {
        settled += 1;
        schedule();
      };
      image.src = src;
      return image;
    });

    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      lastTime = null;
      if (visible) schedule();
    });
    intersection.observe(canvas);

    function onVisibility() {
      lastTime = null;
      schedule();
    }
    function onContextLost(event: Event) {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(frame);
      setReady(false);
    }
    function onContextRestored() {
      setGeneration((current) => current + 1);
    }

    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);
    wake.current = schedule;
    schedule();

    return () => {
      lost = true;
      wake.current = null;
      pick.current = null;
      hovering.current = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      pending.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
      textures.forEach(({ texture }) => gl.deleteTexture(texture));
      gl.deleteBuffer(mesh);
      gl.deleteProgram(program);
    };
  }, [slides, generation]);

  return (
    <div aria-hidden="true" className="fg-rotunda">
      {!ready && (
        <div className="fg-rotunda__fallback">
          {slides.slice(0, 3).map(({ imageBase, href, label }) => (
            <Link
              key={label}
              tabIndex={-1}
              to={href}
              title={label}
              className="fg-rotunda__fallback-panel"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.22), rgba(255,255,255,0.22)), url(${imageBase}.webp)`,
              }}
            />
          ))}
        </div>
      )}
      <canvas
        ref={canvasRef}
        className={`fg-rotunda__canvas${ready ? ' is-ready' : ''}`}
        onPointerMove={(event) => {
          if (event.pointerType === 'touch') return;
          const slide = pick.current?.(event.clientX, event.clientY);
          event.currentTarget.style.cursor = slide ? 'pointer' : '';
          if (hovering.current !== Boolean(slide)) {
            hovering.current = Boolean(slide);
            wake.current?.();
          }
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.cursor = '';
          hovering.current = false;
          wake.current?.();
        }}
        onClick={(event) => {
          const slide = pick.current?.(event.clientX, event.clientY);
          if (!slide) return;
          if (event.ctrlKey || event.metaKey) {
            window.open(slide.href, '_blank', 'noopener,noreferrer');
          } else {
            void navigate(slide.href);
          }
        }}
      />
    </div>
  );
}
