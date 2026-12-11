import { Link } from "react-router"
import { useState } from 'react'
import { useAuth } from '../context/useAuth.js'
import { logOut } from '../services/auth.js'

function Account () {
    const { user, loading } = useAuth()
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    if (loading) return <main className="auth-page"><p>Loading…</p></main>
    if (!user) return <Link to="/login" replace />
    
    return(
        <>
        
        </>
    )
}

export default Account