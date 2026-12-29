"use client";

import { useEffect, useRef, useState } from "react";
import { aim, spring } from "./gaze.mjs";

const SRC = "/hero/jeremy.webp";

const VERTEX = `
attribute vec2 a;
varying vec2 uv;
void main() {
  uv = vec2(a.x, -a.y) * 0.5 + 0.5;
  gl_Position = vec4(a, 0.0, 1.0);
}`;

// Turns the head by sliding the face across an ellipsoid: the nose moves
// most, the outline not at all, so nothing tears. Coordinates are pixels in
// a 525x510 frame. If the image changes, re-measure HEAD, HEAD_R and the eyes.
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D img;
uniform vec2 look;
uniform float blink;

const vec2 SIZE = vec2(525.0, 510.0);
const vec2 HEAD = vec2(261.0, 121.0);
const vec2 HEAD_R = vec2(82.0, 118.0);
const vec2 EYE_L = vec2(231.3, 120.5);
const vec2 EYE_R = vec2(292.5, 118.8);

vec2 eye(vec2 p, vec2 c) {
  // Blink: drag the upper lid down and squash the eye beneath it.
  float across = (p.x - c.x) / 15.0;
  float top = c.y - 13.0, lid = c.y - 4.0, base = c.y + 7.0;
  float shut = mix(lid, c.y + 5.0, blink * max(0.0, 1.0 - across * across));
  if (p.y > top && p.y < base) {
    p.y = p.y < shut
      ? top + (p.y - top) * (lid - top) / (shut - top)
      : lid + (p.y - shut) * (base - lid) / (base - shut);
  }
  // Pupils lead the turn.
  vec2 e = (p - c) / vec2(10.0, 6.0);
  return p - look * vec2(3.2, 1.4) * max(0.0, 1.0 - dot(e, e));
}

void main() {
  vec2 p = uv * SIZE;
  p -= look * vec2(8.0, 3.0) * (1.0 - smoothstep(190.0, 290.0, p.y));
  vec2 h = (p - HEAD) / HEAD_R;
  p -= look * vec2(20.0, 13.0) * max(0.0, 1.0 - dot(h, h));
  p = eye(eye(p, EYE_L), EYE_R);
  gl_FragColor = texture2D(img, p / SIZE);
}`;

function createRenderer(canvas, image) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  for (const [key, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  }

  const look = gl.getUniformLocation(program, "look");
  const blink = gl.getUniformLocation(program, "blink");
  return (x, y, lids) => {
    gl.uniform2f(look, x, y);
    gl.uniform1f(blink, lids);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

// The plain <img> is what shows without JavaScript, without WebGL, or with
// reduced motion. The canvas replaces it only once it has drawn a frame.
export default function Character({ alt, className }) {
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const x = { pos: 0, vel: 0, target: 0 };
    const y = { pos: 0, vel: 0, target: 0 };
    const events = new AbortController();
    const { signal } = events;
    let draw, frame, last, homeTimer, blinkTimer;
    let blinkStart = -Infinity;
    let following = false;

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      spring(x, following, dt);
      spring(y, following, dt);

      const t = (now - blinkStart) / 180;
      const blinking = t < 1;
      draw(x.pos, y.pos, blinking ? Math.sin(Math.PI * Math.max(0, t)) : 0);

      const moving = [x, y].some(
        (s) => Math.abs(s.target - s.pos) > 0.001 || Math.abs(s.vel) > 0.001
      );
      frame = moving || blinking ? requestAnimationFrame(tick) : 0;
    }

    // Only animate while something is changing.
    function wake() {
      if (!draw || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function goHome() {
      following = false;
      x.target = y.target = 0;
      wake();
    }

    function follow(event) {
      const box = canvas.getBoundingClientRect();
      const faceX = box.left + box.width * 0.5;
      const faceY = box.top + box.height * 0.24;
      following = true;
      x.target = aim((event.clientX - faceX) / (innerWidth / 2));
      y.target = aim((event.clientY - faceY) / (innerHeight / 2));
      clearTimeout(homeTimer);
      // A finger has no "leave", so drift back shortly after a tap.
      if (event.pointerType === "touch") homeTimer = setTimeout(goHome, 1200);
      wake();
    }

    function scheduleBlink() {
      blinkTimer = setTimeout(() => {
        blinkStart = performance.now();
        wake();
        scheduleBlink();
      }, 2500 + Math.random() * 3000);
    }

    imgRef.current
      .decode()
      .then(() => {
        if (signal.aborted) return;
        draw = createRenderer(canvas, imgRef.current);
        if (!draw) return;
        draw(0, 0, 0);
        setLive(true);
        addEventListener("pointermove", follow, { passive: true, signal });
        addEventListener("pointerdown", follow, { passive: true, signal });
        document.documentElement.addEventListener(
          "pointerleave",
          (event) => event.pointerType !== "touch" && goHome(),
          { signal }
        );
        canvas.addEventListener(
          "webglcontextlost",
          () => {
            events.abort();
            clearTimeout(blinkTimer);
            setLive(false);
          },
          { signal }
        );
        scheduleBlink();
      })
      .catch(() => {}); // the <img> stays as the fallback

    return () => {
      events.abort();
      cancelAnimationFrame(frame);
      clearTimeout(homeTimer);
      clearTimeout(blinkTimer);
    };
  }, []);

  return (
    <div className={className}>
      <img
        ref={imgRef}
        src={SRC}
        alt={alt}
        width={1050}
        height={1020}
        fetchPriority="high"
        style={{ opacity: live ? 0 : 1 }}
      />
      <canvas
        ref={canvasRef}
        width={1050}
        height={1020}
        aria-hidden="true"
        style={{ opacity: live ? 1 : 0 }}
      />
    </div>
  );
}
