import { useState } from 'react'
import Card from '../components/Card'
import { Search, Filter, MoreVertical, Edit, Trash2, Eye } from 'lucide-react'

const UsersList = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  // Sample user data
  const [users] = useState([
    {
      id: 1,
      name: 'Ahmed Hassan',
      campId: 'CAMP-001',
      familySize: 5,
      electricityUsage: '24.54 KWI',
      waterUsage: '25.45 Gal',
      balance: '$28.67',
      status: 'active',
      lastActive: '2 hours ago'
    },
    {
      id: 2,
      name: 'Fatima Al-Mahmoud',
      campId: 'CAMP-002',
      familySize: 3,
      electricityUsage: '18.32 KWI',
      waterUsage: '19.20 Gal',
      balance: '$45.23',
      status: 'active',
      lastActive: '5 hours ago'
    },
    {
      id: 3,
      name: 'Mohammed Ibrahim',
      campId: 'CAMP-003',
      familySize: 7,
      electricityUsage: '32.15 KWI',
      waterUsage: '35.80 Gal',
      balance: '$12.50',
      status: 'warning',
      lastActive: '1 day ago'
    },
    {
      id: 4,
      name: 'Aisha Abdullah',
      campId: 'CAMP-004',
      familySize: 4,
      electricityUsage: '15.67 KWI',
      waterUsage: '16.90 Gal',
      balance: '$67.89',
      status: 'active',
      lastActive: '30 minutes ago'
    },
    {
      id: 5,
      name: 'Omar Khaled',
      campId: 'CAMP-005',
      familySize: 6,
      electricityUsage: '28.90 KWI',
      waterUsage: '30.15 Gal',
      balance: '$5.20',
      status: 'critical',
      lastActive: '3 hours ago'
    },
    {
      id: 6,
      name: 'Layla Mohammed',
      campId: 'CAMP-006',
      familySize: 2,
      electricityUsage: '12.45 KWI',
      waterUsage: '13.20 Gal',
      balance: '$89.45',
      status: 'active',
      lastActive: '1 hour ago'
    }
  ])

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.campId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || user.status === selectedFilter
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#4A9EFF'
      case 'warning': return '#FFA500'
      case 'critical': return '#FF4444'
      default: return '#999'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Active'
      case 'warning': return 'Low Balance'
      case 'critical': return 'Critical'
      default: return status
    }
  }

  const totalUsers = users.length
  const activeUsers = users.filter(u => u.status === 'active').length
  const warningUsers = users.filter(u => u.status === 'warning').length
  const criticalUsers = users.filter(u => u.status === 'critical').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Statistics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        <Card>
          <div style={{ fontSize: '14px', color: '#999', marginBottom: '8px' }}>Total Users</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ffffff' }}>{totalUsers}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '14px', color: '#999', marginBottom: '8px' }}>Active</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4A9EFF' }}>{activeUsers}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '14px', color: '#999', marginBottom: '8px' }}>Low Balance</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#FFA500' }}>{warningUsers}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '14px', color: '#999', marginBottom: '8px' }}>Critical</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#FF4444' }}>{criticalUsers}</div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#ffffff' }}>Users Management</h2>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#1a1a1a',
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid #333',
              width: '300px'
            }}>
              <Search size={18} color="#666" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  flex: 1,
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
              />
            </div>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333',
                borderRadius: '8px',
                padding: '8px 12px',
                color: '#ffffff',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="warning">Low Balance</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #333' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Name
                </th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Camp ID
                </th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Family Size
                </th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Electricity
                </th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Water
                </th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Balance
                </th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Status
                </th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Last Active
                </th>
                <th style={{ padding: '12px', textAlign: 'center', color: '#999', fontSize: '14px', fontWeight: '500' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid #333', transition: 'background-color 0.2s' }}>
                  <td style={{ padding: '16px 12px', color: '#ffffff', fontSize: '14px' }}>
                    {user.name}
                  </td>
                  <td style={{ padding: '16px 12px', color: '#999', fontSize: '14px' }}>
                    {user.campId}
                  </td>
                  <td style={{ padding: '16px 12px', color: '#ffffff', fontSize: '14px' }}>
                    {user.familySize} members
                  </td>
                  <td style={{ padding: '16px 12px', color: '#4A9EFF', fontSize: '14px', fontWeight: '500' }}>
                    {user.electricityUsage}
                  </td>
                  <td style={{ padding: '16px 12px', color: '#4A9EFF', fontSize: '14px', fontWeight: '500' }}>
                    {user.waterUsage}
                  </td>
                  <td style={{ padding: '16px 12px', color: '#ffffff', fontSize: '14px', fontWeight: '500' }}>
                    {user.balance}
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: `${getStatusColor(user.status)}20`,
                      color: getStatusColor(user.status),
                      border: `1px solid ${getStatusColor(user.status)}`
                    }}>
                      {getStatusLabel(user.status)}
                    </span>
                  </td>
                  <td style={{ padding: '16px 12px', color: '#999', fontSize: '14px' }}>
                    {user.lastActive}
                  </td>
                  <td style={{ padding: '16px 12px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                      <button
                        style={{
                          padding: '6px',
                          backgroundColor: 'transparent',
                          border: 'none',
                          color: '#4A9EFF',
                          cursor: 'pointer',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        style={{
                          padding: '6px',
                          backgroundColor: 'transparent',
                          border: 'none',
                          color: '#FFA500',
                          cursor: 'pointer',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        style={{
                          padding: '6px',
                          backgroundColor: 'transparent',
                          border: 'none',
                          color: '#FF4444',
                          cursor: 'pointer',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            No users found matching your search criteria.
          </div>
        )}
      </Card>
    </div>
  )
}

export default UsersList

