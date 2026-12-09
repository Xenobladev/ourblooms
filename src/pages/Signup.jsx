import styles from '../styles/Signup.module.css'
import {useState} from 'react'
import { Link } from "react-router"
import { supabase } from '/supabase/supabase.js'

function Signup () {
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const passwordsMatch = password === confirmPassword
    const canSubmit =
        fullName.trim() !== '' &&
        email.trim() !== '' &&
        password.length >= 6 &&
        passwordsMatch &&
        !loading

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')
        setErrorMessage('')

        if (!passwordsMatch) {
            setErrorMessage('Passwords do not match.')
            return
        }
        if (password.length < 6) {
            setErrorMessage('Password must be at least 6 characters.')
            return
        }

        setLoading(true)
        try {
            const { data, error: signUpError } = await supabase.auth.signUp({
                email: email.trim(),
                password,
            })

            if (signUpError) {
                setErrorMessage(signUpError.message)
                return
            }

            if (!data.session) {
                setErrorMessage('Account created. Confirm your email before signing in.')
                return
            }

            const { error: insertError } = await supabase.from('users').insert({
                id: data.user.id,
                full_name: fullName.trim(),
                email: email.trim(),
            })

            if (insertError) {
                setErrorMessage(`Account created, but saving your profile failed: ${insertError.message}`)
                return
            }

            setMessage(`Welcome, ${fullName.trim()}! Your account was created.`)
            setFullName('')
            setEmail('')
            setPhone('')
            setPassword('')
            setConfirmPassword('')
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : 'Unable to create account. Please try again.')
        } finally {
            setLoading(false)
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
                        <label htmlFor="phone">Phone</label>
                        <input className = {styles.signupinput} 
                            id="phone"
                            name = "Phone"
                            type="tel"
                            placeholder="123-456-7890"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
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
                            <button className = {styles.signupbutton} type = "submit" disabled = {!canSubmit}>
                                {loading ? 'Creating account…' : 'Sign Up'}
                            </button>
                        </div>
                        {errorMessage && <p className="error server-error">{errorMessage}</p>}
                        {message && <p role="status">{message}</p>}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Signup