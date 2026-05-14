import { useState } from 'react'
import Stopwatch from './components/Stopwatch'
import Timer from './components/Timer'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('stopwatch')

  return (
    <div className="app-wrapper">
      <div className="tab-navigation">
        <button
          className={`nav-btn ${activeTab === 'stopwatch' ? 'active' : ''}`}
          onClick={() => setActiveTab('stopwatch')}
        >
          <span className="nav-icon">⏱</span>
          Stopwatch
        </button>
        <button
          className={`nav-btn ${activeTab === 'timer' ? 'active' : ''}`}
          onClick={() => setActiveTab('timer')}
        >
          <span className="nav-icon">⏲</span>
          Timer
        </button>
      </div>

      <div className="content-container">
        {activeTab === 'stopwatch' && <Stopwatch />}
        {activeTab === 'timer' && <Timer />}
      </div>
    </div>
  )
}

export default App

