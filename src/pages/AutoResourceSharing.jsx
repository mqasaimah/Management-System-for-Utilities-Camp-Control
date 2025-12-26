import { useState } from 'react'
import Card from '../components/Card'
import { Settings, Play, Pause, TrendingUp, Users, Zap, Droplet, AlertCircle } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const AutoResourceSharing = () => {
  const [isAutoSharingEnabled, setIsAutoSharingEnabled] = useState(true)
  const [sharingMode, setSharingMode] = useState('balanced')

  const distributionData = [
    { name: 'Camp A', electricity: 45, water: 38, capacity: 100 },
    { name: 'Camp B', electricity: 52, water: 42, capacity: 100 },
    { name: 'Camp C', electricity: 38, water: 35, capacity: 100 },
    { name: 'Camp D', electricity: 61, water: 48, capacity: 100 },
    { name: 'Camp E', electricity: 43, water: 40, capacity: 100 },
  ]

  const sharingHistory = [
    { date: 'Mon', shared: 120, received: 80 },
    { date: 'Tue', shared: 150, received: 95 },
    { date: 'Wed', shared: 135, received: 110 },
    { date: 'Thu', shared: 180, received: 125 },
    { date: 'Fri', shared: 165, received: 140 },
    { date: 'Sat', shared: 145, received: 115 },
    { date: 'Sun', shared: 130, received: 100 },
  ]

  const resourceDistribution = [
    { name: 'Electricity', value: 65, color: '#4A9EFF' },
    { name: 'Water', value: 35, color: '#00D4FF' },
  ]

  const activeSharingRules = [
    {
      id: 1,
      name: 'Fair Distribution Rule',
      description: 'Distribute resources equally among camps when one exceeds 80% capacity',
      status: 'active',
      priority: 'high'
    },
    {
      id: 2,
      name: 'Emergency Sharing Rule',
      description: 'Auto-share resources when any camp drops below 10% capacity',
      status: 'active',
      priority: 'critical'
    },
    {
      id: 3,
      name: 'Peak Hours Rule',
      description: 'Redistribute during peak hours (6PM-10PM) to balance load',
      status: 'active',
      priority: 'medium'
    },
  ]

  const alerts = [
    {
      id: 1,
      type: 'warning',
      message: 'Camp D is exceeding capacity limit. Auto-sharing activated.',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'info',
      message: 'Resources successfully redistributed to Camp C',
      time: '5 hours ago'
    },
    {
      id: 3,
      type: 'success',
      message: 'All camps operating within optimal range',
      time: '1 day ago'
    },
  ]

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return '#FFA500'
      case 'info': return '#4A9EFF'
      case 'success': return '#00C853'
      default: return '#999'
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#ffffff', marginBottom: '8px' }}>
            Auto Resource Sharing System
          </h2>
          <p style={{ fontSize: '14px', color: '#999' }}>
            Intelligent resource distribution across refugee camps
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <select
            value={sharingMode}
            onChange={(e) => setSharingMode(e.target.value)}
            style={{
              backgroundColor: '#2a2a2a',
              border: '1px solid #333',
              borderRadius: '8px',
              padding: '10px 16px',
              color: '#ffffff',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            <option value="balanced">Balanced Mode</option>
            <option value="priority">Priority Mode</option>
            <option value="emergency">Emergency Mode</option>
          </select>
          <button
            onClick={() => setIsAutoSharingEnabled(!isAutoSharingEnabled)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: isAutoSharingEnabled ? '#4A9EFF' : '#555',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'background-color 0.3s'
            }}
          >
            {isAutoSharingEnabled ? (
              <>
                <Pause size={16} />
                Pause Sharing
              </>
            ) : (
              <>
                <Play size={16} />
                Start Sharing
              </>
            )}
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#4A9EFF20',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <TrendingUp size={24} color="#4A9EFF" />
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Total Shared</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }}>1,025 KWI</div>
            </div>
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#00D4FF20',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Droplet size={24} color="#00D4FF" />
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Water Shared</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }}>850 Gal</div>
            </div>
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#00C85320',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Users size={24} color="#00C853" />
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Camps Active</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }}>5</div>
            </div>
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#FFA50020',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Zap size={24} color="#FFA500" />
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Efficiency</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }}>87%</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Distribution Chart */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff' }}>
              Resource Distribution by Camp
            </h3>
            <select style={{
              backgroundColor: '#1a1a1a',
              border: '1px solid #333',
              borderRadius: '8px',
              padding: '8px 12px',
              color: '#ffffff',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={distributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
              <Area type="monotone" dataKey="electricity" stackId="1" stroke="#4A9EFF" fill="#4A9EFF" fillOpacity={0.6} />
              <Area type="monotone" dataKey="water" stackId="1" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Resource Distribution Pie Chart */}
        <Card>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '24px' }}>
            Resource Type Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={resourceDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {resourceDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Sharing History and Rules */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Sharing History */}
        <Card>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '24px' }}>
            Sharing History
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sharingHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
              <Line type="monotone" dataKey="shared" stroke="#4A9EFF" strokeWidth={2} name="Shared" />
              <Line type="monotone" dataKey="received" stroke="#00D4FF" strokeWidth={2} name="Received" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Active Rules */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff' }}>
              Active Sharing Rules
            </h3>
            <Settings size={20} color="#4A9EFF" style={{ cursor: 'pointer' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeSharingRules.map((rule) => (
              <div
                key={rule.id}
                style={{
                  padding: '16px',
                  backgroundColor: '#1a1a1a',
                  borderRadius: '8px',
                  border: '1px solid #333'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>
                    {rule.name}
                  </div>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: '600',
                    backgroundColor: rule.priority === 'critical' ? '#FF444420' : rule.priority === 'high' ? '#FFA50020' : '#4A9EFF20',
                    color: rule.priority === 'critical' ? '#FF4444' : rule.priority === 'high' ? '#FFA500' : '#4A9EFF'
                  }}>
                    {rule.priority.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>
                  {rule.description}
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  color: '#00C853'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#00C853'
                  }} />
                  Active
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
          <AlertCircle size={20} color="#FFA500" />
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff' }}>
            System Alerts
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {alerts.map((alert) => (
            <div
              key={alert.id}
              style={{
                padding: '16px',
                backgroundColor: '#1a1a1a',
                borderRadius: '8px',
                border: `1px solid ${getAlertColor(alert.type)}40`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: getAlertColor(alert.type)
                }} />
                <span style={{ fontSize: '14px', color: '#ffffff' }}>
                  {alert.message}
                </span>
              </div>
              <span style={{ fontSize: '12px', color: '#999' }}>
                {alert.time}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default AutoResourceSharing

