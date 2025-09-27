import { OrbitControls } from "@react-three/drei";
import { Physics, RigidBody } from "@react-three/rapier";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EXRLoader } from "three/examples/jsm/Addons.js";
import { useGLTF } from "@react-three/drei";
import { useControls } from "leva";
import { useThree } from "@react-three/fiber";
import useSelector from "./store/useSelector";
import gsap from "gsap";

const exrloader = new EXRLoader();

export default function Experience() {
  const locations = [
    {
      name: "studio",
      path: "/image/studio.exr",
    },
    {
      name: "city",
      path: "/image/city.exr",
    },
  ];

  const sphereTransitionRef = useRef();

  const [preloadedHDR, setPreloadedHDR] = useState(null);

  useEffect(() => {
    const loadPromises = locations.map((location) => {
      return new Promise((resolve) => {
        exrloader.loadAsync(location.path).then((texture) => {
          texture.mapping = THREE.EquirectangularReflectionMapping;
          const material = new THREE.MeshBasicMaterial({ map: texture });
          resolve({ name: location.name, material: material });
        });
      });
    });

    Promise.all(loadPromises).then((results) => {
      const hdrMap = {};
      results.forEach((result) => {
        hdrMap[result.name] = result.material;
      });
      setPreloadedHDR(hdrMap);
    });
  }, []);

  const geometry = new THREE.SphereGeometry(500, 60, 48);
  geometry.scale(-1, 1, 1);

  const currentLocation = useSelector((state) => state.currentLocation);
  const setCurrentLocation = useSelector((state) => state.setCurrentLocation);

  const materialHDR = preloadedHDR ? preloadedHDR[currentLocation] : null;

  const legColor = useSelector((state) => state.legColor);
  const backrestColor = useSelector((state) => state.backrestColor);

  const model = useGLTF("/models/chair.glb");

  const backRestMaterial = useRef(
    new THREE.MeshStandardMaterial({ color: backrestColor })
  );
  const legMaterial = useRef(
    new THREE.MeshStandardMaterial({ color: legColor })
  );

  const selector = useSelector((state) => state.selector);
  const setSelector = useSelector((state) => state.setSelector);

  useEffect(() => {
    model.scene.traverse((child) => {
      if (child.name === "Object_4") {
        child.material = backRestMaterial.current;
      }
      if (child.name === "Object_5") {
        child.material = legMaterial.current;
      }
    });
  }, [model]);

  useEffect(() => {
    if (backrestColor && backRestMaterial.current) {
      backRestMaterial.current.color.set(backrestColor);
    }
  }, [backrestColor, backRestMaterial]);

  useEffect(() => {
    if (legColor && legMaterial.current) {
      legMaterial.current.color.set(legColor);
    }
  }, [legColor, legMaterial]);

  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0, 400);

    gsap.to(sphereTransitionRef.current.scale, {
      x: 1.5,
      y: 1.5,
      z: 1.5,
      duration: 0.5,
      yoyo: true,
      repeat: Infinity
    });
  }, []);

  useEffect(() => {
    function animateCamera() {
      if (selector) {
        gsap.to(camera.position, {
          x: 313.49458374415264,
          y: 248.19414688411752,
          z: 10.991424636667121,
          duration: 2,
          ease: "power3.inOut",
        });
      }
    }
    animateCamera();
  }, [selector]);

  const positionSphereTransition = currentLocation === "city" ? [466.90, 55, -111] : [-368, 55, 150];
  const colorSphereTransition = currentLocation === "city" ? "#0066cc" : "#ffcc99";

  function handleLocationTransition() {
    const nextLocation =
      currentLocation === "studio" ? "city" : "studio";
    setCurrentLocation(nextLocation);
  }

  return (
    <>
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        enableZoom={false}
      />
      <ambientLight intensity={4} />

      <Physics gravity={[0, -9.81, 0]}>
        <RigidBody type="fixed" colliders="trimesh">
          <mesh geometry={geometry} material={materialHDR} />
        </RigidBody>
        {currentLocation === "studio" && (
          <RigidBody type="fixed" lockRotations colliders="cuboid">
            <primitive
              object={model.scene}
              scale={240}
              position={[-200, -490, 225]}
              rotation={[0, 8.59, 0]}
              onClick={() => setSelector(!selector)}
            />
          </RigidBody>
        )}
        <RigidBody type="fixed" colliders="cuboid">
          <mesh onClick={handleLocationTransition} ref={sphereTransitionRef} position={positionSphereTransition}>
            <sphereGeometry args={[10, 32, 32]} />
            <meshStandardMaterial color={colorSphereTransition} />
          </mesh>
          </RigidBody>
      </Physics>
    </>
  );
}

/*
x: 313.49458374415264
y: 248.19414688411752
z: 10.991424636667121

position={[-368, 55, 150]}

px: 466.90
py: 55
pz: -111
*/
