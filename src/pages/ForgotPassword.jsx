import styles from '../styles/ForgotPassword.module.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { sendPasswordReset } from '../services/auth.js'

const neutralMessage = 'If an account exists for that email, we sent a reset link.'

function ForgotPassword (){
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setIsLoading(true)
        try {
        await sendPasswordReset(email.trim())
        } catch {
        // Keep the response the same so the page does not reveal which emails are registered.
        } finally {
        setMessage(neutralMessage)
        setIsLoading(false)
        }
    }

    return(
        <>
        <div className={styles.bg}>
            <div className={styles.centered}>
                <div className={styles.forgotpasswordcard}>
                    <form className = {styles.forgotpasswordcard} onSubmit={handleSubmit}>
                        <label htmlFor="forgot-email">Email</label><input id="forgot-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                        {message && <p className="auth-message auth-success" role="status">{message}</p>}
                        <button className= {styles.forgotpasswordbutton} type="submit" disabled={isLoading}>{isLoading ? 'Sending link…' : 'Send reset link'}</button>
                        <p><Link to="/login">Back to log in</Link></p>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}

export default ForgotPassword