
import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'

function Doll({ color = '#F8BBD0', accessory = '#B8E6D0' }) {
  return (
    <group>
      {/* Kepala */}
      <mesh position={[0, 0.65, 0]}>
        <sphereGeometry args={[0.48, 32, 32]} />
        <meshStandardMaterial color={color} roughness={0.65} />
      </mesh>

      {/* Rambut */}
      <mesh position={[0, 0.92, -0.08]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color="#654B58" />
      </mesh>

      {/* Wajah */}
      <mesh position={[-0.16, 0.65, 0.41]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#493D48" />
      </mesh>
      <mesh position={[0.16, 0.65, 0.41]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#493D48" />
      </mesh>

      {/* Badan */}
      <mesh position={[0, -0.15, 0]}>
        <capsuleGeometry args={[0.28, 0.55, 8, 16]} />
        <meshStandardMaterial color={accessory} />
      </mesh>

      {/* Kaki */}
      {[-0.16, 0.16].map((x) => (
        <mesh key={x} position={[x, -0.7, 0]}>
          <capsuleGeometry args={[0.09, 0.25, 8, 16]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      ))}
    </group>
  )
}

function Cat() {
  return (
    <group>
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.48, 32, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Telinga */}
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.57, 0]}>
          <coneGeometry args={[0.17, 0.35, 4]} />
          <meshStandardMaterial color="#F8BBD0" />
        </mesh>
      ))}

      {/* Mata */}
      {[-0.16, 0.16].map((x) => (
        <mesh key={x} position={[x, 0.25, 0.42]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#554B60" />
                </mesh>
      ))}

      {/* Badan */}
      <mesh position={[0, -0.45, 0]}>
        <sphereGeometry args={[0.36, 32, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Ekor */}
      <mesh position={[0.4, -0.4, -0.1]} rotation={[0, 0, -0.8]}>
        <capsuleGeometry args={[0.07, 0.35, 8, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
    </group>
  )
}

function Robot() {
  return (
    <group>
      {/* Kepala robot */}
      <mesh>
        <boxGeometry args={[0.85, 0.8, 0.55]} />
        <meshStandardMaterial color="#DCC7FF" roughness={0.4} />
      </mesh>

      {/* Layar wajah */}
      <mesh position={[0, 0, 0.29]}>
        <planeGeometry args={[0.65, 0.48]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Mata */}
      {[-0.16, 0.16].map((x) => (
        <mesh key={x} position={[x, 0.05, 0.31]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#8066A8" />
        </mesh>
      ))}

      {/* Antena */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.25]} />
        <meshStandardMaterial color="#B8E6D0" />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#FFF0B8" />
      </mesh>

      {/* Kaki */}
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} position={[x, -0.55, 0]}>
          <capsuleGeometry args={[0.09, 0.2, 8, 16]} />
          <meshStandardMaterial color="#B8E6D0" />
        </mesh>
      ))}
    </group>
  )
}

export default function Mascots({ type = 'mimi' }) {
  const characters = {
    mimi: <Doll color="#F8BBD0" accessory="#B8E6D0" />,
    piko: <Cat />,
    bubu: <Robot />,
  }

  return (
    <div className="mascot-3d">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 4, 5]} intensity={2} />

        <Float speed={2} rotationIntensity={0.15} floatIntensity={0.35}>
          {characters[type] || characters.mimi}
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}
