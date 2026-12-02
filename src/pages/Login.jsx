import styles from '../styles/Login.module.css'
import background from '../assets/background.png'
function Login () {
    return(
        <div className = {styles.bg}>
            <div className = {styles.centered}>
                <div className = {styles.logincard}>
                    <form className = {styles.loginform}>
                        <h1 className = {styles.heading1}>Login</h1>
                        <label htmlFor="email">Email</label>
                        <input id="email"
                            name = "Email"
                            placeholder="you@example.com"
                        />
                        <label htmlFor="password">Password</label>
                        <input className = {styles.input} id="password"
                            type="password"
                            placeholder="Password"
                        />
                        <button className = {styles.loginbutton}>Login</button>
                    </form>
                </div>
                
            </div>
        </div>
        
    )
}

export default Login