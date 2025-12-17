import React, { useState } from 'react'
import HumanModel3D from './components/HumanModel3D'
import MuscleSidebar from './components/MuscleSidebar'
import type { MuscleData } from './components/HumanModel3D'
import { Toaster } from 'sonner'

function App() {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleData | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleMuscleClick = (muscle: MuscleData) => {
    setSelectedMuscle(muscle)
    setSidebarOpen(true)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setSelectedMuscle(null)
  }

  return (
    <div className="App">
      <div className="relative w-full h-screen overflow-hidden">
        <HumanModel3D 
          onMuscleClick={handleMuscleClick}
          selectedMuscle={selectedMuscle}
        />
        
        {sidebarOpen && (
          <MuscleSidebar
            muscle={selectedMuscle}
            onClose={handleCloseSidebar}
          />
        )}
      </div>
      <Toaster position="top-right" />
    </div>
  )
}

export default App