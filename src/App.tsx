import { useState } from 'react'
import PWABadge from './PWABadge.tsx'
import './App.css'

function App() {
  const [teamCount, setTeamCount] = useState(0)
  const [oppCount, setOppCount] = useState(0)
  const [teamName, setTeamName] = useState('Team')
  const [oppName, setOppName] = useState('Opponent')

  const handleTeamClick = () => {
    setTeamCount((count) => count + 1)
  }

  const handleOppClick = () => {
    setOppCount((count) => count + 1)
  }

  return (
    <>
      <div className="split">
        <div className="card">
          <input type="text" placeholder="Team Name" value={teamName} onChange={(e) => setTeamName(e.target.value)} />
          <button className="team-button" onClick={handleTeamClick} onTouchStart={handleTeamClick}>
            <span className="count">{teamCount}</span>
          </button>
        </div>
        <div className="card">
          <input type="text" placeholder="Opponent Name" value={oppName} onChange={(e) => setOppName(e.target.value)} />
          <button className="opp-button" onClick={handleOppClick} onTouchStart={handleOppClick}>
            <span className="count">{oppCount}</span>
          </button>
        </div>
      </div>
      <PWABadge />
    </>
  )
}

export default App
