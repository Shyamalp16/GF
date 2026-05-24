import { ContactShadows, Float, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

type CozySceneProps = {
  mood: "night" | "morning";
  step: number;
};

export function CozyScene({ mood, step }: CozySceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      shadows
      camera={{ position: [0, 3.1, 7.7], fov: 43 }}
    >
      <PerspectiveCamera makeDefault position={[0, 3.1, 7.7]} fov={43} />
      <color attach="background" args={[mood === "morning" ? "#fbd6b3" : "#271b2f"]} />
      <fog attach="fog" args={[mood === "morning" ? "#fbd6b3" : "#271b2f", 8, 16]} />
      <ambientLight intensity={mood === "morning" ? 1.35 : 0.86} />
      <pointLight
        position={[-2.7, 4.2, 2.6]}
        intensity={mood === "morning" ? 4.8 : 4}
        color={mood === "morning" ? "#ffd5a7" : "#ffc36b"}
        castShadow
      />
      <pointLight position={[3.4, 2.2, 3.2]} intensity={1.45} color="#b4d8ff" />
      <spotLight position={[0, 5.5, 3]} angle={0.55} penumbra={0.8} intensity={1.1} color="#fff1d2" />
      <Room mood={mood} step={step} />
      <Penguin pathOffset={0} position={[-2.5, -0.62, 1.05]} speed={0.9} step={step} scarf="#f6b0aa" />
      <Penguin pathOffset={2.1} position={[2.2, -0.62, 0.9]} speed={0.72} step={step} small scarf="#9fd8c1" />
      <Penguin pathOffset={4.2} position={[0.15, -0.62, 1.72]} speed={0.62} step={step} scarf="#ffcf82" />
      <ContactShadows
        position={[0, -0.72, 0]}
        opacity={0.36}
        scale={8}
        blur={2.5}
        far={3}
        color="#211629"
      />
    </Canvas>
  );
}

function Room({ mood, step }: { mood: "night" | "morning"; step: number }) {
  const isMorning = mood === "morning";

  return (
    <group position={[0, -0.08, 0]}>
      <mesh position={[0, -0.76, 0]} receiveShadow>
        <boxGeometry args={[8.6, 0.18, 5.6]} />
        <meshStandardMaterial color={isMorning ? "#dca977" : "#72524c"} roughness={0.75} />
      </mesh>

      <mesh position={[0, 1.08, -2.24]} receiveShadow>
        <boxGeometry args={[8.6, 3.7, 0.18]} />
        <meshStandardMaterial color={isMorning ? "#f1b48e" : "#4a2f42"} roughness={0.78} />
      </mesh>

      <group position={[-3.1, 1.3, -2.08]}>
        <mesh>
          <boxGeometry args={[0.9, 1.2, 0.08]} />
          <meshStandardMaterial color={isMorning ? "#ffd99e" : "#1c1b2a"} emissive={isMorning ? "#ffc978" : "#2c4f79"} emissiveIntensity={isMorning ? 0.55 : 0.38} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <boxGeometry args={[0.74, 0.92, 0.03]} />
          <meshStandardMaterial color={isMorning ? "#f6c17f" : "#30415f"} emissive={isMorning ? "#f4a65e" : "#638fc0"} emissiveIntensity={isMorning ? 0.35 : 0.18} />
        </mesh>
      </group>

      <mesh position={[2.8, 0.55, -2.1]} castShadow>
        <boxGeometry args={[1.1, 2.3, 0.22]} />
        <meshStandardMaterial color="#6b4338" />
      </mesh>
      <mesh position={[2.8, 1.68, -1.96]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#f7ca76" emissive="#f7ca76" emissiveIntensity={0.8} />
      </mesh>

      <group position={[-1.65, -0.05, -1.15]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.35, 0.65, 0.85]} />
          <meshStandardMaterial color="#bd6f72" />
        </mesh>
        <mesh position={[0, 0.46, -0.08]} castShadow>
          <boxGeometry args={[2.45, 0.82, 0.25]} />
          <meshStandardMaterial color="#a75d64" />
        </mesh>
        <mesh position={[-1.14, 0.1, 0]} castShadow>
          <boxGeometry args={[0.2, 0.82, 0.9]} />
          <meshStandardMaterial color="#8f505b" />
        </mesh>
        <mesh position={[1.14, 0.1, 0]} castShadow>
          <boxGeometry args={[0.2, 0.82, 0.9]} />
          <meshStandardMaterial color="#8f505b" />
        </mesh>
      </group>

      <group position={[0.9, -0.3, -0.7]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.74, 0.82, 0.18, 28]} />
          <meshStandardMaterial color="#8a5a48" />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.78, 16]} />
          <meshStandardMaterial color="#6e4439" />
        </mesh>
      </group>

      <Float speed={1.7} rotationIntensity={0.08} floatIntensity={0.12}>
        <group position={[0.64, -0.05, -0.18]} rotation={[0, -0.38, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.56, 0.72, 0.36]} />
            <meshStandardMaterial color="#d58b53" />
          </mesh>
          <mesh position={[0, 0.42, 0]} castShadow>
            <torusGeometry args={[0.19, 0.03, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#b36842" />
          </mesh>
          <mesh position={[0, 0.05, 0.19]}>
            <boxGeometry args={[0.34, 0.11, 0.02]} />
            <meshStandardMaterial color="#fff0ce" />
          </mesh>
        </group>
      </Float>

      <group position={[-0.42, 0.03, -0.15]} rotation={[-0.24, 0.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.56, 0.04, 0.36]} />
          <meshStandardMaterial color="#20212a" />
        </mesh>
        <mesh position={[0, 0.026, 0]}>
          <boxGeometry args={[0.48, 0.012, 0.28]} />
          <meshStandardMaterial color="#8ec8ff" emissive="#8ec8ff" emissiveIntensity={1.1} />
        </mesh>
      </group>

      <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.12}>
        <mesh position={[-3.04, 1.95, -2.04]}>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshStandardMaterial color="#ffd982" emissive="#ffbd57" emissiveIntensity={step >= 4 ? 1.9 : 1.2} />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.12}>
        <group position={[1.45, 0.36, -0.42]} rotation={[0.12, -0.28, -0.1]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.3, 0.04]} />
            <meshStandardMaterial color="#fff1d4" />
          </mesh>
          <mesh position={[0, 0.06, 0.025]}>
            <boxGeometry args={[0.27, 0.035, 0.02]} />
            <meshStandardMaterial color="#d9777d" emissive="#d9777d" emissiveIntensity={step >= 6 ? 0.6 : 0.15} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function Penguin({
  position,
  pathOffset,
  speed,
  step,
  scarf,
  small = false,
}: {
  position: [number, number, number];
  pathOffset: number;
  speed: number;
  step: number;
  scarf: string;
  small?: boolean;
}) {
  const group = useRef<Group>(null);
  const scale = small ? 0.72 : 0.9;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + pathOffset + step * 0.12;
    if (!group.current) return;
    group.current.position.x = position[0] + Math.sin(t) * 0.42;
    group.current.position.z = position[2] + Math.cos(t * 0.8) * 0.18;
    group.current.rotation.y = Math.sin(t) * 0.18;
    group.current.rotation.z = Math.sin(t * 3) * 0.045;
  });

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh castShadow position={[0, 0.44, 0]}>
        <sphereGeometry args={[0.36, 30, 30]} />
        <meshStandardMaterial color="#1d2430" roughness={0.68} />
      </mesh>
      <mesh castShadow position={[0, 0.41, 0.26]} scale={[0.78, 1.06, 0.24]}>
        <sphereGeometry args={[0.28, 30, 30]} />
        <meshStandardMaterial color="#fff6df" roughness={0.72} />
      </mesh>
      <mesh castShadow position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.26, 30, 30]} />
        <meshStandardMaterial color="#1d2430" roughness={0.68} />
      </mesh>
      <mesh position={[-0.09, 0.91, 0.2]} scale={[0.82, 1, 0.22]}>
        <sphereGeometry args={[0.1, 18, 18]} />
        <meshStandardMaterial color="#fff6df" roughness={0.75} />
      </mesh>
      <mesh position={[0.09, 0.91, 0.2]} scale={[0.82, 1, 0.22]}>
        <sphereGeometry args={[0.1, 18, 18]} />
        <meshStandardMaterial color="#fff6df" roughness={0.75} />
      </mesh>
      <mesh position={[-0.08, 0.96, 0.29]}>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshStandardMaterial color="#101217" />
      </mesh>
      <mesh position={[0.08, 0.96, 0.29]}>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshStandardMaterial color="#101217" />
      </mesh>
      <mesh position={[0, 0.87, 0.35]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.065, 0.18, 18]} />
        <meshStandardMaterial color="#f4a13c" />
      </mesh>
      <mesh position={[0, 0.72, 0.21]} castShadow>
        <torusGeometry args={[0.23, 0.035, 10, 32]} />
        <meshStandardMaterial color={scarf} roughness={0.62} />
      </mesh>
      <mesh castShadow position={[-0.34, 0.44, 0]} rotation={[0, 0, 0.44]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#171b23" />
      </mesh>
      <mesh castShadow position={[0.34, 0.44, 0]} rotation={[0, 0, -0.44]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#171b23" />
      </mesh>
      <mesh castShadow position={[-0.13, 0.06, 0.11]} rotation={[0, -0.1, 0]}>
        <boxGeometry args={[0.2, 0.04, 0.26]} />
        <meshStandardMaterial color="#f4a13c" />
      </mesh>
      <mesh castShadow position={[0.13, 0.06, 0.11]} rotation={[0, 0.1, 0]}>
        <boxGeometry args={[0.2, 0.04, 0.26]} />
        <meshStandardMaterial color="#f4a13c" />
      </mesh>
    </group>
  );
}
