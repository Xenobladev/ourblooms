import styles from '../styles/ForgotPassword.module.css'

function ForgotPassword () {
    return(
        <>
            <div className={styles.bg}>
                <div className={styles.centered}>
                    <div className={styles.forgotpasswordcard}>
                        <h1>Forgot Password</h1>
                        <p>Enter your email address and we'll send you a link to reset your password.</p>
                        <input type="email" placeholder="you@example.com" className={styles.forgotpasswordinput} />
                        <button className={styles.forgotpasswordbutton}>Send Reset Link</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ForgotPassword