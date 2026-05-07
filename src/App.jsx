import React, { useState } from 'react';
import { LayoutDashboard } from 'lucide-react';
import './App.css';
import { planningData } from './data/planningData';
import ExpandableCard from './components/ExpandableCard';

function App() {
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard', 'graph', 'timeline'
  const [selectedTeam, setSelectedTeam] = useState('all');

  const filteredTeams = selectedTeam === 'all' 
    ? Object.keys(planningData) 
    : [selectedTeam];

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '10px', 
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 16px rgba(59, 130, 246, 0.4)'
          }}>
            <LayoutDashboard size={24} color="white" />
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>SprintViz</h1>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            className={`team-btn active`}
            onClick={() => setActiveView('dashboard')}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
        </nav>

        <div className="team-selector">
          <h3 style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '16px' }}>Teams</h3>
          <button 
            className={`team-btn ${selectedTeam === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedTeam('all')}
          >
            <div className="team-indicator" style={{ background: '#94a3b8' }}></div> All Teams
          </button>
          {Object.keys(planningData).map(key => (
            <button 
              key={key}
              className={`team-btn ${selectedTeam === key ? 'active' : ''}`}
              onClick={() => setSelectedTeam(key)}
            >
              <div className="team-indicator" style={{ background: planningData[key].color }}></div> 
              {planningData[key].name}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <header className="header">
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 800, margin: 0 }}>
              Project Overview
            </h2>
            <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
              Visualizing {selectedTeam === 'all' ? 'all project' : planningData[selectedTeam].name} milestones.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ display: 'flex', WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)' }}>
                {/* Visual user avatars for premium feel */}
                {[1,2,3,4].map(i => (
                    <div key={i} style={{ 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '50%', 
                        border: '2px solid #0f172a',
                        background: `hsl(${i * 60}, 70%, 50%)`,
                        marginLeft: i === 1 ? 0 : '-12px'
                    }}></div>
                ))}
            </div>
            <button style={{ 
                background: '#3b82f6', 
                color: 'white', 
                border: 'none', 
                padding: '10px 20px', 
                borderRadius: '10px', 
                fontWeight: 700, 
                fontSize: '13px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
            }}>Share Report</button>
          </div>
        </header>

        <div className="content-area">
          {activeView === 'dashboard' && (
            <>
              {filteredTeams.map(teamKey => {
                const team = planningData[teamKey];
                return (
                  <div key={teamKey}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                        <div style={{ width: '4px', height: '32px', background: team.color, borderRadius: '2px' }}></div>
                        <h2 className="section-title" style={{ margin: 0 }}>{team.name} Planning</h2>
                    </div>
                    {team.sections.map(section => (
                      <div key={section.title} style={{ marginBottom: '48px' }}>
                        <h3 style={{ fontSize: '14px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '24px', letterSpacing: '0.05em' }}>
                            {section.title}
                        </h3>
                        <div className="cards-grid">
                          {section.tasks.map(task => (
                            <ExpandableCard key={task.id} task={task} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
