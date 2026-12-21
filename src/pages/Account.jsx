import styles from '../styles/Account.module.css'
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
    <div className = {styles.bg}>
      <div className = {styles.centered}>
        <div className = {styles.accountcard}>
            <h1 className = "display1">
              Your OurBlooms account
            </h1>
              <h3 className = {styles.heading3}>
                Welcome, {fullName}
              </h3>
            <p className = "caption1">
              Email: {user.email}
            </p>
            {error && <p role="alert">{error}</p>}
            <button className= {styles.accountbutton} type="button" onClick={handleLogOut} disabled={isLoading}>{isLoading ? 'Logging out…' : 'Log out'}</button>
          </div>
        </div>
    </div>
    </>
  )
}
export default Account