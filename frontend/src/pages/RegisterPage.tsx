import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import api from '../api/client'
import { setToken } from '../auth/token'
import * as ui from '../styles/uiStyles'

export default function RegisterPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    async function onSubmit(e: FormEvent) {
        e.preventDefault()
        setError('')

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        try {
            const response = await api.post('/auth/register', { email, password })
            setToken(response.data.access_token)
            navigate('/dashboard')
        } catch (err) {
            if (axios.isAxiosError(err)) {
                if (!err.response) {
                    setError("Cannot reach backend API. Make sure FastAPI is running on http://127.0.0.1:8000")
                    return
                }
                if (err.response.status === 400) {
                    setError("Email already registered")
                    return
                }
                setError(`Registration failed (${err.response.status})`)
                return
            }
            setError("Registration failed. Please try again.")
        }
    }

    return (
        <main style={ui.page(460)}>
            <section style={{ ...ui.card, padding: 20}}>
                <h1 style={{marginTop: 0}}>Create Account</h1>
                <form onSubmit={onSubmit} style={{ ...ui.form.grid, gap: 10}}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={ui.form.input}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={ui.form.input}
                        required
                        minLength={8}
                    />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        style={ui.form.input}
                        required
                    />
                    <button type="submit" style={ui.form.button}>Register</button>
                    </form>
                    {error ? <p style={{ color: 'crimson', marginBottom: 0 }}>{error}</p> : null}
                    <p style={{ marginBottom: 0 }}>
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
            </section>
        </main>
    )
}