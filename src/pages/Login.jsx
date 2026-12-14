import styles from '../styles/Login.module.css'
import {useState} from 'react'
import { Link } from "react-router"

import { supabase } from '/supabase/supabase.js'

function Login () {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const canSubmit =
        email.trim() !== '' &&
        password.length >= 6
        const [message, setMessage] = useState('')
        const [isLoading, setIsLoading] = useState(false)
        const { user, loading } = useAuth()
        const navigate = useNavigate()
        if (loading) return <main className=""><p>Loading…</p></main>
        if (user) return <Link to="/account" replace />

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
                <div className = {styles.logincard}>
                    <form className = {styles.loginform}>
                        <h1 className = {styles.heading1}>Login</h1>
                        <label htmlFor="email">Email</label>
                        <input className = {styles.logininput} 
                            id="email"
                            name = "Email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                        <label htmlFor="password">Password</label>
                        <input className = {styles.logininput} 
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                        <div className = {styles.stuff}>
                            <Link to="/forgotpassword">Forgot your password?</Link>
                            <Link to="/signup">Don't have an account? Sign up</Link>
                            <button className= {styles.loginbutton} type="submit" disabled={isLoading}>{isLoading ? 'Logging in…' : 'Log in'}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
        
    )
}

export default Login