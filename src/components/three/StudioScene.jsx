"use client";
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useTheme } from "@/lib/theme";
import { useFull3D } from "@/lib/gpu";
import Stage from "./Stage";
import Sunglasses, { StudioLight } from "./Sunglasses";

/** Exposes a function that photographs the current pair for the bag. */
function Camera({ shotRef }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    shotRef.current = () => {
      gl.render(scene, camera);
      const source = gl.domElement;
      const side = Math.min(source.width, source.height);
      const out = document.createElement("canvas");
      out.width = 260;
      out.height = 300;
      const ctx = out.getContext("2d");
      ctx.fillStyle = "#dff0f3";
      ctx.fillRect(0, 0, 260, 300);
      ctx.drawImage(source, (source.width - side) / 2, (source.height - side) / 2, side, side, -10, 10, 280, 280);
      return out.toDataURL("image/jpeg", 0.8);
    };
  }, [gl, scene, camera, shotRef]);
  return null;
}

/** Drag to turn. Asks for a new frame only when the view changes. */
function Turntable({ spinning, slow }) {
  const camera = useThree((s) => s.camera);
  const el = useThree((s) => s.gl.domElement);
  const invalidate = useThree((s) => s.invalidate);
  const controls = useRef(null);
  const own = useRef(false);
  useEffect(() => {
    const c = new OrbitControls(camera, el);
    c.enablePan = false;
    c.enableZoom = false;
    c.autoRotateSpeed = 1.6;
    c.minPolarAngle = 0.7;
    c.maxPolarAngle = 1.75;
    const redraw = () => {
      if (!own.current) invalidate();
    };
    c.addEventListener("change", redraw);
    controls.current = c;
    return () => {
      c.removeEventListener("change", redraw);
      c.dispose();
    };
  }, [camera, el, invalidate]);
  useEffect(() => {
    if (!spinning || !slow) return;
    // Scrolling always comes first.
    let scrolled = 0;
    const onScroll = () => { scrolled = performance.now(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    const id = setInterval(() => !document.hidden && performance.now() - scrolled > 250 && invalidate(), 80);
    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, [spinning, slow, invalidate]);
  useFrame((_, dt) => {
    if (!spinning || !controls.current) return;
    own.current = true;
    controls.current.autoRotate = true;
    controls.current.update(Math.min(dt, 0.1));
    controls.current.autoRotate = false;
    own.current = false;
  });
  return null;
}

function Pair({ design }) {
  const width = useThree((s) => s.viewport.width);
  return <group scale={Math.min(1.45, width / 3.6)}><Sunglasses {...design} position-z={0.75} /></group>;
}

export default function StudioScene({ design, spinning, shotRef, className }) {
  const night = useTheme() === "dark";
  const smooth = useFull3D();
  const live = smooth && spinning;
  return (
    <Stage className={className} live={live} dpr={smooth ? 1.5 : spinning ? 0.55 : 0.9} camera={{ position: [-2.2, 1.1, 6], fov: 36 }} label="Your sunglasses in 3D. Drag to turn them.">
      <StudioLight night={night} />
      <Pair design={design} />
      <Turntable spinning={spinning} slow={!smooth} />
      <Camera shotRef={shotRef} />
    </Stage>
  );
}
