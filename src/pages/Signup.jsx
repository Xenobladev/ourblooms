import styles from '../styles/Signup.module.css'
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { signUp } from '../services/auth.js'
import { useAuth } from '../context/useAuth.js'

function Signup() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const passwordsMatch = password === confirmPassword
  if (loading) return <main className="auth-page auth-page-with-background"><p>Loading…</p></main>
  if (user) return <Navigate to="/account" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) return setMessage('Please fill in every field.')
    if (!email.includes('@')) return setMessage('Enter a valid email address.')
    if (password.length < 8) return setMessage('Password must be at least 8 characters.')
    if (password !== confirmPassword) return setMessage('Passwords do not match.')
    setIsLoading(true)
    try {
      const { error } = await signUp(fullName.trim(), email.trim(), password)
      if (error) setMessage(error.message)
      else navigate('/account')
    } catch {
      setMessage('We could not create your account. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

    return(
        <div className = {styles.bg}>
            <div className = {styles.centered}>
                <div className = {styles.signupcard}>
                    <form className = {styles.signupform} onSubmit={handleSubmit}>
                        <h1 className = {styles.heading1}>Sign up</h1>
                        <label htmlFor="fullName">Full Name</label>
                        <input className = {styles.signupinput} 
                            id="fullName"
                            name = "fullName"
                            type="text"
                            placeholder="Your name"
                            value={fullName}
                            onChange={(event) => setFullName(event.target.value)}
                        />
                        <label htmlFor="email">Email</label>
                        <input className = {styles.signupinput} 
                            id="email"
                            name = "Email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                        <label htmlFor="password">Password</label>
                        <input className = {styles.signupinput} 
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input className = {styles.signupinput}
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                        />

                        {confirmPassword !== '' && !passwordsMatch && (
                            <p className="error">Passwords do not match.</p>
                        )}

                        <div className = {styles.stuff}>
                            <Link to="/login">Already have an account? Login</Link>
                            <button className = {styles.signupbutton} type="submit" disabled={isLoading}>
                                {isLoading ? 'Creating account…' : 'Sign Up'}
                            </button>
                        </div>
                        {message && <p className="error server-error" role="alert">{message}</p>}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Signup