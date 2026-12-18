import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Html, Sparkles } from '@react-three/drei';
import { gsap } from 'gsap';
import * as THREE from 'three';
import './ImmersiveExperience.css';

type Destination = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  position: [number, number, number];
  camera: [number, number, number];
  target: [number, number, number];
  href: string;
};

const destinations: Destination[] = [
  { id: 'programs', title: 'Learning Grounds', eyebrow: 'OUR PROGRAMS', description: 'Discover pathways that equip young people and women with knowledge, practical skills and confidence.', position: [-5, 1.4, -8], camera: [-3, 3.1, -4], target: [-5, 0.8, -8], href: '#/programs' },
  { id: 'team', title: 'People Pavilion', eyebrow: 'OUR TEAM', description: 'Meet the people and partners working together to create safe spaces for growth.', position: [5, 1.4, -10], camera: [3, 3.2, -6], target: [5, 0.8, -10], href: '#/team' },
  { id: 'impact', title: 'Garden of Impact', eyebrow: 'OUR IMPACT', description: 'Explore the stories, milestones and outcomes behind the work.', position: [-7, 1.4, -18], camera: [-5, 3, -14], target: [-7, 0.8, -18], href: '#/impact' },
  { id: 'media', title: 'Story Gallery', eyebrow: 'MEDIA & STORIES', description: 'See moments from the community, programmes and shared journeys.', position: [6, 1.4, -20], camera: [4, 3, -16], target: [6, 0.8, -20], href: '#/media' },
  { id: 'contact', title: 'Community Circle', eyebrow: 'GET INVOLVED', description: 'Connect with Orange Hat, volunteer, partner or support the mission.', position: [0, 1.4, -28], camera: [0, 3, -24], target: [0, 0.8, -28], href: '#/contact' },
];

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.2, 2.2, 8]} />
        <meshStandardMaterial color="#76513a" roughness={1} />
      </mesh>
      {[1.9, 2.45, 2.9].map((y, i) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <sphereGeometry args={[1.05 - i * 0.12, 12, 10]} />
          <meshStandardMaterial color={i === 1 ? '#456b42' : '#35583b'} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

function Pavilion({ position, label, onSelect }: { position: [number, number, number]; label: string; onSelect: () => void }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 2.5, 2.6]} />
        <meshStandardMaterial color="#f1dfc6" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.62, 0]} castShadow>
        <coneGeometry args={[2.65, 0.8, 4]} />
        <meshStandardMaterial color="#e96b2c" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.1, 1.32]}>
        <boxGeometry args={[1.1, 2.1, 0.08]} />
        <meshStandardMaterial color="#9d4d29" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.04, 1.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.05, 32]} />
        <meshBasicMaterial color="#f4b65c" transparent opacity={0.12} />
      </mesh>
      <Html position={[0, 3.35, 0]} center distanceFactor={12} style={{ pointerEvents: 'auto' }}>
        <button className="oh-world-label" onClick={(event) => { event.stopPropagation(); onSelect(); }}>{label}<span>Explore destination ↗</span></button>
      </Html>
    </group>
  );
}

function Landscape({ onSelect }: { onSelect: (destination: Destination) => void }) {
  const { camera } = useThree();
  const initial = useRef(true);
  const lookTarget = useRef(new THREE.Vector3(0, 1, -8));

  useFrame(() => {
    if (initial.current) {
      camera.position.lerp(new THREE.Vector3(0, 4.2, 11), 0.025);
      camera.lookAt(lookTarget.current);
      if (camera.position.distanceTo(new THREE.Vector3(0, 4.2, 11)) < 0.08) initial.current = false;
    }
  });

  const trees = useMemo(() => Array.from({ length: 34 }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    return { position: [side * (5.5 + (i % 4) * 1.8), 0, -2 - Math.floor(i / 2) * 2.3] as [number, number, number], scale: 0.72 + (i % 5) * 0.11 };
  }), []);

  const moveTo = (destination: Destination) => {
    const target = new THREE.Vector3(...destination.target);
    gsap.to(camera.position, { x: destination.camera[0], y: destination.camera[1], z: destination.camera[2], duration: 2.1, ease: 'power3.inOut', onUpdate: () => camera.lookAt(target) });
    onSelect(destination);
  };

  return (
    <>
      <color attach="background" args={['#e9a15d']} />
      <fog attach="fog" args={['#d99455', 18, 48]} />
      <ambientLight intensity={1.25} />
      <directionalLight position={[-8, 12, 5]} intensity={2.4} color="#ffd59a" castShadow shadow-mapSize={[1024, 1024]} />
      <Environment preset="sunset" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -13]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#527448" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -13]}>
        <planeGeometry args={[3.8, 65]} />
        <meshStandardMaterial color="#c99a69" roughness={1} />
      </mesh>
      {trees.map((tree, i) => <Tree key={i} position={tree.position} scale={tree.scale} />)}
      <Pavilion position={[-5, 0, -8]} label="Programs" onSelect={() => moveTo(destinations[0])} />
      <Pavilion position={[5, 0, -10]} label="Our Team" onSelect={() => moveTo(destinations[1])} />
      <Pavilion position={[-7, 0, -18]} label="Impact" onSelect={() => moveTo(destinations[2])} />
      <Pavilion position={[6, 0, -20]} label="Media" onSelect={() => moveTo(destinations[3])} />
      <Pavilion position={[0, 0, -28]} label="Get Involved" onSelect={() => moveTo(destinations[4])} />
      <Float speed={0.6} rotationIntensity={0.08} floatIntensity={0.18}>
        <mesh position={[0, 8, -34]}>
          <sphereGeometry args={[2.3, 32, 32]} />
          <meshBasicMaterial color="#ffbd72" />
        </mesh>
      </Float>
      <Sparkles count={70} scale={[28, 7, 35]} size={1.4} speed={0.12} color="#ffd49a" opacity={0.42} />
    </>
  );
}

export default function ImmersiveExperience() {
  const [active, setActive] = useState<Destination | null>(null);
  const [muted] = useState(true);

  const closePanel = () => setActive(null);

  return (
    <section className="oh-immersive" aria-label="Explore the Orange Hat world">
      <div className="oh-immersive__canvas">
        <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 4.2, 11], fov: 48 }} gl={{ antialias: true, alpha: false }}>
          <Suspense fallback={null}>
            <Landscape onSelect={setActive} />
          </Suspense>
        </Canvas>
      </div>
      <div className="oh-immersive__vignette" />
      <header className="oh-immersive__header">
        <div className="oh-immersive__brand"><span className="oh-immersive__brand-mark">O</span><span>ORANGE HAT<small>CHILDCARE FOUNDATION</small></span></div>
        <span className="oh-immersive__location">A WORLD OF GROWTH <i /> NIGERIA</span>
      </header>
      <div className="oh-immersive__intro">
        <span className="oh-immersive__eyebrow">A JOURNEY OF HOPE · LEARNING · PURPOSE</span>
        <h2>Turning Potential into <em>Purposeful Living.</em></h2>
        <p>Every life holds potential. Every potential deserves a safe space to grow.</p>
        <a className="oh-immersive__explore" href="#/programs">Explore our work <span>↗</span></a>
      </div>
      <nav className="oh-immersive__destinations" aria-label="Explore destinations">
        {destinations.map((destination, index) => (
          <button key={destination.id} onClick={() => {
            const event = new CustomEvent('orangehat:destination', { detail: destination.id });
            window.dispatchEvent(event);
            setActive(destination);
          }}>
            <span>0{index + 1}</span>{destination.title}
          </button>
        ))}
      </nav>
      {active && (
        <div className="oh-immersive__panel" role="dialog" aria-modal="false" aria-label={active.title}>
          <button className="oh-immersive__close" onClick={closePanel} aria-label="Close destination">×</button>
          <span className="oh-immersive__eyebrow">{active.eyebrow}</span>
          <h3>{active.title}</h3>
          <p>{active.description}</p>
          <a href={active.href}>Discover more <span>↗</span></a>
        </div>
      )}
      <div className="oh-immersive__footer"><span>Move through a world built around possibility.</span><span>{muted ? 'SOUND OFF' : 'SOUND ON'} · INTERACTIVE EXPERIENCE</span></div>
    </section>
  );
}
