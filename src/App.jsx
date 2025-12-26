import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import AdminHomePage from './pages/AdminHomePage'
import UsersList from './pages/UsersList'
import AutoResourceSharing from './pages/AutoResourceSharing'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<AdminHomePage />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/resource-sharing" element={<AutoResourceSharing />} />
      </Routes>
    </Layout>
  )
}

export default App

