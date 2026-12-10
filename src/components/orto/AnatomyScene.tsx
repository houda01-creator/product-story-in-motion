import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { anatomyState } from "@/lib/anatomy";

export type AnatomyPalette = { fabric: string; weave: string; foam: string; air: string; valve: string; accent: string };

type Props = { progress: number; palette: AnatomyPalette; resetKey: number; onReady: () => void };

function cushionGeometry(thickness: number) {
  const s = new THREE.Shape();
  s.moveTo(-1.55, -1.15);
  s.bezierCurveTo(-1.85, -1.15, -1.85, -0.85, -1.8, -0.4);
  s.bezierCurveTo(-1.75, 0.1, -1.7, 0.85, -1.45, 1.12);
  s.bezierCurveTo(-1.2, 1.35, -0.55, 1.35, -0.38, 1.12);
  s.bezierCurveTo(-0.27, 0.95, -0.28, 0.68, 0, 0.68);
  s.bezierCurveTo(0.28, 0.68, 0.27, 0.95, 0.38, 1.12);
  s.bezierCurveTo(0.55, 1.35, 1.2, 1.35, 1.45, 1.12);
  s.bezierCurveTo(1.7, 0.85, 1.75, 0.1, 1.8, -0.4);
  s.bezierCurveTo(1.85, -0.85, 1.85, -1.15, 1.55, -1.15);
  s.bezierCurveTo(1.2, -1.3, 0.6, -1.35, 0.42, -1.07);
  s.bezierCurveTo(0.27, -0.8, 0.35, -0.2, 0, -0.2);
  s.bezierCurveTo(-0.35, -0.2, -0.27, -0.8, -0.42, -1.07);
  s.bezierCurveTo(-0.6, -1.35, -1.2, -1.3, -1.55, -1.15);
  const geometry = new THREE.ExtrudeGeometry(s, { depth: thickness, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.075, bevelThickness: 0.075, curveSegments: 24 });
  geometry.translate(0, 0, -thickness / 2);
  geometry.rotateX(-Math.PI / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function Cushion({ progress, palette, onReady }: Omit<Props, "resetKey">) {
  const whole = useRef<THREE.Group>(null);
  const cover = useRef<THREE.Group>(null);
  const base = useRef<THREE.Mesh>(null);
  const foam = useRef<THREE.Mesh>(null);
  const air = useRef<THREE.Group>(null);
  const valve = useRef<THREE.Group>(null);
  const frameReady = useRef(false);
  const target = useRef(anatomyState(progress));
  const { invalidate } = useThree();
  const geometries = useMemo(() => ({ cover: cushionGeometry(0.22), foam: cushionGeometry(0.34), base: cushionGeometry(0.08) }), []);
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas"); canvas.width = 128; canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = palette.fabric; ctx.fillRect(0, 0, 128, 128);
      ctx.fillStyle = palette.weave;
      for (let y = 0; y < 128; y += 8) for (let x = 0; x < 128; x += 8) { ctx.beginPath(); ctx.ellipse(x + (y % 16 ? 4 : 0), y, 1.5, 2.5, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    const map = new THREE.CanvasTexture(canvas); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4, 4); map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, [palette]);
  useEffect(() => () => { Object.values(geometries).forEach(g => g.dispose()); texture.dispose(); }, [geometries, texture]);
  useEffect(() => { target.current = anatomyState(progress); invalidate(); }, [progress, invalidate]);
  useFrame((_, dt) => {
    if (!whole.current || !cover.current || !base.current || !foam.current || !air.current || !valve.current) return;
    const { separation: s, rotation } = target.current;
    const blend = 1 - Math.exp(-9 * Math.min(dt, 0.1));
    whole.current.rotation.y = THREE.MathUtils.lerp(whole.current.rotation.y, rotation - 0.3, blend);
    whole.current.rotation.z = THREE.MathUtils.lerp(whole.current.rotation.z, Math.sin(progress * Math.PI * 2) * 0.09, blend);
    cover.current.position.y = THREE.MathUtils.lerp(cover.current.position.y, 0.36 + s * 1.2, blend);
    base.current.position.y = THREE.MathUtils.lerp(base.current.position.y, -0.4 - s * 1.05, blend);
    foam.current.position.y = THREE.MathUtils.lerp(foam.current.position.y, s * 0.35, blend);
    air.current.position.y = THREE.MathUtils.lerp(air.current.position.y, -0.27 - s * 0.42, blend);
    valve.current.position.set(THREE.MathUtils.lerp(valve.current.position.x, s * 0.5, blend), THREE.MathUtils.lerp(valve.current.position.y, -0.27 - s * 0.95, blend), 0);
    if (!frameReady.current) { frameReady.current = true; onReady(); }
    if (Math.abs(cover.current.position.y - (0.36 + s * 1.2)) > 0.001 || Math.abs(whole.current.rotation.y - (rotation - 0.3)) > 0.001) invalidate();
  });
  const active = anatomyState(progress).active;
  const glow = (index: number) => active === index ? 0.16 : 0;
  return <group ref={whole} rotation={[0, -0.3, 0]}>
    <group ref={cover} position={[0, 0.36, 0]}>
      <mesh geometry={geometries.cover} castShadow><meshStandardMaterial map={texture} roughness={0.9} emissive={palette.accent} emissiveIntensity={glow(0)} /></mesh>
      <RoundedBox args={[0.14, 0.22, 0.48]} radius={0.035} position={[1.82, 0, 0.15]}><meshStandardMaterial color={palette.accent} roughness={0.6} /></RoundedBox>
    </group>
    <mesh ref={base} geometry={geometries.base} position={[0, -0.4, 0]} castShadow><meshStandardMaterial map={texture} roughness={0.9} /></mesh>
    <mesh ref={foam} geometry={geometries.foam} castShadow><meshStandardMaterial color={palette.foam} roughness={1} emissive={palette.accent} emissiveIntensity={glow(1)} /></mesh>
    <group ref={air} position={[0, -0.27, 0]}>
      {[-0.72, 0.7].map(z => <RoundedBox key={z} args={[2.85, 0.2, 0.53]} radius={0.13} position={[0, 0, z]} castShadow><meshPhysicalMaterial color={palette.air} roughness={0.3} metalness={0.12} clearcoat={0.7} emissive={palette.air} emissiveIntensity={glow(2)} /></RoundedBox>)}
      {[-0.85, 0.85].map(x => <RoundedBox key={x} args={[0.18, 0.12, 1.42]} radius={0.055} position={[x, 0, 0]}><meshStandardMaterial color={palette.air} roughness={0.4} /></RoundedBox>)}
    </group>
    <group ref={valve} position={[0, -0.27, 0]}>
      <mesh position={[1.65, 0, 0.7]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.065, 0.065, 0.65, 20]} /><meshStandardMaterial color={palette.air} roughness={0.4} /></mesh>
      <RoundedBox args={[0.36, 0.2, 0.28]} radius={0.05} position={[2.12, 0, 0.7]}><meshStandardMaterial color={palette.valve} metalness={0.3} roughness={0.4} emissive={palette.accent} emissiveIntensity={glow(3)} /></RoundedBox>
      <mesh position={[2.32, 0, 0.7]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.095, 0.095, 0.12, 24]} /><meshStandardMaterial color={palette.accent} /></mesh>
    </group>
  </group>;
}

function CameraReset({ resetKey }: { resetKey: number }) {
  const { camera, invalidate } = useThree();
  useEffect(() => { camera.position.set(5, 4.5, 6.5); camera.lookAt(0, 0, 0); invalidate(); }, [resetKey, camera, invalidate]);
  return null;
}

export default function AnatomyScene(props: Props) {
  return <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [5, 4.5, 6.5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.9} />
    <directionalLight position={[3, 6, 4]} intensity={3} />
    <directionalLight position={[-4, 2, -3]} intensity={1.4} color={props.palette.weave} />
    <Environment resolution={64}><Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} /><Lightformer intensity={2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[10, 5, 1]} /></Environment>
    <Cushion progress={props.progress} palette={props.palette} onReady={props.onReady} />
    <OrbitControls makeDefault enablePan={false} enableZoom={false} enableDamping dampingFactor={0.08} minPolarAngle={0.35} maxPolarAngle={Math.PI * 0.8} />
    <CameraReset resetKey={props.resetKey} />
  </Canvas>;
}
