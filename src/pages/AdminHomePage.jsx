import { useState } from 'react'
import Card from '../components/Card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Plus } from 'lucide-react'

const AdminHomePage = () => {
  const [electricityEnabled, setElectricityEnabled] = useState(true)
  const [waterEnabled, setWaterEnabled] = useState(true)

  const usageData = [
    { time: '9:00', usage: 2.5 },
    { time: '10:00', usage: 3.2 },
    { time: '11:00', usage: 4.5 },
    { time: '12:00', usage: 3.8 },
    { time: '13:00', usage: 4.2 },
    { time: '14:00', usage: 3.5 },
    { time: '15:00', usage: 4.0 },
    { time: '16:00', usage: 3.7 },
    { time: '17:00', usage: 4.3 },
    { time: '18:00', usage: 3.9 },
  ]

  const rooms = ['My House', 'Kitchen Room', 'Bed Room', 'Movie Room', 'Game Room']

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Room Selection Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        {rooms.map((room, index) => (
          <button
            key={room}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: index === 0 ? '#4A9EFF' : '#2a2a2a',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: index === 0 ? '600' : '400',
              border: index === 0 ? 'none' : '1px solid #333'
            }}
          >
            {room}
          </button>
        ))}
        <button
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: '1px solid #333',
            backgroundColor: 'transparent',
            color: '#4A9EFF',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          + Add
        </button>
        <div style={{ marginLeft: 'auto' }}>
          <button
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#4A9EFF',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Plus size={16} />
            Add Device
          </button>
        </div>
      </div>

      {/* Top Cards Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
        {/* Electricity Consumption Card */}
        <Card style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>
              Electricity Consumption Today
            </h3>
            <label style={{ position: 'relative', display: 'inline-block', width: '48px', height: '24px' }}>
              <input
                type="checkbox"
                checked={electricityEnabled}
                onChange={(e) => setElectricityEnabled(e.target.checked)}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute',
                cursor: 'pointer',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: electricityEnabled ? '#4A9EFF' : '#555',
                borderRadius: '24px',
                transition: '0.3s'
              }}>
                <span style={{
                  position: 'absolute',
                  content: '""',
                  height: '18px',
                  width: '18px',
                  left: '3px',
                  bottom: '3px',
                  backgroundColor: '#ffffff',
                  borderRadius: '50%',
                  transition: '0.3s',
                  transform: electricityEnabled ? 'translateX(24px)' : 'translateX(0)'
                }} />
              </span>
            </label>
          </div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4A9EFF', marginBottom: '16px' }}>
            24.54 KWI
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#999', marginBottom: '8px' }}>
              <span>0 KWI</span>
              <span>50 KWI</span>
            </div>
            <div style={{
              width: '100%',
              height: '8px',
              backgroundColor: '#333',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${(24.54 / 50) * 100}%`,
                height: '100%',
                backgroundColor: '#4A9EFF',
                borderRadius: '4px',
                transition: 'width 0.3s'
              }} />
            </div>
          </div>
        </Card>

        {/* Water Usage Card */}
        <Card style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>
              Water Usage Today
            </h3>
            <label style={{ position: 'relative', display: 'inline-block', width: '48px', height: '24px' }}>
              <input
                type="checkbox"
                checked={waterEnabled}
                onChange={(e) => setWaterEnabled(e.target.checked)}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute',
                cursor: 'pointer',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: waterEnabled ? '#4A9EFF' : '#555',
                borderRadius: '24px',
                transition: '0.3s'
              }}>
                <span style={{
                  position: 'absolute',
                  content: '""',
                  height: '18px',
                  width: '18px',
                  left: '3px',
                  bottom: '3px',
                  backgroundColor: '#ffffff',
                  borderRadius: '50%',
                  transition: '0.3s',
                  transform: waterEnabled ? 'translateX(24px)' : 'translateX(0)'
                }} />
              </span>
            </label>
          </div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4A9EFF', marginBottom: '16px' }}>
            25.45 Gal
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#999', marginBottom: '8px' }}>
              <span>0 Gal</span>
              <span>50 Gal</span>
            </div>
            <div style={{
              width: '100%',
              height: '8px',
              backgroundColor: '#333',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${(25.45 / 50) * 100}%`,
                height: '100%',
                backgroundColor: '#4A9EFF',
                borderRadius: '4px',
                transition: 'width 0.3s'
              }} />
            </div>
          </div>
        </Card>

        {/* Balance Card */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>
              Balance
            </h3>
            <Plus size={20} color="#4A9EFF" style={{ cursor: 'pointer' }} />
          </div>
          {/* Credit Card */}
          <div style={{
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '180px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            {/* Decorative circles */}
            <div style={{
              position: 'absolute',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)',
              top: '-50px',
              right: '-50px'
            }} />
            <div style={{
              position: 'absolute',
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)',
              bottom: '-30px',
              left: '-30px'
            }} />
            
            {/* Card Content */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Chip */}
              <div style={{
                width: '40px',
                height: '32px',
                background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                borderRadius: '6px',
                marginBottom: '24px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
              }} />
              
              {/* Card Number */}
              <div style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#ffffff',
                letterSpacing: '3px',
                marginBottom: '32px',
                fontFamily: 'monospace'
              }}>
                ••••  ••••  ••••  ••••
              </div>
            </div>
            
            {/* Card Footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 1 }}>
              <div>
                <div style={{ fontSize: '11px', color: '#ffffff', opacity: 0.7, marginBottom: '6px', letterSpacing: '1px' }}>
                  CARDHOLDER NAME
                </div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', marginBottom: '4px' }}>
                  Marisa Lu
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11px', color: '#ffffff', opacity: 0.7, marginBottom: '6px', letterSpacing: '1px' }}>
                  VALID THRU
                </div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>
                  06/24
                </div>
              </div>
            </div>
            
            {/* VISA Logo */}
            <div style={{
              position: 'absolute',
              top: '20px',
              right: '24px',
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#ffffff',
              letterSpacing: '2px',
              zIndex: 1
            }}>
              VISA
            </div>
          </div>
          
          {/* Card Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
              <span style={{ color: '#999' }}>Card number:</span>
              <span style={{ color: '#ffffff', fontFamily: 'monospace', letterSpacing: '1px' }}>****</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
              <span style={{ color: '#999' }}>Balance:</span>
              <span style={{ color: '#4A9EFF', fontWeight: '600', fontSize: '16px' }}>$28.678</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
              <span style={{ color: '#999' }}>Currency:</span>
              <span style={{ color: '#ffffff' }}>USD</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
              <span style={{ color: '#999' }}>Status card:</span>
              <span style={{ color: '#4A9EFF', fontWeight: '500' }}>06/24 (Active)</span>
            </div>
          </div>
          
          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', fontSize: '14px', color: '#999', paddingTop: '12px', borderTop: '1px solid #333' }}>
            <span style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: '4px', transition: 'background-color 0.2s' }}>&lt;</span>
            <span style={{ color: '#ffffff' }}>1 of 4</span>
            <span style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: '4px', transition: 'background-color 0.2s' }}>&gt;</span>
          </div>
        </Card>
      </div>

      {/* Bottom Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Usage Status Chart */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <div style={{ fontSize: '14px', color: '#999', marginBottom: '8px' }}>
                Total spend 34.02Kwh
              </div>
              <div style={{ fontSize: '14px', color: '#999' }}>
                Total hours 32h
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <select style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333',
                borderRadius: '8px',
                padding: '8px 12px',
                color: '#ffffff',
                fontSize: '14px',
                cursor: 'pointer'
              }}>
                <option>Today</option>
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
              <Bar dataKey="usage" fill="#4A9EFF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Notifications */}
        <Card>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '24px' }}>
            Notifications
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              padding: '16px',
              backgroundColor: '#1a1a1a',
              borderRadius: '8px',
              border: '1px solid #333'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '500' }}>
                  Water Usage Alert
                </span>
                <span style={{ fontSize: '14px', color: '#4A9EFF', fontWeight: '600' }}>70%</span>
              </div>
              <div style={{
                width: '100%',
                height: '4px',
                backgroundColor: '#333',
                borderRadius: '2px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: '70%',
                  height: '100%',
                  backgroundColor: '#4A9EFF',
                  borderRadius: '2px'
                }} />
              </div>
            </div>
            <div style={{
              padding: '16px',
              backgroundColor: '#1a1a1a',
              borderRadius: '8px',
              border: '1px solid #333'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '500' }}>
                  System Update
                </span>
                <span style={{ fontSize: '14px', color: '#4A9EFF', fontWeight: '600' }}>11/12</span>
              </div>
              <div style={{
                width: '100%',
                height: '4px',
                backgroundColor: '#333',
                borderRadius: '2px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${(11/12) * 100}%`,
                  height: '100%',
                  backgroundColor: '#4A9EFF',
                  borderRadius: '2px'
                }} />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default AdminHomePage

