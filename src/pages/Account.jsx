import { Navigate, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/useAuth.js'
import { logOut } from '../services/auth.js'

function Account() {
  const { user, loading } = useAuth()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  if (loading) return <main className="auth-page"><p>Loading…</p></main>
  if (!user) return <Navigate to="/login" replace />

  async function handleLogOut() {
    setIsLoading(true)
    const { error: logoutError } = await logOut()
    if (logoutError) {
      setError(logoutError.message)
      setIsLoading(false)
      return
    }
    navigate('/login')
  }

  const fullName = user.user_metadata?.full_name || user.email
  return(
    <>
    <p>
      Your OurBlooms account
      </p>
      <h1>
        Welcome, {fullName}
      </h1>
    <p>
      {user.email}
    </p>
    {error && <p role="alert">{error}</p>}
    <button type="button" onClick={handleLogOut} disabled={isLoading}>{isLoading ? 'Logging out…' : 'Log out'}</button>
    </>
  )
}
export default Account