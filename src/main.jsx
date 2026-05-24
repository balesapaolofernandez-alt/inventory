import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Login from './Login/Login.jsx'
import ForgotPassword from './ForgotPassword/ForgotPassword.jsx'
import SignUp from './SignUp/SignUp.jsx'

const App = () => {

  const getPageFromHash = () => {
    const hash = window.location.hash.replace('#', '')

    if (hash === '/forgot-password') return 'forgot-password'
    if (hash === '/signup') return 'signup'

    return 'login'
  }

  const [page, setPage] = useState(getPageFromHash())

  useEffect(() => {

    const handleHashChange = () => {
      setPage(getPageFromHash())
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }

  }, [])

  if (page === 'forgot-password') return <ForgotPassword />
  if (page === 'signup') return <SignUp />

  return <Login />
}
export default App
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)