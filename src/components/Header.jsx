import { useLocation } from 'react-router-dom'
import { Search, Bell, HelpCircle, ChevronDown } from 'lucide-react'

const Header = () => {
  const location = useLocation()
  
  const getPageTitle = () => {
    if (location.pathname === '/') return 'Dashboard'
    if (location.pathname === '/users') return 'Users List'
    if (location.pathname === '/resource-sharing') return 'Auto Resource Sharing System'
    return 'Dashboard'
  }

  return (
    <header style={{
      backgroundColor: '#2a2a2a',
      padding: '20px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid #333'
    }}>
      <h1 style={{ fontSize: '24px', fontWeight: '600', color: '#ffffff' }}>
        {getPageTitle()}
      </h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flex: 1, justifyContent: 'center' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: '#1a1a1a',
          padding: '10px 16px',
          borderRadius: '8px',
          width: '400px',
          border: '1px solid #333'
        }}>
          <Search size={20} color="#666" />
          <input
            type="text"
            placeholder="Search type of keywords"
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
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <HelpCircle size={20} color="#cccccc" style={{ cursor: 'pointer' }} />
        <Bell size={20} color="#cccccc" style={{ cursor: 'pointer' }} />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          padding: '6px 12px',
          borderRadius: '8px',
          backgroundColor: '#1a1a1a'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: '#4A9EFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 'bold'
          }}>
            A
          </div>
          <span style={{ color: '#ffffff' }}>Admin</span>
          <ChevronDown size={16} color="#cccccc" />
        </div>
      </div>
    </header>
  )
}

export default Header

