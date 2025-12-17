import React, { useRef, useState, Suspense, useEffect } from 'react'
import { Canvas, useFrame, ThreeElements } from '@react-three/fiber'
import { OrbitControls, Text, Box, Sphere } from '@react-three/drei'
import * as THREE from 'three'
import { apiService } from '../services/api'
import { Muscle } from '../types'

interface MuscleData {
  id: string
  name_en: string
  name_zh: string
  position_3d?: {
    x: number
    y: number
    z: number
  }
  mesh_data?: {
    type: string
    radius?: number
  }
  category: 'upper_body' | 'lower_body' | 'core' | 'neck'
}

interface MusclePartProps {
  muscle: MuscleData
  onMuscleClick: (muscle: MuscleData) => void
  isSelected: boolean
  color: string
}

const MusclePart: React.FC<MusclePartProps> = ({ muscle, onMuscleClick, isSelected }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
      if (hovered || isSelected) {
        meshRef.current.scale.setScalar(1.1)
      } else {
        meshRef.current.scale.setScalar(1)
      }
    }
  })

  const handleClick = () => {
    onMuscleClick(muscle)
  }

  return (
    <group position={[muscle.position_3d?.x || 0, muscle.position_3d?.y || 0, muscle.position_3d?.z || 0]}>
      <Sphere
        ref={meshRef}
        args={[muscle.mesh_data?.radius || 0.5, 16, 16]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={isSelected ? '#ff6b6b' : hovered ? '#4ecdc4' : '#ff6b6b'}
          transparent
          opacity={0.8}
        />
      </Sphere>
      <Text
        position={[0, (muscle.mesh_data?.radius || 0.5) + 0.3, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {muscle.name_en}
      </Text>
    </group>
  )
}

interface HumanModel3DProps {
  onMuscleClick: (muscle: MuscleData) => void
  selectedMuscle: MuscleData | null
}

const muscleData: MuscleData[] = [
  {
    id: '1',
    name_en: 'Biceps',
    name_zh: '肱二头肌',
    position_3d: { x: -1.5, y: 1, z: 0 },
    // color: '#ff6b6b',
    category: 'upper_body'
  },
  {
    id: '2',
    name_en: 'Quadriceps',
    name_zh: '股四头肌',
    position_3d: { x: -0.5, y: -2, z: 0 },
    // color: '#4ecdc4',
    category: 'lower_body'
  },
  {
    id: '3',
    name_en: 'Pectoralis Major',
    name_zh: '胸大肌',
    position_3d: { x: 0, y: 1.5, z: 0 },
    // color: '#45b7d1',
    category: 'upper_body'
  },
  {
    id: '4',
    name_en: 'Deltoids', 
    name_zh: '三角肌',
    position_3d: { x: -2, y: 1.2, z: 0 }, 
    // color: '#f9ca24',
    category: 'upper_body'
  },
  {
    id: '5',
    name_en: 'Abdominals',
    name_zh: '腹肌',
    position_3d: { x: 0, y: 0.5, z: 0 },
    // color: '#6c5ce7',
    category: 'core'
  },
  {
    id: '6',
    name_en: 'Trapezius',
    name_zh: '斜方肌',
    position_3d: { x: 0, y: 2, z: -0.5 }, 
    // color: '#a29bfe',
    category: 'neck'
  },
  {
    id: '7',
    name_en: 'Glutes',
    name_zh: '臀肌',
    position_3d: { x: 0, y: -1, z: 0 }, 
    // color: '#fd79a8',
    category: 'lower_body'
  },
  {
    id: '8',
    name_en: 'Hamstrings',
    name_zh: '腘绳肌',
    position_3d: { x: 0.5, y: -2.5, z: 0 }, 
    // color: '#fdcb6e',
    category: 'lower_body'
  }
]

const HumanModel3D: React.FC<HumanModel3DProps> = ({ onMuscleClick, selectedMuscle }) => {
  const [muscles, setMuscles] = useState<MuscleData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMuscles = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await apiService.getMuscles()
        
        // Transform API muscle data to match the component interface
        const transformedMuscles: MuscleData[] = response.data.map((muscle: Muscle) => ({
          id: muscle.id,
          name_en: muscle.name_en,
          name_zh: muscle.name_zh,
          position_3d: muscle.position_3d || { x: 0, y: 0, z: 0 },
          mesh_data: muscle.mesh_data || { type: 'sphere', radius: 0.5 },
          category: muscle.category as 'upper_body' | 'lower_body' | 'core' | 'neck'
        }))
        
        setMuscles(transformedMuscles)
      } catch (err) {
        console.error('Error fetching muscles:', err)
        setError('Failed to load muscle data')
        // Fallback to mock data if API fails
        setMuscles(muscleData)
      } finally {
        setLoading(false)
      }
    }

    fetchMuscles()
  }, [])

  if (loading) {
    return (
      <div className="w-full h-full min-h-screen bg-gradient-to-b from-slate-900 to-slate-700 flex items-center justify-center">
        <div className="text-white text-xl">Loading muscle data...</div>
      </div>
    )
  }

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-b from-slate-900 to-slate-700">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ height: '100vh' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {/* Human body outline */}
        <Box args={[0.8, 4, 0.4]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#2d3748" transparent opacity={0.3} />
        </Box>
        
        {/* Head */}
        <Sphere args={[0.4, 16, 16]} position={[0, 2.5, 0]}>
          <meshStandardMaterial color="#4a5568" transparent opacity={0.4} />
        </Sphere>
        
        {/* Arms */}
        <Box args={[0.2, 1.5, 0.2]} position={[-1.2, 1, 0]}>
          <meshStandardMaterial color="#4a5568" transparent opacity={0.3} />
        </Box>
        <Box args={[0.2, 1.5, 0.2]} position={[1.2, 1, 0]}>
          <meshStandardMaterial color="#4a5568" transparent opacity={0.3} />
        </Box>
        
        {/* Legs */}
        <Box args={[0.25, 2, 0.25]} position={[-0.3, -2.5, 0]}>
          <meshStandardMaterial color="#4a5568" transparent opacity={0.3} />
        </Box>
        <Box args={[0.25, 2, 0.25]} position={[0.3, -2.5, 0]}>
          <meshStandardMaterial color="#4a5568" transparent opacity={0.3} />
        </Box>
        
        {/* Muscle groups */}
        {muscles.map((muscle) => (
          <MusclePart
            key={muscle.id}
            muscle={muscle}
            onMuscleClick={onMuscleClick}
            isSelected={selectedMuscle?.id === muscle.id}
            color={muscle.category === 'upper_body' ? '#ff6b6b' : 
                   muscle.category === 'lower_body' ? '#4ecdc4' :
                   muscle.category === 'core' ? '#6c5ce7' : '#a29bfe'}
          />
        ))}
        
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={15}
        />
      </Canvas>
      
      {/* Instructions */}
      <div className="absolute top-4 left-4 bg-black/50 text-white p-4 rounded-lg max-w-sm">
        <h3 className="text-lg font-semibold mb-2">MuscleGram 3D</h3>
        <p className="text-sm mb-2">Click on muscle groups to explore:</p>
        <ul className="text-xs space-y-1">
          <li>• Click muscles for details</li>
          <li>• Drag to rotate the model</li>
          <li>• Scroll to zoom in/out</li>
          <li>• View names in English & Chinese</li>
        </ul>
      </div>
    </div>
  )
}

export default HumanModel3D
export type { MuscleData }