import background from '../assets/background.png'
import '../App.css'
import { useState } from 'react'

function Login () {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    return(
        <>
        <div className = "container">
            <img src = {background} alt = "background" className = "background" />
            <div className = "centered">
                <div className = "page">
                    <form className = "login-form">
                        <h1 className = "display1">Login</h1>
                        <label htmlFor="email">Email</label>
                        <input id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <label htmlFor="password">Password</label>
                        <input id="password"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button>Login</button>
                    </form>
                </div>
                
            </div>
        </div>
        </>
    )
}

export default Login