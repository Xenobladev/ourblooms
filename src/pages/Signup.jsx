import styles from '../styles/Signup.module.css'
import {useState} from 'react'
import { Link } from "react-router"
import { supabase } from '../supabase/supabase.js'

function Signup () {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    
    return(
        <div className = {styles.bg}>
            <div className = {styles.centered}>
                <div className = {styles.signupcard}>
                    <form className = {styles.signupform}>
                        <h1 className = {styles.heading1}>Sign up</h1>
                        <label htmlFor="name">Full Name</label>
                        <input className = {styles.signupinput} 
                            id="name"
                            name = "Full Name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                        />
                        <label htmlFor="email">Email</label>
                        <input className = {styles.signupinput} 
                            id="email"
                            name = "Email"
                            type="text"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                        <label htmlFor="phone">Phone</label>
                        <input className = {styles.signupinput} 
                            id="phone"
                            name = "Phone"
                            type="text"
                            placeholder="123-456-7890"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                        />
                        <label htmlFor="password">Password</label>
                        <input className = {styles.signupinput} 
                            id="password"
                            name="password"
                            type="text"
                            placeholder="Password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                        <div className = {styles.stuff}>
                            <Link to="/login">Already have an account? Login</Link>
                            <button className = {styles.signupbutton}>Sign up</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Signup