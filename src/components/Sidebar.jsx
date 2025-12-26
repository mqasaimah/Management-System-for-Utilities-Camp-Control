import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Clock, Bookmark, Download, HelpCircle, Settings, Box } from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()
  
  const menuItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/users', label: 'Users List', icon: Clock },
    { path: '/resource-sharing', label: 'Resource Sharing', icon: Bookmark },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div style={{
      width: '240px',
      backgroundColor: '#2a2a2a',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      borderRight: '1px solid #333'
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <Box size={24} color="#4A9EFF" />
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#ffffff' }}>Utilix</span>
      </div>

      {/* Navigation Items */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)
          
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                color: active ? '#4A9EFF' : '#cccccc',
                backgroundColor: active ? '#1e3a5f' : 'transparent',
                borderLeft: active ? '3px solid #4A9EFF' : '3px solid transparent',
                transition: 'all 0.2s'
              }}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Additional Menu Items */}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          borderRadius: '8px',
          color: '#cccccc',
          cursor: 'pointer'
        }}>
          <Download size={20} />
          <span>Downloaded</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          borderRadius: '8px',
          color: '#cccccc',
          cursor: 'pointer'
        }}>
          <HelpCircle size={20} />
          <span>Support</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          borderRadius: '8px',
          color: '#cccccc',
          cursor: 'pointer'
        }}>
          <Settings size={20} />
          <span>Setting</span>
        </div>
      </div>
    </div>
  )
}

export default Sidebar

