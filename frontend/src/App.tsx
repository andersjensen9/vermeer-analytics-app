import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './components/HomePage'
import EnginePerformance from './components/EnginePerformance'
import EquipmentUtilization from './components/EquipmentUtilization'
import MaintenanceManagement from './components/MaintenanceManagement'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const handleNavigate = (view: string) => {
    setCurrentView(view)
  }

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1 className="app-title">🟢 Vermeer Analytics</h1>
            <p className="app-subtitle">Fleet Telematics & Performance Intelligence</p>
          </div>
          {currentView !== 'home' && (
            <button className="home-button" onClick={() => handleNavigate('home')}>
              🏠 Home
            </button>
          )}
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
            <Route path="/engine" element={<EnginePerformance onNavigate={handleNavigate} />} />
            <Route path="/utilization" element={<EquipmentUtilization onNavigate={handleNavigate} />} />
            <Route path="/maintenance" element={<MaintenanceManagement onNavigate={handleNavigate} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>Vermeer Analytics Platform | Powered by Telematics Data</p>
        </footer>
      </div>
    </Router>
  )
}

export default App

