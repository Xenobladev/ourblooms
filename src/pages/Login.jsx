import styles from '../styles/Login.module.css'
import {useState} from 'react'
import { Link } from "react-router"

function Login () {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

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
                            type="text"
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
                            <button className = {styles.loginbutton}>Login</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
        
    )
}

export default Login