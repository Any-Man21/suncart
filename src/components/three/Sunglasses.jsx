"use client";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";

export const shapes = {
  round: { name: "Round", a: 0.5, b: 0.5, n: 2 },
  square: { name: "Square", a: 0.57, b: 0.44, n: 4.2 },
  aviator: { name: "Aviator", a: 0.58, b: 0.5, n: 2.5, drop: 0.24 },
  cat: { name: "Cat-eye", a: 0.58, b: 0.4, n: 2.7, lift: 0.2 },
};

function outline({ a, b, n, drop = 0, lift = 0 }, grow = 0) {
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const t = (i / 48) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    let x = Math.sign(c) * Math.abs(c) ** (2 / n) * (a + grow);
    let y = Math.sign(s) * Math.abs(s) ** (2 / n) * (b + grow);
    if (drop && y < 0) x = x * (1 + y * drop * 1.6) - y * drop * 0.35;
    if (lift && x > 0) y += lift * (x / a) ** 2 * (y > 0 ? 1 : 0.45);
    pts.push(new THREE.Vector2(x, y));
  }
  return pts;
}

const tube = (points, r) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 28, r, 10, false);

function build(shape) {
  const s = shapes[shape];
  const rim = new THREE.Shape(outline(s, 0.085));
  rim.holes.push(new THREE.Path(outline(s, 0).reverse()));
  const bevel = { bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.02, bevelSegments: 2 };
  const reach = s.a + 0.07;
  const y = 0.14 + (s.lift ?? 0) * 0.8;
  return {
    rim: new THREE.ExtrudeGeometry(rim, { depth: 0.08, ...bevel }),
    lens: new THREE.ExtrudeGeometry(new THREE.Shape(outline(s, 0.01)), { depth: 0.015, bevelEnabled: false }),
    temple: tube([[reach - 0.02, y, 0.04], [reach + 0.05, y, -0.12], [reach + 0.07, y, -1], [reach + 0.04, y - 0.05, -1.6], [reach, y - 0.38, -2]], 0.042),
    bridge: tube([[-0.14, 0.08, 0.05], [0, 0.17, 0.08], [0.14, 0.08, 0.05]], 0.045),
  };
}

export default function Sunglasses({ shape = "square", frame = "#171717", lens = "#222222", finish = "gloss", mirror = false, ...props }) {
  const geo = useMemo(() => build(shape), [shape]);
  const gap = shapes[shape].a + 0.13;
  const metal = finish === "metal";
  const frameMat = <meshStandardMaterial color={frame} metalness={metal ? 0.9 : 0.05} roughness={metal ? 0.28 : finish === "matte" ? 0.75 : 0.18} />;
  return (
    <group {...props}>
      {[1, -1].map((side) => (
        <group key={side} position-x={side * gap} scale-x={side} rotation-y={side * 0.07}>
          <mesh geometry={geo.rim}>{frameMat}</mesh>
          <mesh geometry={geo.lens} position-z={0.035}>
            <meshStandardMaterial color={lens} metalness={mirror ? 0.95 : 0.25} roughness={mirror ? 0.04 : 0.06} transparent opacity={mirror ? 0.97 : 0.78} envMapIntensity={mirror ? 1.7 : 1.1} side={THREE.DoubleSide} />
          </mesh>
          <mesh geometry={geo.temple}>{frameMat}</mesh>
        </group>
      ))}
      <mesh geometry={geo.bridge}>{frameMat}</mesh>
    </group>
  );
}

/** Studio light: a small painted room, baked once into a reflection map. */
export function StudioLight({ night = false }) {
  const gl = useThree((s) => s.gl);
  const get = useThree((s) => s.get);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const room = new THREE.Scene();
    room.background = new THREE.Color(night ? "#3d5a66" : "#a9bcc2");
    const panel = (color, power, position, w, h) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(...position);
      m.lookAt(0, 0, 0);
      room.add(m);
    };
    const k = night ? 0.6 : 1;
    panel("#ffffff", 4 * k, [0, 4, 3], 8, 2);
    panel("#ffc857", 5 * k, [4, 1.5, 4], 2, 2);
    panel("#7fd8f2", 2.4 * k, [-5, 1, 2], 2, 5);
    panel("#0f7f9c", 1, [0, -4, 2], 8, 3);
    const pmrem = new THREE.PMREMGenerator(gl);
    const map = pmrem.fromScene(room, 0.03);
    const { scene } = get();
    scene.environment = map.texture;
    invalidate();
    return () => {
      scene.environment = null;
      map.dispose();
      pmrem.dispose();
      room.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
    };
  }, [gl, get, invalidate, night]);
  return (
    <>
      <ambientLight intensity={night ? 0.4 : 0.7} />
      <directionalLight position={[3, 5, 4]} intensity={night ? 1.2 : 2} />
    </>
  );
}
