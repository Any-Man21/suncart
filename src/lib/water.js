/**
 * Moving water in about 2 KB, with no 3D library. It draws only the sea, small
 * and at most 30 times a second, so a plain processor can keep up.
 */
const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const fragment = `
precision highp float;
uniform vec2 size; uniform float t, night, sun, share, shift;
float swell(vec2 p){ return sin(p.x*.55+t*.9)*.13 + sin(p.y*.7-t*.75+p.x*.2)*.12 + sin((p.x+p.y)*1.35+t*1.5)*.035; }
float ripple(vec2 p){ return swell(p) + sin(p.x*3.1+t*1.9+sin(p.y*2.3))*.018 + sin(p.y*4.7-t*2.3+p.x)*.014; }
void main(){
  float down = max((1. - gl_FragCoord.y/size.y) * share, .002) * .768;
  float side = (gl_FragCoord.x/size.x - .5) * size.x/size.y * share * .768;
  float far = 1.75/down;
  vec3 w = vec3(side*far + shift, 0., 8. - far);
  float haze = smoothstep(4., 42., far);
  float e = .04, here = ripple(w.xz);
  vec3 n = normalize(vec3(here-ripple(w.xz+vec2(e,0.)), e, here-ripple(w.xz+vec2(0.,e))));
  n = normalize(mix(n, vec3(0.,1.,0.), haze*.55));
  vec3 v = normalize(vec3(shift,1.75,8.) - w);
  vec3 l = normalize(vec3(sun*36.8, 5., -40.) - w);
  float fres = pow(1. - max(dot(n,v),0.), 3.);
  vec3 c = mix(mix(vec3(.0,.40,.52), vec3(.004,.07,.115), night), mix(vec3(.16,.74,.74), vec3(.01,.19,.25), night), smoothstep(-.22,.26,swell(w.xz))*.85);
  c = mix(c, mix(vec3(.80,.95,.96), vec3(.05,.21,.29), night), fres*.75);
  float s = max(dot(n, normalize(l+v)), 0.);
  c += (pow(s,220.)*2. + pow(s,34.)*.28) * mix(vec3(1.,.82,.38), vec3(1.,.93,.74), night);
  c = mix(c, mix(vec3(.93,.94,.84), vec3(.065,.235,.31), night), haze*.72);
  gl_FragColor = vec4(pow(clamp(c,0.,1.), vec3(1./2.2)), 1.);
}`;

/** Starts the water on a canvas. Returns a function that stops it, or null if it can't run. */
export function startWater(canvas, { sun, share, onFirstFrame }) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = (name) => gl.getUniformLocation(program, name);
  const u = { size: at("size"), t: at("t"), night: at("night"), shift: at("shift") };
  gl.uniform1f(at("sun"), sun);
  gl.uniform1f(at("share"), share);

  let detail = 0.5;
  let gap = 32;
  let raf = 0;
  let last = 0;
  let late = 0;
  let frames = 0;
  let seen = false;
  let night = document.documentElement.dataset.theme === "dark" ? 1 : 0;
  let shift = 0;
  let aim = 0;

  const fit = () => {
    const k = Math.min(detail, (detail * 1500) / canvas.clientWidth);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * k));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * k));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.size, canvas.width, canvas.height);
  };
  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    const dt = now - last;
    if (dt < gap - 4) return;
    last = now;
    // When frames run late, draw fewer pixels first, then fewer frames.
    if (++frames > 8 && dt < 500) {
      late = Math.max(0, late + (dt > gap * 1.7 ? 2 : -1));
      if (late > 24) {
        late = 0;
        if (detail > 0.2) {
          detail *= 0.7;
          fit();
        } else gap = 50;
      }
    }
    night += ((document.documentElement.dataset.theme === "dark" ? 1 : 0) - night) * 0.09;
    shift += (aim - shift) * 0.08;
    gl.uniform1f(u.t, now / 1000);
    gl.uniform1f(u.night, night);
    gl.uniform1f(u.shift, shift);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!seen) {
      seen = true;
      onFirstFrame?.();
    }
  };
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (e.isIntersecting) {
      last = performance.now();
      frames = 0;
      raf = requestAnimationFrame(draw);
    }
  });
  const ro = new ResizeObserver(fit);
  const onMove = (e) => {
    aim = (e.clientX / window.innerWidth - 0.5) * 0.5;
  };
  fit();
  io.observe(canvas);
  ro.observe(canvas);
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
  };
}
