import React, { useState, useEffect } from 'react'
import { Activity, Server, Smartphone, Cpu, Wifi, Database } from 'lucide-react'
import { format } from 'date-fns'

function App() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="dashboard-container">
      {/* Left Column - Main View */}
      <div className="flex flex-col gap-6">
        <header className="glass-panel p-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Activity className="text-cyan-400" />
              Vibe Command Center
            </h1>
            <p className="text-sm text-slate-400 mt-2">Dual-Engine Agentic Architecture Active</p>
          </div>
          <div className="text-right">
            <div className="text-4xl">{format(time, 'HH:mm:ss')}</div>
            <div className="text-sm text-slate-400">{format(time, 'MMM dd, yyyy')}</div>
          </div>
        </header>

        <div className="glass-panel p-6 flex-grow">
          <h2 className="text-sm font-bold text-slate-400 mb-6 uppercase tracking-wider">Active Workspace</h2>
          
          <div className="glass-card p-6 mb-4 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-slate-700/50 pb-4">
              <div className="flex items-center gap-3">
                <Server className="text-emerald-400" size={24} />
                <div>
                  <div className="font-bold">Windows Host (Antigravity)</div>
                  <div className="text-xs text-slate-400">c:/Users/.../vibe-dashboard</div>
                </div>
              </div>
              <div className="text-xs bg-emerald-400/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-400/20">
                Primary
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center mt-2">
              <div>
                <div className="text-xs text-slate-400 mb-1">CPU Load</div>
                <div className="font-medium text-cyan-400">12%</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Memory</div>
                <div className="font-medium text-cyan-400">16.4 GB</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Tasks</div>
                <div className="font-medium text-cyan-400">Active</div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 opacity-70">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Smartphone className="text-slate-400" size={24} />
                <div>
                  <div className="font-bold text-slate-300">Remote Node (OpenClaw)</div>
                  <div className="text-xs text-slate-500">Offline / Standby</div>
                </div>
              </div>
              <div className="status-dot idle"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - System Stats */}
      <div className="glass-panel p-6 flex flex-col gap-6">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Telemetry</h2>
        
        <div className="flex flex-col gap-4">
          <StatRow icon={<Cpu size={18} />} label="Agent Pipeline" value="Idle" />
          <StatRow icon={<Database size={18} />} label="Local Artifacts" value="3 Files" />
          <StatRow icon={<Wifi size={18} />} label="Network Ping" value="12ms" />
        </div>

        <div className="mt-auto">
          <div className="text-xs text-slate-400 mb-2 flex justify-between">
            <span>Vite Dev Server</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="status-dot active w-2 h-2"></span> Online
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mb-1">
            <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-1.5 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between p-3 glass-card bg-opacity-20">
      <div className="flex items-center gap-3 text-sm text-slate-300">
        <span className="text-cyan-400">{icon}</span>
        {label}
      </div>
      <div className="text-sm font-bold">{value}</div>
    </div>
  )
}

export default App
