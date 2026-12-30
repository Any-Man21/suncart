"use client";
import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useTheme } from "@/lib/theme";
import Stage from "./Stage";

/* The same swell runs in the shader and here, so things float on it properly. */
const lid = new RoundedBoxGeometry(0.66, 0.12, 0.44, 2, 0.04);
const cooler = new RoundedBoxGeometry(0.62, 0.38, 0.4, 2, 0.05);

const swell = (x, z, t) =>
  Math.sin(x * 0.55 + t * 0.9) * 0.13 + Math.sin(z * 0.7 - t * 0.75 + x * 0.2) * 0.12 + Math.sin((x + z) * 1.35 + t * 1.5) * 0.035;

const waveGLSL = /* glsl */ `
  float swell(vec2 p, float t){
    return sin(p.x*.55+t*.9)*.13 + sin(p.y*.7-t*.75+p.x*.2)*.12 + sin((p.x+p.y)*1.35+t*1.5)*.035;
  }`;

const water = {
  uniforms: () => ({ t: { value: 0 }, night: { value: 0 }, sun: { value: new THREE.Vector3(6, 5, -40) } }),
  vertexShader: /* glsl */ `
    uniform float t; varying vec3 w; ${waveGLSL}
    void main(){
      vec4 p = modelMatrix * vec4(position,1.);
      p.y += swell(p.xz, t);
      w = p.xyz;
      gl_Position = projectionMatrix * viewMatrix * p;
    }`,
  fragmentShader: /* glsl */ `
    uniform float t, night; uniform vec3 sun; varying vec3 w; ${waveGLSL}
    float ripple(vec2 p){ return swell(p,t) + sin(p.x*3.1+t*1.9+sin(p.y*2.3))*.018 + sin(p.y*4.7-t*2.3+p.x)*.014; }
    void main(){
      float e = .03; float here = ripple(w.xz);
      float far = smoothstep(4., 42., length(w.xz - cameraPosition.xz));
      vec3 n = normalize(vec3(here-ripple(w.xz+vec2(e,0.)), e, here-ripple(w.xz+vec2(0.,e))));
      n = normalize(mix(n, vec3(0.,1.,0.), far*.55));
      vec3 v = normalize(cameraPosition - w);
      vec3 l = normalize(sun - w);
      float fres = pow(1. - max(dot(n,v),0.), 3.);
      vec3 deep = mix(vec3(.0,.40,.52), vec3(.004,.07,.115), night);
      vec3 clear = mix(vec3(.16,.74,.74), vec3(.01,.19,.25), night);
      vec3 sky = mix(vec3(.80,.95,.96), vec3(.05,.21,.29), night);
      vec3 c = mix(deep, clear, smoothstep(-.22,.26,swell(w.xz,t)) * .85);
      c = mix(c, sky, fres * .75);
      vec3 h = normalize(l + v);
      float glint = pow(max(dot(n,h),0.), 260.) * 2.2 + pow(max(dot(n,h),0.), 34.) * .28;
      c += glint * mix(vec3(1.,.82,.38), vec3(1.,.93,.74), night);
      c = mix(c, mix(vec3(.93,.94,.84), vec3(.065,.235,.31), night), far*.72);
      gl_FragColor = vec4(c,1.);
      #include <colorspace_fragment>
    }`,
};

const sky = {
  uniforms: () => ({ night: { value: 0 }, t: { value: 0 } }),
  vertexShader: `varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: /* glsl */ `
    uniform float night, t; varying vec2 u;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    void main(){
      float y = smoothstep(.48,.86,u.y);
      vec3 day = mix(vec3(.98,.93,.76), vec3(.33,.76,.90), pow(y,.62));
      vec3 dusk = mix(vec3(.075,.26,.34), vec3(.006,.035,.065), pow(y,.6));
      vec3 c = mix(day, dusk, night);
      vec2 g = u*vec2(260.,130.); vec2 id = floor(g); float s = hash(id);
      float d = length(fract(g)-.5);
      c += step(.985,s) * smoothstep(.16,.0,d) * night * y * (.6+.4*sin(t*2.+s*400.));
      gl_FragColor = vec4(c,1.);
      #include <colorspace_fragment>
    }`,
};

const makeWater = water.uniforms();
const makeSky = sky.uniforms();
const cloneUniforms = (u) => THREE.UniformsUtils.clone(u);

function Wedges({ count, colors, children }) {
  return Array.from({ length: count }, (_, i) => children(i, colors[i % colors.length]));
}

function Ball({ position, r = 0.42 }) {
  const ref = useRef(null);
  const hop = useRef({ y: 0, v: 0, spin: 0 });
  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    const h = hop.current;
    h.v -= 9 * d;
    h.y = Math.max(0, h.y + h.v * d);
    if (h.y === 0) h.v = 0;
    h.spin *= 0.985;
    const t = clock.elapsedTime;
    const x = position[0] + Math.sin(t * 0.25) * 0.35;
    ref.current.position.set(x, swell(x, position[1], t) + r * 0.62 + h.y, position[1]);
    ref.current.rotation.z = Math.sin(t * 0.7) * 0.35 + 0.4;
    ref.current.rotation.x += (0.12 + h.spin) * d;
  });
  return (
    <group
      ref={ref}
      onClick={(e) => {
        e.stopPropagation();
        hop.current.v = 5;
        hop.current.spin = 9;
      }}
    >
      <Wedges count={6} colors={["#ff5a36", "#ffffff", "#ffc52e", "#ffffff", "#1391b5", "#ffffff"]}>
        {(i, color) => (
          <mesh key={i}>
            <sphereGeometry args={[r, 6, 18, (i * Math.PI) / 3, Math.PI / 3]} />
            <meshStandardMaterial color={color} roughness={0.35} />
          </mesh>
        )}
      </Wedges>
    </group>
  );
}

function Ring({ position, r = 0.72, colors = ["#ffffff", "#ff5a36"] }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const [x, z] = position;
    const y = swell(x, z, t);
    ref.current.position.set(x, y + 0.08, z);
    ref.current.rotation.set(-Math.PI / 2 + (swell(x, z + 0.5, t) - y) * -0.9, (swell(x + 0.5, z, t) - y) * -0.9, t * 0.12);
  });
  return (
    <group ref={ref}>
      <Wedges count={8} colors={colors}>
        {(i, color) => (
          <mesh key={i} rotation-z={(i * Math.PI) / 4}>
            <torusGeometry args={[r, r * 0.31, 14, 8, Math.PI / 4]} />
            <meshStandardMaterial color={color} roughness={0.32} />
          </mesh>
        )}
      </Wedges>
    </group>
  );
}

function Parasol(props) {
  const top = useRef(null);
  useFrame(({ clock }) => {
    top.current.rotation.z = Math.sin(clock.elapsedTime * 0.9) * 0.02;
  });
  return (
    <group {...props}>
      <mesh position-y={1.1}>
        <cylinderGeometry args={[0.028, 0.034, 2.5, 12]} />
        <meshStandardMaterial color="#c08a55" roughness={0.7} />
      </mesh>
      <group ref={top} position-y={1.35}>
        <Wedges count={12} colors={["#ffc52e", "#ffffff"]}>
          {(i, color) => (
            <mesh key={i} scale-y={0.72}>
              <sphereGeometry args={[1.32, 5, 10, (i * Math.PI) / 6, Math.PI / 6, 0, 1.22]} />
              <meshStandardMaterial color={color} roughness={0.85} side={THREE.DoubleSide} />
            </mesh>
          )}
        </Wedges>
        <mesh position-y={1}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#c08a55" />
        </mesh>
      </group>
    </group>
  );
}

function Island({ position }) {
  return (
    <group position={position}>
      <mesh scale={[2.35, 0.42, 1.55]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshStandardMaterial color="#f3d9a0" roughness={1} />
      </mesh>
      <Parasol position={[0.1, 0.2, -0.1]} rotation-z={0.17} />
      <group position={[-1.12, 0.98, -0.35]} rotation={[0.12, 0.45, 0.13]}>
        <mesh scale={[0.27, 1.1, 0.045]}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial color="#ff5a36" roughness={0.3} />
        </mesh>
        <mesh scale={[0.045, 1.0, 0.052]}>
          <sphereGeometry args={[1, 12, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
      </group>
      <group position={[0.98, 0.5, 0.42]} rotation-y={-0.45}>
        <mesh geometry={cooler}>
          <meshStandardMaterial color="#1391b5" roughness={0.4} />
        </mesh>
        <mesh geometry={lid} position-y={0.24}>
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function World({ compact }) {
  const night = useTheme() === "dark" ? 1 : 0;
  const waterMat = useRef(null);
  const skyMat = useRef(null);
  const disc = useRef(null);
  const sunLight = useRef(null);
  const ambient = useRef(null);
  const mix = useRef(null);
  const { width, height } = useThree((s) => s.size);
  const tall = width / height < 0.9;

  useFrame(({ clock, camera, pointer }, dt) => {
    if (mix.current === null) mix.current = night;
    const k = 1 - Math.exp(-dt * 2.4);
    mix.current += (night - mix.current) * k;
    const m = mix.current;
    const t = clock.elapsedTime;
    const scrolled = compact ? 0 : Math.min(1, window.scrollY / window.innerHeight);

    // The sun dips to the horizon and comes back up as the moon.
    const dip = Math.sin(m * Math.PI);
    const x = tall ? 4.9 : compact ? 9 : 7.5;
    const y = (tall ? 5.6 : 6.6) - dip * 9 - scrolled * 6;
    disc.current.position.set(x, y, -40);
    disc.current.scale.setScalar((m > 0.5 ? 2 : 3.1) * (tall ? 0.7 : 1));
    disc.current.material.color.set(m > 0.5 ? "#fff3d0" : "#ffc52e");

    waterMat.current.uniforms.t.value = t;
    waterMat.current.uniforms.night.value = m;
    waterMat.current.uniforms.sun.value.set(x, Math.max(y, 0.5), -40);
    skyMat.current.uniforms.night.value = m;
    skyMat.current.uniforms.t.value = t;
    sunLight.current.intensity = 2.7 - m * 1.9;
    sunLight.current.color.set(m > 0.5 ? "#bfe3ff" : "#fff0cf");
    ambient.current.intensity = 1.25 - m * 0.75;

    camera.position.x += (pointer.x * 0.45 - camera.position.x) * k;
    camera.position.y += (1.75 + pointer.y * 0.18 + scrolled * 1.1 - camera.position.y) * k;
    camera.lookAt(0, tall ? 2.4 : 1.75, -10);
  });

  return (
    <>
      <ambientLight ref={ambient} intensity={1.2} />
      <directionalLight ref={sunLight} position={[5, 7, 3]} intensity={2.6} />
      <mesh position={[0, 0, -60]}>
        <planeGeometry args={[190, 100]} />
        <shaderMaterial ref={skyMat} args={[{ uniforms: cloneUniforms(makeSky), vertexShader: sky.vertexShader, fragmentShader: sky.fragmentShader }]} depthWrite={false} />
      </mesh>
      <mesh ref={disc} position={[7, 6, -40]}>
        <circleGeometry args={[1, 64]} />
        <meshBasicMaterial color="#ffc52e" toneMapped={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-z={-22}>
        <planeGeometry args={[110, 62, 90, 60]} />
        <shaderMaterial ref={waterMat} args={[{ uniforms: cloneUniforms(makeWater), vertexShader: water.vertexShader, fragmentShader: water.fragmentShader }]} />
      </mesh>
      {compact ? (
        <>
          <Ring position={tall ? [0.9, 1.5] : [3.3, 0.5]} />
          <Ball position={tall ? [-0.8, 0] : [1.4, -1.6]} />
        </>
      ) : (
        <>
          <Island position={tall ? [0.75, -0.08, -1.6] : [2.9, -0.08, -0.2]} />
          <Ring position={tall ? [-0.75, 3] : [-0.4, 2.3]} r={tall ? 0.42 : 0.6} />
          <Ball position={tall ? [0.65, 3.6] : [-3.1, 0.6]} r={tall ? 0.28 : 0.4} />
        </>
      )}
    </>
  );
}

export default function Ocean({ compact = false, className, onGiveUp }) {
  return (
    <Stage className={className} onGiveUp={onGiveUp} flat camera={{ position: [0, 1.75, 8], fov: 42, far: 120 }}>
      <World compact={compact} />
    </Stage>
  );
}
