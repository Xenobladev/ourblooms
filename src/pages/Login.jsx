import styles from '../styles/Login.module.css'
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { logIn } from '../services/auth.js'
import { useAuth } from '../context/useAuth.js'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  if (loading) return <main><p>Loading…</p></main>
  if (user) return <Navigate to="/account" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setIsLoading(true)
    try {
      const { error } = await logIn(email.trim(), password)
      if (error) setMessage('Incorrect email or password.')
      else navigate('/account')
    } catch {
      setMessage('Incorrect email or password.')
    } finally {
      setIsLoading(false)
    }
  }

    return(
        <div className = {styles.bg}>
            <div className = {styles.centered}>
                <div className = {styles.forgotpasswordcard}>
                    <form className = {styles.forgotpasswordform} onSubmit = {handleSubmit}>
                        <h1 className = {styles.heading1}>Login</h1>
                        <label htmlFor="email">Email</label>
                        <input className = {styles.forgotpasswordinput} 
                            id="email"
                            name = "Email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                        <label htmlFor="password">Password</label>
                        <input className = {styles.forgotpasswordinput} 
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                        <div className = {styles.stuff}>
                            <Link to="/forgot-password">Forgot your password?</Link>
                            <Link to="/signup">Don't have an account? Sign up</Link>
                            <button className= {styles.forgotpasswordbutton} type="submit" disabled={isLoading}>{isLoading ? 'Logging in…' : 'Log in'}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
        
    )
}

export default Login