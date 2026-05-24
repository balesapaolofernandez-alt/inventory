import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Login from './Login/Login.jsx'
import ForgotPassword from './ForgotPassword/ForgotPassword.jsx'

const App = () => {
  const [page, setPage] = useState(() => {
    const hash = window.location.hash.replace('#', '')
    return hash === 'forgot-password' ? 'forgot-password' : 'login'
  })

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      setPage(hash === 'forgot-password' ? 'forgot-password' : 'login')
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return page === 'forgot-password' ? <ForgotPassword /> : <Login />
}

export default App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
